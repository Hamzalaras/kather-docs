import { METHODS } from '../../../../constants/methods.js';
import { initPageEventSystemMaker, initRegisterHandler, initRegisterEvent } from '../../../../systems/event/customize.js';
import { EventSystem } from '../../../../systems/event/EventSystem.js';
import { MAIN_EVENTS_KEYS, MAIN_SYSTEM_NAME } from '../../constants/eventsKeys.js';
import { MAIN_HANDLERS_KEYS } from '../../constants/handlersKeys.js';

export const makeHomeMainEventSystem = initPageEventSystemMaker(MAIN_SYSTEM_NAME, EventSystem);

const registerHandlerEmitNavigateTo = initRegisterHandler(MAIN_HANDLERS_KEYS.EMIT_NAVIGATE_TO);
const registerEventNavigate = initRegisterEvent(
    MAIN_EVENTS_KEYS.NAVIGATE,
    [
        MAIN_HANDLERS_KEYS.EMIT_NAVIGATE_TO,
    ],
    METHODS.CHAINED_EMIT,
    METHODS.ON,
    false,
    false,
);

const registerHandlerResizeCanvas = initRegisterHandler(MAIN_HANDLERS_KEYS.RESIZE_CANVAS);
const registerEventCanvasResize = initRegisterEvent(
    MAIN_EVENTS_KEYS.CANVAS_RESIZE,
    [
        MAIN_HANDLERS_KEYS.RESIZE_CANVAS,
    ],
    METHODS.EMIT,
    METHODS.ON,
    false,
    false,
);

export const registerHomeMainCustom = (eventSystem, handlers) => {

    registerHandlerEmitNavigateTo(eventSystem, handlers[MAIN_HANDLERS_KEYS.EMIT_NAVIGATE_TO]);

    registerEventNavigate(eventSystem);

    registerHandlerResizeCanvas(eventSystem, handlers[MAIN_HANDLERS_KEYS.RESIZE_CANVAS]);

    registerEventCanvasResize(eventSystem);
};