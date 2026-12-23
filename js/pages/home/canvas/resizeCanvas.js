import { ROUTES } from '../../../constants/routes.js';
import { getCachedRouteVal } from '../../../routes/routes.js';

export const initCanvasSize = (routeVal) => {
    const canvas = routeVal.depot.states.homeState.elements.versesCanvas;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
};

export const resizeCanvas = () => {
    const routeVal = getCachedRouteVal(ROUTES.HOME);
    const timers = routeVal.depot.states.homeState.core.timers;

    clearTimeout(timers.canvasResizeId);
    timers.canvasResizeId = setTimeout(() => { initCanvasSize(routeVal) }, 250);
};