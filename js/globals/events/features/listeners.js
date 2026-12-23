import { DOM_EVENTS } from '../../../constants/domEvents.js';
import { initEmitListener } from '../../../systems/event/listeners.js';
import { mapReceivers } from '../../../utils/mapReceivers.js';
import { FEATURES_EVENTS_KEYS } from '../../constants/eventsKeys.js';
import { DOM_ELEMENTS_IDS } from '../../navBar/constants/dom.js';

const navigateNavbarListener = initEmitListener(
    FEATURES_EVENTS_KEYS.NAVIGATE_NAVBAR,
    {
        addToHistory: true,
    },
);

const handlePopstateListener = initEmitListener(
    FEATURES_EVENTS_KEYS.HANDLE_POPSTATE,
    {},
);

export const featuresReceivers = () => {
    const receivers = new Map();

    receivers.set(window, [
            {
                event: DOM_EVENTS.POPSTATE,
                listeners: [handlePopstateListener],
            },
        ]
    );
    receivers.set(`#${DOM_ELEMENTS_IDS.NAVBAR_CONTAINER}`, [
            {
                event: DOM_EVENTS.CLICK,
                listeners: [navigateNavbarListener],
            },
        ]
    );

    return receivers;
};

export const getFeaturesMappedReceivers = () => mapReceivers(featuresReceivers);