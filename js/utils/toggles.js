

export const toggleClass = (element, classVals, applyOrRemove) => {
    for (let i = 0; i < classVals.length; i++) {
        element.classList.toggle(classVals[i], (applyOrRemove && applyOrRemove === 'apply'));
    }
};