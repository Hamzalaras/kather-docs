
export const mapReceivers = (receivers) => {
    const mappedReceivers = new Map();

    for (const [receiver, events] of receivers()) {
        if (!receiver) return null;
        if (typeof receiver === 'string') {
            const elements = document.querySelectorAll(receiver);
            if (!elements.length) continue;
            for (let i = 0; i < elements.length; i++) {
                mappedReceivers.set(elements[i], events);
            }
        } else {
            mappedReceivers.set(receiver, events);
        }
    }
    return mappedReceivers;
};