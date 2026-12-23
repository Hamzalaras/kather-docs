import { FEATURES_EVENTS_KEYS, FEATURES_SYSTEM_NAME } from '../../../globals/constants/eventsKeys.js';
import { getAGlobalEventSystem } from '../../../globals/globalVariables/globalEventsSystems.js';


export const popupAlert = async (context) => {
    const error = context.error;
    const featuresEventSystem = getAGlobalEventSystem(FEATURES_SYSTEM_NAME);

    await featuresEventSystem.trigger(
        FEATURES_EVENTS_KEYS.POPUP_SHOW,
        {
            popupTitle: error.name || 'UNEXPECTED ERROR',
            popupContent: error.friendlyMessage || 'An unexpected error has occur :(',
        }
    );
};