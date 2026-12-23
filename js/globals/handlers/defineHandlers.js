import { popupAlert } from '../../systems/errors/handlers/popupAlert.js';
import { changePageTo } from '../../systems/navigation/changePageTo.js';
import { ERRORS_HANDLERS_KEYS, FEATURES_HANDLERS_KEYS } from '../constants/handlersKeys.js';
import { fetchInfo } from '../katherInfo/fetchInfo.js';
import { saveInfo } from '../katherInfo/saveInfo.js';
import { navbarNavigation } from '../navBar/navbarNavigation.js';
import { popstateHandler } from '../popstate/popstateHandler.js';
import { popupShow } from '../popup/popupManipulation.js';


export const featuresHandlers = () => ({
    [FEATURES_HANDLERS_KEYS.POPUP_SHOW]: popupShow,
    [FEATURES_HANDLERS_KEYS.CHANGE_PAGE_TO]: changePageTo,
    [FEATURES_HANDLERS_KEYS.FETCH_INFO]: fetchInfo,
    [FEATURES_HANDLERS_KEYS.SAVE_INFO]: saveInfo,
    [FEATURES_HANDLERS_KEYS.NAVBAR_NAVIGATION]: navbarNavigation,
    [FEATURES_HANDLERS_KEYS.POPSTATE_HANDLER]: popstateHandler,
});

export const errorsHandlers = () => ({
    [ERRORS_HANDLERS_KEYS.POPUP_ALERT]: popupAlert,
});