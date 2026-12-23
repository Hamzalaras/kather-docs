import { makeVerseHolderConfig } from '../config/homeConfig.js';
import { DOM_ELEMENTS_IDS } from '../constants/dom.js';
import { VerseHolder } from '../verseHolder/VerseHolder.js';

export const makeHomeState = () => ({
    elements: (() => {
        const versesCanvas = document.querySelector(`#${DOM_ELEMENTS_IDS.VERSES_CANVAS}`);
        return {
            homeContainer: document.querySelector(`#${DOM_ELEMENTS_IDS.HOME_CONTAINER}`),
            versesCanvas,
            versesCanvasCtx: versesCanvas.getContext('2d'),
        };
    })(),

    core: {
        configs: {
            verseHolderConfig: makeVerseHolderConfig(),
        },
        timers: {
            fetchId: null,
            canvasResizeId: null,
        },
        animations: {
            versesAnimation: {
                isActive: false,
                lastLoop: null,
                nextVerseSpawn: null,
                lastFrameId: null,
                reset() {
                    this.isActive = false;
                    this.lastLoop = null;
                    this.nextVerseSpawn = null;
                    this.lastFrameId = null;
                },
            },
        },
    },

    entities: {
        classes: {
            VerseHolder,
        },
        pools: null,
    },
});