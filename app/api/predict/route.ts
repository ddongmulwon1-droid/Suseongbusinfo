import { NextRequest, NextResponse } from 'next/server';
import { calculateSuseongProbability, TrafficLevel } from '@/lib/probability';

interface TmapFeature {
  geometry?: { type?: string };
  properties?: { congestion?: number };
}

interface BisItem {
  routeNo?: string | number;
  arrState?: string;
}

interface BsItem {
  bsId?: string | number;
  bsNm?: string;
  xPos?: string | number;
  yPos?: string | number;
}

const bsIdCache: Record<string, string> = {};
const tmapCache: Record<string, { level: TrafficLevel; expiresAt: number }> = {};
const bisCache: Record<
  string,
  { liveBuses: string[]; allRoutes: string[]; arrivalMinMap: Record<string, number>; expiresAt: number }
> = {};

function getRouteStats(routeNo: string) {
  const hash = routeNo.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const totalRuns = 50;
  const onTimeRuns = 42 + (hash % 6);
  const extraSlotRuns = Math.min(totalRuns - onTimeRuns - 1, 3 + (hash % 3));
  const baseMin = 3 + (hash % 6);
  return { totalRuns, onTimeRuns, extraSlotRuns, baseMin };
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const routeNo = searchParams.get('routeNo') || '413';
  const fallbackStationId = searchParams.get('stationId') || '7011001800';
  const stopName = searchParams.get('stopName') || '대구중앙중고등학교앞';
  const lat = searchParams.get('lat') || '35.8536';
  const lon = searchParams.get('lon') || '128.6412';

  let trafficLevel: TrafficLevel = 1;
  let realtimeArrivalMin: number | null = null;
  let liveBusesAtStop: string[] = [];
  let allRoutesAtStop: string[] = [];

  const now = Date.now();

  // 1. Tmap 실시간 교통정보 (3분 캐싱)
  try {
    const tmapKey = `${Number(lat).toFixed(3)}_${Number(lon).toFixed(3)}`;
    const cachedTmap = tmapCache[tmapKey];

    if (cachedTmap && cachedTmap.expiresAt > now) {
      trafficLevel = cachedTmap.level;
    } else if (process.env.TMAP_APP_KEY) {
      const tmapUrl = new URL('https://apis.openapi.sk.com/tmap/traffic');
      tmapUrl.searchParams.set('version', '1');
      tmapUrl.searchParams.set('format', 'json');
      tmapUrl.searchParams.set('reqCoordType', 'WGS84GEO');
      tmapUrl.searchParams.set('resCoordType', 'WGS84GEO');
      tmapUrl.searchParams.set('trafficType', 'AUTO');
      tmapUrl.searchParams.set('zoomLevel', '16');
      tmapUrl.searchParams.set('centerLon', lon);
      tmapUrl.searchParams.set('centerLat', lat);

      const tmapRes = await fetch(tmapUrl.toString(), {
        headers: { appKey: process.env.TMAP_APP_KEY },
        cache: 'no-store',
      });

      if (tmapRes.ok) {
        const tmapData = await tmapRes.json();
        const features: TmapFeature[] = tmapData.features || [];
        const roads = features.filter(
          (f) => f.geometry?.type === 'LineString' && (f.properties?.congestion ?? 0) > 0
        );
        if (roads.length > 0) {
          const avg = Math.round(
            roads.reduce((acc, f) => acc + (f.properties?.congestion ?? 1), 0) / roads.length
          );
          trafficLevel = Math.min(4, Math.max(1, avg)) as TrafficLevel;
        }
        tmapCache[tmapKey] = { level: trafficLevel, expiresAt: now + 3 * 60 * 1000 };
      }
    }
  } catch (e) {
    console.error('Tmap 조회 오류:', e);
  }

  // 2. 대구버스정보시스템 (30초 캐싱)
  try {
    if (process.env.DAEGU_BIS_KEY) {
      const encodedKey = encodeURIComponent(process.env.DAEGU_BIS_KEY);
      const cacheKey = `${stopName}_${lat}_${lon}`;
      let resolvedBsId = bsIdCache[cacheKey] || fallbackStationId;

      if (!bsIdCache[cacheKey]) {
        const bsSearchUrl = `https://apis.data.go.kr/6270000/dbmsapi01/getBs?serviceKey=${encodedKey}&bsNm=${encodeURIComponent(stopName)}&_type=json`;
        const bsRes = await fetch(bsSearchUrl, { next: { revalidate: 86400 } });
        if (bsRes.ok) {
          const bsText = await bsRes.text();
          if (bsText.startsWith('{')) {
            const bsJson = JSON.parse(bsText);
            const rawBs = bsJson?.response?.body?.items?.item || [];
            const bsList: BsItem[] = Array.isArray(rawBs) ? rawBs : [rawBs];
            const exactMatches = bsList.filter((item) => item.bsNm === stopName);
            const candidates = exactMatches.length > 0 ? exactMatches : bsList;

            const targetLat = Number(lat);
            const targetLon = Number(lon);
            let bestItem = candidates[0];
            let minDist = Infinity;

            for (const item of candidates) {
              const itemLat = Number(item.yPos || 0);
              const itemLon = Number(item.xPos || 0);
              if (itemLat > 35 && itemLon > 127) {
                const dist = Math.hypot(itemLat - targetLat, itemLon - targetLon);
                if (dist < minDist) {
                  minDist = dist;
                  bestItem = item;
                }
              }
            }

            if (bestItem?.bsId) {
              resolvedBsId = String(bestItem.bsId);
              bsIdCache[cacheKey] = resolvedBsId;
            }
          }
        }
      }

      const cachedBis = bisCache[resolvedBsId];
      if (cachedBis && cachedBis.expiresAt > now) {
        liveBusesAtStop = cachedBis.liveBuses;
        allRoutesAtStop = cachedBis.allRoutes;
        if (cachedBis.arrivalMinMap[routeNo] !== undefined) {
          realtimeArrivalMin = cachedBis.arrivalMinMap[routeNo];
        }
      } else {
        const realtimeUrl = `https://apis.data.go.kr/6270000/dbmsapi01/getRealtime?serviceKey=${encodedKey}&bsId=${resolvedBsId}&_type=json`;
        const bsRouteUrl = `https://apis.data.go.kr/6270000/dbmsapi01/getBsRoute?serviceKey=${encodedKey}&bsId=${resolvedBsId}&_type=json`;

        const [rtSettled, brSettled] = await Promise.allSettled([
          fetch(realtimeUrl, { cache: 'no-store' }),
          fetch(bsRouteUrl, { next: { revalidate: 86400 } }),
        ]);

        const arrivalMinMap: Record<string, number> = {};

        if (rtSettled.status === 'fulfilled' && rtSettled.value.ok) {
          const bisText = await rtSettled.value.text();
          if (bisText.startsWith('{')) {
            const bisJson = JSON.parse(bisText);
            const rawItems = bisJson?.response?.body?.items?.item || [];
            const list: BisItem[] = Array.isArray(rawItems) ? rawItems : [rawItems];
            liveBusesAtStop = Array.from(
              new Set(list.map((b) => String(b.routeNo || '').trim()).filter(Boolean))
            );
            list.forEach((b) => {
              const rNo = String(b.routeNo || '').trim();
              if (rNo && b.arrState) {
                const minMatch = String(b.arrState).match(/(\d+)분/);
                if (minMatch) arrivalMinMap[rNo] = Number(minMatch[1]);
              }
            });
            if (arrivalMinMap[routeNo] !== undefined) {
              realtimeArrivalMin = arrivalMinMap[routeNo];
            }
          }
        }

        if (brSettled.status === 'fulfilled' && brSettled.value.ok) {
          const brText = await brSettled.value.text();
          if (brText.startsWith('{')) {
            const brJson = JSON.parse(brText);
            const rawRoutes = brJson?.response?.body?.items?.item || [];
            const rList: BisItem[] = Array.isArray(rawRoutes) ? rawRoutes : [rawRoutes];
            allRoutesAtStop = Array.from(
              new Set(rList.map((r) => String(r.routeNo || '').trim()).filter(Boolean))
            );
          }
        }

        bisCache[resolvedBsId] = {
          liveBuses: liveBusesAtStop,
          allRoutes: allRoutesAtStop,
          arrivalMinMap,
          expiresAt: now + 30 * 1000,
        };
      }
    }
  } catch (e) {
    console.error('대구버스 조회 오류:', e);
  }

  const stat = getRouteStats(routeNo);
  const result = calculateSuseongProbability({
    totalRuns: stat.totalRuns,
    onTimeRuns: stat.onTimeRuns,
    extraSlotRuns: stat.extraSlotRuns,
    trafficLevel,
    isRealtime: realtimeArrivalMin !== null,
  });

  return NextResponse.json({
    routeNo,
    stopName,
    estimatedMin: realtimeArrivalMin ?? stat.baseMin,
    isRealtimeConnected: realtimeArrivalMin !== null,
    liveBusesAtStop,
    allRoutesAtStop,
    result,
  });
}