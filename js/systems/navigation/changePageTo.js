import { getRouteVal, getCachedRouteVal } from '../../routes/routes.js';
import { initPage } from './initPage.js';
import { closePage } from './close.js';
import { getTargetPath, addPathToHistory, getCurrentPath } from './pathManipulation.js';
import { setInGlobalDepotValue } from '../../globals/globalVariables/globalDepot.js';
import { CURRENT_PATH } from '../../constants/routes.js';

export const changePageTo = async (context, next) => {

    const {
        eventObject,
        currentPath, targetPath,
        addToHistory,
    } = context;

    const resolvedCurrentPath = currentPath ?? getCurrentPath();
    const resolvedTargetPath = targetPath ?? getTargetPath(eventObject);
    
    if (resolvedCurrentPath === resolvedTargetPath) {
        return next();
    }

    const currentRouteVal = getCachedRouteVal(resolvedCurrentPath);
    if (!currentRouteVal) throw new Error();

    const targetRouteVal = await getRouteVal(resolvedTargetPath);
    if (!targetRouteVal) throw new Error();

    if (addToHistory) {
        addPathToHistory(null, resolvedTargetPath);
    }

    await closePage(currentRouteVal);
    await initPage(targetRouteVal);

    setInGlobalDepotValue(resolvedTargetPath, CURRENT_PATH, []);

    next();
};