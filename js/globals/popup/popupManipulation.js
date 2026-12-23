import { popupState } from './popupState.js';
import { toggleClass } from '../../utils/toggles.js';
import { DOM_EVENTS } from '../../constants/domEvents.js';

export const popupShow = (context) => {

    const { popupContainer, popupContent, popupTitle } = popupState.elements;
    if (context.popupTitle) {
        popupTitle.textContent = context.popupTitle;
    }
    if (context.popupContent) {
        popupContent.textContent = context.popupContent;
    }
    toggleClass(popupContainer, ['hidden'], 'remove');
    popupState.elements.popupContainer.offsetWidth;
    toggleClass(popupContainer, ['opacity-0'], 'remove');

    popupContainer.addEventListener(DOM_EVENTS.TRANSITIONED, eventObj => {
        if (eventObj.target === popupContainer && eventObj.propertyName === 'opacity') {
            popupState.timers.popupContainerOpacity = setTimeout(popupHide, 2_000);
        }
    }, { once: true });
};

const popupHide = () => {

    if (popupState.timers.popupContainerOpacity) clearTimeout(popupState.timers.popupContainerOpacity);

    const popupContainer = popupState.elements.popupContainer;
    toggleClass(popupContainer, ['opacity-0'], 'apply');
    popupContainer.addEventListener(DOM_EVENTS.TRANSITIONED, eventObj => {
        if (eventObj.target === popupContainer && eventObj.propertyName === 'opacity') {
            toggleClass(popupContainer, ['hidden'], 'apply');
            popupState.reset();
        }
    }, { once: true });
};