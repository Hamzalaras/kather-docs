

export const popupState = {
    elements: {
        popupContainer: document.querySelector('#popup-container'),
        popupTitle: document.querySelector('#popup-title'),
        popupContent: document.querySelector('#popup-content'),
    },
    timers: {
        popupContainerOpacity: null,
    },

    reset() {
        this.elements.popupTitle.textContent = 'Error';
        this.elements.popupContent.textContent = 'Unexpected error has occur :(';
        this.timers.popupContainerOpacity = null;
        this.isActive = false;
    },
};