import { CURRENT_PATH } from '../../constants/routes.js';
import { getCurrentPath } from '../../systems/navigation/pathManipulation.js';
import { getGlobalDepotValue } from '../globalVariables/globalDepot.js';

export const popstateHandler = async (context, next) => {

    context.currentPath = getGlobalDepotValue(CURRENT_PATH, []);
    context.targetPath = getCurrentPath();
    next();
};