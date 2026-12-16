module.exports=["[project]/app/api/predict/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
// 주요 정류장 좌표 사전 (지도 경로선 및 실시간 버스 위치 매칭용)
const STOP_COORDS = {
    '반월당역': {
        lat: 35.8647,
        lon: 128.5933
    },
    '반월당역(2번출구)': {
        lat: 35.8647,
        lon: 128.5933
    },
    '경대병원역': {
        lat: 35.8636,
        lon: 128.6042
    },
    '대구은행역': {
        lat: 35.8608,
        lon: 128.6177
    },
    '범어역(1번출구)': {
        lat: 35.8588,
        lon: 128.6305
    },
    '범어역(3번출구)': {
        lat: 35.8582,
        lon: 128.6318
    },
    '범어역(4번출구)': {
        lat: 35.8594,
        lon: 128.6292
    },
    '그랜드호텔앞': {
        lat: 35.8571,
        lon: 128.6304
    },
    '그랜드호텔건너': {
        lat: 35.8574,
        lon: 128.6310
    },
    '수성구청앞': {
        lat: 35.8583,
        lon: 128.6378
    },
    '수성구청건너': {
        lat: 35.8589,
        lon: 128.6375
    },
    '벤처밸리네거리1': {
        lat: 35.8648,
        lon: 128.6295
    },
    '벤처밸리네거리2': {
        lat: 35.8644,
        lon: 128.6289
    },
    '동대구역복합환승센터': {
        lat: 35.8774,
        lon: 128.6285
    },
    '신천시장': {
        lat: 35.8658,
        lon: 128.6186
    },
    '청구네거리1': {
        lat: 35.8672,
        lon: 128.6352
    },
    '청구네거리2': {
        lat: 35.8668,
        lon: 128.6358
    },
    '범어쌍용예가앞': {
        lat: 35.8632,
        lon: 128.6398
    },
    '범어시장앞': {
        lat: 35.8615,
        lon: 128.6355
    },
    '범어공원앞': {
        lat: 35.8562,
        lon: 128.6388
    },
    '동도초등학교건너': {
        lat: 35.8555,
        lon: 128.6368
    },
    '대구여자고등학교앞': {
        lat: 35.8518,
        lon: 128.6402
    },
    '대구여자고등학교건너': {
        lat: 35.8521,
        lon: 128.6398
    },
    '대구중앙중고등학교앞': {
        lat: 35.8536,
        lon: 128.6412
    },
    '대구중앙중고등학교건너': {
        lat: 35.8539,
        lon: 128.6408
    },
    '범어4동행정복지센터앞': {
        lat: 35.8548,
        lon: 128.6425
    },
    '범어4동행정복지센터건너': {
        lat: 35.8551,
        lon: 128.6421
    },
    '수성구민운동장역(1번출구)': {
        lat: 35.8528,
        lon: 128.6275
    },
    '범어동일하이빌앞': {
        lat: 35.8505,
        lon: 128.6242
    },
    '어린이세상역': {
        lat: 35.8492,
        lon: 128.6328
    },
    '황금네거리': {
        lat: 35.8485,
        lon: 128.6366
    },
    '수성못오거리': {
        lat: 35.8294,
        lon: 128.6186
    },
    '두산오거리': {
        lat: 35.8336,
        lon: 128.6276
    },
    '지산역': {
        lat: 35.8245,
        lon: 128.6345
    },
    '범물역': {
        lat: 35.8208,
        lon: 128.6414
    },
    '범물동종점': {
        lat: 35.8172,
        lon: 128.6465
    },
    '만촌네거리': {
        lat: 35.8583,
        lon: 128.6458
    },
    '만촌역': {
        lat: 35.8583,
        lon: 128.6458
    },
    '담티역': {
        lat: 35.8558,
        lon: 128.6602
    },
    '신매역(시지광장)': {
        lat: 35.8403,
        lon: 128.7058
    },
    '신매역': {
        lat: 35.8403,
        lon: 128.7058
    }
};
const ROUTE_PATHS = {
    '급행3': {
        routeNo: '급행3',
        startStop: '칠곡경대병원역',
        endStop: '범물동종점',
        intervalMin: '평일 8~11분',
        firstLastTime: '05:30 ~ 22:45',
        stops: [
            '칠곡경대병원역',
            '서문시장역',
            '반월당역(2번출구)',
            '경대병원역',
            '대구은행역',
            '범어역(1번출구)',
            '그랜드호텔앞',
            '수성구민운동장역(1번출구)',
            '황금네거리',
            '수성못오거리',
            '지산역',
            '범물역',
            '범물동종점'
        ]
    },
    '401': {
        routeNo: '401',
        startStop: '갓바위',
        endStop: '범물동종점',
        intervalMin: '평일 10~13분',
        firstLastTime: '05:30 ~ 22:35',
        stops: [
            '갓바위',
            '아양교역',
            '동대구역복합환승센터',
            '벤처밸리네거리1',
            '범어역(1번출구)',
            '그랜드호텔앞',
            '수성구민운동장역(1번출구)',
            '황금네거리',
            '수성못오거리',
            '두산오거리',
            '지산역',
            '범물동종점'
        ]
    },
    '413': {
        routeNo: '413',
        startStop: '동호지구',
        endStop: '앞산공원',
        intervalMin: '평일 12~15분',
        firstLastTime: '05:30 ~ 22:30',
        stops: [
            '동호지구',
            '효목네거리',
            '만촌네거리',
            '청구네거리1',
            '범어쌍용예가앞',
            '범어시장앞',
            '동도초등학교건너',
            '대구여자고등학교앞',
            '대구중앙중고등학교앞',
            '황금네거리',
            '수성시장역',
            '중동네거리',
            '앞산공원'
        ]
    },
    '649': {
        routeNo: '649',
        startStop: '대곡지구',
        endStop: '고산역(사월동)',
        intervalMin: '평일 11~14분',
        firstLastTime: '05:30 ~ 22:35',
        stops: [
            '대곡지구',
            '반월당역',
            '경대병원역',
            '신천시장',
            '청구네거리1',
            '범어쌍용예가앞',
            '동도초등학교건너',
            '대구여자고등학교앞',
            '대구중앙중고등학교앞',
            '범어4동행정복지센터앞',
            '담티역',
            '신매역(시지광장)',
            '고산역(사월동)'
        ]
    },
    '814': {
        routeNo: '814',
        startStop: '진천동',
        endStop: '범물동종점',
        intervalMin: '평일 10~13분',
        firstLastTime: '05:30 ~ 22:40',
        stops: [
            '진천동',
            '상인역',
            '신천시장',
            '청구네거리1',
            '벤처밸리네거리1',
            '범어역(1번출구)',
            '그랜드호텔앞',
            '동도초등학교건너',
            '대구여자고등학교앞',
            '대구중앙중고등학교앞',
            '황금네거리',
            '지산역',
            '범물동종점'
        ]
    },
    '509': {
        routeNo: '509',
        startStop: '다사(매곡리)',
        endStop: '영남대',
        intervalMin: '평일 9~12분',
        firstLastTime: '05:30 ~ 22:40',
        stops: [
            '다사(매곡리)',
            '반월당역',
            '경대병원역',
            '대구은행역',
            '범어역(3번출구)',
            '수성구청앞',
            '만촌역',
            '담티역',
            '신매역(시지광장)',
            '영남대'
        ]
    },
    '937': {
        routeNo: '937',
        startStop: '칠곡3지구',
        endStop: '경산역',
        intervalMin: '평일 10~13분',
        firstLastTime: '05:30 ~ 22:35',
        stops: [
            '칠곡3지구',
            '신천시장',
            '벤처밸리네거리1',
            '범어역(3번출구)',
            '수성구청앞',
            '만촌역',
            '담티역',
            '신매역(시지광장)',
            '경산역'
        ]
    },
    '수성1': {
        routeNo: '수성1',
        startStop: '수성못오거리',
        endStop: '범물동(순환)',
        intervalMin: '평일 13~16분',
        firstLastTime: '05:40 ~ 22:30',
        stops: [
            '수성못오거리',
            '황금네거리',
            '범어동일하이빌앞',
            '수성구민운동장역(1번출구)',
            '그랜드호텔앞',
            '범어역(1번출구)',
            '벤처밸리네거리1',
            '동대구역복합환승센터',
            '만촌네거리',
            '수성구청앞',
            '범어4동행정복지센터앞',
            '대구중앙중고등학교앞',
            '황금네거리',
            '수성못오거리'
        ]
    },
    '수성1-1': {
        routeNo: '수성1-1',
        startStop: '수성못오거리',
        endStop: '범물동(역순환)',
        intervalMin: '평일 13~16분',
        firstLastTime: '05:40 ~ 22:30',
        stops: [
            '수성못오거리',
            '황금네거리',
            '대구중앙중고등학교건너',
            '범어4동행정복지센터건너',
            '수성구청건너',
            '만촌네거리',
            '동대구역복합환승센터',
            '벤처밸리네거리2',
            '범어역(4번출구)',
            '그랜드호텔건너',
            '수성구민운동장역(1번출구)',
            '범어동일하이빌앞',
            '황금네거리',
            '수성못오거리'
        ]
    },
    '수성3': {
        routeNo: '수성3',
        startStop: '범물동',
        endStop: '동대구역복합환승센터',
        intervalMin: '평일 14~18분',
        firstLastTime: '05:40 ~ 22:25',
        stops: [
            '범물동종점',
            '지산역',
            '황금네거리',
            '어린이세상역',
            '대구중앙중고등학교앞',
            '대구여자고등학교앞',
            '동도초등학교건너',
            '범어공원앞',
            '수성구청앞',
            '만촌네거리',
            '동대구역복합환승센터'
        ]
    },
    '수성3-1': {
        routeNo: '수성3-1',
        startStop: '동대구역복합환승센터',
        endStop: '범물동',
        intervalMin: '평일 14~18분',
        firstLastTime: '05:40 ~ 22:25',
        stops: [
            '동대구역복합환승센터',
            '만촌네거리',
            '수성구청건너',
            '범어공원앞',
            '동도초등학교건너',
            '대구여자고등학교건너',
            '대구중앙중고등학교건너',
            '어린이세상역',
            '황금네거리',
            '지산역',
            '범물동종점'
        ]
    },
    '북구3': {
        routeNo: '북구3',
        startStop: '연경지구',
        endStop: '상동교',
        intervalMin: '평일 11~14분',
        firstLastTime: '05:30 ~ 22:35',
        stops: [
            '연경지구',
            '복현오거리',
            '경북대학교북문',
            '칠성시장역',
            '신천시장',
            '청구네거리1',
            '수성시장역',
            '상동교'
        ]
    }
};
const routeIdCache = {};
async function GET(req) {
    const { searchParams } = new URL(req.url);
    const routeNo = searchParams.get('routeNo') || '급행3';
    const currentStop = searchParams.get('stopName') || '범어역(1번출구)';
    const stationId = searchParams.get('stationId') || '7011001200';
    const stopLat = Number(searchParams.get('lat') || '35.8588');
    const stopLon = Number(searchParams.get('lon') || '128.6305');
    const baseRoute = ROUTE_PATHS[routeNo] || {
        routeNo,
        startStop: '대구 시내 기점',
        endStop: '수성구·경산 방면 종점',
        intervalMin: '평일 12~16분',
        firstLastTime: '05:30 ~ 22:30',
        stops: [
            '반월당역',
            '대구은행역',
            '범어역(3번출구)',
            currentStop,
            '수성구청앞',
            '만촌네거리',
            '담티역',
            '신매역(시지광장)'
        ].filter((v, i, arr)=>arr.indexOf(v) === i)
    };
    const stopCoords = baseRoute.stops.map((name)=>{
        if (name === currentStop) return {
            name,
            lat: stopLat,
            lon: stopLon
        };
        const c = STOP_COORDS[name];
        return c ? {
            name,
            lat: c.lat,
            lon: c.lon
        } : null;
    }).filter((v)=>v !== null);
    const liveBuses = [];
    const cleanRouteNo = routeNo.replace(/\(.*?\)/g, '').trim();
    // 1) 대구버스정보시스템 API에서 노선별 실시간 버스 위치(getPos) 조회
    try {
        if (process.env.DAEGU_BIS_KEY) {
            const encodedKey = encodeURIComponent(process.env.DAEGU_BIS_KEY);
            let routeIds = routeIdCache[cleanRouteNo] || [];
            if (routeIds.length === 0) {
                const routeUrl = `https://apis.data.go.kr/6270000/dbmsapi01/getRoute?serviceKey=${encodedKey}&routeNo=${encodeURIComponent(cleanRouteNo)}&_type=json`;
                const rRes = await fetch(routeUrl, {
                    next: {
                        revalidate: 86400
                    }
                });
                if (rRes.ok) {
                    const rText = await rRes.text();
                    if (rText.startsWith('{')) {
                        const rJson = JSON.parse(rText);
                        const rawItems = rJson?.response?.body?.items?.item || [];
                        const rList = Array.isArray(rawItems) ? rawItems : [
                            rawItems
                        ];
                        routeIds = rList.filter((r)=>String(r.routeNo || '').trim() === cleanRouteNo && r.routeId).map((r)=>String(r.routeId));
                        if (routeIds.length > 0) routeIdCache[cleanRouteNo] = routeIds;
                    }
                }
            }
            // 노선 방향별 실시간 버스 좌표 조회
            for (const rId of routeIds.slice(0, 2)){
                const posUrl = `https://apis.data.go.kr/6270000/dbmsapi01/getPos?serviceKey=${encodedKey}&routeId=${rId}&_type=json`;
                const pRes = await fetch(posUrl, {
                    cache: 'no-store'
                });
                if (pRes.ok) {
                    const pText = await pRes.text();
                    if (pText.startsWith('{')) {
                        const pJson = JSON.parse(pText);
                        const rawPos = pJson?.response?.body?.items?.item || [];
                        const posList = Array.isArray(rawPos) ? rawPos : [
                            rawPos
                        ];
                        posList.forEach((b, idx)=>{
                            const lat = Number(b.yPos || b.lat || b.gpsY || 0);
                            const lon = Number(b.xPos || b.lon || b.gpsX || 0);
                            const bsNm = String(b.bsNm || '').trim();
                            const vhcNo = String(b.vhcNo2 || b.vhcNo || '').slice(-4);
                            const fallbackCoord = STOP_COORDS[bsNm];
                            const finalLat = lat > 35 && lat < 37 ? lat : fallbackCoord?.lat || 0;
                            const finalLon = lon > 127 && lon < 130 ? lon : fallbackCoord?.lon || 0;
                            if (finalLat && finalLon) {
                                liveBuses.push({
                                    id: `${rId}_${vhcNo || idx}`,
                                    routeNo,
                                    vhcNo: vhcNo ? `${vhcNo}호` : '운행중',
                                    currentStop: bsNm || '운행 구간 이동중',
                                    lat: finalLat,
                                    lon: finalLon,
                                    direction: String(b.moveDir || '')
                                });
                            }
                        });
                    }
                }
            }
            // 2) getPos 결과가 비어 있을 경우 정류소 실시간 도착정보(prevBsGap: 몇 정거장 전)로 위치 추정 보완
            if (liveBuses.length === 0) {
                const bisUrl = `https://apis.data.go.kr/6270000/dbmsapi01/getRealtime?serviceKey=${encodedKey}&bsId=${stationId}&_type=json`;
                const bisRes = await fetch(bisUrl, {
                    cache: 'no-store'
                });
                if (bisRes.ok) {
                    const bisText = await bisRes.text();
                    if (bisText.startsWith('{')) {
                        const bisJson = JSON.parse(bisText);
                        const rawItems = bisJson?.response?.body?.items?.item || [];
                        const list = Array.isArray(rawItems) ? rawItems : [
                            rawItems
                        ];
                        const matched = list.find((b)=>String(b.routeNo) === cleanRouteNo);
                        if (matched) {
                            const gap = Number(matched.prevBsGap || 2);
                            const minMatch = String(matched.arrState || '').match(/(\d+)분/);
                            const etaMin = minMatch ? Number(minMatch[1]) : undefined;
                            const targetIdx = baseRoute.stops.indexOf(currentStop);
                            const busStopIdx = Math.max(0, (targetIdx >= 0 ? targetIdx : 3) - gap);
                            const busStopName = baseRoute.stops[busStopIdx] || currentStop;
                            const coord = STOP_COORDS[busStopName] || {
                                lat: stopLat - 0.002 * gap,
                                lon: stopLon - 0.002 * gap
                            };
                            liveBuses.push({
                                id: `realtime_${cleanRouteNo}`,
                                routeNo,
                                vhcNo: matched.vhcNo2 ? `${String(matched.vhcNo2).slice(-4)}호` : '접근중',
                                currentStop: busStopName,
                                lat: coord.lat,
                                lon: coord.lon,
                                stopsAway: gap,
                                etaMin
                            });
                        }
                    }
                }
            }
        }
    } catch (e) {
        console.error('실시간 버스 위치 조회 오류:', e);
    }
    const now = new Date();
    const updatedAt = now.toLocaleTimeString('ko-KR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        ...baseRoute,
        stopCoords,
        liveBuses,
        updatedAt
    });
}
}),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0tgl2m83b2zb2._.js.map