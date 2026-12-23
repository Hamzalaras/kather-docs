import { toggleClass } from '../../../utils/toggles.js';


export const toggleMore = (context) => {
    const eventObject = context.eventObject;

    const button = eventObject.currentTarget;
    button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') === 'false'));

    const moreContainer = eventObject.currentTarget.parentElement.querySelector('[id$="-docs"]');
    const arrow = eventObject.currentTarget.querySelector('.text-xs');

    toggleClass(moreContainer, ['hidden'], undefined);

    arrow.textContent = arrow.textContent.trim() === '▲' ? '▼' : '▲';
};