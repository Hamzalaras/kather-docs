import { ROUTES } from '../../../../constants/routes.js';
import { getCachedRouteVal } from '../../../../routes/routes.js';

export const clearResponse = () => {
    const playGroundState = getCachedRouteVal(ROUTES.PLAY_GROUND).depot.states.playGroundState;
    playGroundState.elements.responseJson.textContent = 'Nothing here yet, try some of our suggestions !!';
};