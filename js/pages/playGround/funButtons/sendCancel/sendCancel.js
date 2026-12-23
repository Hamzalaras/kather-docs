import { getCachedRouteVal } from '../../../../routes/routes.js';
import { ROUTES } from '../../../../constants/routes.js';
import { errorManager } from '../../../../systems/errors/errorManager.js';
import { MAIN_EVENTS_KEYS } from '../../constants/eventsKeys.js';


export const sendCancelButtonHandler = async (context) => {

    const mainEventSystem = context.eventSystem;
    const playGroundState = getCachedRouteVal(ROUTES.PLAY_GROUND).depot.states.playGroundState;

    if (playGroundState.abortController) {
        playGroundState.abortController.controller.abort();
    } else {
        const eventOutcome = await mainEventSystem.trigger(
            MAIN_EVENTS_KEYS.GET_API_RESPONSE,
            { playGroundState }
        );
        await errorManager(eventOutcome);
    }
};