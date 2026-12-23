import { MAIN_SYS_NAME } from '../constants/eventKeys.js';
import { mainHandlers } from '../handlers/defineHandlers.js';
import { makeAboutMainEventSystem, registerAboutMainCustom } from './main/customize.js';
import { getAboutMainMappedReceivers } from './main/listeners.js';


export const prepareHomePageEventsSystems = () => new Map([
    [MAIN_SYS_NAME, {
            handlers: mainHandlers,
            abortController: null,
            eventSystemMaker: makeAboutMainEventSystem,
            eventSystem: null,
            customEventsRegister: registerAboutMainCustom,
            getMappedReceivers: getAboutMainMappedReceivers,
        }
    ],
]);