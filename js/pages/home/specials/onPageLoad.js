import { startFetchLines } from '../fetchData/fetch.js';
import { hideNavbar } from '../../../globals/navBar/navbarManipulation.js';
import { initHomeState } from './funcs/initHomeState.js';
import { initCanvasSize } from '../canvas/resizeCanvas.js';
import { startVersesLoop } from '../animations/verses/startVersesLoop.js';

export const functionsToRunOnPageLoad = () => ([
    hideNavbar, initHomeState, initCanvasSize,
    startVersesLoop,
    routeVal => { startFetchLines(routeVal) },
]);