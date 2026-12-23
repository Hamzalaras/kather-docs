import { initEmitListener } from '../../../../systems/event/listeners.js';
import { MAIN_EVENTS_KEYS } from '../../constants/eventsKeys.js';
import { mapReceivers } from '../../../../utils/mapReceivers.js';
import { DOM_EVENTS } from '../../../../constants/domEvents.js';
import { DOM_ELEMENTS_IDS } from '../../constants/dom.js';
import { ROUTES } from '../../../../constants/routes.js';

const navigateListener = initEmitListener(
    MAIN_EVENTS_KEYS.NAVIGATE,
    {
        addToHistory: true,
        targetPath: ROUTES.DOCUMENTATION,
    },
);

const canvasResizeListener = initEmitListener(
    MAIN_EVENTS_KEYS.CANVAS_RESIZE,
    {},
);

const homeMainReceivers = () => {
    const receivers = new Map();
    receivers.set(`#${DOM_ELEMENTS_IDS.EXPLORE_BTN}`, [
            {
                event: DOM_EVENTS.CLICK,
                listeners: [navigateListener],
            },
        ]
    );
    receivers.set(window, [
            {
                event: DOM_EVENTS.RESIZE,
                listeners: [canvasResizeListener],
            },
        ]
    );
    return receivers;
};

export const getHomeMainMappedReceivers = () => mapReceivers(homeMainReceivers);