import { MAIN_HANDLERS_KEYS } from '../constants/handlersKeys.js';
import { clearResponse } from '../funButtons/clear/clearResponse.js';
import { sendApiCall } from '../funButtons/sendCancel/send.js';
import { sendCancelButtonHandler } from '../funButtons/sendCancel/sendCancel.js';
import { suggestButtonHandler } from '../funButtons/suggest/suggest.js';
import { toggleVisibility } from '../funButtons/toggleVisibility.js';


export const mainHandlers = () => ({
    [MAIN_HANDLERS_KEYS.CLEAR_RESPONSE]: clearResponse,
    [MAIN_HANDLERS_KEYS.SEND_API_CALL]: sendApiCall,
    [MAIN_HANDLERS_KEYS.SEND_CANCEL_BUTTON_HANDLER]: sendCancelButtonHandler,
    [MAIN_HANDLERS_KEYS.TOGGLE_VISIBILITY]: toggleVisibility,
    [MAIN_HANDLERS_KEYS.SUGGEST_BUTTON_HANDLER]: suggestButtonHandler,
});