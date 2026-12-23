import { errorsHandlers, featuresHandlers } from '../handlers/defineHandlers.js';
import { ERRORS_SYSTEM_NAME, FEATURES_SYSTEM_NAME } from '../constants/eventsKeys.js';
import { makeFeaturesEventSystem, registerFeaturesCustom } from './features/customize.js';
import { getFeaturesMappedReceivers } from './features/listeners.js';
import { makeErrorEventSystem, registerErrorsCustom } from './error/customize.js';
import { getErrorsMappedReceivers } from './error/listeners.js';

export const prepareGlobalEventsSystems = () => new Map([
    [FEATURES_SYSTEM_NAME, {
            handlers: featuresHandlers,
            abortController: null,
            eventSystemMaker: makeFeaturesEventSystem,
            eventSystem: null,
            customEventsRegister: registerFeaturesCustom,
            getMappedReceivers: getFeaturesMappedReceivers,
        }
    ],
    [ERRORS_SYSTEM_NAME, {
            handlers: errorsHandlers,
            abortController: null,
            eventSystemMaker: makeErrorEventSystem,
            eventSystem: null,
            customEventsRegister: registerErrorsCustom,
            getMappedReceivers: getErrorsMappedReceivers,
        }
    ],
]);