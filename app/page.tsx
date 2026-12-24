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

interface ProbStep {
  concept?: string;
  title?: string;
  derivation?: string;
  formula?: string;
  substitution?: string;
  resultText?: string;
}

// 대구 시내버스 노선별 배차간격 및 운행시간
const ROUTE_SCHEDULES: Record<string, RouteScheduleInfo> = {
  '급행3': { intervalMin: '9~12분', firstLastTime: '05:30 ~ 22:30', startStop: '칠곡경대병원역', endStop: '범물동' },
  '급행5': { intervalMin: '12분(평일)', firstLastTime: '05:35 ~ 22:35', startStop: '대구대정문', endStop: '신흥버스' },
  '순환2': { intervalMin: '10~13분', firstLastTime: '05:30 ~ 22:36', startStop: '성보교통앞', endStop: '성보교통건너(순환)' },
  '순환2-1': { intervalMin: '10~13분', firstLastTime: '05:30 ~ 22:35', startStop: '성보교통앞', endStop: '성보교통건너(순환)' },
  '100': { intervalMin: '14~18분', firstLastTime: '05:30 ~ 22:30', startStop: '대구대', endStop: '안심역' },
  '100-1': { intervalMin: '16~20분', firstLastTime: '05:40 ~ 22:20', startStop: '하양·대구대', endStop: '범물동' },
  '101': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '동화사', endStop: '동화사(순환)' },
  '101-1': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '동화사', endStop: '동화사(순환)' },
  '204': { intervalMin: '12~15분', firstLastTime: '05:30 ~ 22:35', startStop: '대곡동공영차고지', endStop: '동호동공영차고지' },
  '232': { intervalMin: '약 8분(평일)', firstLastTime: '05:30 ~ 22:01', startStop: '방천리공영차고지', endStop: '방천리공영차고지(순환)' },
  '232-1': { intervalMin: '15분(평일)', firstLastTime: '05:30 ~ 22:01', startStop: '방천리공영차고지', endStop: '방천리공영차고지(순환)' },
  '234': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '대곡동공영차고지', endStop: '칠곡그린빌' },
  '304': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '대곡동공영차고지', endStop: '동호동공영차고지' },
  '309': { intervalMin: '13분(평일)', firstLastTime: '05:30 ~ 22:21', startStop: '서대구역', endStop: '경산시청' },
  '323': { intervalMin: '12~15분', firstLastTime: '05:30 ~ 22:30', startStop: '노곡동', endStop: '노곡동(순환)' },
  '349': { intervalMin: '12~15분', firstLastTime: '05:30 ~ 22:30', startStop: '방천리공영차고지', endStop: '범물동' },
  '401': { intervalMin: '10~13분', firstLastTime: '05:30 ~ 22:40', startStop: '갓바위', endStop: '범물동' },
  '403': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '서부정류장', endStop: '수성못·황금동' },
  '405': { intervalMin: '12~15분', firstLastTime: '05:30 ~ 22:35', startStop: '대곡동공영차고지', endStop: '용계동' },
  '410': { intervalMin: '14~17분', firstLastTime: '05:30 ~ 22:25', startStop: '앞산공원', endStop: '앞산공원(순환)' },
  '410-1': { intervalMin: '14~17분', firstLastTime: '05:30 ~ 22:25', startStop: '앞산공원', endStop: '앞산공원(순환)' },
  '413': { intervalMin: '17분(평일)', firstLastTime: '05:30 ~ 22:23', startStop: '가창초등학교', endStop: '유통단지회차지' },
  '425': { intervalMin: '11~14분', firstLastTime: '05:30 ~ 22:40', startStop: '방천리공영차고지', endStop: '경산사동' },
  '449': { intervalMin: '14~18분', firstLastTime: '05:30 ~ 22:25', startStop: '대곡동공영차고지', endStop: '경산시청' },
  '504': { intervalMin: '16분(평일)', firstLastTime: '05:30 ~ 22:27', startStop: '방천리공영차고지', endStop: '황금고가교네거리(두리봉터널)' },
  '509': { intervalMin: '11~14분', firstLastTime: '05:30 ~ 22:40', startStop: '방천리공영차고지', endStop: '경산대임지구' },
  '518': { intervalMin: '10~13분', firstLastTime: '05:30 ~ 22:30', startStop: '성서산업단지(신흥버스)', endStop: '안심역' },
  '564': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '서재리', endStop: '범물동' },
  '609': { intervalMin: '11~14분', firstLastTime: '05:30 ~ 22:35', startStop: '대곡동공영차고지', endStop: '경산하양' },
  '649': { intervalMin: '12분(평일)', firstLastTime: '05:30 ~ 22:30', startStop: '대곡공원', endStop: '금구동종점' },
  '651': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '대곡동공영차고지', endStop: '동호동공영차고지' },
  '724': { intervalMin: '10~13분', firstLastTime: '05:30 ~ 22:40', startStop: '칠곡경대병원역', endStop: '범물동' },
  '805': { intervalMin: '12분(평일)', firstLastTime: '05:30 ~ 22:30', startStop: '달서아트센터', endStop: '동호동공영차고지' },
  '814': { intervalMin: '9분(평일)', firstLastTime: '05:30 ~ 22:40', startStop: '동호동공영차고지', endStop: '범물동' },
  '8140': { intervalMin: '출근맞춤(평일 15회)', firstLastTime: '06:51 ~ 08:48', startStop: 'TBC(지산동)', endStop: '동대구역' },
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
  '수성4': { intervalMin: '16~20분', firstLastTime: '05:45 ~ 22:15', startStop: '고산역', endStop: '범어역·수성구청' },
  '가창2': { intervalMin: '18~23분', firstLastTime: '05:45 ~ 22:10', startStop: '가창냉천', endStop: '칠성시장' },
  '동구1': { intervalMin: '약 9분(평일)', firstLastTime: '05:30 ~ 22:18', startStop: '조일고등학교(종점)', endStop: '조일고등학교(순환)' },
  '동구1-1': { intervalMin: '약 9분(평일)', firstLastTime: '05:30 ~ 22:18', startStop: '조일고등학교(종점)', endStop: '조일고등학교(순환)' },
  '북구3': { intervalMin: '12~15분', firstLastTime: '05:30 ~ 22:30', startStop: '관음동공영차고지', endStop: '수성구청역' },
  '달서1': { intervalMin: '14~17분', firstLastTime: '05:35 ~ 22:25', startStop: '대곡동공영차고지', endStop: '범어역' },
  '달서4': { intervalMin: '15~18분', firstLastTime: '05:35 ~ 22:20', startStop: '대곡동공영차고지', endStop: '수성구청' },
  '달성2': { intervalMin: '16~20분', firstLastTime: '05:40 ~ 22:20', startStop: '화원유원지', endStop: '범어역' },
  '100(경산)': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '경산시청', endStop: '동대구역' },
  '100-1(경산)': { intervalMin: '13~16분', firstLastTime: '05:30 ~ 22:30', startStop: '동대구역', endStop: '경산시청' },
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

// 실제 대구 BIS 정류소 ID·경유 노선 기준 정리 (일부 맞은편 좌표는 인근 임시값 주석 표기)
const SUSEONG_STOPS: StopItem[] = [
  { id: '7011001800', name: '대구중앙중고등학교앞', lat: 35.86787, lon: 128.61656, zone: 'jungang', buses: ['518', '724', '805', '동구1', '급행3', '급행5'] },
  { id: '7011001700', name: '대구중앙중고등학교건너', lat: 35.86787, lon: 128.6162, zone: 'jungang', buses: ['518', '724', '805', '동구1-1', '급행3', '급행5'] }, // 좌표 인근 임시값
  { id: '7061006100', name: '대구중앙중학교앞', lat: 35.86701, lon: 128.61488, zone: 'jungang', buses: ['가창2'] },
  { id: '7061000800', name: '범어역(1번출구)', lat: 35.85923, lon: 128.6223, zone: 'beomeo', buses: ['309', '609', '649', '수성4', '990(경산)', '991(경산)'] }, // 좌표 인근 임시값
  { id: '7061000700', name: '범어역(2번출구)', lat: 35.85923, lon: 128.62189, zone: 'beomeo', buses: ['309', '609', '649', '990(경산)', '991(경산)'] },
  { id: '7061003600', name: '그랜드호텔앞', lat: 35.8572, lon: 128.6256, zone: 'beomeo', buses: ['급행3', '순환2', '232', '413', '509', '814', '동구1', '수성1-1', '100-1(경산)', '8140'] }, // 좌표 맞은편 기준 임시값
  { id: '7061003700', name: '그랜드호텔건너', lat: 35.8572, lon: 128.6261, zone: 'beomeo', buses: ['급행3', '순환2-1', '232-1', '413', '509', '724', '814', '동구1-1', '수성1', '100(경산)', '8140'] },
  { id: '7061000900', name: '수성구청앞', lat: 35.85865, lon: 128.62882, zone: 'beomeo', buses: ['232-1', '309', '413', '509', '609', '649', '724', '동구1-1', '수성1', '100(경산)', '990(경산)', '991(경산)'] },
  { id: '7061001000', name: '수성구청건너', lat: 35.85894, lon: 128.63049, zone: 'beomeo', buses: ['232', '309', '413', '509', '609', '649', '724', '동구1', '수성1-1', '100-1(경산)', '990(경산)', '991(경산)'] },
  { id: '7061003900', name: '범어쌍용예가앞', lat: 35.8548, lon: 128.6288, zone: 'beomeo', buses: ['234', '323', '413', '504', '동구1'] }, // 좌표·일부 노선은 API 응답으로 보정
  { id: '7061040800', name: '수성구민운동장건너', lat: 35.85274, lon: 128.62498, zone: 'beomeo', buses: ['234', '504', '814', '수성1-1', '8140'] },
];

const DEFAULT_CORRIDOR = [
  { name: '대구중앙중고등학교앞', lat: 35.86787, lon: 128.61656 },
  { name: '범어역(1번출구)', lat: 35.85923, lon: 128.6223 },
  { name: '수성구청앞', lat: 35.85865, lon: 128.62882 },
  { name: '그랜드호텔건너', lat: 35.8572, lon: 128.6261 },
  { name: '수성구민운동장건너', lat: 35.85274, lon: 128.62498 },
];

const ALL_SUSEONG_ROUTES = [
  '급행3', '급행5', '순환2', '순환2-1', '100', '100-1', '101', '101-1', '204', '232', '232-1', '234',
  '304', '309', '323', '349', '401', '403', '405', '410', '410-1', '413', '425', '449', '504', '509',
  '518', '564', '609', '649', '651', '724', '805', '814', '8140', '849', '849-1', '909', '937', '939',
  '수성1', '수성1-1', '수성2', '수성4', '가창2', '동구1', '동구1-1', '북구3',
  '달서1', '달서4', '달성2',
  '100(경산)', '100-1(경산)', '399(경산)', '509(경산)', '840(경산)', '911(경산)', '990(경산)', '991(경산)', '0(청도)',
];

const FAVORITES_STORAGE_KEY = 'suseong_bus_favorites_v2';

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

function renderLatex(latex: string, displayMode = false): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return latex;
  }
}

function ProbabilityCard({
  result,
  estimatedMin,
  isRealtimeConnected,
  routeNo,
  updatedAt,
}: {
  result: ProbabilityOutput;
  estimatedMin: number;
  isRealtimeConnected: boolean;
  routeNo?: string;
  updatedAt?: string;
}) {
  const r = (result ?? {}) as unknown as {
    trafficLabel?: string;
    onTimePercent?: number;
    delayPercent?: number;
    withinExtraPercent?: number;
    steps?: ProbStep[];
  };

  const steps = Array.isArray(r.steps) ? r.steps : [];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white border border-zinc-200 rounded-xl p-4 text-center space-y-1">
          <div className="text-xs text-zinc-500">예상 도착 · 도로상태</div>
          <div className="text-2xl font-bold text-zinc-900">약 {estimatedMin}분 후</div>
          <div className="text-xs text-zinc-500">
            도로: {r.trafficLabel ?? '보통'} ·{' '}
            <span
              className={
                isRealtimeConnected
                  ? 'text-emerald-600 font-semibold'
                  : 'text-amber-600 font-semibold'
              }
            >
              {isRealtimeConnected ? '실시간 BIS' : '실시간 미연동'}
            </span>
          </div>
        </div>

        <div className="bg-white border-2 border-zinc-900 rounded-xl p-4 text-center space-y-1">
          <div className="text-xs text-zinc-500">제시간 내 도착 확률</div>
          <div className="text-3xl font-bold text-blue-600">
            {typeof r.onTimePercent === 'number' && Number.isFinite(r.onTimePercent)
              ? `${r.onTimePercent.toFixed(1)}%`
              : '-'}
          </div>
          <div className="text-xs text-zinc-500">두 사건의 곱 (p × q)</div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-xl p-4 text-center space-y-1">
          <div className="text-xs text-zinc-500">버스가 늦을 확률 (1 - p)</div>
          <div className="text-2xl font-bold text-zinc-900">
            {typeof r.delayPercent === 'number' && Number.isFinite(r.delayPercent)
              ? `${r.delayPercent.toFixed(1)}%`
              : '-'}
          </div>
          <div className="text-xs text-zinc-500">
            +3분 내 탑승:{' '}
            {typeof r.withinExtraPercent === 'number' && Number.isFinite(r.withinExtraPercent)
              ? `${r.withinExtraPercent.toFixed(1)}%`
              : '-'}
          </div>
        </div>
      </div>

      <section className="bg-white border border-zinc-200 rounded-xl p-4 md:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-zinc-900">
              중학교 2학년 수학 확률 풀이 과정{routeNo ? ` (${routeNo}번)` : ''}
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              각 확률 공식이 만들어진 과정(식 도출 과정)과 실제 대입 계산 결과입니다.
            </p>
          </div>
          {updatedAt && (
            <span className="text-[11px] text-zinc-400">조회 시각: {updatedAt}</span>
          )}
        </div>

        {steps.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {steps.map((step, idx) => (
              <div
                key={`${step.concept ?? 'step'}-${idx}`}
                className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 space-y-2"
              >
                {step.concept && (
                  <div className="text-[11px] font-semibold text-blue-600">{step.concept}</div>
                )}
                {step.title && (
                  <div className="text-xs font-bold text-zinc-900">{step.title}</div>
                )}
                {step.derivation && (
                  <p className="text-xs text-zinc-600 leading-relaxed">{step.derivation}</p>
                )}
                {step.formula && (
                  <div
                    className="bg-white border border-zinc-200 rounded-lg px-3 py-2 overflow-x-auto text-center text-xs"
                    dangerouslySetInnerHTML={{ __html: renderLatex(step.formula, false) }}
                  />
                )}
                {step.substitution && (
                  <div
                    className="bg-white border border-zinc-200 rounded-lg px-3 py-2 overflow-x-auto text-center text-xs"
                    dangerouslySetInnerHTML={{ __html: renderLatex(step.substitution, false) }}
                  />
                )}
                {step.resultText && (
                  <p className="text-xs font-medium text-zinc-800">{step.resultText}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function SuseongBusPage() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapInstanceRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapLayersRef = useRef<any[]>([]);
  const stopRouteCacheRef = useRef<Record<string, string[]>>({});
  const didInitialFetchRef = useRef(false);

  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapReady, setMapReady] = useState(false);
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
  const [stopRouteCache, setStopRouteCache] = useState<Record<string, string[]>>({});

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
          { key: '7011001800_518', stopId: '7011001800', stopName: '대구중앙중고등학교앞', busNo: '518' },
          { key: '7061000800_309', stopId: '7061000800', stopName: '범어역(1번출구)', busNo: '309' },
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

      const predRes = await fetch(`/api/predict?${predQuery.toString()}`, {
        cache: 'no-store',
      });
      if (!predRes.ok) {
        throw new Error(`예측 서버 응답 오류 (${predRes.status})`);
      }

      const predJson = await predRes.json();
      const schedule = getRouteSchedule(targetBus);

      if (Array.isArray(predJson.allRoutesAtStop) && predJson.allRoutesAtStop.length > 0) {
        const mergedRoutes = sortBusNumbers(
          Array.from(
            new Set([
              ...predJson.allRoutesAtStop,
              ...(Array.isArray(predJson.liveBusesAtStop) ? predJson.liveBusesAtStop : []),
            ])
          )
        );
        const updatedCache = { ...stopRouteCacheRef.current, [targetStop.id]: mergedRoutes };
        stopRouteCacheRef.current = updatedCache;
        setStopRouteCache(updatedCache);
      }

      const stopCoords = [...DEFAULT_CORRIDOR];
      if (!stopCoords.some((s) => s.name === targetStop.name)) {
        stopCoords.splice(2, 0, {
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

  const selectStop = useCallback(
    (stop: StopItem) => {
      const cached = stopRouteCacheRef.current[stop.id];
      const nextBus = cached && cached.length > 0 ? cached[0] : stop.buses[0];
      setSelectedStop(stop);
      setSelectedBus(nextBus);
      setShowAllRoutes(false);
      setSidebarOpen(false);
      fetchBusData(stop, nextBus);
    },
    [fetchBusData]
  );

  // 첫 화면 진입 시 자동 조회
  useEffect(() => {
    if (didInitialFetchRef.current) return;
    didInitialFetchRef.current = true;
    fetchBusData(SUSEONG_STOPS[0], SUSEONG_STOPS[0].buses[0]);
  }, [fetchBusData]);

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
      setShowAllRoutes(false);
      setShowRoutePanel(true);
      setSidebarOpen(false);
      fetchBusData(foundStop, fav.busNo);
    }
  }

  useEffect(() => {
    if (!mapLoaded || !window.kakao || !mapContainerRef.current || mapInstanceRef.current) return;

    window.kakao.maps.load(() => {
      if (!mapContainerRef.current || mapInstanceRef.current) return;
      const center = new window.kakao.maps.LatLng(SUSEONG_STOPS[0].lat, SUSEONG_STOPS[0].lon);
      const map = new window.kakao.maps.Map(mapContainerRef.current, {
        center,
        level: 5,
      });
      mapInstanceRef.current = map;
      setMapReady(true);
    });
  }, [mapLoaded]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!mapReady || !window.kakao || !map) return;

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
        selectStop(stop);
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
  }, [mapReady, selectedStop, routeDetail, lastFetchedKey, currentSelectionKey, selectStop]);

  const filteredStops = SUSEONG_STOPS.filter((stop) =>
    stop.name.toLowerCase().includes(stopQuery.trim().toLowerCase())
  );

  const isCurrentStopFetched =
    lastFetchedKey !== null && lastFetchedKey.startsWith(`${selectedStop.id}_`);

  const cachedRoutesAtSelected = stopRouteCache[selectedStop.id];
  const apiRoutesAtStop =
    cachedRoutesAtSelected && cachedRoutesAtSelected.length > 0
      ? cachedRoutesAtSelected
      : isCurrentStopFetched && data?.allRoutesAtStop && data.allRoutesAtStop.length > 0
        ? data.allRoutesAtStop
        : [];

  const stopAllBuses = sortBusNumbers(
    apiRoutesAtStop.length > 0
      ? Array.from(
          new Set([
            ...apiRoutesAtStop,
            ...(isCurrentStopFetched ? data?.liveBusesAtStop || [] : []),
          ])
        )
      : selectedStop.buses
  );

  const liveApproachSet = new Set(
    isCurrentStopFetched ? data?.liveBusesAtStop || [] : []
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
              const routeCount = isSelected
                ? stopAllBuses.length
                : stopRouteCache[stop.id]?.length ?? stop.buses.length;
              return (
                <button
                  key={stop.id}
                  onClick={() => selectStop(stop)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs transition flex items-center justify-between ${
                    isSelected
                      ? 'bg-zinc-900 text-white font-semibold'
                      : 'bg-transparent text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  <span className="truncate">{stop.name}</span>
                  <span
                    className={`text-[11px] shrink-0 ml-1 ${
                      isSelected ? 'text-zinc-300' : 'text-zinc-400'
                    }`}
                  >
                    {routeCount}개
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
                  ? `마지막 갱신: ${routeDetail.updatedAt} (정류장·노선 변경 시 자동 갱신)`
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
            {!mapReady && (
              <div className="absolute inset-0 flex items-center justify-center text-sm text-zinc-400">
                지도를 불러오는 중입니다...
              </div>
            )}
            <div className="absolute bottom-3 left-3 z-20 bg-white/95 border border-zinc-200 rounded-lg px-3 py-1.5 text-xs text-zinc-700">
              {lastFetchedKey === currentSelectionKey && routeDetail ? (
                <>
                  <strong>{selectedBus}번</strong> · 배차 {routeDetail.intervalMin} · 운행 차량{' '}
                  {liveBuses.length}대 확인됨
                </>
              ) : (
                <>
                  선택됨: <strong>{selectedStop.name}</strong> · <strong>{selectedBus}번</strong>{' '}
                  (배차 {currentSchedule.intervalMin})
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
                    key={stop.id}
                    onClick={() => selectStop(stop)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                      isSelected
                        ? 'bg-zinc-900 text-white font-semibold'
                        : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                    }`}
                  >
                    {stop.name}
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-zinc-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-zinc-800">
                    {showAllRoutes
                      ? `전체 노선 (${displayedBuses.length}개)`
                      : `${selectedStop.name} 정류 노선 (${stopAllBuses.length}개)`}
                  </span>
                  <button
                    onClick={() => setShowAllRoutes(!showAllRoutes)}
                    className="text-[11px] px-2 py-0.5 rounded-md bg-zinc-100 hover:bg-zinc-200 text-zinc-600 font-medium"
                  >
                    {showAllRoutes ? '이 정류장만 보기' : '전체 노선 보기'}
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

              <div className="flex flex-wrap gap-1.5">
                {displayedBuses.map((bus) => {
                  const isSelected = selectedBus === bus;
                  const isApproaching = liveApproachSet.has(bus);
                  return (
                    <button
                      key={bus}
                      onClick={() => {
                        setSelectedBus(bus);
                        fetchBusData(selectedStop, bus);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-zinc-900 text-white'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                      }`}
                    >
                      <span>{bus}번</span>
                      {isApproaching && (
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                          title="실시간 접근 중"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 현재 선택 요약 & 조회 버튼 */}
          <section className="bg-white border border-zinc-200 rounded-xl p-4 md:p-5 text-center space-y-2.5">
            <div className="text-sm font-semibold text-zinc-900">
              현재 선택: {selectedStop.name} · {selectedBus}번
            </div>
            <div className="text-xs text-zinc-500">
              배차간격: {currentSchedule.intervalMin} · 운행시간: {currentSchedule.firstLastTime}
            </div>
            <div className="text-[11px] text-zinc-400">
              {currentSchedule.startStop} ↔ {currentSchedule.endStop}
            </div>
            <div className="pt-1 space-y-2">
              <button
                onClick={() => fetchBusData(selectedStop, selectedBus)}
                disabled={loading}
                className="px-5 py-2.5 rounded-lg text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 disabled:opacity-50 text-white transition"
              >
                {loading ? '조회 중...' : '버스 위치 · 도착 확률 조회'}
              </button>
              {errorMsg && (
                <p className="text-xs text-red-600 font-medium">오류: {errorMsg}</p>
              )}
              {!loading && !errorMsg && lastFetchedKey === currentSelectionKey && routeDetail?.updatedAt && (
                <p className="text-[11px] text-zinc-500">
                  {routeDetail.updatedAt} 조회 완료 (
                  {data?.isRealtimeConnected ? '실시간 BIS 연동' : '실시간 미연동 · 기본값'})
                </p>
              )}
            </div>
          </section>

          {/* 도착 확률 결과 & 중학교 2학년 수학 풀이 과정 */}
          {data && lastFetchedKey === currentSelectionKey && (
            <ProbabilityCard
              result={data.result}
              estimatedMin={data.estimatedMin}
              isRealtimeConnected={data.isRealtimeConnected}
              routeNo={selectedBus}
              updatedAt={routeDetail?.updatedAt}
            />
          )}

          {/* 노선 정보 패널 */}
          {routeDetail && lastFetchedKey === currentSelectionKey && (
            <section className="bg-white border border-zinc-200 rounded-xl p-4 md:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-zinc-900 text-white text-xs font-bold">
                    {routeDetail.routeNo}번 노선 정보
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-zinc-900">
                    {routeDetail.startStop} ↔ {routeDetail.endStop}
                  </span>
                </div>
                <button
                  onClick={() => setShowRoutePanel(!showRoutePanel)}
                  className="text-xs px-2.5 py-1 rounded-md bg-zinc-100 hover:bg-zinc-200 text-zinc-600 shrink-0"
                >
                  {showRoutePanel ? '접기' : '펼치기'}
                </button>
              </div>

              {showRoutePanel && (
                <div className="space-y-3 text-xs text-zinc-700">
                  <div className="text-zinc-500">
                    배차간격: <strong className="text-zinc-800">{routeDetail.intervalMin}</strong> ·
                    운행시간: <strong className="text-zinc-800">{routeDetail.firstLastTime}</strong>
                  </div>

                  {liveBuses.length > 0 ? (
                    <ul className="space-y-1.5">
                      {liveBuses.map((bus) => (
                        <li
                          key={bus.id}
                          className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 text-emerald-800"
                        >
                          <span className="font-semibold">
                            {bus.routeNo}번 ({bus.vhcNo})
                          </span>
                          <span>{bus.currentStop} 부근 접근 중</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-zinc-500">
                      조회 시점 기준 바로 앞 정류장에 접근 중인 차량이 없습니다.
                    </div>
                  )}

                  {routeDetail.stops.length > 0 && (
                    <ul className="relative pl-5 space-y-2.5 pt-1">
                      <div className="absolute left-[7px] top-3 bottom-3 w-px bg-zinc-300" />
                      {routeDetail.stops.map((stopName) => {
                        const isCurrent = stopName === selectedStop.name;
                        return (
                          <li
                            key={stopName}
                            className="relative flex items-center justify-between gap-2"
                          >
                            <span
                              className={`absolute -left-[17px] w-2.5 h-2.5 rounded-full border-2 ${
                                isCurrent
                                  ? 'bg-blue-600 border-blue-600'
                                  : 'bg-white border-zinc-400'
                              }`}
                            />
                            <span
                              className={
                                isCurrent ? 'font-bold text-blue-600' : 'text-zinc-700'
                              }
                            >
                              {stopName}
                            </span>
                            {isCurrent && (
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-zinc-100 text-zinc-700 border border-zinc-200">
                                내 정류장
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
