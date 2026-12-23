import { DOM_ELEMENTS_IDS } from '../constants/dom.js';


export const homeHtml = () => {
    return `
        <main id="${DOM_ELEMENTS_IDS.HOME_CONTAINER}" class="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden">
            <canvas id="${DOM_ELEMENTS_IDS.VERSES_CANVAS}" aria-hidden="true" class="pointer-events-none absolute inset-0 z-0"></canvas>

            <div class="animate-page-in relative z-10 flex flex-col items-center gap-4">
                <h1 id="logo-container" class="w-70 sm:w-105 flex items-center justify-center">
                    <img src="/kather-docs/images/KATHER_logo.png" alt="KATHER" draggable="false" class="w-full object-contain drop-shadow-sm select-none">
                </h1>

                <button id="${DOM_ELEMENTS_IDS.EXPLORE_BTN}" type="button" class="px-6 py-3 bg-amber-100 text-slate-900 font-semibold rounded-lg shadow-lg select-none touch-manipulation cursor-pointer transition duration-200 hover:bg-white hover:shadow-xl active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e3d4c1]">
                    Explore
                </button>
            </div>
        </main>
    `;
};