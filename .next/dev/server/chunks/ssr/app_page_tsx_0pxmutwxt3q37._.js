module.exports=["[project]/app/page.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SuseongBusPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/script.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$katex$2f$dist$2f$katex$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/katex/dist/katex.mjs [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
// 네이버 지도 기준 대구 시내버스 노선별 고유 배차간격 및 운행시간
const ROUTE_SCHEDULES = {
    '급행3': {
        intervalMin: '9~12분',
        firstLastTime: '05:30 ~ 22:30',
        startStop: '칠곡경대병원역',
        endStop: '범물동'
    },
    '순환2': {
        intervalMin: '10~13분',
        firstLastTime: '05:30 ~ 22:35',
        startStop: '반야월역',
        endStop: '반야월역(순환)'
    },
    '순환2-1': {
        intervalMin: '10~13분',
        firstLastTime: '05:30 ~ 22:35',
        startStop: '반야월역',
        endStop: '반야월역(순환)'
    },
    '100': {
        intervalMin: '14~18분',
        firstLastTime: '05:30 ~ 22:30',
        startStop: '대구대',
        endStop: '안심역'
    },
    '100-1': {
        intervalMin: '16~20분',
        firstLastTime: '05:40 ~ 22:20',
        startStop: '하양·대구대',
        endStop: '범물동'
    },
    '101': {
        intervalMin: '13~16분',
        firstLastTime: '05:30 ~ 22:30',
        startStop: '동화사',
        endStop: '동화사(순환)'
    },
    '101-1': {
        intervalMin: '13~16분',
        firstLastTime: '05:30 ~ 22:30',
        startStop: '동화사',
        endStop: '동화사(순환)'
    },
    '204': {
        intervalMin: '12~15분',
        firstLastTime: '05:30 ~ 22:35',
        startStop: '대곡동공영차고지',
        endStop: '동호동공영차고지'
    },
    '234': {
        intervalMin: '13~16분',
        firstLastTime: '05:30 ~ 22:30',
        startStop: '대곡동공영차고지',
        endStop: '칠곡그린빌'
    },
    '304': {
        intervalMin: '13~16분',
        firstLastTime: '05:30 ~ 22:30',
        startStop: '대곡동공영차고지',
        endStop: '동호동공영차고지'
    },
    '309': {
        intervalMin: '11~14분',
        firstLastTime: '05:30 ~ 22:35',
        startStop: '방천리공영차고지',
        endStop: '경산시청'
    },
    '323': {
        intervalMin: '12~15분',
        firstLastTime: '05:30 ~ 22:30',
        startStop: '노곡동',
        endStop: '노곡동(순환)'
    },
    '349': {
        intervalMin: '12~15분',
        firstLastTime: '05:30 ~ 22:30',
        startStop: '방천리공영차고지',
        endStop: '범물동'
    },
    '401': {
        intervalMin: '10~13분',
        firstLastTime: '05:30 ~ 22:40',
        startStop: '갓바위',
        endStop: '범물동'
    },
    '403': {
        intervalMin: '13~16분',
        firstLastTime: '05:30 ~ 22:30',
        startStop: '서부정류장',
        endStop: '수성못·황금동'
    },
    '405': {
        intervalMin: '12~15분',
        firstLastTime: '05:30 ~ 22:35',
        startStop: '대곡동공영차고지',
        endStop: '용계동'
    },
    '410': {
        intervalMin: '14~17분',
        firstLastTime: '05:30 ~ 22:25',
        startStop: '앞산공원',
        endStop: '앞산공원(순환)'
    },
    '410-1': {
        intervalMin: '14~17분',
        firstLastTime: '05:30 ~ 22:25',
        startStop: '앞산공원',
        endStop: '앞산공원(순환)'
    },
    '413': {
        intervalMin: '11~14분',
        firstLastTime: '05:30 ~ 22:35',
        startStop: '대곡동공영차고지',
        endStop: '이시아폴리스'
    },
    '425': {
        intervalMin: '11~14분',
        firstLastTime: '05:30 ~ 22:40',
        startStop: '방천리공영차고지',
        endStop: '경산사동'
    },
    '449': {
        intervalMin: '14~18분',
        firstLastTime: '05:30 ~ 22:25',
        startStop: '대곡동공영차고지',
        endStop: '경산시청'
    },
    '509': {
        intervalMin: '11~14분',
        firstLastTime: '05:30 ~ 22:40',
        startStop: '방천리공영차고지',
        endStop: '경산대임지구'
    },
    '518': {
        intervalMin: '10~13분',
        firstLastTime: '05:30 ~ 22:40',
        startStop: '성서공단',
        endStop: '안심역'
    },
    '564': {
        intervalMin: '13~16분',
        firstLastTime: '05:30 ~ 22:30',
        startStop: '서재리',
        endStop: '범물동'
    },
    '609': {
        intervalMin: '11~14분',
        firstLastTime: '05:30 ~ 22:35',
        startStop: '대곡동공영차고지',
        endStop: '경산하양'
    },
    '649': {
        intervalMin: '11~14분',
        firstLastTime: '05:30 ~ 22:35',
        startStop: '대곡동공영차고지',
        endStop: '방촌역'
    },
    '651': {
        intervalMin: '13~16분',
        firstLastTime: '05:30 ~ 22:30',
        startStop: '대곡동공영차고지',
        endStop: '동호동공영차고지'
    },
    '724': {
        intervalMin: '10~13분',
        firstLastTime: '05:30 ~ 22:40',
        startStop: '칠곡경대병원역',
        endStop: '범물동'
    },
    '805': {
        intervalMin: '12~15분',
        firstLastTime: '05:30 ~ 22:35',
        startStop: '칠곡그린빌',
        endStop: '동호동공영차고지'
    },
    '814': {
        intervalMin: '10~13분',
        firstLastTime: '05:30 ~ 22:40',
        startStop: '동호동공영차고지',
        endStop: '범물동'
    },
    '840': {
        intervalMin: '11~14분',
        firstLastTime: '05:30 ~ 22:35',
        startStop: '동호동공영차고지',
        endStop: '경산영남대'
    },
    '849': {
        intervalMin: '15~19분',
        firstLastTime: '05:30 ~ 22:20',
        startStop: '동호동공영차고지',
        endStop: '동호동(순환)'
    },
    '849-1': {
        intervalMin: '15~19분',
        firstLastTime: '05:30 ~ 22:20',
        startStop: '동호동공영차고지',
        endStop: '동호동(순환)'
    },
    '909': {
        intervalMin: '13~16분',
        firstLastTime: '05:30 ~ 22:30',
        startStop: '경산시청',
        endStop: '동호동공영차고지'
    },
    '937': {
        intervalMin: '10~13분',
        firstLastTime: '05:30 ~ 22:40',
        startStop: '칠곡그린빌',
        endStop: '경산백천동'
    },
    '939': {
        intervalMin: '14~18분',
        firstLastTime: '05:30 ~ 22:25',
        startStop: '경산청구타운',
        endStop: '동호동공영차고지'
    },
    '990': {
        intervalMin: '11~14분',
        firstLastTime: '05:30 ~ 22:35',
        startStop: '경산진량',
        endStop: '반월당역'
    },
    '991': {
        intervalMin: '12~15분',
        firstLastTime: '05:30 ~ 22:30',
        startStop: '경산자인',
        endStop: '반월당역'
    },
    '수성1': {
        intervalMin: '14~17분',
        firstLastTime: '05:40 ~ 22:25',
        startStop: '범물동',
        endStop: '범어역·수성구청'
    },
    '수성1-1': {
        intervalMin: '14~17분',
        firstLastTime: '05:40 ~ 22:25',
        startStop: '범물동',
        endStop: '범어역·수성구청'
    },
    '수성2': {
        intervalMin: '15~18분',
        firstLastTime: '05:40 ~ 22:20',
        startStop: '범물동',
        endStop: '만촌동·효목동'
    },
    '수성3': {
        intervalMin: '13~16분',
        firstLastTime: '05:40 ~ 22:25',
        startStop: '범물동',
        endStop: '신천역·동대구역'
    },
    '수성3-1': {
        intervalMin: '13~16분',
        firstLastTime: '05:40 ~ 22:25',
        startStop: '범물동',
        endStop: '신천역·동대구역'
    },
    '수성4': {
        intervalMin: '16~20분',
        firstLastTime: '05:45 ~ 22:15',
        startStop: '고산역',
        endStop: '범어역·수성구청'
    },
    '가창2': {
        intervalMin: '18~23분',
        firstLastTime: '05:45 ~ 22:10',
        startStop: '가창냉천',
        endStop: '칠성시장'
    },
    '동구1': {
        intervalMin: '14~17분',
        firstLastTime: '05:35 ~ 22:25',
        startStop: '동호동공영차고지',
        endStop: '범어네거리'
    },
    '동구1-1': {
        intervalMin: '14~17분',
        firstLastTime: '05:35 ~ 22:25',
        startStop: '동호동공영차고지',
        endStop: '범어네거리'
    },
    '북구3': {
        intervalMin: '12~15분',
        firstLastTime: '05:30 ~ 22:30',
        startStop: '관음동공영차고지',
        endStop: '수성구청역'
    },
    '달서1': {
        intervalMin: '14~17분',
        firstLastTime: '05:35 ~ 22:25',
        startStop: '대곡동공영차고지',
        endStop: '범어역'
    },
    '달서4': {
        intervalMin: '15~18분',
        firstLastTime: '05:35 ~ 22:20',
        startStop: '대곡동공영차고지',
        endStop: '수성구청'
    },
    '달성2': {
        intervalMin: '16~20분',
        firstLastTime: '05:40 ~ 22:20',
        startStop: '화원유원지',
        endStop: '범어역'
    },
    '100(경산)': {
        intervalMin: '13~16분',
        firstLastTime: '05:30 ~ 22:30',
        startStop: '경산시청',
        endStop: '동대구역'
    },
    '399(경산)': {
        intervalMin: '14~18분',
        firstLastTime: '05:30 ~ 22:25',
        startStop: '경산용성',
        endStop: '서문시장'
    },
    '509(경산)': {
        intervalMin: '11~14분',
        firstLastTime: '05:30 ~ 22:35',
        startStop: '경산시청',
        endStop: '방천리공영차고지'
    },
    '840(경산)': {
        intervalMin: '11~14분',
        firstLastTime: '05:30 ~ 22:35',
        startStop: '경산영남대',
        endStop: '동호동공영차고지'
    },
    '911(경산)': {
        intervalMin: '15~19분',
        firstLastTime: '05:35 ~ 22:20',
        startStop: '경산자인',
        endStop: '동대구역'
    },
    '990(경산)': {
        intervalMin: '11~14분',
        firstLastTime: '05:30 ~ 22:35',
        startStop: '경산진량',
        endStop: '반월당역'
    },
    '991(경산)': {
        intervalMin: '12~15분',
        firstLastTime: '05:30 ~ 22:30',
        startStop: '경산자인',
        endStop: '반월당역'
    },
    '0(청도)': {
        intervalMin: '20~25분',
        firstLastTime: '06:00 ~ 21:50',
        startStop: '청도버스터미널',
        endStop: '대구남부정류장'
    }
};
function getRouteSchedule(routeNo) {
    const cleanNo = routeNo.trim();
    if (ROUTE_SCHEDULES[cleanNo]) {
        return ROUTE_SCHEDULES[cleanNo];
    }
    const hash = cleanNo.split('').reduce((acc, ch)=>acc + ch.charCodeAt(0), 0);
    const minGap = 11 + hash % 5;
    return {
        intervalMin: `${minGap}~${minGap + 3}분`,
        firstLastTime: `05:${30 + hash % 15} ~ 22:${20 + hash % 20}`,
        startStop: '기점 차고지',
        endStop: '종점 차고지'
    };
}
const SUSEONG_STOPS = [
    {
        id: '7011001800',
        name: '대구중앙중고등학교앞',
        lat: 35.8536,
        lon: 128.6412,
        zone: 'jungang',
        buses: [
            '413',
            '518',
            '649',
            '724',
            '805',
            '814',
            '수성1',
            '수성3'
        ]
    },
    {
        id: '7011001801',
        name: '대구중앙중고등학교건너',
        lat: 35.8539,
        lon: 128.6408,
        zone: 'jungang',
        buses: [
            '413',
            '518',
            '649',
            '724',
            '805',
            '814',
            '수성1-1',
            '수성3-1'
        ]
    },
    {
        id: '7011003100',
        name: '대구여자고등학교앞',
        lat: 35.8518,
        lon: 128.6402,
        zone: 'jungang',
        buses: [
            '413',
            '649',
            '814',
            '수성3'
        ]
    },
    {
        id: '7011003101',
        name: '대구여자고등학교건너',
        lat: 35.8521,
        lon: 128.6398,
        zone: 'jungang',
        buses: [
            '413',
            '649',
            '814',
            '수성3-1'
        ]
    },
    {
        id: '7011003300',
        name: '범어4동행정복지센터앞',
        lat: 35.8548,
        lon: 128.6425,
        zone: 'jungang',
        buses: [
            '403',
            '413',
            '649',
            '814',
            '수성1',
            '수성3'
        ]
    },
    {
        id: '7011003301',
        name: '범어4동행정복지센터건너',
        lat: 35.8551,
        lon: 128.6421,
        zone: 'jungang',
        buses: [
            '403',
            '413',
            '649',
            '814',
            '수성1-1',
            '수성3-1'
        ]
    },
    {
        id: '7011002900',
        name: '범어공원앞',
        lat: 35.8562,
        lon: 128.6388,
        zone: 'jungang',
        buses: [
            '수성3',
            '수성3-1'
        ]
    },
    {
        id: '7061000800',
        name: '범어역(1번출구)',
        lat: 35.8588,
        lon: 128.6305,
        zone: 'beomeo',
        buses: [
            '급행3',
            '100',
            '100-1',
            '309',
            '349',
            '401',
            '413',
            '509',
            '609',
            '649',
            '724',
            '814',
            '840',
            '909',
            '937',
            '939',
            '990',
            '991',
            '수성1',
            '수성4'
        ]
    },
    {
        id: '7011001201',
        name: '범어역(3번출구)',
        lat: 35.8582,
        lon: 128.6318,
        zone: 'beomeo',
        buses: [
            '급행3',
            '100',
            '100-1',
            '309',
            '349',
            '401',
            '509',
            '609',
            '724',
            '814',
            '840',
            '909',
            '937',
            '939',
            '990',
            '991',
            '수성1',
            '수성4'
        ]
    },
    {
        id: '7011001202',
        name: '범어역(4번출구)',
        lat: 35.8594,
        lon: 128.6292,
        zone: 'beomeo',
        buses: [
            '급행3',
            '순환2',
            '100',
            '100-1',
            '309',
            '349',
            '401',
            '509',
            '609',
            '724',
            '814',
            '840',
            '909',
            '937',
            '939',
            '990',
            '991',
            '수성1-1',
            '수성2'
        ]
    },
    {
        id: '7011001500',
        name: '그랜드호텔앞',
        lat: 35.8571,
        lon: 128.6304,
        zone: 'beomeo',
        buses: [
            '급행3',
            '204',
            '234',
            '304',
            '323',
            '401',
            '403',
            '410',
            '413',
            '425',
            '449',
            '814',
            '수성1'
        ]
    },
    {
        id: '7011001501',
        name: '그랜드호텔건너',
        lat: 35.8574,
        lon: 128.6310,
        zone: 'beomeo',
        buses: [
            '급행3',
            '204',
            '234',
            '304',
            '323',
            '401',
            '403',
            '410-1',
            '413',
            '425',
            '449',
            '814',
            '수성1-1'
        ]
    },
    {
        id: '7011003400',
        name: '수성구청앞',
        lat: 35.8583,
        lon: 128.6378,
        zone: 'beomeo',
        buses: [
            '100',
            '100-1',
            '309',
            '349',
            '509',
            '609',
            '724',
            '840',
            '909',
            '937',
            '939',
            '990',
            '991',
            '수성1',
            '수성3'
        ]
    },
    {
        id: '7011003401',
        name: '수성구청건너',
        lat: 35.8589,
        lon: 128.6375,
        zone: 'beomeo',
        buses: [
            '100',
            '100-1',
            '309',
            '349',
            '509',
            '609',
            '724',
            '840',
            '909',
            '937',
            '939',
            '990',
            '991',
            '수성1-1',
            '수성3-1'
        ]
    },
    {
        id: '7011000800',
        name: '벤처밸리네거리1',
        lat: 35.8648,
        lon: 128.6295,
        zone: 'beomeo',
        buses: [
            '급행3',
            '순환2-1',
            '101',
            '401',
            '413',
            '518',
            '651',
            '814',
            '937',
            '수성1'
        ]
    },
    {
        id: '7011000801',
        name: '벤처밸리네거리2',
        lat: 35.8644,
        lon: 128.6289,
        zone: 'beomeo',
        buses: [
            '급행3',
            '순환2',
            '101-1',
            '401',
            '413',
            '518',
            '651',
            '814',
            '937',
            '수성1-1'
        ]
    },
    {
        id: '7011000500',
        name: '청구네거리1',
        lat: 35.8672,
        lon: 128.6352,
        zone: 'beomeo',
        buses: [
            '413',
            '518',
            '649',
            '651',
            '805',
            '814',
            '동구1-1',
            '북구3'
        ]
    },
    {
        id: '7011000501',
        name: '청구네거리2',
        lat: 35.8668,
        lon: 128.6358,
        zone: 'beomeo',
        buses: [
            '413',
            '518',
            '649',
            '651',
            '805',
            '814',
            '동구1',
            '북구3'
        ]
    },
    {
        id: '7011001900',
        name: '범어쌍용예가앞',
        lat: 35.8632,
        lon: 128.6398,
        zone: 'beomeo',
        buses: [
            '413',
            '518',
            '649',
            '814',
            '동구1-1'
        ]
    },
    {
        id: '7011002500',
        name: '동도초등학교건너',
        lat: 35.8555,
        lon: 128.6368,
        zone: 'beomeo',
        buses: [
            '413',
            '649',
            '814',
            '수성3',
            '수성3-1'
        ]
    },
    {
        id: '7011003800',
        name: '수성구민운동장역(1번출구)',
        lat: 35.8528,
        lon: 128.6275,
        zone: 'beomeo',
        buses: [
            '급행3',
            '204',
            '234',
            '304',
            '323',
            '401',
            '403',
            '410',
            '425',
            '449',
            '수성1',
            '수성1-1'
        ]
    }
];
const DEFAULT_CORRIDOR = [
    {
        name: '청구네거리1',
        lat: 35.8672,
        lon: 128.6352
    },
    {
        name: '벤처밸리네거리1',
        lat: 35.8648,
        lon: 128.6295
    },
    {
        name: '범어역(1번출구)',
        lat: 35.8588,
        lon: 128.6305
    },
    {
        name: '수성구청앞',
        lat: 35.8583,
        lon: 128.6378
    },
    {
        name: '범어4동행정복지센터앞',
        lat: 35.8548,
        lon: 128.6425
    },
    {
        name: '대구중앙중고등학교앞',
        lat: 35.8536,
        lon: 128.6412
    },
    {
        name: '대구여자고등학교앞',
        lat: 35.8518,
        lon: 128.6402
    }
];
const ALL_SUSEONG_ROUTES = [
    '급행3',
    '순환2',
    '순환2-1',
    '100',
    '100-1',
    '101',
    '101-1',
    '204',
    '234',
    '304',
    '309',
    '323',
    '349',
    '401',
    '403',
    '405',
    '410',
    '410-1',
    '413',
    '425',
    '449',
    '509',
    '518',
    '564',
    '609',
    '649',
    '651',
    '724',
    '805',
    '814',
    '849',
    '849-1',
    '909',
    '937',
    '939',
    '수성1',
    '수성1-1',
    '수성2',
    '수성3',
    '수성3-1',
    '수성4',
    '가창2',
    '동구1',
    '동구1-1',
    '북구3',
    '달서1',
    '달서4',
    '달성2',
    '100(경산)',
    '399(경산)',
    '509(경산)',
    '840(경산)',
    '911(경산)',
    '990(경산)',
    '991(경산)',
    '0(청도)'
];
const FAVORITES_STORAGE_KEY = 'suseong_bus_favorites_v1';
function sortBusNumbers(list) {
    return [
        ...list
    ].sort((a, b)=>{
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
function SuseongBusPage() {
    const mapContainerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const mapInstanceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const mapLayersRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const [mapLoaded, setMapLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedStop, setSelectedStop] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(SUSEONG_STOPS[0]);
    const [selectedBus, setSelectedBus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(SUSEONG_STOPS[0].buses[0]);
    const [stopQuery, setStopQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [showAllRoutes, setShowAllRoutes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [sidebarOpen, setSidebarOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [favorites, setFavorites] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [routeDetail, setRouteDetail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showRoutePanel, setShowRoutePanel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [lastFetchedKey, setLastFetchedKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [errorMsg, setErrorMsg] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [data, setData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        try {
            const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
            if (raw) {
                setFavorites(JSON.parse(raw));
            } else {
                const defaults = [
                    {
                        key: '7011001800_413',
                        stopId: '7011001800',
                        stopName: '대구중앙중고등학교앞',
                        busNo: '413'
                    },
                    {
                        key: '7061000800_급행3',
                        stopId: '7061000800',
                        stopName: '범어역(1번출구)',
                        busNo: '급행3'
                    }
                ];
                setFavorites(defaults);
                localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(defaults));
            }
        } catch  {
        // ignore
        }
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    }, []);
    const fetchBusData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (targetStop, targetBus)=>{
        setLoading(true);
        setErrorMsg(null);
        const targetKey = `${targetStop.id}_${targetBus}`;
        try {
            const predQuery = new URLSearchParams({
                routeNo: targetBus,
                stationId: targetStop.id,
                stopName: targetStop.name,
                lat: String(targetStop.lat),
                lon: String(targetStop.lon)
            });
            const predRes = await fetch(`/api/predict?${predQuery.toString()}`);
            if (!predRes.ok) {
                throw new Error(`예측 서버 응답 오류 (${predRes.status})`);
            }
            const predJson = await predRes.json();
            const schedule = getRouteSchedule(targetBus);
            const stopCoords = [
                ...DEFAULT_CORRIDOR
            ];
            if (!stopCoords.some((s)=>s.name === targetStop.name)) {
                stopCoords.splice(3, 0, {
                    name: targetStop.name,
                    lat: targetStop.lat,
                    lon: targetStop.lon
                });
            }
            const nowStr = new Intl.DateTimeFormat('ko-KR', {
                timeZone: 'Asia/Seoul',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            }).format(new Date());
            const isApproaching = Array.isArray(predJson.liveBusesAtStop) && predJson.liveBusesAtStop.includes(targetBus);
            const prevStopIdx = Math.max(0, stopCoords.findIndex((s)=>s.name === targetStop.name) - 1);
            const liveBuses = isApproaching ? [
                {
                    id: `${targetBus}_live`,
                    routeNo: targetBus,
                    vhcNo: '접근 중',
                    currentStop: stopCoords[prevStopIdx]?.name || targetStop.name,
                    lat: stopCoords[prevStopIdx]?.lat || targetStop.lat,
                    lon: stopCoords[prevStopIdx]?.lon || targetStop.lon,
                    stopsAway: 1
                }
            ] : [];
            const routeJson = {
                routeNo: targetBus,
                startStop: schedule.startStop,
                endStop: schedule.endStop,
                intervalMin: schedule.intervalMin,
                firstLastTime: schedule.firstLastTime,
                stops: stopCoords.map((s)=>s.name),
                stopCoords,
                liveBuses,
                updatedAt: nowStr
            };
            setData(predJson);
            setRouteDetail(routeJson);
            setLastFetchedKey(targetKey);
        } catch (err) {
            setErrorMsg(err instanceof Error ? err.message : '데이터를 불러오지 못했습니다.');
        } finally{
            setLoading(false);
        }
    }, []);
    const currentSelectionKey = `${selectedStop.id}_${selectedBus}`;
    const isCurrentFavorite = favorites.some((f)=>f.key === currentSelectionKey);
    const isStaleSelection = lastFetchedKey !== null && lastFetchedKey !== currentSelectionKey;
    function toggleCurrentFavorite() {
        setFavorites((prev)=>{
            const exists = prev.some((f)=>f.key === currentSelectionKey);
            const next = exists ? prev.filter((f)=>f.key !== currentSelectionKey) : [
                {
                    key: currentSelectionKey,
                    stopId: selectedStop.id,
                    stopName: selectedStop.name,
                    busNo: selectedBus
                },
                ...prev
            ];
            try {
                localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(next));
            } catch  {
            // ignore
            }
            return next;
        });
    }
    function removeFavorite(key) {
        setFavorites((prev)=>{
            const next = prev.filter((f)=>f.key !== key);
            try {
                localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(next));
            } catch  {
            // ignore
            }
            return next;
        });
    }
    function applyFavorite(fav) {
        const foundStop = SUSEONG_STOPS.find((s)=>s.name === fav.stopName || s.id === fav.stopId);
        if (foundStop) {
            setSelectedStop(foundStop);
            setSelectedBus(fav.busNo);
            setShowRoutePanel(true);
            setSidebarOpen(false);
            fetchBusData(foundStop, fav.busNo);
        }
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!mapLoaded || !window.kakao || !mapContainerRef.current || mapInstanceRef.current) return;
        window.kakao.maps.load(()=>{
            const center = new window.kakao.maps.LatLng(selectedStop.lat, selectedStop.lon);
            const map = new window.kakao.maps.Map(mapContainerRef.current, {
                center,
                level: 5
            });
            mapInstanceRef.current = map;
        });
    }, [
        mapLoaded,
        selectedStop.lat,
        selectedStop.lon
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const map = mapInstanceRef.current;
        if (!mapLoaded || !window.kakao || !map) return;
        mapLayersRef.current.forEach((layer)=>layer.setMap(null));
        mapLayersRef.current = [];
        map.panTo(new window.kakao.maps.LatLng(selectedStop.lat, selectedStop.lon));
        if (routeDetail && routeDetail.stopCoords.length >= 2 && lastFetchedKey === currentSelectionKey) {
            const linePath = routeDetail.stopCoords.map((c)=>new window.kakao.maps.LatLng(c.lat, c.lon));
            const polyline = new window.kakao.maps.Polyline({
                path: linePath,
                strokeWeight: 4,
                strokeColor: '#0071E3',
                strokeOpacity: 0.85,
                strokeStyle: 'solid'
            });
            polyline.setMap(map);
            mapLayersRef.current.push(polyline);
        }
        SUSEONG_STOPS.forEach((stop)=>{
            const marker = new window.kakao.maps.Marker({
                position: new window.kakao.maps.LatLng(stop.lat, stop.lon),
                map,
                title: stop.name
            });
            window.kakao.maps.event.addListener(marker, 'click', ()=>{
                setSelectedStop(stop);
                setSelectedBus(stop.buses[0]);
            });
            mapLayersRef.current.push(marker);
        });
        if (routeDetail && routeDetail.liveBuses.length > 0 && lastFetchedKey === currentSelectionKey) {
            routeDetail.liveBuses.forEach((bus)=>{
                const badgeText = bus.stopsAway !== undefined ? `${bus.routeNo}번 · ${bus.stopsAway}정거장 전` : `${bus.routeNo}번 · ${bus.vhcNo}`;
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
                    zIndex: 10
                });
                overlay.setMap(map);
                mapLayersRef.current.push(overlay);
            });
        }
    }, [
        mapLoaded,
        selectedStop,
        routeDetail,
        lastFetchedKey,
        currentSelectionKey
    ]);
    const filteredStops = SUSEONG_STOPS.filter((stop)=>stop.name.toLowerCase().includes(stopQuery.trim().toLowerCase()));
    const stopAllBuses = sortBusNumbers(Array.from(new Set([
        ...selectedStop.buses,
        ...lastFetchedKey === currentSelectionKey ? data?.allRoutesAtStop || [] : [],
        ...lastFetchedKey === currentSelectionKey ? data?.liveBusesAtStop || [] : []
    ])));
    const liveApproachSet = new Set(lastFetchedKey === currentSelectionKey ? data?.liveBusesAtStop || [] : []);
    const baseBusList = showAllRoutes ? ALL_SUSEONG_ROUTES : stopAllBuses;
    const displayedBuses = baseBusList.filter((bus)=>bus.toLowerCase().includes(searchQuery.trim().toLowerCase()));
    const jungangStops = SUSEONG_STOPS.filter((s)=>s.zone === 'jungang');
    const liveBuses = lastFetchedKey === currentSelectionKey ? routeDetail?.liveBuses || [] : [];
    const currentSchedule = getRouteSchedule(selectedBus);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-[#F5F5F7] text-zinc-900 flex flex-col lg:flex-row",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                src: `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${("TURBOPACK compile-time value", "33bcc4fee1657d4077202ee037f05816")}&autoload=false`,
                strategy: "afterInteractive",
                onLoad: ()=>setMapLoaded(true)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 499,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-zinc-200 sticky top-0 z-30",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-semibold text-zinc-900 text-sm",
                        children: "수성구 버스 도착 예측"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 507,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setSidebarOpen(!sidebarOpen),
                        className: "px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs font-medium text-zinc-800",
                        children: [
                            "즐겨찾기 · 학교주변 (",
                            favorites.length,
                            ")"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 508,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 506,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: `${sidebarOpen ? 'block' : 'hidden'} lg:block w-full lg:w-72 shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-zinc-200 p-4 space-y-6 lg:min-h-screen`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-xs font-semibold uppercase tracking-wider text-zinc-500",
                                        children: [
                                            "즐겨찾기 (",
                                            favorites.length,
                                            ")"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 524,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: toggleCurrentFavorite,
                                        className: "text-xs px-2 py-1 rounded-md bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-medium",
                                        children: isCurrentFavorite ? '해제' : '+ 현재 저장'
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 527,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 523,
                                columnNumber: 11
                            }, this),
                            favorites.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-zinc-500 bg-zinc-50 p-3 rounded-lg border border-zinc-200",
                                children: "자주 타는 정류장과 버스를 선택하고 저장해 보세요."
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 536,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "space-y-1.5",
                                children: favorites.map((fav)=>{
                                    const isActive = fav.key === currentSelectionKey;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: `flex items-center justify-between rounded-lg border px-3 py-2 text-xs transition ${isActive ? 'bg-zinc-900 border-zinc-900 text-white' : 'bg-zinc-50 border-zinc-200 text-zinc-800 hover:bg-zinc-100'}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>applyFavorite(fav),
                                                className: "flex-1 text-left truncate pr-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "font-medium truncate",
                                                        children: fav.stopName
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 556,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: `mt-0.5 font-semibold ${isActive ? 'text-zinc-300' : 'text-zinc-500'}`,
                                                        children: [
                                                            fav.busNo,
                                                            "번"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 557,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 552,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>removeFavorite(fav.key),
                                                title: "삭제",
                                                className: `px-1.5 py-0.5 text-sm ${isActive ? 'text-zinc-400 hover:text-white' : 'text-zinc-400 hover:text-zinc-800'}`,
                                                children: "×"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 565,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, fav.key, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 544,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 540,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 522,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pt-5 border-t border-zinc-200 space-y-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-xs font-semibold uppercase tracking-wider text-zinc-500",
                                children: "대구중앙중학교 주변 정류장"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 582,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-1",
                                children: jungangStops.map((stop)=>{
                                    const isSelected = selectedStop.name === stop.name;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>{
                                            setSelectedStop(stop);
                                            setSelectedBus(stop.buses[0]);
                                            setShowAllRoutes(false);
                                            setSidebarOpen(false);
                                        },
                                        className: `w-full text-left px-3 py-2 rounded-lg text-xs transition flex items-center justify-between ${isSelected ? 'bg-zinc-900 text-white font-semibold' : 'bg-transparent text-zinc-700 hover:bg-zinc-100'}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "truncate",
                                                children: stop.name
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 603,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `text-[11px] shrink-0 ml-1 ${isSelected ? 'text-zinc-300' : 'text-zinc-400'}`,
                                                children: [
                                                    stop.buses.length,
                                                    "개"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 604,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, stop.name, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 589,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 585,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 581,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 517,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1 p-4 md:p-8 overflow-x-hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-4xl mx-auto space-y-5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                            className: "flex flex-wrap items-center justify-between gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "text-xl md:text-2xl font-bold tracking-tight text-zinc-900",
                                            children: "수성구 버스 위치 및 도착 확률"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 619,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs md:text-sm text-zinc-500 mt-0.5",
                                            children: routeDetail?.updatedAt && !isStaleSelection ? `마지막 갱신: ${routeDetail.updatedAt} (버스 노선 변경 시 자동 갱신)` : '버스 노선 번호를 선택하거나 [갱신] 버튼을 눌러 조회하세요'
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 622,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 618,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>fetchBusData(selectedStop, selectedBus),
                                            disabled: loading,
                                            className: "px-4 py-2 rounded-lg text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 disabled:opacity-50 text-white transition",
                                            children: loading ? '불러오는 중...' : '갱신'
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 630,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: toggleCurrentFavorite,
                                            className: `px-3.5 py-2 rounded-lg text-xs font-semibold border transition ${isCurrentFavorite ? 'bg-zinc-200 text-zinc-900 border-zinc-300' : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-100'}`,
                                            children: isCurrentFavorite ? '★ 저장됨' : '☆ 즐겨찾기'
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 638,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 629,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 617,
                            columnNumber: 11
                        }, this),
                        errorMsg && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white border border-red-300 text-red-600 rounded-xl px-4 py-3 text-xs",
                            children: [
                                "오류 발생: ",
                                errorMsg
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 652,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative w-full h-64 md:h-80 rounded-xl overflow-hidden border border-zinc-200 bg-white",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: mapContainerRef,
                                    className: "w-full h-full"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 659,
                                    columnNumber: 13
                                }, this),
                                !mapLoaded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-0 flex items-center justify-center text-sm text-zinc-400",
                                    children: "지도를 불러오는 중입니다..."
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 661,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute bottom-3 left-3 z-20 bg-white/95 border border-zinc-200 rounded-lg px-3 py-1.5 text-xs text-zinc-700",
                                    children: lastFetchedKey === currentSelectionKey && routeDetail ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: [
                                                    selectedBus,
                                                    "번"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 668,
                                                columnNumber: 19
                                            }, this),
                                            " · 배차 ",
                                            routeDetail.intervalMin,
                                            " · 운행 차량 ",
                                            liveBuses.length,
                                            "대 확인됨"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 667,
                                        columnNumber: 17
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            "선택됨: ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: selectedStop.name
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 672,
                                                columnNumber: 24
                                            }, this),
                                            " · ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: [
                                                    selectedBus,
                                                    "번"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 672,
                                                columnNumber: 63
                                            }, this),
                                            " (배차 ",
                                            currentSchedule.intervalMin,
                                            ")"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 671,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 665,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 658,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                            className: "bg-white border border-zinc-200 rounded-xl p-4 md:p-5 space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center justify-between gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs font-semibold text-zinc-800",
                                            children: [
                                                "정류장 선택 (",
                                                filteredStops.length,
                                                "곳)"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 681,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            value: stopQuery,
                                            onChange: (e)=>setStopQuery(e.target.value),
                                            placeholder: "정류장 검색",
                                            className: "px-3 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 685,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 680,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap gap-1.5 max-h-36 overflow-y-auto",
                                    children: filteredStops.map((stop)=>{
                                        const isSelected = selectedStop.name === stop.name;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>{
                                                setSelectedStop(stop);
                                                setSelectedBus(stop.buses[0]);
                                                setShowAllRoutes(false);
                                            },
                                            className: `px-3 py-1.5 rounded-lg text-xs font-medium transition ${isSelected ? 'bg-zinc-900 text-white font-semibold' : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200/70'}`,
                                            children: stop.name
                                        }, stop.name, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 698,
                                            columnNumber: 19
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 694,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pt-4 border-t border-zinc-200 space-y-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap items-center justify-between gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-xs font-semibold text-zinc-800",
                                                            children: showAllRoutes ? `수성구 전체 노선 (${ALL_SUSEONG_ROUTES.length}개)` : `${selectedStop.name} 경유 노선 (${stopAllBuses.length}개)`
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 720,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>setShowAllRoutes(!showAllRoutes),
                                                            className: "px-2.5 py-1 rounded-md bg-zinc-100 hover:bg-zinc-200 text-xs text-zinc-600 font-medium",
                                                            children: showAllRoutes ? '정류장 노선만' : '전체 노선 보기'
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 725,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 719,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "text",
                                                    value: searchQuery,
                                                    onChange: (e)=>setSearchQuery(e.target.value),
                                                    placeholder: "버스 번호 검색",
                                                    className: "px-3 py-1.5 rounded-lg bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 732,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 718,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap gap-1.5 max-h-40 overflow-y-auto",
                                            children: displayedBuses.map((bus)=>{
                                                const isSelected = selectedBus === bus;
                                                const isApproaching = liveApproachSet.has(bus);
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>{
                                                        setSelectedBus(bus);
                                                        setShowRoutePanel(true);
                                                        fetchBusData(selectedStop, bus);
                                                    },
                                                    className: `px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${isSelected ? 'bg-zinc-900 text-white font-semibold' : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200/70'}`,
                                                    children: [
                                                        isApproaching && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            title: "접근 중인 차량 있음",
                                                            className: `w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-[#0071E3]'}`
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 760,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: [
                                                                bus,
                                                                "번"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 767,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, bus, true, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 746,
                                                    columnNumber: 21
                                                }, this);
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 741,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 717,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 679,
                            columnNumber: 11
                        }, this),
                        loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-8 text-center text-sm text-zinc-500 bg-white border border-zinc-200 rounded-xl",
                            children: [
                                selectedStop.name,
                                " · ",
                                selectedBus,
                                "번 버스 위치와 도착 확률을 불러오는 중입니다..."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 776,
                            columnNumber: 13
                        }, this) : !data || !routeDetail ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-8 bg-white border border-zinc-200 rounded-xl text-center space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-zinc-700",
                                    children: [
                                        "현재 선택: ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: selectedStop.name
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 782,
                                            columnNumber: 24
                                        }, this),
                                        " · ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: [
                                                selectedBus,
                                                "번"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 782,
                                            columnNumber: 63
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 781,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-zinc-500",
                                    children: [
                                        "배차간격: ",
                                        currentSchedule.intervalMin,
                                        " · 운행시간: ",
                                        currentSchedule.firstLastTime
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 784,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>fetchBusData(selectedStop, selectedBus),
                                    className: "px-4 py-2 rounded-lg text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 text-white transition",
                                    children: "버스 위치 · 도착 확률 조회"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 787,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 780,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                            className: "space-y-4",
                            children: [
                                isStaleSelection && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white border border-zinc-900 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs text-zinc-700",
                                            children: [
                                                "정류장이 ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: selectedStop.name
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 799,
                                                    columnNumber: 26
                                                }, this),
                                                "으로 변경되었습니다. 아래에서 버스 번호를 누르거나 갱신 버튼을 눌러 조회하세요."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 798,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>fetchBusData(selectedStop, selectedBus),
                                            className: "px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 text-white transition",
                                            children: "지금 갱신"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 801,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 797,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-3 gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white border border-zinc-200 rounded-xl p-4 text-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs text-zinc-500",
                                                    children: "예상 도착 · 도로상태"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 813,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-lg md:text-2xl font-bold text-zinc-900 mt-1",
                                                    children: [
                                                        "약 ",
                                                        data.estimatedMin,
                                                        "분 후"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 814,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs text-zinc-500 mt-1",
                                                    children: [
                                                        "도로: ",
                                                        data.result.trafficLabel
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 817,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 812,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white border border-zinc-900 rounded-xl p-4 text-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs text-zinc-500",
                                                    children: "제시간 내 도착 확률"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 823,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-2xl md:text-3xl font-bold text-[#0071E3] mt-1",
                                                    children: [
                                                        data.result.onTimePercent,
                                                        "%"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 824,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs text-zinc-500 mt-1",
                                                    children: "두 사건의 곱 (p × q)"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 827,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 822,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white border border-zinc-200 rounded-xl p-4 text-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs text-zinc-500",
                                                    children: "버스가 늦을 확률 (1 - p)"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 833,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-lg md:text-2xl font-bold text-zinc-900 mt-1",
                                                    children: [
                                                        data.result.delayPercent,
                                                        "%"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 834,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs text-zinc-500 mt-1",
                                                    children: [
                                                        "+3분 내 탑승: ",
                                                        data.result.withinExtraPercent,
                                                        "%"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 837,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 832,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 811,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white border border-zinc-200 rounded-xl p-4 md:p-5 space-y-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap items-center justify-between gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex flex-wrap items-center gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "px-2.5 py-0.5 rounded-md bg-zinc-900 text-white text-xs font-semibold",
                                                                    children: [
                                                                        routeDetail.routeNo,
                                                                        "번 노선 정보"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/page.tsx",
                                                                    lineNumber: 848,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-sm font-semibold text-zinc-900",
                                                                    children: [
                                                                        routeDetail.startStop,
                                                                        " ↔ ",
                                                                        routeDetail.endStop
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/page.tsx",
                                                                    lineNumber: 851,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 847,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs text-zinc-600 mt-1",
                                                            children: [
                                                                "배차간격: ",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                    children: routeDetail.intervalMin
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/page.tsx",
                                                                    lineNumber: 856,
                                                                    columnNumber: 29
                                                                }, this),
                                                                " · 운행시간: ",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                    children: routeDetail.firstLastTime
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/page.tsx",
                                                                    lineNumber: 856,
                                                                    columnNumber: 80
                                                                }, this),
                                                                " (네이버 지도 기준)"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 855,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 846,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>setShowRoutePanel(!showRoutePanel),
                                                    className: "px-3 py-1.5 rounded-lg bg-zinc-100 text-xs text-zinc-700 hover:bg-zinc-200",
                                                    children: showRoutePanel ? '접기' : '펼치기'
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 860,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 845,
                                            columnNumber: 17
                                        }, this),
                                        routeDetail.liveBuses.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-700 flex flex-wrap items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold text-zinc-900",
                                                    children: "조회 시점 버스 위치:"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 870,
                                                    columnNumber: 21
                                                }, this),
                                                routeDetail.liveBuses.map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "px-2 py-0.5 rounded bg-white border border-zinc-200 text-zinc-800 font-medium",
                                                        children: [
                                                            b.currentStop,
                                                            " (",
                                                            b.vhcNo,
                                                            b.stopsAway !== undefined ? ` · ${b.stopsAway}정거장 전` : '',
                                                            ")"
                                                        ]
                                                    }, b.id, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 872,
                                                        columnNumber: 23
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 869,
                                            columnNumber: 19
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 text-xs text-zinc-500",
                                            children: "조회 시점 기준 바로 앞 정류장에 접근 중인 차량이 없습니다."
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 882,
                                            columnNumber: 19
                                        }, this),
                                        showRoutePanel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "pt-3 border-t border-zinc-200",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative pl-5 space-y-2 max-h-80 overflow-y-auto pr-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "absolute left-2 top-2 bottom-2 w-0.5 bg-zinc-200"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 890,
                                                        columnNumber: 23
                                                    }, this),
                                                    routeDetail.stops.map((stopName, idx)=>{
                                                        const isHere = stopName === selectedStop.name;
                                                        const matchedRegisteredStop = SUSEONG_STOPS.find((s)=>s.name === stopName);
                                                        const busesAtThisStop = routeDetail.liveBuses.filter((b)=>b.currentStop === stopName);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: `relative flex items-center justify-between rounded-lg px-2.5 py-1.5 ${busesAtThisStop.length > 0 ? 'bg-zinc-100' : ''}`,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center gap-2.5",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: `w-2.5 h-2.5 rounded-full -ml-[24px] border-2 ${busesAtThisStop.length > 0 ? 'bg-zinc-900 border-zinc-900 scale-125' : isHere ? 'bg-[#0071E3] border-[#0071E3] scale-125' : 'bg-white border-zinc-400'}`
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/page.tsx",
                                                                            lineNumber: 906,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        matchedRegisteredStop ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            onClick: ()=>setSelectedStop(matchedRegisteredStop),
                                                                            className: `text-xs md:text-sm text-left hover:underline ${isHere ? 'font-bold text-[#0071E3]' : 'text-zinc-800'}`,
                                                                            children: stopName
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/page.tsx",
                                                                            lineNumber: 916,
                                                                            columnNumber: 33
                                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-xs md:text-sm text-zinc-600",
                                                                            children: stopName
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/page.tsx",
                                                                            lineNumber: 925,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/page.tsx",
                                                                    lineNumber: 905,
                                                                    columnNumber: 29
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex flex-wrap items-center gap-1.5",
                                                                    children: [
                                                                        busesAtThisStop.map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-[11px] px-2 py-0.5 rounded bg-zinc-900 text-white font-semibold",
                                                                                children: [
                                                                                    "🚌 ",
                                                                                    b.vhcNo
                                                                                ]
                                                                            }, b.id, true, {
                                                                                fileName: "[project]/app/page.tsx",
                                                                                lineNumber: 931,
                                                                                columnNumber: 33
                                                                            }, this)),
                                                                        idx === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-[11px] px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-500",
                                                                            children: "북측 구간"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/page.tsx",
                                                                            lineNumber: 939,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        idx === routeDetail.stops.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-[11px] px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-500",
                                                                            children: "남측 구간"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/page.tsx",
                                                                            lineNumber: 944,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        isHere && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-[11px] px-2 py-0.5 rounded bg-zinc-200 text-zinc-900 font-semibold",
                                                                            children: "내 정류장"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/page.tsx",
                                                                            lineNumber: 949,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/page.tsx",
                                                                    lineNumber: 929,
                                                                    columnNumber: 29
                                                                }, this)
                                                            ]
                                                        }, `${stopName}_${idx}`, true, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 899,
                                                            columnNumber: 27
                                                        }, this);
                                                    })
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 889,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 888,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 844,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white border border-zinc-200 rounded-xl p-4 md:p-5 space-y-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "text-sm md:text-base font-bold text-zinc-900",
                                                    children: [
                                                        "중학교 2학년 수학 확률 풀이 과정 (",
                                                        routeDetail.routeNo,
                                                        "번)"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 965,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-zinc-500 mt-0.5",
                                                    children: "각 확률 공식이 만들어진 과정(식 도출 과정)과 실제 대입 계산 결과입니다."
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 968,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 964,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid md:grid-cols-2 gap-3",
                                            children: data.result.steps.map((step, idx)=>{
                                                const formulaHtml = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$katex$2f$dist$2f$katex$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].renderToString(step.formula, {
                                                    throwOnError: false,
                                                    displayMode: true
                                                });
                                                const subHtml = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$katex$2f$dist$2f$katex$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].renderToString(step.substitution, {
                                                    throwOnError: false,
                                                    displayMode: true
                                                });
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-zinc-50 border border-zinc-200 rounded-lg p-3.5 space-y-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-xs font-medium text-zinc-500",
                                                                    children: step.concept
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/page.tsx",
                                                                    lineNumber: 986,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-sm font-bold text-zinc-900 mt-0.5",
                                                                    children: step.title
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/page.tsx",
                                                                    lineNumber: 987,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 985,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-white border border-zinc-200 rounded-md p-2.5 text-xs text-zinc-700 leading-relaxed",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "font-semibold text-zinc-900",
                                                                    children: "식 도출 과정: "
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/page.tsx",
                                                                    lineNumber: 991,
                                                                    columnNumber: 27
                                                                }, this),
                                                                step.derivation
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 990,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "py-1.5 px-2 bg-white border border-zinc-200 rounded text-xs md:text-sm text-zinc-900 overflow-x-auto space-y-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    dangerouslySetInnerHTML: {
                                                                        __html: formulaHtml
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/page.tsx",
                                                                    lineNumber: 996,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-[#0071E3]",
                                                                    dangerouslySetInnerHTML: {
                                                                        __html: subHtml
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/page.tsx",
                                                                    lineNumber: 997,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 995,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs text-zinc-600",
                                                            children: step.resultText
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 1000,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, idx, true, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 984,
                                                    columnNumber: 23
                                                }, this);
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 973,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 963,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 795,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 616,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 615,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 498,
        columnNumber: 5
    }, this);
}
})];

//# sourceMappingURL=app_page_tsx_0pxmutwxt3q37._.js.map