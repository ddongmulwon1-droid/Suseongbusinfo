module.exports=["[project]/app/api/predict/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$probability$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/probability.ts [app-route] (ecmascript)");
;
;
const bsIdCache = {};
const tmapCache = {};
const bisCache = {};
function getRouteStats(routeNo) {
    const hash = routeNo.split('').reduce((acc, ch)=>acc + ch.charCodeAt(0), 0);
    const totalRuns = 50;
    const onTimeRuns = 42 + hash % 6;
    const extraSlotRuns = Math.min(totalRuns - onTimeRuns - 1, 3 + hash % 3);
    const baseMin = 3 + hash % 6;
    return {
        totalRuns,
        onTimeRuns,
        extraSlotRuns,
        baseMin
    };
}
async function GET(req) {
    const { searchParams } = new URL(req.url);
    const routeNo = searchParams.get('routeNo') || '413';
    const fallbackStationId = searchParams.get('stationId') || '7011001800';
    const stopName = searchParams.get('stopName') || '대구중앙중고등학교앞';
    const lat = searchParams.get('lat') || '35.8536';
    const lon = searchParams.get('lon') || '128.6412';
    let trafficLevel = 1;
    let realtimeArrivalMin = null;
    let liveBusesAtStop = [];
    let allRoutesAtStop = [];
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
                headers: {
                    appKey: process.env.TMAP_APP_KEY
                },
                cache: 'no-store'
            });
            if (tmapRes.ok) {
                const tmapData = await tmapRes.json();
                const features = tmapData.features || [];
                const roads = features.filter((f)=>f.geometry?.type === 'LineString' && (f.properties?.congestion ?? 0) > 0);
                if (roads.length > 0) {
                    const avg = Math.round(roads.reduce((acc, f)=>acc + (f.properties?.congestion ?? 1), 0) / roads.length);
                    trafficLevel = Math.min(4, Math.max(1, avg));
                }
                tmapCache[tmapKey] = {
                    level: trafficLevel,
                    expiresAt: now + 3 * 60 * 1000
                };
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
                const bsRes = await fetch(bsSearchUrl, {
                    next: {
                        revalidate: 86400
                    }
                });
                if (bsRes.ok) {
                    const bsText = await bsRes.text();
                    if (bsText.startsWith('{')) {
                        const bsJson = JSON.parse(bsText);
                        const rawBs = bsJson?.response?.body?.items?.item || [];
                        const bsList = Array.isArray(rawBs) ? rawBs : [
                            rawBs
                        ];
                        const exactMatches = bsList.filter((item)=>item.bsNm === stopName);
                        const candidates = exactMatches.length > 0 ? exactMatches : bsList;
                        const targetLat = Number(lat);
                        const targetLon = Number(lon);
                        let bestItem = candidates[0];
                        let minDist = Infinity;
                        for (const item of candidates){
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
                    fetch(realtimeUrl, {
                        cache: 'no-store'
                    }),
                    fetch(bsRouteUrl, {
                        next: {
                            revalidate: 86400
                        }
                    })
                ]);
                const arrivalMinMap = {};
                if (rtSettled.status === 'fulfilled' && rtSettled.value.ok) {
                    const bisText = await rtSettled.value.text();
                    if (bisText.startsWith('{')) {
                        const bisJson = JSON.parse(bisText);
                        const rawItems = bisJson?.response?.body?.items?.item || [];
                        const list = Array.isArray(rawItems) ? rawItems : [
                            rawItems
                        ];
                        liveBusesAtStop = Array.from(new Set(list.map((b)=>String(b.routeNo || '').trim()).filter(Boolean)));
                        list.forEach((b)=>{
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
                        const rList = Array.isArray(rawRoutes) ? rawRoutes : [
                            rawRoutes
                        ];
                        allRoutesAtStop = Array.from(new Set(rList.map((r)=>String(r.routeNo || '').trim()).filter(Boolean)));
                    }
                }
                bisCache[resolvedBsId] = {
                    liveBuses: liveBusesAtStop,
                    allRoutes: allRoutesAtStop,
                    arrivalMinMap,
                    expiresAt: now + 30 * 1000
                };
            }
        }
    } catch (e) {
        console.error('대구버스 조회 오류:', e);
    }
    const stat = getRouteStats(routeNo);
    const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$probability$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateSuseongProbability"])({
        totalRuns: stat.totalRuns,
        onTimeRuns: stat.onTimeRuns,
        extraSlotRuns: stat.extraSlotRuns,
        trafficLevel,
        isRealtime: realtimeArrivalMin !== null
    });
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        routeNo,
        stopName,
        estimatedMin: realtimeArrivalMin ?? stat.baseMin,
        isRealtimeConnected: realtimeArrivalMin !== null,
        liveBusesAtStop,
        allRoutesAtStop,
        result
    });
}
}),"[project]/lib/probability.ts [app-route] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateSuseongProbability",
    ()=>calculateSuseongProbability
]);
const TRAFFIC_CONFIG = {
    1: {
        label: '원활',
        factorNum: 95
    },
    2: {
        label: '서행',
        factorNum: 85
    },
    3: {
        label: '지체',
        factorNum: 72
    },
    4: {
        label: '정체',
        factorNum: 58
    }
};
function calculateSuseongProbability(input) {
    const { totalRuns, onTimeRuns, extraSlotRuns, trafficLevel, isRealtime } = input;
    const traffic = TRAFFIC_CONFIG[trafficLevel] || TRAFFIC_CONFIG[1];
    // 사건 A: 평소 배차 시간을 지킬 확률 p
    const p = onTimeRuns / totalRuns;
    // 사건 B: 도로 소통 상태에 따라 제시간에 통과할 확률 q
    const adjustedNum = isRealtime ? Math.min(98, traffic.factorNum + 2) : traffic.factorNum;
    const q = adjustedNum / 100;
    // 두 사건이 동시에 일어날 확률 (p × q)
    const onTimeProb = Number((p * q).toFixed(3));
    const onTimePercent = Number((onTimeProb * 100).toFixed(1));
    // 사건이 일어나지 않을 확률 (1 - p)
    const delayProb = Number((1 - onTimeProb).toFixed(3));
    const delayPercent = Number((delayProb * 100).toFixed(1));
    // 동시에 일어나지 않을 두 사건의 확률 (p + q)
    const extraProb = Number((extraSlotRuns / totalRuns * q).toFixed(3));
    const extraPercent = Number((extraProb * 100).toFixed(1));
    const withinExtraProb = Number(Math.min(0.999, onTimeProb + extraProb).toFixed(3));
    const withinExtraPercent = Number((withinExtraProb * 100).toFixed(1));
    const steps = [
        {
            concept: '1. 사건이 일어날 확률 (p = a / n)',
            title: '평소 배차 시간을 지킬 확률 (p)',
            derivation: '전체 운행 횟수(n)를 일어날 수 있는 모든 경우의 수로 두고, 그중 제시간에 도착한 횟수(a)를 사건이 일어나는 경우의 수로 놓아 중2 확률의 기본 정의(p = a ÷ n)에서 식을 세웠습니다.',
            formula: 'p = \\frac{\\text{제시간 도착 횟수}}{\\text{전체 운행 횟수}}',
            substitution: `p = \\frac{${onTimeRuns}}{${totalRuns}} = ${p.toFixed(2)}`,
            resultText: `전체 ${totalRuns}번 운행 중 ${onTimeRuns}번 제시간에 왔으므로 기본 확률은 ${(p * 100).toFixed(1)}%예요.`
        },
        {
            concept: '2. 두 사건이 동시에 일어날 확률 (p × q)',
            title: `도로 상태(${traffic.label})까지 고려한 도착 확률`,
            derivation: '버스가 예정 시각에 오려면 ① 평소 배차를 지키는 사건(p)과 ② 도로가 막히지 않고 통과하는 사건(q)이 함께 일어나야 하므로, 두 사건이 동시에 일어날 확률 공식(p × q)을 곱해 식을 만들었습니다.',
            formula: '\\text{도착 확률} = p \\times q',
            substitution: `\\frac{${onTimeRuns}}{${totalRuns}} \\times \\frac{${adjustedNum}}{100} = ${onTimeProb}`,
            resultText: `배차 준수(p)와 도로 소통(q)이 동시에 만족될 확률은 ${onTimePercent}%입니다.`
        },
        {
            concept: '3. 사건이 일어나지 않을 확률 (1 - p)',
            title: '버스가 늦을 확률',
            derivation: '버스가 제시간에 도착하는 사건과 늦는 사건은 동시에 일어날 수 없고 둘 중 하나는 반드시 일어나므로 전체 확률은 1입니다. 따라서 전체 1에서 제시간 도착 확률을 빼는 공식(1 - p)으로 지연 확률 식을 구했습니다.',
            formula: '\\text{늦을 확률} = 1 - (\\text{제시간 도착 확률})',
            substitution: `1 - ${onTimeProb} = ${delayProb}`,
            resultText: `전체 확률 1에서 제시간 도착 확률을 빼면 늦을 확률은 ${delayPercent}%예요.`
        },
        {
            concept: '4. 동시에 일어나지 않을 두 사건의 확률 (p + q)',
            title: '3분 정도 더 기다렸을 때 탈 수 있는 확률',
            derivation: '정시에 바로 타는 경우와 조금 늦어 3분 이내에 타는 경우는 서로 겹치지 않고 동시에 일어나지 않는 두 사건이므로, 각 사건의 확률을 더하는 공식(p + q)을 이용해 전체 탑승 가능 확률 식을 도출했습니다.',
            formula: '\\text{탑승 확률} = (\\text{제시간 확률}) + (\\text{3분 내 도착 확률})',
            substitution: `${onTimeProb} + ${extraProb} = ${withinExtraProb}`,
            resultText: `제시간에 올 확률(${onTimePercent}%)과 3분 안에 뒤따라 올 확률(${extraPercent}%)을 더하면 총 ${withinExtraPercent}%입니다.`
        }
    ];
    return {
        trafficLabel: traffic.label,
        onTimePercent,
        delayPercent,
        withinExtraPercent,
        steps
    };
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

//# sourceMappingURL=%5Broot-of-the-server%5D__0m1ww7174_2fs._.js.map