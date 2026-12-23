import { DOM_ELEMENTS_IDS } from '../constants/dom.js';


export const generatePlayGroundHtml = () => {
    return `
        <main id="play-ground-container" aria-labelledby="play-ground-title" class="min-h-dvh w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-24 sm:pt-28 pb-24 flex flex-col items-center">
            <div class="animate-page-in w-full max-w-2xl flex flex-col items-center">
                <h1 id="play-ground-title" class="text-3xl sm:text-4xl font-black tracking-widest text-slate-900 mb-8 text-center">
                    HAVE FUN.
                </h1>
                <section id="play-ground-fun" aria-label="API playground" class="w-full flex flex-col gap-6">
                    <div id="play-ground-fun-send" class="w-full flex flex-col gap-4 items-center">
                        <input id="${DOM_ELEMENTS_IDS.ENDPOINT_INPUT}" type="text" aria-label="API request path" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Type something here..." class="w-full px-5 sm:px-6 py-3.5 rounded-full bg-white text-slate-900 shadow-md border border-black/5 text-base tracking-wide placeholder:text-slate-500 transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e3d4c1]">

                        <div id="play-ground-fun-send-buttons" class="flex flex-wrap justify-center items-center gap-2.5 sm:gap-3">
                            <button type="button" id="${DOM_ELEMENTS_IDS.SUGGEST_BTN}" class="whitespace-nowrap cursor-pointer select-none touch-manipulation px-5 py-2.5 sm:py-2 bg-amber-100 text-slate-900 border border-black/5 rounded-full font-semibold text-xs sm:text-sm tracking-wide shadow-sm transition duration-200 hover:bg-white hover:shadow-md active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e3d4c1]">suggest</button>
                            <button type="button" id="${DOM_ELEMENTS_IDS.SEND_CANCEL_BTN}" class="whitespace-nowrap cursor-pointer select-none touch-manipulation px-5 py-2.5 sm:py-2 bg-slate-900 text-amber-100 rounded-full font-semibold text-xs sm:text-sm tracking-wide shadow-md transition duration-200 hover:bg-slate-800 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e3d4c1]">send</button>
                            <button type="button" id="${DOM_ELEMENTS_IDS.CLEAR_BTN}" class="whitespace-nowrap cursor-pointer select-none touch-manipulation px-5 py-2.5 sm:py-2 bg-black/5 text-slate-700 rounded-full font-semibold text-xs sm:text-sm tracking-wide transition duration-200 hover:bg-black/10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e3d4c1]">clear</button>
                        </div>
                    </div>

                    <section id="play-ground-fun-response" aria-label="API response" class="w-full">
                        <div id="${DOM_ELEMENTS_IDS.RESPONSE_JSON}" class="w-full bg-amber-50/40 border border-black/5 text-slate-700 rounded-2xl p-4 sm:p-6 text-xs sm:text-sm font-medium tracking-wide leading-relaxed shadow-inner min-h-[140px] flex items-center justify-center">
                            <pre id="response-json" class="max-h-80 w-full min-w-0 overflow-auto bg-[#111C32] text-slate-200 p-4 rounded-lg font-mono text-xs md:text-sm tracking-normal leading-relaxed border border-slate-800 scrollbar-thin"><code>Nothing here yet, try some of our suggestions !!</code></pre>
                        </div>
                    </section>
                </section>
            </div>
        </main>
    `;
};