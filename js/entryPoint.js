import { CURRENT_PATH } from './constants/routes.js';
import { FEATURES_EVENTS_KEYS, FEATURES_SYSTEM_NAME } from './globals/constants/eventsKeys.js';
import { setInGlobalDepotValue } from './globals/globalVariables/globalDepot.js';
import { getAGlobalEventSystem } from './globals/globalVariables/globalEventsSystems.js';
import { initGlobals } from './globals/initGlobals.js';
import { initRoutes } from './routes/initRoutes.js';
import { getRouteVal } from './routes/routes.js';
import { initPage } from './systems/navigation/initPage.js';
import { getCurrentPath } from './systems/navigation/pathManipulation.js';


const initUtils = () => {
    initGlobals();
};

const setupPage = async() => {
    initRoutes();
    const currentPath = getCurrentPath();
    const routeVal = await getRouteVal(currentPath);
    await initPage(routeVal);
    setInGlobalDepotValue(currentPath, CURRENT_PATH, []);
};

export const startApp = async () => {
    initUtils();

    const featureEventSystem = getAGlobalEventSystem(FEATURES_SYSTEM_NAME);
    featureEventSystem.trigger(FEATURES_EVENTS_KEYS.GET_KATHER_INFO, {});
    try {
        await setupPage();
    } catch (error) {
        console.error(error);
    }
};