import { initPageEventSystemMaker } from '../../../../systems/event/customize.js';
import { EventSystem } from '../../../../systems/event/EventSystem.js';
import { MAIN_SYS_NAME } from '../../constants/eventKeys.js';


export const makeAboutMainEventSystem = initPageEventSystemMaker(MAIN_SYS_NAME, EventSystem);
export const registerAboutMainCustom = (eventSystem, handlers) => {
    
};