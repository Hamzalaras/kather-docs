import { setInGlobalDepotValue } from '../globalVariables/globalDepot.js';
import { KATHER_INFO_KEYS } from './constants.js';

export const saveInfo = (context, next) => {
    const katherInfo = context.katherInfo;
    if (context.aborted || !katherInfo) {
        return next();
    }

    setInGlobalDepotValue(katherInfo.poets.pagination.total, KATHER_INFO_KEYS.POETS_TOTAL, [KATHER_INFO_KEYS.MAIN_KEY]);
    setInGlobalDepotValue(katherInfo.poems.pagination.total, KATHER_INFO_KEYS.POEMS_TOTAL, [KATHER_INFO_KEYS.MAIN_KEY]);
    setInGlobalDepotValue(katherInfo.lines.pagination.total, KATHER_INFO_KEYS.LINES_TOTAL, [KATHER_INFO_KEYS.MAIN_KEY]);
    setInGlobalDepotValue(katherInfo.verses.pagination.total, KATHER_INFO_KEYS.VERSES_TOTAL, [KATHER_INFO_KEYS.MAIN_KEY]);
    setInGlobalDepotValue(katherInfo.versesPoemType1.pagination.total, KATHER_INFO_KEYS.VERSES_TOTAL_POEM_TYPE_1, [KATHER_INFO_KEYS.MAIN_KEY]);

    const catalogData = katherInfo.catalog.data;
    const catalogKeys = Object.keys(catalogData);
    for (let i = 0; i < catalogKeys.length; i++) {
        setInGlobalDepotValue(catalogData[catalogKeys[i]], catalogKeys[i], [KATHER_INFO_KEYS.MAIN_KEY, KATHER_INFO_KEYS.CATALOG_KEY]);
    }
    next();
};