import { getGlobalDepotValue } from '../../globals/globalVariables/globalDepot.js';
import { makeAbortController } from '../../utils/abortController.js';
import { errorManager } from '../errors/errorManager.js';

const putHtml = (generateHtml) => {
    const dynamicContainer = getGlobalDepotValue('dynamicContainer', []);
    dynamicContainer.innerHTML = generateHtml();
};

export const activeEventSystemListeners = (eventSystemListeners, eventSystem, signal) => {
    for (const [receiver, events] of eventSystemListeners) {
        const eventLen = events.length;
        for (let i = 0; i < eventLen; i++) {
            const listeners = events[i].listeners;
            const listenersLen = listeners.length;
            for (let j = 0; j < listenersLen; j++) {
                listeners[j](receiver, events[i].event, eventSystem, signal);
            }
        }
    }
}

export const activeEventsSystems = (eventsSystems) => {
    for (const [name, eventSystemInfo] of eventsSystems) {
        eventSystemInfo.abortController = makeAbortController();
        eventSystemInfo.eventSystem = eventSystemInfo.eventSystemMaker();
        eventSystemInfo.customEventsRegister(
            eventSystemInfo.eventSystem,
            eventSystemInfo.handlers(),
        );
        activeEventSystemListeners(
            eventSystemInfo.getMappedReceivers(), 
            eventSystemInfo.eventSystem, 
            eventSystemInfo.abortController.signal,
        );
    }
    return eventsSystems;
};


export const initPage = async (routeVal) => {
    putHtml(routeVal.generateHtml);

    routeVal.eventsSystems = activeEventsSystems(routeVal.prepareEventsSystems());
    
    const errors = [];
    for (const func of routeVal.specials.functionsToRunOnPageLoad()) {
        try {
            await func(routeVal);
        } catch (error) {
            errors.push(error);
        }
    }

    if (errors.length > 0) {
        await errorManager({ result: { errors } });
    }
};