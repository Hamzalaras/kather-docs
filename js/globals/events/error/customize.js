import { METHODS } from '../../../constants/methods.js';
import { initPageEventSystemMaker, initRegisterEvent, initRegisterHandler } from '../../../systems/event/customize.js';
import { EventSystem } from '../../../systems/event/EventSystem.js';
import { ERRORS_EVENTS_KEYS, ERRORS_SYSTEM_NAME } from '../../constants/eventsKeys.js';
import { ERRORS_HANDLERS_KEYS } from '../../constants/handlersKeys.js';


export const makeErrorEventSystem = initPageEventSystemMaker(ERRORS_SYSTEM_NAME, EventSystem);

const registerHandlerPopupAlert = initRegisterHandler(ERRORS_HANDLERS_KEYS.POPUP_ALERT);

const registerEventUnexpected = initRegisterEvent(
    ERRORS_EVENTS_KEYS.HANDLE_UNEXPECTED_ERROR,
    [
        ERRORS_HANDLERS_KEYS.POPUP_ALERT,
    ],
    METHODS.EMIT,
    METHODS.ON,
    false,
    false,
);

export const registerErrorsCustom = (eventSystem, handlers) => {
    registerHandlerPopupAlert(eventSystem, handlers[ERRORS_HANDLERS_KEYS.POPUP_ALERT]);

    registerEventUnexpected(eventSystem);
};