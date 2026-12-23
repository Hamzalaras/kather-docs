import { setGlobalsEventsSystems } from './globalVariables/globalEventsSystems.js';
import { activeEventsSystems } from '../systems/navigation/initPage.js';
import { prepareGlobalEventsSystems } from './events/eventSystems.js';


export const initGlobals = () => {
    const activatedGlobalsEventsSystems = activeEventsSystems(prepareGlobalEventsSystems());
    setGlobalsEventsSystems(activatedGlobalsEventsSystems);
};