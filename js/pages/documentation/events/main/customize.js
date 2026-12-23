import { METHODS } from '../../../../constants/methods.js';
import { initPageEventSystemMaker, initRegisterHandler, initRegisterEvent } from '../../../../systems/event/customize.js';
import { EventSystem } from '../../../../systems/event/EventSystem.js';
import { MAIN_EVENTS_KEYS, MAIN_SYSTEM_NAME } from '../../constants/eventsKeys.js';
import { MAIN_HANDLERS_KEYS } from '../../constants/handlersKeys.js';

export const makeDocumentationMainEventSystem = initPageEventSystemMaker(MAIN_SYSTEM_NAME, EventSystem);

const registerHandlerToggleMore = initRegisterHandler(MAIN_HANDLERS_KEYS.TOGGLE_MORE);
const registerEventMoreToggle = initRegisterEvent(
    MAIN_EVENTS_KEYS.MORE_TOGGLE,
    [
        MAIN_HANDLERS_KEYS.TOGGLE_MORE,
    ],
    METHODS.EMIT,
    METHODS.ON,
    false,
    false,
);

export const registerDocumentationMainCustom = (eventSystem, handlers) => {

    registerHandlerToggleMore(eventSystem, handlers[MAIN_HANDLERS_KEYS.TOGGLE_MORE]);

    registerEventMoreToggle(eventSystem);
};