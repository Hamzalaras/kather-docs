import { initEmitListener } from '../../../../systems/event/listeners.js';
import { mapReceivers } from '../../../../utils/mapReceivers.js';
import { MAIN_EVENTS_KEYS } from '../../constants/eventsKeys.js';
import { DOM_EVENTS } from '../../../../constants/domEvents.js';
import { DOM_ELEMENTS_IDS } from '../../constants/dom.js';

const handleSendCancelButtonListener = initEmitListener(
    MAIN_EVENTS_KEYS.HANDLE_SEND_CANCEL_BUTTON,
    {}
);

const responseClearListener = initEmitListener(
    MAIN_EVENTS_KEYS.RESPONSE_CLEAR,
    {}
);

const handleSuggestButtonListener = initEmitListener(
    MAIN_EVENTS_KEYS.HANDLE_SUGGEST_BUTTON,
    {}
);

const playGroundMainReceivers = () => {
    const receivers = new Map();
    receivers.set(`#${DOM_ELEMENTS_IDS.SUGGEST_BTN}`, [
            {
                event: DOM_EVENTS.CLICK,
                listeners: [handleSuggestButtonListener],
            },
        ]
    );
    receivers.set(`#${DOM_ELEMENTS_IDS.SEND_CANCEL_BTN}`, [
            {
                event: DOM_EVENTS.CLICK,
                listeners: [handleSendCancelButtonListener],
            },
        ]
    );
    receivers.set(`#${DOM_ELEMENTS_IDS.CLEAR_BTN}`, [
            {
                event: DOM_EVENTS.CLICK,
                listeners: [responseClearListener],
            },
        ]
    );
    return receivers;
};


export const getPlayGroundMainMappedReceivers = () => mapReceivers(playGroundMainReceivers);