import { initEmitListener } from '../../../../systems/event/listeners.js';
import { mapReceivers } from '../../../../utils/mapReceivers.js';
import { MAIN_EVENTS_KEYS } from '../../constants/eventsKeys.js';

const moreToggleEmitListener = initEmitListener(
    MAIN_EVENTS_KEYS.MORE_TOGGLE,
    {},
);

const documentationMainReceivers = () => {
    const receivers = new Map();

    receivers.set('[id$="-more"]', [
            {
                event: 'click',
                listeners: [moreToggleEmitListener],
            },
        ]
    );
    return receivers;
};

export const getDocumentationMainMappedReceivers = () => mapReceivers(documentationMainReceivers);