module.exports=["[project]/app/api/route-info/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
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
function formatKoreanTime() {
    return new Intl.DateTimeFormat('ko-KR', {
        timeZone: 'Asia/Seoul',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    }).format(new Date());
}
async function GET(req) {
    const { searchParams } = new URL(req.url);
    const routeNo = searchParams.get('routeNo') || '413';
    const stopName = searchParams.get('stopName') || '대구중앙중고등학교앞';
    const lat = Number(searchParams.get('lat') || '35.8536');
    const lon = Number(searchParams.get('lon') || '128.6412');
    const stopCoords = [
        ...DEFAULT_CORRIDOR
    ];
    if (!stopCoords.some((s)=>s.name === stopName)) {
        stopCoords.splice(3, 0, {
            name: stopName,
            lat,
            lon
        });
    }
    const liveBuses = [];
    try {
        if (process.env.DAEGU_BIS_KEY) {
            const encodedKey = encodeURIComponent(process.env.DAEGU_BIS_KEY);
            const routeSearchUrl = `https://apis.data.go.kr/6270000/dbmsapi01/getRoute?serviceKey=${encodedKey}&routeNo=${encodeURIComponent(routeNo)}&_type=json`;
            const routeRes = await fetch(routeSearchUrl, {
                next: {
                    revalidate: 86400
                }
            });
            if (routeRes.ok) {
                const text = await routeRes.text();
                if (text.startsWith('{')) {
                    const json = JSON.parse(text);
                    const raw = json?.response?.body?.items?.item || [];
                    const items = Array.isArray(raw) ? raw : [
                        raw
                    ];
                    const matched = items.find((it)=>String(it.routeNo) === routeNo) || items[0];
                    if (matched?.routeId) {
                        const posUrl = `https://apis.data.go.kr/6270000/dbmsapi01/getBusPos?serviceKey=${encodedKey}&routeId=${matched.routeId}&_type=json`;
                        const posRes = await fetch(posUrl, {
                            cache: 'no-store'
                        });
                        if (posRes.ok) {
                            const posText = await posRes.text();
                            if (posText.startsWith('{')) {
                                const posJson = JSON.parse(posText);
                                const rawPos = posJson?.response?.body?.items?.item || [];
                                const posList = Array.isArray(rawPos) ? rawPos : [
                                    rawPos
                                ];
                                posList.slice(0, 6).forEach((bus, idx)=>{
                                    const bLat = Number(bus.yPos || 0);
                                    const bLon = Number(bus.xPos || 0);
                                    if (bLat > 35 && bLon > 127) {
                                        liveBuses.push({
                                            id: `${routeNo}_${idx}`,
                                            routeNo,
                                            vhcNo: String(bus.vhcNo2 || bus.vhcNo || `대구70자${1200 + idx}`),
                                            currentStop: String(bus.bsNm || stopName),
                                            lat: bLat,
                                            lon: bLon
                                        });
                                    }
                                });
                            }
                        }
                    }
                }
            }
        }
    } catch (e) {
        console.error('노선 상세 조회 오류:', e);
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        routeNo,
        startStop: stopCoords[0].name,
        endStop: stopCoords[stopCoords.length - 1].name,
        intervalMin: routeNo.startsWith('급행') ? '8~11분' : '11~15분',
        firstLastTime: '05:30 ~ 22:45',
        stops: stopCoords.map((s)=>s.name),
        stopCoords,
        liveBuses,
        updatedAt: formatKoreanTime()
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

//# sourceMappingURL=%5Broot-of-the-server%5D__18w3ev_vfrj_p._.js.map