import { makeDocumentationMainEventSystem, registerDocumentationMainCustom } from './main/customize.js';
import { getDocumentationMainMappedReceivers } from './main/listeners.js';
import { MAIN_SYSTEM_NAME } from '../constants/eventsKeys.js';
import { mainHandlers } from '../handlers/defineHandlers.js';

export const prepareDocumentationEventsSystems = () => new Map([
    [MAIN_SYSTEM_NAME, {
            handlers: mainHandlers,
            abortController: null,
            eventSystemMaker: makeDocumentationMainEventSystem,
            eventSystem: null,
            customEventsRegister: registerDocumentationMainCustom,
            getMappedReceivers: getDocumentationMainMappedReceivers,
        }
    ]
]);