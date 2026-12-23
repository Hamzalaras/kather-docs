import { MAIN_HANDLERS_KEYS } from '../constants/handlersKeys.js';
import { toggleMore } from '../moreData/toggleMore.js';



export const mainHandlers = () => ({
    [MAIN_HANDLERS_KEYS.TOGGLE_MORE]: toggleMore,
});