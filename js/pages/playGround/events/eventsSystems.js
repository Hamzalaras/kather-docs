import { MAIN_SYSTEM_NAME } from '../constants/eventsKeys.js';
import { mainHandlers } from '../handlers/defineHandlers.js';
import { makePlayGroundMainEventSystem, registerPlayGroundMainCustom } from './main/customize.js';
import { getPlayGroundMainMappedReceivers } from './main/listeners.js';

export const preparePlayGroundEventsSystems = () => new Map([
    [MAIN_SYSTEM_NAME, {
            handlers: mainHandlers,
            abortController: null,
            eventSystemMaker: makePlayGroundMainEventSystem,
            eventSystem: null,
            customEventsRegister: registerPlayGroundMainCustom,
            getMappedReceivers: getPlayGroundMainMappedReceivers,
        }
    ]
]);