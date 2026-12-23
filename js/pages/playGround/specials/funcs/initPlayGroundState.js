import { makePlayGroundState } from '../../state/playGroundState.js'


export const initPlayGroundState = (routeVal) => {
    routeVal.depot.states = {
        playGroundState: makePlayGroundState(),
        clearOnClose: true,
    };
};