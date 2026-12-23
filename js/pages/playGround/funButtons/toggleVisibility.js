import { toggleClass } from '../../../utils/toggles.js';


export const toggleVisibility = (context, next) => {
    const { endpointInput, suggestButton, sendCancelButton, clearButton } = context.playGroundState.elements;

    [suggestButton, clearButton, endpointInput].forEach(btn => toggleClass(
        btn,
        ['opacity-50', 'cursor-not-allowed', 'pointer-events-none'],
    ));
    sendCancelButton.textContent = sendCancelButton.textContent === 'send' ? 'cancel' : 'send';
    next();
};