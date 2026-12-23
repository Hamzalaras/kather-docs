import { MAIN_HANDLERS_KEYS } from '../constants/handlersKeys.js';
import { getAGlobalEventSystem } from '../../../globals/globalVariables/globalEventsSystems.js';
import { FEATURES_EVENTS_KEYS, FEATURES_SYSTEM_NAME } from '../../../globals/constants/eventsKeys.js';
import { errorManager } from '../../../systems/errors/errorManager.js';
import { resizeCanvas } from '../canvas/resizeCanvas.js';

export const mainHandlers = () => {
    const featuresEventSystem = getAGlobalEventSystem(FEATURES_SYSTEM_NAME);

    return {
        [MAIN_HANDLERS_KEYS.EMIT_NAVIGATE_TO]: async (context, next) => {
            const eventOutcome = await featuresEventSystem.trigger(FEATURES_EVENTS_KEYS.NAVIGATE_TO, context);
            await errorManager(eventOutcome);
            next();
        },
        [MAIN_HANDLERS_KEYS.RESIZE_CANVAS]: resizeCanvas,
    };
};