
export const globalDepot = {
    dynamicContainer: document.querySelector('#dynamic-container'),
};

export const setInGlobalDepotValue = (value, mainKey, deepKeys = []) => {
    let holder = globalDepot;
    if (holder == null || typeof holder !== 'object') return false;

    for (const deepKey of deepKeys) {
        if (holder[deepKey] === undefined) {
            holder[deepKey] = {};
        }

        holder = holder[deepKey];
        if (holder == null || typeof holder !== 'object') return false;
    }

    holder[mainKey] = value;
    return true;
};

export const getGlobalDepotValue = (mainKey, deepKeys = []) => {
    let holder = globalDepot;
    if (holder == null || typeof holder !== 'object') return undefined;

    for (const deepKey of deepKeys) {
        holder = holder[deepKey];
        if (holder == null || typeof holder !== 'object') return undefined;
    }

    return holder[mainKey];
};