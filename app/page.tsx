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
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify
