import { METHODS } from '../../../constants/methods.js';
import {
    initPageEventSystemMaker,
    initRegisterHandler,
    initRegisterEvent,
} from '../../../systems/event/customize.js';
import { EventSystem } from '../../../systems/event/EventSystem.js';
import { FEATURES_EVENTS_KEYS, FEATURES_SYSTEM_NAME } from '../../constants/eventsKeys.js';
import { FEATURES_HANDLERS_KEYS } from '../../constants/handlersKeys.js';


export const makeFeaturesEventSystem = initPageEventSystemMaker(FEATURES_SYSTEM_NAME, EventSystem);

const registerHandlerPopupShow = initRegisterHandler(FEATURES_HANDLERS_KEYS.POPUP_SHOW);
const registerEventPopupShow = initRegisterEvent(
    FEATURES_EVENTS_KEYS.POPUP_SHOW,
    [
        FEATURES_HANDLERS_KEYS.POPUP_SHOW,
    ],
    METHODS.EMIT,
    METHODS.ON,
    false,
    false,
);
const registerHandlerChangePageTo = initRegisterHandler(FEATURES_HANDLERS_KEYS.CHANGE_PAGE_TO);
const registerEventNavigateTo = initRegisterEvent(
    FEATURES_EVENTS_KEYS.NAVIGATE_TO,
    [
        FEATURES_HANDLERS_KEYS.CHANGE_PAGE_TO,
    ],
    METHODS.CHAINED_EMIT,
    METHODS.ON,
    false,
    false,
);

const registerHandlerFetchInfo = initRegisterHandler(FEATURES_HANDLERS_KEYS.FETCH_INFO);
const registerHandlerSaveInfo = initRegisterHandler(FEATURES_HANDLERS_KEYS.SAVE_INFO);
const registerEventGetKatherInfo = initRegisterEvent(
    FEATURES_EVENTS_KEYS.GET_KATHER_INFO,
    [
        FEATURES_HANDLERS_KEYS.FETCH_INFO,
        FEATURES_HANDLERS_KEYS.SAVE_INFO,
    ],
    METHODS.CHAINED_EMIT,
    METHODS.ONCE,
    false,
    false,
);

const registerHandlerNavbarNavigation = initRegisterHandler(FEATURES_HANDLERS_KEYS.NAVBAR_NAVIGATION);
const registerEventNavigateNavbar = initRegisterEvent(
    FEATURES_EVENTS_KEYS.NAVIGATE_NAVBAR,
    [
        FEATURES_HANDLERS_KEYS.NAVBAR_NAVIGATION,
        FEATURES_HANDLERS_KEYS.CHANGE_PAGE_TO,
    ],
    METHODS.CHAINED_EMIT,
    METHODS.ON,
    true,
    false,
);

const registerHandlerPopstateHandler = initRegisterHandler(FEATURES_HANDLERS_KEYS.POPSTATE_HANDLER);
const registerEventHandlePopstate = initRegisterEvent(
    FEATURES_EVENTS_KEYS.HANDLE_POPSTATE,
    [
        FEATURES_HANDLERS_KEYS.POPSTATE_HANDLER,
        FEATURES_HANDLERS_KEYS.CHANGE_PAGE_TO,
    ],
    METHODS.CHAINED_EMIT,
    METHODS.ON,
    false,
    false,
);

export const registerFeaturesCustom = (eventSystem, handlers) => {
    registerHandlerPopupShow(eventSystem, handlers[FEATURES_HANDLERS_KEYS.POPUP_SHOW]);

    registerEventPopupShow(eventSystem);


    registerHandlerChangePageTo(eventSystem, handlers[FEATURES_HANDLERS_KEYS.CHANGE_PAGE_TO]);

    registerEventNavigateTo(eventSystem);

    registerHandlerFetchInfo(eventSystem, handlers[FEATURES_HANDLERS_KEYS.FETCH_INFO]);
    registerHandlerSaveInfo(eventSystem, handlers[FEATURES_HANDLERS_KEYS.SAVE_INFO]);

    registerEventGetKatherInfo(eventSystem);

    registerHandlerNavbarNavigation(eventSystem, handlers[FEATURES_HANDLERS_KEYS.NAVBAR_NAVIGATION]);

    registerEventNavigateNavbar(eventSystem);

    registerHandlerPopstateHandler(eventSystem, handlers[FEATURES_HANDLERS_KEYS.POPSTATE_HANDLER]);

    registerEventHandlePopstate(eventSystem);
};