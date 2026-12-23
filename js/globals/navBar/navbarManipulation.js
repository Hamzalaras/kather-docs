import { navbarState } from './navbarState.js';
import { toggleClass } from '../../utils/toggles.js';
import { getAGlobalEventSystem } from '../globalVariables/globalEventsSystems.js';
import { FEATURES_EVENTS_KEYS, FEATURES_SYSTEM_NAME } from '../constants/eventsKeys.js';



export const showNavbar = () => {
    toggleClass(navbarState.elements.navbarContainer, ['hidden'], 'remove');
    getAGlobalEventSystem(FEATURES_SYSTEM_NAME).toggleEventBlock(FEATURES_EVENTS_KEYS.NAVIGATE_NAVBAR, false);

};

export const hideNavbar = () => {
    toggleClass(navbarState.elements.navbarContainer, ['hidden'], 'apply');
    getAGlobalEventSystem(FEATURES_SYSTEM_NAME).toggleEventBlock(FEATURES_EVENTS_KEYS.NAVIGATE_NAVBAR, true);

};