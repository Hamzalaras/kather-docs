import { initEmitListener } from '../../../../systems/event/listeners.js';
import { mapReceivers } from '../../../../utils/mapReceivers.js';

const aboutMainReceivers = () => {
    const receivers = new Map();
    return receivers;
};

export const getAboutMainMappedReceivers = () => mapReceivers(aboutMainReceivers);