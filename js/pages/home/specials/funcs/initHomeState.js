import { makeHomeState } from '../../state/homeState.js';


export const initHomeState = (routeVal) => {
    const homeState = makeHomeState();
    homeState.entities.pools = routeVal.depot.pools;

    routeVal.depot.states = {
        homeState,
        clearOnClose: true,
    };
};