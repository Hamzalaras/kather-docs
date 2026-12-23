import { makeHomeMainEventSystem, registerHomeMainCustom } from './main/customize.js';
import { getHomeMainMappedReceivers } from './main/listeners.js';
import { MAIN_SYSTEM_NAME } from '../constants/eventsKeys.js';
import { mainHandlers } from '../handlers/defineHandlers.js';

export const prepareHomeEventsSystems = () => new Map([
    [MAIN_SYSTEM_NAME, {
            handlers: mainHandlers,
            abortController: null,
            eventSystemMaker: makeHomeMainEventSystem,
            eventSystem: null,
            customEventsRegister: registerHomeMainCustom,
            getMappedReceivers: getHomeMainMappedReceivers,
        }
    ]
]);