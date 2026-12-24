import { NextRequest, NextResponse } from 'next/server';
import { calculateSuseongProbability, TrafficLevel } from '@/lib/probability';

interface TmapFeature {
  geometry?: { type?: string };
  properties?: { congestion?: number };
}

interface BisItem {
  routeNo?: string;
  arrState?: string;
}

interface BsItem {
  bsId?: string;
  bsNm?: string;
  xPos?: number;
  yPos?: number;
}

interface ParsedMeta {
  format: 'json' | 'xml' | 'unknown';
  code: string | null;
  msg: string | null;
}

const bsIdCache: Record<string, string> = {};
const tmapCache: Record<string, { level: TrafficLevel; expiresAt: number }> = {};
const bisCache: Record<
  string,
  {
    liveBuses: string[];
    allRoutes: string[];
    arrivalMinMap: Record<string, number>;
    expiresAt: number;
  }
> = {};

function getRouteStats(routeNo: string) {
  const hash = routeNo.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const totalRuns = 50;
  const onTimeRuns = 42 + (hash % 6);
  const extraSlotRuns = Math.min(totalRuns - onTimeRuns - 1, 3 + (hash % 3));
  const baseMin = 3 + (hash % 6);
  return { totalRuns, onTimeRuns, extraSlotRuns, baseMin };
}

function makeSnippet(text: string, secretKey: string): string {
  let clean = text.replace(/\s+/g, ' ').trim();
  if (secretKey) {
    clean = clean.split(secretKey).join('[HIDDEN]');
    clean = clean.split(encodeURIComponent(secretKey)).join('[HIDDEN]');
    try {
      const dec = decodeURIComponent(secretKey);
      if (dec) clean = clean.split(dec).join('[HIDDEN]');
    } catch {
      // ignore
    }
  }
  return clean.slice(0, 260);
}

function getXmlTag(xml: string, tag: string): string | null {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const m = xml.match(re);
  if (!m) return null;
  return m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').trim();
}

function getXmlBlocks(xml: string, tag: string): string[] {
  const re = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'gi');
  const blocks: string[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml)) !== null) {
    blocks.push(m[1]);
  }
  return blocks;
}

function getJsonHeader(obj: unknown): { code: string | null; msg: string | null } {
  if (!obj || typeof obj !== 'object') return { code: null, msg: null };
  const root = obj as Record<string, unknown>;
  const openErr = root.OpenAPI_ServiceResponse as Record<string, unknown> | undefined;
  const resp = root.response as Record<string, unknown> | undefined;
  const header = (resp?.header ?? root.header ?? openErr?.cmmMsgHeader ?? root.cmmMsgHeader) as
    | Record<string, unknown>
    | undefined;
  if (!header || typeof header !== 'object') return { code: null, msg: null };
  const code = header.resultCode ?? header.returnReasonCode ?? null;
  const msg = header.resultMsg ?? header.returnAuthMsg ?? header.errMsg ?? null;
  return {
    code: code !== null ? String(code) : null,
    msg: msg !== null ? String(msg) : null,
  };
}

function extractJsonArray(obj: unknown): Record<string, unknown>[] {
  if (!obj || typeof obj !== 'object') return [];
  const root = obj as Record<string, unknown>;
  const resp = (root.response && typeof root.response === 'object' ? root.response : root) as Record<string, unknown>;
  const body = (resp.body && typeof resp.body === 'object' ? resp.body : resp) as Record<string, unknown>;
  const items = body.items;

  if (Array.isArray(items)) {
    return items.filter((x): x is Record<string, unknown> => Boolean(x && typeof x === 'object'));
  }
  if (items && typeof items === 'object') {
    const o = items as Record<string, unknown>;
    const cand = o.item ?? o.arrList ?? o.list ?? o.row;
    if (Array.isArray(cand)) {
      return cand.filter((x): x is Record<string, unknown> => Boolean(x && typeof x === 'object'));
    }
    if (cand && typeof cand === 'object') return [cand as Record<string, unknown>];
  }
  return [];
}

function parseBisItems(text: string): { meta: ParsedMeta; items: BisItem[] } {
  const trimmed = text.trim();
  const items: BisItem[] = [];

  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      const { code, msg } = getJsonHeader(parsed);
      const rawArr = extractJsonArray(parsed);

      for (const row of rawArr) {
        const parentRoute = row.routeNo ?? row.routeNm ?? row.route_no ?? row.ROUTE_NO;
        const routeStr = parentRoute !== undefined && parentRoute !== null ? String(parentRoute).trim() : '';
        const nested = row.arrList;

        if (Array.isArray(nested)) {
          for (const sub of nested) {
            if (sub && typeof sub === 'object') {
              const s = sub as Record<string, unknown>;
              const rNo = s.routeNo ?? routeStr;
              const arr = s.arrState ?? s.arrMsg ?? s.arr_state ?? s.estTime ?? s.min;
              items.push({
                routeNo: rNo !== undefined && rNo !== null ? String(rNo).trim() : undefined,
                arrState: arr !== undefined && arr !== null ? String(arr).trim() : undefined,
              });
            }
          }
        } else if (nested && typeof nested === 'object') {
          const s = nested as Record<string, unknown>;
          const rNo = s.routeNo ?? routeStr;
          const arr = s.arrState ?? s.arrMsg ?? s.arr_state ?? s.estTime ?? s.min;
          items.push({
            routeNo: rNo !== undefined && rNo !== null ? String(rNo).trim() : undefined,
            arrState: arr !== undefined && arr !== null ? String(arr).trim() : undefined,
          });
        } else {
          const arr = row.arrState ?? row.arrMsg ?? row.arr_state ?? row.estTime ?? row.min;
          items.push({
            routeNo: routeStr || undefined,
            arrState: arr !== undefined && arr !== null ? String(arr).trim() : undefined,
          });
        }
      }
      return { meta: { format: 'json', code, msg }, items };
    } catch {
      return { meta: { format: 'unknown', code: null, msg: 'JSON 파싱 실패' }, items };
    }
  }

  if (trimmed.startsWith('<')) {
    const code = getXmlTag(trimmed, 'resultCode') ?? getXmlTag(trimmed, 'returnReasonCode');
    const msg =
      getXmlTag(trimmed, 'resultMsg') ??
      getXmlTag(trimmed, 'returnAuthMsg') ??
      getXmlTag(trimmed, 'errMsg');

    const itemBlocks = getXmlBlocks(trimmed, 'item');
    const sourceBlocks = itemBlocks.length > 0 ? itemBlocks : getXmlBlocks(trimmed, 'list');

    if (sourceBlocks.length > 0) {
      for (const block of sourceBlocks) {
        const parentRoute = getXmlTag(block, 'routeNo') ?? getXmlTag(block, 'routeNm') ?? undefined;
        const arrBlocks = getXmlBlocks(block, 'arrList');
        if (arrBlocks.length > 0) {
          for (const ab of arrBlocks) {
            items.push({
              routeNo: getXmlTag(ab, 'routeNo') ?? parentRoute,
              arrState: getXmlTag(ab, 'arrState') ?? getXmlTag(ab, 'arrMsg') ?? undefined,
            });
          }
        } else {
          items.push({
            routeNo: parentRoute,
            arrState: getXmlTag(block, 'arrState') ?? getXmlTag(block, 'arrMsg') ?? undefined,
          });
        }
      }
    } else {
      for (const ab of getXmlBlocks(trimmed, 'arrList')) {
        items.push({
          routeNo: getXmlTag(ab, 'routeNo') ?? getXmlTag(ab, 'routeNm') ?? undefined,
          arrState: getXmlTag(ab, 'arrState') ?? getXmlTag(ab, 'arrMsg') ?? undefined,
        });
      }
    }
    return { meta: { format: 'xml', code, msg }, items };
  }

  return { meta: { format: 'unknown', code: null, msg: null }, items };
}

function parseBsList(text: string): { meta: ParsedMeta; items: BsItem[] } {
  const trimmed = text.trim();
  const items: BsItem[] = [];

  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed);
      const { code, msg } = getJsonHeader(parsed);
      for (const row of extractJsonArray(parsed)) {
        const bsId = row.bsId ?? row.bs_id;
        items.push({
          bsId: bsId !== undefined && bsId !== null ? String(bsId).trim() : undefined,
          bsNm: row.bsNm !== undefined ? String(row.bsNm).trim() : undefined,
          xPos: Number(row.xPos ?? row.xpos ?? row.lon ?? 0),
          yPos: Number(row.yPos ?? row.ypos ?? row.lat ?? 0),
        });
      }
      return { meta: { format: 'json', code, msg }, items };
    } catch {
      return { meta: { format: 'unknown', code: null, msg: 'JSON 파싱 실패' }, items };
    }
  }

  if (trimmed.startsWith('<')) {
    const code = getXmlTag(trimmed, 'resultCode') ?? getXmlTag(trimmed, 'returnReasonCode');
    const msg =
      getXmlTag(trimmed, 'resultMsg') ??
      getXmlTag(trimmed, 'returnAuthMsg') ??
      getXmlTag(trimmed, 'errMsg');
    const itemBlocks = getXmlBlocks(trimmed, 'item');
    const sourceBlocks = itemBlocks.length > 0 ? itemBlocks : getXmlBlocks(trimmed, 'list');
    for (const block of sourceBlocks) {
      items.push({
        bsId: getXmlTag(block, 'bsId') ?? undefined,
        bsNm: getXmlTag(block, 'bsNm') ?? undefined,
        xPos: Number(getXmlTag(block, 'xPos') ?? 0),
        yPos: Number(getXmlTag(block, 'yPos') ?? 0),
      });
    }
    return { meta: { format: 'xml', code, msg }, items };
  }

  return { meta: { format: 'unknown', code: null, msg: null }, items };
}

function parseArrivalMinutes(arrState?: string): number | null {
  if (!arrState) return null;
  const s = arrState.trim();
  if (/운행종료|출발대기|차고지|준비/.test(s)) return null;
  const minMatch = s.match(/(\d+)\s*분/);
  if (minMatch) return Number(minMatch[1]);
  if (s === '전' || /곧\s*도착|1정거장/.test(s)) return 1;
  if (s === '전전' || /2정거장/.test(s)) return 2;
  const stopMatch = s.match(/(\d+)\s*정거장/);
  if (stopMatch) return Number(stopMatch[1]) * 2;
  return null;
}

function isSuccessCode(code: string | null): boolean {
  if (code === null || code === '') return true;
  const norm = code.trim().toUpperCase();
  return norm === '00' || norm === '0' || norm === 'NORMAL_CODE' || norm === 'NORMAL SERVICE' || norm === 'SUCCESS';
}

function normalizeRouteNo(r: string): string {
  return r.trim().replace(/번$/, '');
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const routeNo = normalizeRouteNo(searchParams.get('routeNo') || '518');
  const fallbackStationId = (searchParams.get('stationId') || '7011001800').trim();
  const stopName = (searchParams.get('stopName') || '대구중앙중고등학교앞').trim();
  const lat = searchParams.get('lat') || '35.86787';
  const lon = searchParams.get('lon') || '128.61656';

  const rawBisKey = (process.env.DAEGU_BIS_KEY || '').trim().replace(/^['"]|['"]$/g, '');
  const rawTmapKey = (process.env.TMAP_APP_KEY || '').trim().replace(/^['"]|['"]$/g, '');

  let trafficLevel: TrafficLevel = 1;
  let realtimeArrivalMin: number | null = null;
  let liveBusesAtStop: string[] = [];
  let allRoutesAtStop: string[] = [];
  let tmapStatus: number | string = 'skipped';
  let resolvedBsId = fallbackStationId;
  let bisRealtimeSuccess = false;
  let bisError: string | null = null;

  let bsDebug: Record<string, unknown> = { status: 'skipped' };
  let rtDebug: Record<string, unknown> = { status: 'skipped' };
  let brDebug: Record<string, unknown> = { status: 'skipped' };

  const now = Date.now();

  // 1. Tmap 실시간 교통정보 (3분 캐싱)
  try {
    const tmapKey = `${Number(lat).toFixed(3)}_${Number(lon).toFixed(3)}`;
    const cachedTmap = tmapCache[tmapKey];

    if (cachedTmap && cachedTmap.expiresAt > now) {
      trafficLevel = cachedTmap.level;
      tmapStatus = 'cache';
    } else if (rawTmapKey) {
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
        headers: { appKey: rawTmapKey },
        cache: 'no-store',
      });
      tmapStatus = tmapRes.status;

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
          tmapCache[tmapKey] = { level: trafficLevel, expiresAt: now + 3 * 60 * 1000 };
        }
      }
    } else {
      tmapStatus = 'no_key';
    }
  } catch (e) {
    tmapStatus = e instanceof Error ? e.message : 'error';
  }

  // 2. 대구버스정보시스템 (성공 응답만 30초 캐싱)
  try {
    if (rawBisKey) {
      const isAlreadyEncoded = /%[0-9A-Fa-f]{2}/.test(rawBisKey);
      const encodedKey = isAlreadyEncoded ? rawBisKey : encodeURIComponent(rawBisKey);
      const cacheKey = `${stopName}_${lat}_${lon}`;

      if (bsIdCache[cacheKey]) {
        resolvedBsId = bsIdCache[cacheKey];
        bsDebug = { status: 'cache', bsId: resolvedBsId };
      } else {
        const bsSearchUrl = `https://apis.data.go.kr/6270000/dbmsapi01/getBs?serviceKey=${encodedKey}&bsNm=${encodeURIComponent(stopName)}&_type=json`;
        const bsRes = await fetch(bsSearchUrl, { cache: 'no-store' });
        const bsText = await bsRes.text();
        const parsedBs = parseBsList(bsText);
        bsDebug = {
          status: bsRes.status,
          ...parsedBs.meta,
          count: parsedBs.items.length,
          snippet: makeSnippet(bsText, rawBisKey),
        };

        if (bsRes.ok && isSuccessCode(parsedBs.meta.code) && parsedBs.items.length > 0) {
          const exact = parsedBs.items.filter((it) => it.bsNm === stopName);
          const candidates = exact.length > 0 ? exact : parsedBs.items;
          const targetLat = Number(lat);
          const targetLon = Number(lon);
          let bestItem: BsItem | undefined;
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

          if (bestItem?.bsId && minDist < 0.01) {
            resolvedBsId = bestItem.bsId;
            bsIdCache[cacheKey] = resolvedBsId;
          }
        }
      }

      const cachedBis = bisCache[resolvedBsId];
      if (cachedBis && cachedBis.expiresAt > now) {
        liveBusesAtStop = cachedBis.liveBuses;
        allRoutesAtStop = cachedBis.allRoutes;
        bisRealtimeSuccess = true;
        if (cachedBis.arrivalMinMap[routeNo] !== undefined) {
          realtimeArrivalMin = cachedBis.arrivalMinMap[routeNo];
        }
        rtDebug = { status: 'cache' };
        brDebug = { status: 'cache' };
      } else {
        const realtimeUrl = `https://apis.data.go.kr/6270000/dbmsapi01/getRealtime?serviceKey=${encodedKey}&bsId=${encodeURIComponent(resolvedBsId)}&_type=json`;
        const bsRouteUrl = `https://apis.data.go.kr/6270000/dbmsapi01/getBsRoute?serviceKey=${encodedKey}&bsId=${encodeURIComponent(resolvedBsId)}&_type=json`;

        const [rtSettled, brSettled] = await Promise.allSettled([
          fetch(realtimeUrl, { cache: 'no-store' }),
          fetch(bsRouteUrl, { cache: 'no-store' }),
        ]);

        const arrivalMinMap: Record<string, number> = {};

        if (rtSettled.status === 'fulfilled') {
          const rtText = await rtSettled.value.text();
          const parsedRt = parseBisItems(rtText);
          rtDebug = {
            status: rtSettled.value.status,
            ...parsedRt.meta,
            count: parsedRt.items.length,
            snippet: makeSnippet(rtText, rawBisKey),
          };
          if (rtSettled.value.ok && isSuccessCode(parsedRt.meta.code)) {
            bisRealtimeSuccess = parsedRt.items.length > 0 || parsedRt.meta.code !== null;
            liveBusesAtStop = Array.from(
              new Set(
                parsedRt.items
                  .map((b) => (b.routeNo ? normalizeRouteNo(b.routeNo) : ''))
                  .filter(Boolean)
              )
            );
            for (const b of parsedRt.items) {
              const rNo = b.routeNo ? normalizeRouteNo(b.routeNo) : '';
              const min = parseArrivalMinutes(b.arrState);
              if (rNo && min !== null) {
                if (arrivalMinMap[rNo] === undefined || min < arrivalMinMap[rNo]) {
                  arrivalMinMap[rNo] = min;
                }
              }
            }
            if (arrivalMinMap[routeNo] !== undefined) {
              realtimeArrivalMin = arrivalMinMap[routeNo];
            }
          }
        } else {
          rtDebug = { status: 'rejected', error: String(rtSettled.reason) };
        }

        if (brSettled.status === 'fulfilled') {
          const brText = await brSettled.value.text();
          const parsedBr = parseBisItems(brText);
          brDebug = {
            status: brSettled.value.status,
            ...parsedBr.meta,
            count: parsedBr.items.length,
            snippet: makeSnippet(brText, rawBisKey),
          };
          if (brSettled.value.ok && isSuccessCode(parsedBr.meta.code)) {
            allRoutesAtStop = Array.from(
              new Set(
                parsedBr.items
                  .map((r) => (r.routeNo ? normalizeRouteNo(r.routeNo) : ''))
                  .filter(Boolean)
              )
            );
          }
        } else {
          brDebug = { status: 'rejected', error: String(brSettled.reason) };
        }

        if (liveBusesAtStop.length > 0 || allRoutesAtStop.length > 0) {
          bisCache[resolvedBsId] = {
            liveBuses: liveBusesAtStop,
            allRoutes: allRoutesAtStop,
            arrivalMinMap,
            expiresAt: now + 30 * 1000,
          };
        }
      }
    } else {
      bisError = 'DAEGU_BIS_KEY 환경 변수가 비어 있습니다.';
    }
  } catch (e) {
    bisError = e instanceof Error ? e.message : String(e);
  }

  const stat = getRouteStats(routeNo);
  const result = calculateSuseongProbability({
    totalRuns: stat.totalRuns,
    onTimeRuns: stat.onTimeRuns,
    extraSlotRuns: stat.extraSlotRuns,
    trafficLevel,
    isRealtime: realtimeArrivalMin !== null,
  });

  const isRealtimeConnected =
    realtimeArrivalMin !== null ||
    (bisRealtimeSuccess && (liveBusesAtStop.length > 0 || allRoutesAtStop.length > 0));

  return NextResponse.json({
    routeNo,
    stopName,
    estimatedMin: realtimeArrivalMin ?? stat.baseMin,
    isRealtimeConnected,
    liveBusesAtStop,
    allRoutesAtStop,
    result,
    debug: {
      hasBisKey: Boolean(rawBisKey),
      bisKeyFormat: !rawBisKey ? 'missing' : /%[0-9A-Fa-f]{2}/.test(rawBisKey) ? 'encoded' : 'decoded',
      bisKeyLength: rawBisKey.length,
      hasTmapKey: Boolean(rawTmapKey),
      tmapStatus,
      resolvedBsId,
      bsSearch: bsDebug,
      realtime: rtDebug,
      bsRoute: brDebug,
      error: bisError,
    },
  });
}
