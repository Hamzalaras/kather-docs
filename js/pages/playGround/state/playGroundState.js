import { DOM_ELEMENTS_IDS } from '../constants/dom.js';



export const makePlayGroundState = () => ({
    elements: {
        playGroundContainer: document.querySelector('#play-ground-container'),
        endpointInput: document.querySelector(`#${DOM_ELEMENTS_IDS.ENDPOINT_INPUT}`),
        suggestButton: document.querySelector(`#${DOM_ELEMENTS_IDS.SUGGEST_BTN}`),
        sendCancelButton: document.querySelector(`#${DOM_ELEMENTS_IDS.SEND_CANCEL_BTN}`),
        clearButton: document.querySelector(`#${DOM_ELEMENTS_IDS.CLEAR_BTN}`),
        responseJson: document.querySelector(`#${DOM_ELEMENTS_IDS.RESPONSE_JSON} > code`),
    },

    abortController: null,

});