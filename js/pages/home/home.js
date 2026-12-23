import { homeHtml as generateHtml } from './html/homeHtml.js';
import { prepareHomeEventsSystems as prepareEventsSystems } from './events/eventsSystems.js';
import { functionsToRunOnPageLoad } from './specials/onPageLoad.js';
import { functionsToRunOnPageClose } from './specials/onPageClose.js';
import { BACKUP_VERSES } from './fetchData/backup.js';

export const initHomePageRoute = () => ({
    generateHtml, prepareEventsSystems,
    eventsSystems: null,
    specials: { functionsToRunOnPageLoad, functionsToRunOnPageClose },
    depot: {
        pools: {
            activeVerseHolders: [],
            inactiveVerseHolders: [],
            usedVerses: [],
            unusedVerses: [...BACKUP_VERSES],
            clearOnClose: false,
        }
    },
});