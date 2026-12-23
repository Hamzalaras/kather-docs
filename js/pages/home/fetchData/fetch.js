import { fetchFunc } from '../../../utils/fetchFunc.js';
import { KATHER_ENDPOINTS } from '../../../constants/http.js';
import { randomSkip } from '../../../utils/randoms.js';
import { withTimeout } from '../../../utils/withTimeout.js';
import { NotFoundError } from '../../../systems/errors/AppErrors.js';
import { getGlobalDepotValue } from '../../../globals/globalVariables/globalDepot.js';
import { KATHER_INFO_KEYS } from '../../../globals/katherInfo/constants.js';
import { MAIN_SYSTEM_NAME } from '../constants/eventsKeys.js';
import { errorManager } from '../../../systems/errors/errorManager.js';

export const startFetchLines = async (routeVal) => {
    const pageSignal = routeVal.eventsSystems.get(MAIN_SYSTEM_NAME)?.abortController?.signal;
    if (!pageSignal || pageSignal.aborted) return;

    const urls = new Array(5).fill(`${KATHER_ENDPOINTS.VERSES.BASE}?limit=10&poemType=1`);
    const versesTotal = getGlobalDepotValue(KATHER_INFO_KEYS.VERSES_TOTAL_POEM_TYPE_1, [KATHER_INFO_KEYS.MAIN_KEY]);
    try {
        const response = await Promise.allSettled(urls.map(url => {
                return withTimeout(
                    signal => fetchFunc(`${url}&offset=${randomSkip(versesTotal || 10000)}`, signal),
                    30_000,
                    [pageSignal],
                );
            }
        ));
        if (pageSignal.aborted) {
            return;
        }
        const data = response.filter(res => res.status === 'fulfilled' && res.value?.data)
                                      .flatMap(res => res.value.data);
        if (data.length === 0) {
            throw new NotFoundError(
                'no data received',
                {
                    name: 'NOT FOUND ERROR',
                    friendlyMessage: 'Couldn\'t get data from the api serve :(',
                }
            );
        }
        const pool = routeVal.depot.pools.unusedVerses;
        for (let i = 0; i < data.length; i++) {
            pool.push(data[i].verse);
        }
    } catch(error) {
        await errorManager({ result: { errors: [error] } });
    } finally {
        if (!pageSignal.aborted) {
           routeVal.depot.states.homeState.core.timers.fetchId = setTimeout(() => startFetchLines(routeVal), 30_000);
        }
    }
};

export const clearFetchLines = (routeVal) => {
    const timers = routeVal.depot.states.homeState.core.timers;
    clearTimeout(timers.fetchId);
    timers.fetchId = null;
};
