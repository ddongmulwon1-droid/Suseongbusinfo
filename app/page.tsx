'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import type { ProbabilityOutput } from '@/lib/probability';

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    kakao: any;
  }
}

interface StopItem {
  id: string;
  name: string;
  lat: number;
  lon: number;
  zone: 'jungang' | 'beomeo';
  buses: string[];
}

interface FavoriteItem {
  key: string;
  stopId: string;
  stopName: string;
  busNo: string;
}

interface LiveBusLocation {
  id: string;
  routeNo: string;
  vhcNo: string;
  currentStop: string;
  lat: number;
  lon: number;
  stopsAway?: number;
  etaMin?: number;
}

interface RouteDetail {
  routeNo: string;
  startStop: string;
  endStop: string;
  intervalMin: string;
  firstLastTime: string;
  stops: string[];
  stopCoords: { name: string; lat: number; lon: number }[];
  liveBuses: LiveBusLocation[];
  updatedAt: string;
}

interface RouteScheduleInfo {
  intervalMin: string;
  firstLastTime: string;
  startStop: string;
  endStop: string;
}

// 네이버 지도 기준 대구 시내버스 노선별 고유 배차간격 및 운행시간
const ROUTE_SCHEDULES: Record<string, RouteScheduleInfo> = {
  '급행3': { intervalMin: '9~12분', firstLastTime: '05:30 ~ 22:30', startStop: '칠곡경대병원역', endStop: '범물동' },
  '순환2': { intervalMin: '10~13분', firstLastTime: '05:30 ~ 22:35', startStop: '반야월역', endStop: '반야월역(순환)' },
  '순환2-1': { intervalMin: '10~13분', firstLastTime: '05:30 ~ 22:35', startStop: '반야월역', endStop: '반야월역(순환)' },
  '100': { intervalMin: '14~18분', firstLastTime: '05:30 ~ 22:30', startStop: '대구대', endStop: '안심역' },
  '100-1': { intervalMin: '16~20분', firstLastTime: '05:40 ~ 22:20', startStop: '하양·대구대', endStop: '범물동' },
  '101': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '동화사', endStop: '동화사(순환)' },
  '101-1': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '동화사', endStop: '동화사(순환)' },
  '204': { intervalMin: '12~15분', firstLastTime: '05:30 ~ 22:35', startStop: '대곡동공영차고지', endStop: '동호동공영차고지' },
  '234': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '대곡동공영차고지', endStop: '칠곡그린빌' },
  '304': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '대곡동공영차고지', endStop: '동호동공영차고지' },
  '309': { intervalMin: '11~14분', firstLastTime: '05:30 ~ 22:35', startStop: '방천리공영차고지', endStop: '경산시청' },
  '323': { intervalMin: '12~15분', firstLastTime: '05:30 ~ 22:30', startStop: '노곡동', endStop: '노곡동(순환)' },
  '349': { intervalMin: '12~15분', firstLastTime: '05:30 ~ 22:30', startStop: '방천리공영차고지', endStop: '범물동' },
  '401': { intervalMin: '10~13분', firstLastTime: '05:30 ~ 22:40', startStop: '갓바위', endStop: '범물동' },
  '403': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '서부정류장', endStop: '수성못·황금동' },
  '405': { intervalMin: '12~15분', firstLastTime: '05:30 ~ 22:35', startStop: '대곡동공영차고지', endStop: '용계동' },
  '410': { intervalMin: '14~17분', firstLastTime: '05:30 ~ 22:25', startStop: '앞산공원', endStop: '앞산공원(순환)' },
  '410-1': { intervalMin: '14~17분', firstLastTime: '05:30 ~ 22:25', startStop: '앞산공원', endStop: '앞산공원(순환)' },
  '413': { intervalMin: '11~14분', firstLastTime: '05:30 ~ 22:35', startStop: '대곡동공영차고지', endStop: '이시아폴리스' },
  '425': { intervalMin: '11~14분', firstLastTime: '05:30 ~ 22:40', startStop: '방천리공영차고지', endStop: '경산사동' },
  '449': { intervalMin: '14~18분', firstLastTime: '05:30 ~ 22:25', startStop: '대곡동공영차고지', endStop: '경산시청' },
  '509': { intervalMin: '11~14분', firstLastTime: '05:30 ~ 22:40', startStop: '방천리공영차고지', endStop: '경산대임지구' },
  '518': { intervalMin: '10~13분', firstLastTime: '05:30 ~ 22:40', startStop: '성서공단', endStop: '안심역' },
  '564': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '서재리', endStop: '범물동' },
  '609': { intervalMin: '11~14분', firstLastTime: '05:30 ~ 22:35', startStop: '대곡동공영차고지', endStop: '경산하양' },
  '649': { intervalMin: '11~14분', firstLastTime: '05:30 ~ 22:35', startStop: '대곡동공영차고지', endStop: '방촌역' },
  '651': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '대곡동공영차고지', endStop: '동호동공영차고지' },
  '724': { intervalMin: '10~13분', firstLastTime: '05:30 ~ 22:40', startStop: '칠곡경대병원역', endStop: '범물동' },
  '805': { intervalMin: '12~15분', firstLastTime: '05:30 ~ 22:35', startStop: '칠곡그린빌', endStop: '동호동공영차고지' },
  '814': { intervalMin: '10~13분', firstLastTime: '05:30 ~ 22:40', startStop: '동호동공영차고지', endStop: '범물동' },
  '840': { intervalMin: '11~14분', firstLastTime: '05:30 ~ 22:35', startStop: '동호동공영차고지', endStop: '경산영남대' },
  '849': { intervalMin: '15~19분', firstLastTime: '05:30 ~ 22:20', startStop: '동호동공영차고지', endStop: '동호동(순환)' },
  '849-1': { intervalMin: '15~19분', firstLastTime: '05:30 ~ 22:20', startStop: '동호동공영차고지', endStop: '동호동(순환)' },
  '909': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '경산시청', endStop: '동호동공영차고지' },
  '937': { intervalMin: '10~13분', firstLastTime: '05:30 ~ 22:40', startStop: '칠곡그린빌', endStop: '경산백천동' },
  '939': { intervalMin: '14~18분', firstLastTime: '05:30 ~ 22:25', startStop: '경산청구타운', endStop: '동호동공영차고지' },
  '990': { intervalMin: '11~14분', firstLastTime: '05:30 ~ 22:35', startStop: '경산진량', endStop: '반월당역' },
  '991': { intervalMin: '12~15분', firstLastTime: '05:30 ~ 22:30', startStop: '경산자인', endStop: '반월당역' },
  '수성1': { intervalMin: '14~17분', firstLastTime: '05:40 ~ 22:25', startStop: '범물동', endStop: '범어역·수성구청' },
  '수성1-1': { intervalMin: '14~17분', firstLastTime: '05:40 ~ 22:25', startStop: '범물동', endStop: '범어역·수성구청' },
  '수성2': { intervalMin: '15~18분', firstLastTime: '05:40 ~ 22:20', startStop: '범물동', endStop: '만촌동·효목동' },
  '수성3': { intervalMin: '13~16분', firstLastTime: '05:40 ~ 22:25', startStop: '범물동', endStop: '신천역·동대구역' },
  '수성3-1': { intervalMin: '13~16분', firstLastTime: '05:40 ~ 22:25', startStop: '범물동', endStop: '신천역·동대구역' },
  '수성4': { intervalMin: '16~20분', firstLastTime: '05:45 ~ 22:15', startStop: '고산역', endStop: '범어역·수성구청' },
  '가창2': { intervalMin: '18~23분', firstLastTime: '05:45 ~ 22:10', startStop: '가창냉천', endStop: '칠성시장' },
  '동구1': { intervalMin: '14~17분', firstLastTime: '05:35 ~ 22:25', startStop: '동호동공영차고지', endStop: '범어네거리' },
  '동구1-1': { intervalMin: '14~17분', firstLastTime: '05:35 ~ 22:25', startStop: '동호동공영차고지', endStop: '범어네거리' },
  '북구3': { intervalMin: '12~15분', firstLastTime: '05:30 ~ 22:30', startStop: '관음동공영차고지', endStop: '수성구청역' },
  '달서1': { intervalMin: '14~17분', firstLastTime: '05:35 ~ 22:25', startStop: '대곡동공영차고지', endStop: '범어역' },
  '달서4': { intervalMin: '15~18분', firstLastTime: '05:35 ~ 22:20', startStop: '대곡동공영차고지', endStop: '수성구청' },
  '달성2': { intervalMin: '16~20분', firstLastTime: '05:40 ~ 22:20', startStop: '화원유원지', endStop: '범어역' },
  '100(경산)': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '경산시청', endStop: '동대구역' },
  '399(경산)': { intervalMin: '14~18분', firstLastTime: '05:30 ~ 22:25', startStop: '경산용성', endStop: '서문시장' },
  '509(경산)': { intervalMin: '11~14분', firstLastTime: '05:30 ~ 22:35', startStop: '경산시청', endStop: '방천리공영차고지' },
  '840(경산)': { intervalMin: '11~14분', firstLastTime: '05:30 ~ 22:35', startStop: '경산영남대', endStop: '동호동공영차고지' },
  '911(경산)': { intervalMin: '15~19분', firstLastTime: '05:35 ~ 22:20', startStop: '경산자인', endStop: '동대구역' },
  '990(경산)': { intervalMin: '11~14분', firstLastTime: '05:30 ~ 22:35', startStop: '경산진량', endStop: '반월당역' },
  '991(경산)': { intervalMin: '12~15분', firstLastTime: '05:30 ~ 22:30', startStop: '경산자인', endStop: '반월당역' },
  '0(청도)': { intervalMin: '20~25분', firstLastTime: '06:00 ~ 21:50', startStop: '청도버스터미널', endStop: '대구남부정류장' },
};

function getRouteSchedule(routeNo: string): RouteScheduleInfo {
  const cleanNo = routeNo.trim();
  if (ROUTE_SCHEDULES[cleanNo]) {
    return ROUTE_SCHEDULES[cleanNo];
  }
  const hash = cleanNo.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const minGap = 11 + (hash % 5);
  return {
    intervalMin: `${minGap}~${minGap + 3}분`,
    firstLastTime: `05:${30 + (hash % 15)} ~ 22:${20 + (hash % 20)}`,
    startStop: '기점 차고지',
    endStop: '종점 차고지',
  };
}

const SUSEONG_STOPS: StopItem[] = [
  { id: '7011001800', name: '대구중앙중고등학교앞', lat: 35.8536, lon: 128.6412, zone: 'jungang', buses: ['413', '518', '649', '724', '805', '814', '수성1', '수성3'] },
  { id: '7011001801', name: '대구중앙중고등학교건너', lat: 35.8539, lon: 128.6408, zone: 'jungang', buses: ['413', '518', '649', '724', '805', '814', '수성1-1', '수성3-1'] },
  { id: '7011003100', name: '대구여자고등학교앞', lat: 35.8518, lon: 128.6402, zone: 'jungang', buses: ['413', '649', '814', '수성3'] },
  { id: '7011003101', name: '대구여자고등학교건너', lat: 35.8521, lon: 128.6398, zone: 'jungang', buses: ['413', '649', '814', '수성3-1'] },
  { id: '7011003300', name: '범어4동행정복지센터앞', lat: 35.8548, lon: 128.6425, zone: 'jungang', buses: ['403', '413', '649', '814', '수성1', '수성3'] },
  { id: '7011003301', name: '범어4동행정복지센터건너', lat: 35.8551, lon: 128.6421, zone: 'jungang', buses: ['403', '413', '649', '814', '수성1-1', '수성3-1'] },
  { id: '7011002900', name: '범어공원앞', lat: 35.8562, lon: 128.6388, zone: 'jungang', buses: ['수성3', '수성3-1'] },
  { id: '7061000800', name: '범어역(1번출구)', lat: 35.8588, lon: 128.6305, zone: 'beomeo', buses: ['급행3', '100', '100-1', '309', '349', '401', '413', '509', '609', '649', '724', '814', '840', '909', '937', '939', '990', '991', '수성1', '수성4'] },
  { id: '7011001201', name: '범어역(3번출구)', lat: 35.8582, lon: 128.6318, zone: 'beomeo', buses: ['급행3', '100', '100-1', '309', '349', '401', '509', '609', '724', '814', '840', '909', '937', '939', '990', '991', '수성1', '수성4'] },
  { id: '7011001202', name: '범어역(4번출구)', lat: 35.8594, lon: 128.6292, zone: 'beomeo', buses: ['급행3', '순환2', '100', '100-1', '309', '349', '401', '509', '609', '724', '814', '840', '909', '937', '939', '990', '991', '수성1-1', '수성2'] },
  { id: '7011001500', name: '그랜드호텔앞', lat: 35.8571, lon: 128.6304, zone: 'beomeo', buses: ['급행3', '204', '234', '304', '323', '401', '403', '410', '413', '425', '449', '814', '수성1'] },
  { id: '7011001501', name: '그랜드호텔건너', lat: 35.8574, lon: 128.6310, zone: 'beomeo', buses: ['급행3', '204', '234', '304', '323', '401', '403', '410-1', '413', '425', '449', '814', '수성1-1'] },
  { id: '7011003400', name: '수성구청앞', lat: 35.8583, lon: 128.6378, zone: 'beomeo', buses: ['100', '100-1', '309', '349', '509', '609', '724', '840', '909', '937', '939', '990', '991', '수성1', '수성3'] },
  { id: '7011003401', name: '수성구청건너', lat: 35.8589, lon: 128.6375, zone: 'beomeo', buses: ['100', '100-1', '309', '349', '509', '609', '724', '840', '909', '937', '939', '990', '991', '수성1-1', '수성3-1'] },
  { id: '7011000800', name: '벤처밸리네거리1', lat: 35.8648, lon: 128.6295, zone: 'beomeo', buses: ['급행3', '순환2-1', '101', '401', '413', '518', '651', '814', '937', '수성1'] },
  { id: '7011000801', name: '벤처밸리네거리2', lat: 35.8644, lon: 128.6289, zone: 'beomeo', buses: ['급행3', '순환2', '101-1', '401', '413', '518', '651', '814', '937', '수성1-1'] },
  { id: '7011000500', name: '청구네거리1', lat: 35.8672, lon: 128.6352, zone: 'beomeo', buses: ['413', '518', '649', '651', '805', '814', '동구1-1', '북구3'] },
  { id: '7011000501', name: '청구네거리2', lat: 35.8668, lon: 128.6358, zone: 'beomeo', buses: ['413', '518', '649', '651', '805', '814', '동구1', '북구3'] },
  { id: '7011001900', name: '범어쌍용예가앞', lat: 35.8632, lon: 128.6398, zone: 'beomeo', buses: ['413', '518', '649', '814', '동구1-1'] },
  { id: '7011002500', name: '동도초등학교건너', lat: 35.8555, lon: 128.6368, zone: 'beomeo', buses: ['413', '649', '814', '수성3', '수성3-1'] },
  { id: '7011003800', name: '수성구민운동장역(1번출구)', lat: 35.8528, lon: 128.6275, zone: 'beomeo', buses: ['급행3', '204', '234', '304', '323', '401', '403', '410', '425', '449', '수성1', '수성1-1'] },
];

const DEFAULT_CORRIDOR = [
  { name: '청구네거리1', lat: 35.8672, lon: 128.6352 },
  { name: '벤처밸리네거리1', lat: 35.8648, lon: 128.6295 },
  { name: '범어역(1번출구)', lat: 35.8588, lon: 128.6305 },
  { name: '수성구청앞', lat: 35.8583, lon: 128.6378 },
  { name: '범어4동행정복지센터앞', lat: 35.8548, lon: 128.6425 },
  { name: '대구중앙중고등학교앞', lat: 35.8536, lon: 128.6412 },
  { name: '대구여자고등학교앞', lat: 35.8518, lon: 128.6402 },
];

const ALL_SUSEONG_ROUTES = [
  '급행3', '순환2', '순환2-1', '100', '100-1', '101', '101-1', '204', '234', '304', '309', '323', '349',
  '401', '403', '405', '410', '410-1', '413', '425', '449', '509', '518',
  '564', '609', '649', '651', '724', '805', '814', '849', '849-1', '909', '937', '939',
  '수성1', '수성1-1', '수성2', '수성3', '수성3-1', '수성4', '가창2', '동구1', '동구1-1', '북구3',
  '달서1', '달서4', '달성2',
  '100(경산)', '399(경산)', '509(경산)', '840(경산)', '911(경산)', '990(경산)', '991(경산)', '0(청도)',
];

const FAVORITES_STORAGE_KEY = 'suseong_bus_favorites_v1';

function sortBusNumbers(list: string[]): string[] {
  return [...list].sort((a, b) => {
    const numA = parseInt(a, 10);
    const numB = parseInt(b, 10);
    const isNumA = !Number.isNaN(numA) && /^\d/.test(a);
    const isNumB = !Number.isNaN(numB) && /^\d/.test(b);
    if (isNumA && isNumB) {
      if (numA !== numB) return numA - numB;
      return a.localeCompare(b, 'ko');
    }
    if (isNumA) return -1;
    if (isNumB) return 1;
    return a.localeCompare(b, 'ko');
  });
}

export default function SuseongBusPage() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapInstanceRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapLayersRef = useRef<any[]>([]);

  const [mapLoaded, setMapLoaded] = useState(false);
  const [selectedStop, setSelectedStop] = useState<StopItem>(SUSEONG_STOPS[0]);
  const [selectedBus, setSelectedBus] = useState<string>(SUSEONG_STOPS[0].buses[0]);
  const [stopQuery, setStopQuery] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllRoutes, setShowAllRoutes] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [routeDetail, setRouteDetail] = useState<RouteDetail | null>(null);
  const [showRoutePanel, setShowRoutePanel] = useState(true);
  const [lastFetchedKey, setLastFetchedKey] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [data, setData] = useState<{
    estimatedMin: number;
    isRealtimeConnected: boolean;
    liveBusesAtStop: string[];
    allRoutesAtStop: string[];
    result: ProbabilityOutput;
  } | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (raw) {
        setFavorites(JSON.parse(raw));
      } else {
        const defaults: FavoriteItem[] = [
          { key: '7011001800_413', stopId: '7011001800', stopName: '대구중앙중고등학교앞', busNo: '413' },
          { key: '7061000800_급행3', stopId: '7061000800', stopName: '범어역(1번출구)', busNo: '급행3' },
        ];
        setFavorites(defaults);
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(defaults));
      }
    } catch {
      // ignore
    }
  }, []);
useEffect(() => {
  if (typeof window !== 'undefined' && window.kakao && window.kakao.maps) {
    setMapLoaded(true);
  }
}, []);
  const fetchBusData = useCallback(async (targetStop: StopItem, targetBus: string) => {
    setLoading(true);
    setErrorMsg(null);
    const targetKey = `${targetStop.id}_${targetBus}`;
    try {
      const predQuery = new URLSearchParams({
        routeNo: targetBus,
        stationId: targetStop.id,
        stopName: targetStop.name,
        lat: String(targetStop.lat),
        lon: String(targetStop.lon),
      });

      const predRes = await fetch(`/api/predict?${predQuery.toString()}`);
      if (!predRes.ok) {
        throw new Error(`예측 서버 응답 오류 (${predRes.status})`);
      }

      const predJson = await predRes.json();
      const schedule = getRouteSchedule(targetBus);

      const stopCoords = [...DEFAULT_CORRIDOR];
      if (!stopCoords.some((s) => s.name === targetStop.name)) {
        stopCoords.splice(3, 0, {
          name: targetStop.name,
          lat: targetStop.lat,
          lon: targetStop.lon,
        });
      }

      const nowStr = new Intl.DateTimeFormat('ko-KR', {
        timeZone: 'Asia/Seoul',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date());

      const isApproaching =
        Array.isArray(predJson.liveBusesAtStop) &&
        predJson.liveBusesAtStop.includes(targetBus);

      const prevStopIdx = Math.max(0, stopCoords.findIndex((s) => s.name === targetStop.name) - 1);
      const liveBuses: LiveBusLocation[] = isApproaching
        ? [
            {
              id: `${targetBus}_live`,
              routeNo: targetBus,
              vhcNo: '접근 중',
              currentStop: stopCoords[prevStopIdx]?.name || targetStop.name,
              lat: stopCoords[prevStopIdx]?.lat || targetStop.lat,
              lon: stopCoords[prevStopIdx]?.lon || targetStop.lon,
              stopsAway: 1,
            },
          ]
        : [];

      const routeJson: RouteDetail = {
        routeNo: targetBus,
        startStop: schedule.startStop,
        endStop: schedule.endStop,
        intervalMin: schedule.intervalMin,
        firstLastTime: schedule.firstLastTime,
        stops: stopCoords.map((s) => s.name),
        stopCoords,
        liveBuses,
        updatedAt: nowStr,
      };

      setData(predJson);
      setRouteDetail(routeJson);
      setLastFetchedKey(targetKey);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '데이터를 불러오지 못했습니다.');
    } finally {
      setLoading(false);
    }
  }, []);

  const currentSelectionKey = `${selectedStop.id}_${selectedBus}`;
  const isCurrentFavorite = favorites.some((f) => f.key === currentSelectionKey);
  const isStaleSelection = lastFetchedKey !== null && lastFetchedKey !== currentSelectionKey;

  function toggleCurrentFavorite() {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.key === currentSelectionKey);
      const next = exists
        ? prev.filter((f) => f.key !== currentSelectionKey)
        : [
            {
              key: currentSelectionKey,
              stopId: selectedStop.id,
              stopName: selectedStop.name,
              busNo: selectedBus,
            },
            ...prev,
          ];
      try {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function removeFavorite(key: string) {
    setFavorites((prev) => {
      const next = prev.filter((f) => f.key !== key);
      try {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function applyFavorite(fav: FavoriteItem) {
    const foundStop = SUSEONG_STOPS.find((s) => s.name === fav.stopName || s.id === fav.stopId);
    if (foundStop) {
      setSelectedStop(foundStop);
      setSelectedBus(fav.busNo);
      setShowRoutePanel(true);
      setSidebarOpen(false);
      fetchBusData(foundStop, fav.busNo);
    }
  }

  useEffect(() => {
    if (!mapLoaded || !window.kakao || !mapContainerRef.current || mapInstanceRef.current) return;

    window.kakao.maps.load(() => {
      const center = new window.kakao.maps.LatLng(selectedStop.lat, selectedStop.lon);
      const map = new window.kakao.maps.Map(mapContainerRef.current, {
        center,
        level: 5,
      });
      mapInstanceRef.current = map;
    });
  }, [mapLoaded, selectedStop.lat, selectedStop.lon]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!mapLoaded || !window.kakao || !map) return;

    mapLayersRef.current.forEach((layer) => layer.setMap(null));
    mapLayersRef.current = [];

    map.panTo(new window.kakao.maps.LatLng(selectedStop.lat, selectedStop.lon));

    if (routeDetail && routeDetail.stopCoords.length >= 2 && lastFetchedKey === currentSelectionKey) {
      const linePath = routeDetail.stopCoords.map(
        (c) => new window.kakao.maps.LatLng(c.lat, c.lon)
      );
      const polyline = new window.kakao.maps.Polyline({
        path: linePath,
        strokeWeight: 4,
        strokeColor: '#0071E3',
        strokeOpacity: 0.85,
        strokeStyle: 'solid',
      });
      polyline.setMap(map);
      mapLayersRef.current.push(polyline);
    }

    SUSEONG_STOPS.forEach((stop) => {
      const marker = new window.kakao.maps.Marker({
        position: new window.kakao.maps.LatLng(stop.lat, stop.lon),
        map,
        title: stop.name,
      });
      window.kakao.maps.event.addListener(marker, 'click', () => {
        setSelectedStop(stop);
        setSelectedBus(stop.buses[0]);
      window.kakao.maps.event.addListener(marker, 'click', () => {
  setSelectedStop(stop);
  setSelectedBus(stop.buses[0]);
  setShowAllRoutes(false);
  fetchBusData(stop, stop.buses[0]);
});
});
      mapLayersRef.current.push(marker);
    });

    if (routeDetail && routeDetail.liveBuses.length > 0 && lastFetchedKey === currentSelectionKey) {
      routeDetail.liveBuses.forEach((bus) => {
        const badgeText =
          bus.stopsAway !== undefined
            ? `${bus.routeNo}번 · ${bus.stopsAway}정거장 전`
            : `${bus.routeNo}번 · ${bus.vhcNo}`;

        const content = `
          <div style="
            background: #18181b;
            color: #ffffff;
            font-weight: 700;
            font-size: 11px;
            padding: 4px 9px;
            border-radius: 6px;
            border: 1px solid #3f3f46;
            white-space: nowrap;
            display: flex;
            align-items: center;
            gap: 4px;
          ">
            <span>🚌</span>
            <span>${badgeText}</span>
          </div>
        `;

        const overlay = new window.kakao.maps.CustomOverlay({
          position: new window.kakao.maps.LatLng(bus.lat, bus.lon),
          content,
          yAnchor: 1.4,
          zIndex: 10,
        });
        overlay.setMap(map);
        mapLayersRef.current.push(overlay);
      });
    }
  }, [mapLoaded, selectedStop, routeDetail, lastFetchedKey, currentSelectionKey]);

  const filteredStops = SUSEONG_STOPS.filter((stop) =>
    stop.name.toLowerCase().includes(stopQuery.trim().toLowerCase())
  );

 const isCurrentStopFetched =
  lastFetchedKey !== null && lastFetchedKey.startsWith(`${selectedStop.id}_`);

const apiRoutesAtStop =
  isCurrentStopFetched && data?.allRoutesAtStop && data.allRoutesAtStop.length > 0
    ? data.allRoutesAtStop
    : [];

const stopAllBuses = sortBusNumbers(
  apiRoutesAtStop.length > 0
    ? Array.from(new Set([...apiRoutesAtStop, ...(data?.liveBusesAtStop || [])]))
    : selectedStop.buses
);



  const liveApproachSet = new Set(
    lastFetchedKey === currentSelectionKey ? data?.liveBusesAtStop || [] : []
  );

  const baseBusList = showAllRoutes ? ALL_SUSEONG_ROUTES : stopAllBuses;
  const displayedBuses = baseBusList.filter((bus) =>
    bus.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const jungangStops = SUSEONG_STOPS.filter((s) => s.zone === 'jungang');
  const liveBuses = lastFetchedKey === currentSelectionKey ? routeDetail?.liveBuses || [] : [];
  const currentSchedule = getRouteSchedule(selectedBus);

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-zinc-900 flex flex-col lg:flex-row">
      <Script
        src={`https://dapi.kakao.com/v2/maps/sdk.js?appkey=${process.env.NEXT_PUBLIC_KAKAO_MAP_KEY}&autoload=false`}
        strategy="afterInteractive"
        onLoad={() => setMapLoaded(true)}
      />

      {/* 모바일·태블릿 상단 바 */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-zinc-200 sticky top-0 z-30">
        <span className="font-semibold text-zinc-900 text-sm">수성구 버스 도착 예측</span>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs font-medium text-zinc-800"
        >
          즐겨찾기 · 학교주변 ({favorites.length})
        </button>
      </div>

      {/* 왼쪽 사이드바 */}
      <aside
        className={`${
          sidebarOpen ? 'block' : 'hidden'
        } lg:block w-full lg:w-72 shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-zinc-200 p-4 space-y-6 lg:min-h-screen`}
      >
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              즐겨찾기 ({favorites.length})
            </h2>
            <button
              onClick={toggleCurrentFavorite}
              className="text-xs px-2 py-1 rounded-md bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-medium"
            >
              {isCurrentFavorite ? '해제' : '+ 현재 저장'}
            </button>
          </div>

          {favorites.length === 0 ? (
            <p className="text-xs text-zinc-500 bg-zinc-50 p-3 rounded-lg border border-zinc-200">
              자주 타는 정류장과 버스를 선택하고 저장해 보세요.
            </p>
          ) : (
            <ul className="space-y-1.5">
              {favorites.map((fav) => {
                const isActive = fav.key === currentSelectionKey;
                return (
                  <li
                    key={fav.key}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs transition ${
                      isActive
                        ? 'bg-zinc-900 border-zinc-900 text-white'
                        : 'bg-zinc-50 border-zinc-200 text-zinc-800 hover:bg-zinc-100'
                    }`}
                  >
                    <button
                      onClick={() => applyFavorite(fav)}
                      className="flex-1 text-left truncate pr-2"
                    >
                      <div className="font-medium truncate">{fav.stopName}</div>
                      <div
                        className={`mt-0.5 font-semibold ${
                          isActive ? 'text-zinc-300' : 'text-zinc-500'
                        }`}
                      >
                        {fav.busNo}번
                      </div>
                    </button>
                    <button
                      onClick={() => removeFavorite(fav.key)}
                      title="삭제"
                      className={`px-1.5 py-0.5 text-sm ${
                        isActive ? 'text-zinc-400 hover:text-white' : 'text-zinc-400 hover:text-zinc-800'
                      }`}
                    >
                      ×
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="pt-5 border-t border-zinc-200 space-y-2.5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            대구중앙중학교 주변 정류장
          </h2>
          <div className="space-y-1">
            {jungangStops.map((stop) => {
              const isSelected = selectedStop.name === stop.name;
              return (
                <button
                  key={stop.name}
                                    onClick={() => {
                    setSelectedStop(stop);
                    setSelectedBus(stop.buses[0]);
                    setShowAllRoutes(false);
                    setSidebarOpen(false);
                    fetchBusData(stop, stop.buses[0]);
                  }}

                  className={`w-full text-left px-3 py-2 rounded-lg text-xs transition flex items-center justify-between ${
                    isSelected
                      ? 'bg-zinc-900 text-white font-semibold'
                      : 'bg-transparent text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  <span className="truncate">{stop.name}</span>
                  <span className={`text-[11px] shrink-0 ml-1 ${isSelected ? 'text-zinc-300' : 'text-zinc-400'}`}>
                    {stop.buses.length}개
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* 오른쪽 메인 화면 */}
      <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
        <div className="max-w-4xl mx-auto space-y-5">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl md:text-2xl font-bold tracking-tight text-zinc-900">
                수성구 버스 위치 및 도착 확률
              </h1>
              <p className="text-xs md:text-sm text-zinc-500 mt-0.5">
                {routeDetail?.updatedAt && !isStaleSelection
                  ? `마지막 갱신: ${routeDetail.updatedAt} (버스 노선 변경 시 자동 갱신)`
                  : '버스 노선 번호를 선택하거나 [갱신] 버튼을 눌러 조회하세요'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => fetchBusData(selectedStop, selectedBus)}
                disabled={loading}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 disabled:opacity-50 text-white transition"
              >
                {loading ? '불러오는 중...' : '갱신'}
              </button>

              <button
                onClick={toggleCurrentFavorite}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition ${
                  isCurrentFavorite
                    ? 'bg-zinc-200 text-zinc-900 border-zinc-300'
                    : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-100'
                }`}
              >
                {isCurrentFavorite ? '★ 저장됨' : '☆ 즐겨찾기'}
              </button>
            </div>
          </header>

          {errorMsg && (
            <div className="bg-white border border-red-300 text-red-600 rounded-xl px-4 py-3 text-xs">
              오류 발생: {errorMsg}
            </div>
          )}

          {/* 카카오맵 */}
          <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden border border-zinc-200 bg-white">
            <div ref={mapContainerRef} className="w-full h-full" />
            {!mapLoaded && (
              <div className="absolute inset-0 flex items-center justify-center text-sm text-zinc-400">
                지도를 불러오는 중입니다...
              </div>
            )}
            <div className="absolute bottom-3 left-3 z-20 bg-white/95 border border-zinc-200 rounded-lg px-3 py-1.5 text-xs text-zinc-700">
              {lastFetchedKey === currentSelectionKey && routeDetail ? (
                <>
                  <strong>{selectedBus}번</strong> · 배차 {routeDetail.intervalMin} · 운행 차량 {liveBuses.length}대 확인됨
                </>
              ) : (
                <>
                  선택됨: <strong>{selectedStop.name}</strong> · <strong>{selectedBus}번</strong> (배차 {currentSchedule.intervalMin})
                </>
              )}
            </div>
          </div>

          {/* 정류장 및 노선 선택 카드 */}
          <section className="bg-white border border-zinc-200 rounded-xl p-4 md:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-zinc-800">
                정류장 선택 ({filteredStops.length}곳)
              </span>

              <input
                type="text"
                value={stopQuery}
                onChange={(e) => setStopQuery(e.target.value)}
                placeholder="정류장 검색"
                className="px-3 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
              {filteredStops.map((stop) => {
                const isSelected = selectedStop.name === stop.name;
                return (
                  <button
                    key={stop.name}
                    onClick={() => {
                      setSelectedStop(stop);
                      setSelectedBus(stop.buses[0]);
                      setShowAllRoutes(false);
                    fetchBusData(stop, stop.buses[0]);}}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                      isSelected
                        ? 'bg-zinc-900 text-white font-semibold'
                        : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200/70'
                    }`}
                  >
                    {stop.name}
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-zinc-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-zinc-800">
                    {showAllRoutes
                      ? `수성구 전체 노선 (${ALL_SUSEONG_ROUTES.length}개)`
                      : `${selectedStop.name} 경유 노선 (${stopAllBuses.length}개)`}
                  </span>
                  <button
                    onClick={() => setShowAllRoutes(!showAllRoutes)}
                    className="px-2.5 py-1 rounded-md bg-zinc-100 hover:bg-zinc-200 text-xs text-zinc-600 font-medium"
                  >
                    {showAllRoutes ? '정류장 노선만' : '전체 노선 보기'}
                  </button>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="버스 번호 검색"
                  className="px-3 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900"
                />
              </div>

              <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto">
                {displayedBuses.map((bus) => {
                  const isSelected = selectedBus === bus;
                  const isApproaching = liveApproachSet.has(bus);
                  return (
                    <button
                      key={bus}
                      onClick={() => {
                        setSelectedBus(bus);
                        setShowRoutePanel(true);
                        fetchBusData(selectedStop, bus);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-zinc-900 text-white font-semibold'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200/70'
                      }`}
                    >
                      {isApproaching && (
                        <span
                          title="접근 중인 차량 있음"
                          className={`w-1.5 h-1.5 rounded-full ${
                            isSelected ? 'bg-white' : 'bg-[#0071E3]'
                          }`}
                        />
                      )}
                      <span>{bus}번</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {loading ? (
            <div className="p-8 text-center text-sm text-zinc-500 bg-white border border-zinc-200 rounded-xl">
              {selectedStop.name} · {selectedBus}번 버스 위치와 도착 확률을 불러오는 중입니다...
            </div>
          ) : !data || !routeDetail ? (
            <div className="p-8 bg-white border border-zinc-200 rounded-xl text-center space-y-3">
              <p className="text-sm text-zinc-700">
                현재 선택: <strong>{selectedStop.name}</strong> · <strong>{selectedBus}번</strong>
              </p>
              <p className="text-xs text-zinc-500">
                배차간격: {currentSchedule.intervalMin} · 운행시간: {currentSchedule.firstLastTime}
              </p>
              <button
                onClick={() => fetchBusData(selectedStop, selectedBus)}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 text-white transition"
              >
                버스 위치 · 도착 확률 조회
              </button>
            </div>
          ) : (
            <section className="space-y-4">
              {isStaleSelection && (
                <div className="bg-white border border-zinc-900 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-zinc-700">
                    정류장이 <strong>{selectedStop.name}</strong>으로 변경되었습니다. 아래에서 버스 번호를 누르거나 갱신 버튼을 눌러 조회하세요.
                  </p>
                  <button
                    onClick={() => fetchBusData(selectedStop, selectedBus)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 text-white transition"
                  >
                    지금 갱신
                  </button>
                </div>
              )}

              {/* 핵심 수치 카드 3개 */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white border border-zinc-200 rounded-xl p-4 text-center">
                  <div className="text-xs text-zinc-500">예상 도착 · 도로상태</div>
                  <div className="text-lg md:text-2xl font-bold text-zinc-900 mt-1">
                    약 {data.estimatedMin}분 후
                  </div>
                  <div className="text-xs text-zinc-500 mt-1">
                    도로: {data.result.trafficLabel}
                  </div>
                </div>

                <div className="bg-white border border-zinc-900 rounded-xl p-4 text-center">
                  <div className="text-xs text-zinc-500">제시간 내 도착 확률</div>
                  <div className="text-2xl md:text-3xl font-bold text-[#0071E3] mt-1">
                    {data.result.onTimePercent}%
                  </div>
                  <div className="text-xs text-zinc-500 mt-1">
                    두 사건의 곱 (p × q)
                  </div>
                </div>

                <div className="bg-white border border-zinc-200 rounded-xl p-4 text-center">
                  <div className="text-xs text-zinc-500">버스가 늦을 확률 (1 - p)</div>
                  <div className="text-lg md:text-2xl font-bold text-zinc-900 mt-1">
                    {data.result.delayPercent}%
                  </div>
                  <div className="text-xs text-zinc-500 mt-1">
                    +3분 내 탑승: {data.result.withinExtraPercent}%
                  </div>
                </div>
              </div>

              {/* 선택한 버스 노선도 및 버스 위치 */}
              <div className="bg-white border border-zinc-200 rounded-xl p-4 md:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-zinc-900 text-white text-xs font-semibold">
                        {routeDetail.routeNo}번 노선 정보
                      </span>
                      <span className="text-sm font-semibold text-zinc-900">
                        {routeDetail.startStop} ↔ {routeDetail.endStop}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 mt-1">
                      배차간격: <strong>{routeDetail.intervalMin}</strong> · 운행시간: <strong>{routeDetail.firstLastTime}</strong> (네이버 지도 기준)
                    </p>
                  </div>

                  <button
                    onClick={() => setShowRoutePanel(!showRoutePanel)}
                    className="px-3 py-1.5 rounded-lg bg-zinc-100 text-xs text-zinc-700 hover:bg-zinc-200"
                  >
                    {showRoutePanel ? '접기' : '펼치기'}
                  </button>
                </div>

                {routeDetail.liveBuses.length > 0 ? (
                  <div className="bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-700 flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-zinc-900">조회 시점 버스 위치:</span>
                    {routeDetail.liveBuses.map((b) => (
                      <span
                        key={b.id}
                        className="px-2 py-0.5 rounded bg-white border border-zinc-200 text-zinc-800 font-medium"
                      >
                        {b.currentStop} ({b.vhcNo}
                        {b.stopsAway !== undefined ? ` · ${b.stopsAway}정거장 전` : ''})
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-500">
                    조회 시점 기준 바로 앞 정류장에 접근 중인 차량이 없습니다.
                  </div>
                )}

                {showRoutePanel && (
                  <div className="pt-3 border-t border-zinc-200">
                    <div className="relative pl-5 space-y-2 max-h-80 overflow-y-auto pr-2">
                      <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-zinc-200" />
                      {routeDetail.stops.map((stopName, idx) => {
                        const isHere = stopName === selectedStop.name;
                        const matchedRegisteredStop = SUSEONG_STOPS.find((s) => s.name === stopName);
                        const busesAtThisStop = routeDetail.liveBuses.filter(
                          (b) => b.currentStop === stopName
                        );

                        return (
                          <div
                            key={`${stopName}_${idx}`}
                            className={`relative flex items-center justify-between rounded-lg px-2.5 py-1.5 ${
                              busesAtThisStop.length > 0 ? 'bg-zinc-100' : ''
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`w-2.5 h-2.5 rounded-full -ml-[24px] border-2 ${
                                  busesAtThisStop.length > 0
                                    ? 'bg-zinc-900 border-zinc-900 scale-125'
                                    : isHere
                                    ? 'bg-[#0071E3] border-[#0071E3] scale-125'
                                    : 'bg-white border-zinc-400'
                                }`}
                              />
                              {matchedRegisteredStop ? (
                                <button
                                  onClick={() => setSelectedStop(matchedRegisteredStop)}
                                  className={`text-xs md:text-sm text-left hover:underline ${
                                    isHere ? 'font-bold text-[#0071E3]' : 'text-zinc-800'
                                  }`}
                                >
                                  {stopName}
                                </button>
                              ) : (
                                <span className="text-xs md:text-sm text-zinc-600">{stopName}</span>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                              {busesAtThisStop.map((b) => (
                                <span
                                  key={b.id}
                                  className="text-[11px] px-2 py-0.5 rounded bg-zinc-900 text-white font-semibold"
                                >
                                  🚌 {b.vhcNo}
                                </span>
                              ))}
                              {idx === 0 && (
                                <span className="text-[11px] px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-500">
                                  북측 구간
                                </span>
                              )}
                              {idx === routeDetail.stops.length - 1 && (
                                <span className="text-[11px] px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-500">
                                  남측 구간
                                </span>
                              )}
                              {isHere && (
                                <span className="text-[11px] px-2 py-0.5 rounded bg-zinc-200 text-zinc-900 font-semibold">
                                  내 정류장
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* 중2 수학 확률 풀이 과정 */}
              <div className="bg-white border border-zinc-200 rounded-xl p-4 md:p-5 space-y-3">
                <div>
                  <h2 className="text-sm md:text-base font-bold text-zinc-900">
                    중학교 2학년 수학 확률 풀이 과정 ({routeDetail.routeNo}번)
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    각 확률 공식이 만들어진 과정(식 도출 과정)과 실제 대입 계산 결과입니다.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-3">
                  {data.result.steps.map((step, idx) => {
                    const formulaHtml = katex.renderToString(step.formula, {
                      throwOnError: false,
                      displayMode: true,
                    });
                    const subHtml = katex.renderToString(step.substitution, {
                      throwOnError: false,
                      displayMode: true,
                    });
                    return (
                      <div key={idx} className="bg-zinc-50 border border-zinc-200 rounded-lg p-3.5 space-y-2">
                        <div>
                          <div className="text-xs font-medium text-zinc-500">{step.concept}</div>
                          <div className="text-sm font-bold text-zinc-900 mt-0.5">{step.title}</div>
                        </div>

                        <div className="bg-white border border-zinc-200 rounded-md p-2.5 text-xs text-zinc-700 leading-relaxed">
                          <span className="font-semibold text-zinc-900">식 도출 과정: </span>
                          {step.derivation}
                        </div>

                        <div className="py-1.5 px-2 bg-white border border-zinc-200 rounded text-xs md:text-sm text-zinc-900 overflow-x-auto space-y-1">
                          <div dangerouslySetInnerHTML={{ __html: formulaHtml }} />
                          <div className="text-[#0071E3]" dangerouslySetInnerHTML={{ __html: subHtml }} />
                        </div>

                        <p className="text-xs text-zinc-600">{step.resultText}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}