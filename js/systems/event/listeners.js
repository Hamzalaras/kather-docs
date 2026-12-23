import { errorManager } from '../errors/errorManager.js';

export const initEmitListener = (eventKey, additionalData = {}) => (eventReceiver, eventToListen, eventSystem, signal) => {
    eventReceiver.addEventListener(eventToListen, async eventObject => {
        const eventOutcome = await eventSystem.trigger(eventKey, { ...additionalData, eventObject, eventSystem });
        await errorManager(eventOutcome);
    }, { signal });
};