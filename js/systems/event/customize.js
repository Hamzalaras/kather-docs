
export const initPageEventSystemMaker = (instanceName, Class) => () => new Class(instanceName);

export const initRegisterHandler = (handlerKey) => (eventSystem, handler) => {
    eventSystem.registerHandler(handlerKey, handler);
};

export const initRegisterEvent = (eventKey, handlersKeys, triggerMethod, registerMethod, isBlocked, doubleRun) => (eventSystem) => {
    eventSystem[registerMethod](eventKey, handlersKeys, triggerMethod, isBlocked, doubleRun);
};