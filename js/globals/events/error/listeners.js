// import { initEmitListener } from '../../../systems/event/listeners.js'
import { mapReceivers } from '../../../utils/mapReceivers.js';

const errorsReceivers = () => {
    const receivers = new Map();

    return receivers;
};

export const getErrorsMappedReceivers = () => mapReceivers(errorsReceivers);