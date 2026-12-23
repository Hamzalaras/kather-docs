import { errorManager } from '../errors/errorManager.js';

export const closeAbortController = (eventSystemInfo) => {
    eventSystemInfo.abortController.controller.abort('Close page');
    eventSystemInfo.abortController.controller = null;
    eventSystemInfo.abortController.signal = null;
    eventSystemInfo.abortController = null;
};

export const closeEventsSystem = (routeVal) => {
    for (const [, eventSystemInfo] of routeVal.eventsSystems) {
        closeAbortController(eventSystemInfo);
        eventSystemInfo.eventSystem.reset();
        eventSystemInfo.eventSystem = null;
    }
};


const clearDepot = (objToClear) => {
    for (const key of Object.keys(objToClear)) {
        const val = objToClear[key];
        if (val && typeof val === 'object' && !Array.isArray(val)) {
            if (val.clearOnClose) {
                delete objToClear[key];
            } else {
                clearDepot(val);
            }
        }
    }
};


export const closePage = async (routeVal) => {
    const errors = [];
    for (const func of routeVal.specials.functionsToRunOnPageClose()) {
        try {
            await func(routeVal);
        } catch (error) {
            errors.push(error);
        }
    }
    if (errors.length > 0) {
        await errorManager({ result: { errors } });
    }

    closeEventsSystem(routeVal);
    clearDepot(routeVal.depot);
};