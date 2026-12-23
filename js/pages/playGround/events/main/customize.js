import { METHODS } from '../../../../constants/methods.js';
import { initPageEventSystemMaker, initRegisterHandler, initRegisterEvent } from '../../../../systems/event/customize.js';
import { EventSystem } from '../../../../systems/event/EventSystem.js';
import { MAIN_EVENTS_KEYS, MAIN_SYSTEM_NAME } from '../../constants/eventsKeys.js';
import { MAIN_HANDLERS_KEYS } from '../../constants/handlersKeys.js';

export const makePlayGroundMainEventSystem = initPageEventSystemMaker(MAIN_SYSTEM_NAME, EventSystem);

const registerHandlerClearResponse = initRegisterHandler(MAIN_HANDLERS_KEYS.CLEAR_RESPONSE);
const registerEventResponseClear = initRegisterEvent(
    MAIN_EVENTS_KEYS.RESPONSE_CLEAR,
    [
        MAIN_HANDLERS_KEYS.CLEAR_RESPONSE,
    ],
    METHODS.EMIT,
    METHODS.ON,
    false,
    false,
);

const registerHandlerToggleVisibility = initRegisterHandler(MAIN_HANDLERS_KEYS.TOGGLE_VISIBILITY);
const registerHandlerSendApiCall = initRegisterHandler(MAIN_HANDLERS_KEYS.SEND_API_CALL);
const registerEventGetApiResponse = initRegisterEvent(
    MAIN_EVENTS_KEYS.GET_API_RESPONSE,
    [
        MAIN_HANDLERS_KEYS.TOGGLE_VISIBILITY,
        MAIN_HANDLERS_KEYS.SEND_API_CALL,
        MAIN_HANDLERS_KEYS.TOGGLE_VISIBILITY,
    ],
    METHODS.CHAINED_EMIT,
    METHODS.ON,
    false,
    false,
);

const registerHandlerSendCancelButtonHandler = initRegisterHandler(MAIN_HANDLERS_KEYS.SEND_CANCEL_BUTTON_HANDLER);
const registerEventHandelSendCancelButton = initRegisterEvent(
    MAIN_EVENTS_KEYS.HANDLE_SEND_CANCEL_BUTTON,
    [
        MAIN_HANDLERS_KEYS.SEND_CANCEL_BUTTON_HANDLER,
    ],
    METHODS.EMIT,
    METHODS.ON,
    false,
    true,
);

const registerHandlerSuggestButtonHandler = initRegisterHandler(MAIN_HANDLERS_KEYS.SUGGEST_BUTTON_HANDLER);
const registerEventHandleSuggestButton = initRegisterEvent(
    MAIN_EVENTS_KEYS.HANDLE_SUGGEST_BUTTON,
    [
        MAIN_HANDLERS_KEYS.SUGGEST_BUTTON_HANDLER,
    ],
    METHODS.EMIT,
    METHODS.ON,
    false,
    false,
);

export const registerPlayGroundMainCustom = (eventSystem, handlers) => {

    registerHandlerClearResponse(eventSystem, handlers[MAIN_HANDLERS_KEYS.CLEAR_RESPONSE]);

    registerEventResponseClear(eventSystem);

    registerHandlerToggleVisibility(eventSystem, handlers[MAIN_HANDLERS_KEYS.TOGGLE_VISIBILITY]);
    registerHandlerSendApiCall(eventSystem, handlers[MAIN_HANDLERS_KEYS.SEND_API_CALL]);

    registerEventGetApiResponse(eventSystem);

    registerHandlerSendCancelButtonHandler(eventSystem, handlers[MAIN_HANDLERS_KEYS.SEND_CANCEL_BUTTON_HANDLER]);

    registerEventHandelSendCancelButton(eventSystem);

    registerHandlerSuggestButtonHandler(eventSystem, handlers[MAIN_HANDLERS_KEYS.SUGGEST_BUTTON_HANDLER]);

    registerEventHandleSuggestButton(eventSystem);
};