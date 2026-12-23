import { API_PREFIX_V1, KATHER_BASE_URL } from '../../../constants/http.js';
import { getGlobalDepotValue } from '../../../globals/globalVariables/globalDepot.js';
import { KATHER_INFO_KEYS } from '../../../globals/katherInfo/constants.js';

const makeIntroConfig = (poetsTotal, poemsTotal, verseTotal) => ({
    title: "KATHER Documentation",
    introText: `KATHER is a REST API for exploring a curated Arabic poetry dataset, covering ${verseTotal?.toLocaleString("en-US") ?? "more than 2.5 million"} verse across ${poetsTotal?.toLocaleString("en-US") ?? "2,500+"} poets and ${poemsTotal?.toLocaleString("en-US") ?? "160,000+"} poems. It provides structured access to poets, poems, individual lines, full verses, poem explanations, audio recitations, and catalog metadata such as eras, countries, poetic seas, quawafi, topics, and poem types, with fast discovery powered by PostgreSQL trigram search. Arabic text is preserved as UTF-8 throughout, and search is designed for browsing and fuzzy matching rather than strict linguistic analysis.`,
    rateLimit: {
        title: "Rate Limit",
        text: "Rate limiting is backed by Redis when available. If you exceed the allowed number of requests within a given window, the API will respond with a 429 Too Many Requests error. Check the response headers for retry timing before making further requests."
    },
    baseUrl: {
        title: "Base URL",
        url1: `${KATHER_BASE_URL}`,
        url2: `${KATHER_BASE_URL}/${API_PREFIX_V1}`
    }
});

const navigationLinks = [
    {
        href: "#query-params",
        label: "Parameters: query parameters",
        id: 'query-params-link',
    },
    {
        href: "#system-endpoint",
        label: "System: system endpoints",
        id: 'system-endpoints-link',
    },
    {
        href: "#catalog-endpoint",
        label: "Catalog: catalog endpoints",
        id: 'catalog-endpoints-link',
    },
    {
        href: "#poets-endpoint",
        label: "Poets: poets endpoints",
        id: 'poets-endpoints-link',
    },
    {
        href: "#poems-endpoint",
        label: "Poems: poems endpoints",
        id: 'poems-endpoints-link',
    },
    {
        href: "#lines-endpoint",
        label: "Lines: lines endpoints",
        id: 'lines-endpoints-link',
    },
    {
        href: "#verses-endpoint",
        label: "Verses: verses endpoints",
        id: 'verses-endpoints-link',
    },
    {
        href: "#errors-documentation",
        label: "Errors: error handling",
        id: 'errors-docs-link',
    }
];

const generateNavigationLink = ({ href, label, id }) => {
    return `
                    <li>
                        <a href="${href}" id="${id}" class="group flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 select-none touch-manipulation transition duration-200 hover:border-[#1B2A4A] hover:bg-slate-50/50 hover:text-[#1B2A4A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e3d4c1]">
                            <span>${label}</span>
                            <span aria-hidden="true" class="shrink-0 text-slate-400 text-xs transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                        </a>
                    </li>
    `;
};

export const generateIntroductionHtml = () => {
    const poetsTotal = getGlobalDepotValue(KATHER_INFO_KEYS.POETS_TOTAL, [KATHER_INFO_KEYS.MAIN_KEY]);
    const poemsTotal = getGlobalDepotValue(KATHER_INFO_KEYS.POEMS_TOTAL, [KATHER_INFO_KEYS.MAIN_KEY]);
    const versesTotal = getGlobalDepotValue(KATHER_INFO_KEYS.VERSES_TOTAL, [KATHER_INFO_KEYS.MAIN_KEY]);

    const introConfig = makeIntroConfig(poetsTotal, poemsTotal, versesTotal);
    return `
        <header id="documentation-introduction" class="max-w-5xl mx-auto p-4 md:p-6 font-sans text-slate-800 space-y-8">
            <div id="intro" class="border-b border-slate-200 pb-6">
                <h1 id="intro-title" class="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mb-3">${introConfig.title}</h1>
                <p id="intro-text" class="text-sm md:text-base text-slate-600 leading-relaxed">
                    ${introConfig.introText}
                </p>
            </div>

            <div id="rate-limit" class="p-4 bg-amber-50/40 border border-amber-200/60 rounded-xl">
                <h2 id="rate-limit-title" class="text-sm font-bold uppercase tracking-wider text-amber-800 mb-1">${introConfig.rateLimit.title}</h2>
                <p id="rate-limit-text" class="text-sm text-slate-600 leading-relaxed">
                    ${introConfig.rateLimit.text}
                </p>
            </div>

            <div id="base-url" class="space-y-2">
                <h2 id="base-url-title" class="text-base font-semibold text-slate-900">${introConfig.baseUrl.title}</h2>
                <p id="base-url-text" class="inline-block max-w-full bg-[#111C32] text-slate-200 px-4 py-3 rounded-xl font-mono text-xs md:text-sm border border-slate-800 shadow-sm whitespace-normal break-all">
                    <code>${introConfig.baseUrl.url1}</code> <span class="text-slate-400 font-sans mx-1.5">or</span> <code>${introConfig.baseUrl.url2}</code>
                </p>
            </div>

            <nav id="links" aria-label="Documentation sections" class="space-y-3">
                <h2 id="links-title" class="text-base font-semibold text-slate-900">Quick Navigation</h2>
                <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    ${navigationLinks.map(link => generateNavigationLink(link)).join('')}
                </ul>
            </nav>
        </header>
    `;
};
