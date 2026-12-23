import { SUGGESTION_ENDPOINTS } from '../../../../constants/params.js';
import { KATHER_INFO_KEYS } from '../../../../globals/katherInfo/constants.js';
import { getGlobalDepotValue } from '../../../../globals/globalVariables/globalDepot.js';
import { randomArrEle, randomSkip } from '../../../../utils/randoms.js';
import { getCachedRouteVal } from '../../../../routes/routes.js';
import { ROUTES } from '../../../../constants/routes.js';

const shuffle = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
};

const pickWeightedEndpoint = (endpoints) => {
    const totalWeight = endpoints.reduce((sum, ep) => sum + (ep.weight ?? 1), 0);
    let roll = Math.random() * totalWeight;

    for (const ep of endpoints) {
        roll -= ep.weight ?? 1;
        if (roll <= 0) return ep;
    }

    return endpoints[endpoints.length - 1];
};

const pickCatalogValue = (item, modes) => {
    if (!item || typeof item !== 'object') return null;

    const candidates = modes
        .map((mode) => {
            const raw = item[mode];
            if (Array.isArray(raw)) {
                const clean = raw.filter((v) => typeof v === 'string' && v.trim() !== '');
                return clean.length ? randomArrEle(clean) : null;
            }
            return raw;
        })
        .filter((val) => val !== undefined && val !== null && val !== '');

    return candidates.length ? randomArrEle(candidates) : null;
};

const pickStaticValue = (values) => {
    if (!Array.isArray(values) || !values.length) return null;
    return randomArrEle(values);
};

const resolveParamValue = (descriptor) => {
    if (!descriptor) return null;

    if (descriptor.type === 'static') {
        return pickStaticValue(descriptor.values);
    }

    if (descriptor.type === 'catalog') {
        const list = getGlobalDepotValue(descriptor.key, [KATHER_INFO_KEYS.MAIN_KEY, KATHER_INFO_KEYS.CATALOG_KEY]) || [];
        if (!list.length) return null;
        return pickCatalogValue(randomArrEle(list), descriptor.modes);
    }

    return null;
};

const buildQueryString = (paramsDef) => {
    if (!paramsDef) return '';

    const entries = Object.entries(paramsDef);
    if (!entries.length) return '';

    const upper = Math.min(2, entries.length);
    const lower = Math.min(1, upper);
    const targetCount = Math.floor(Math.random() * (upper - lower + 1)) + lower;

    const queryParts = [];

    for (const [paramName, descriptor] of shuffle(entries)) {
        if (queryParts.length >= targetCount) break;

        const value = resolveParamValue(descriptor);
        if (value === null || value === undefined || value === '') continue;

        queryParts.push(`${paramName}=${String(value)}`);
    }

    return queryParts.length ? `?${queryParts.join('&')}` : '';
};

export const buildSuggestion = () => {
    const available = SUGGESTION_ENDPOINTS.filter((ep) => {
        if (typeof ep.url !== 'function') return true;
        return ep.totalKey ? getGlobalDepotValue(ep.totalKey, [KATHER_INFO_KEYS.MAIN_KEY]) > 0 : false;
    });

    if (!available.length) return '';

    const selected = pickWeightedEndpoint(available);
    const baseUrl = typeof selected.url === 'function'
        ? selected.url(randomSkip(getGlobalDepotValue(selected.totalKey, [KATHER_INFO_KEYS.MAIN_KEY]) + 1))
        : selected.url;

    const query = buildQueryString(selected.params);
    return `${baseUrl}${query}`;
};

export const suggestButtonHandler = () => {
    const suggestion = buildSuggestion();
    if (suggestion) {
        getCachedRouteVal(ROUTES.PLAY_GROUND).depot.states.playGroundState.elements.endpointInput.value = suggestion;
    }
};