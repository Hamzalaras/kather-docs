import { METHODS } from '../../constants/methods.js';

export class EventSystem {
    constructor(name) {
        this.name = name;
        this.handlers = new Map();
        this.events = new Map();
        this.onceCounter = 0;
    };

    handlerExist(handlerKey) {
        return this.handlers.has(handlerKey);
    };

    eventExist(eventKey) {
        return this.events.has(eventKey);
    };

    registerHandler(handlerKey, handler) {
        this.handlers.set(handlerKey, handler);
    };

    swapHandler(eventKey, oldHandlerKey, newHandlerKey) {
        if (!this.handlerExist(oldHandlerKey) || !this.handlerExist(newHandlerKey)) return false;
        
        const eventData = this.events.get(eventKey);
        if (!eventData || !eventData.handlersKeys.includes(oldHandlerKey)) return false;


        eventData.handlersKeys = eventData.handlersKeys.map(handlerKey => handlerKey === oldHandlerKey ? newHandlerKey : handlerKey);
        return true;
    };

    toggleEventBlock(eventKey, block) {
        const eventData = this.events.get(eventKey);
        if (!eventData) return false;

        eventData.isBlocked = block;
        return true;
    };

    on(eventKey, handlersKeys, triggerMethod, isBlocked, doubleRun) {
        let eventData = this.events.get(eventKey);

        if (!eventData) {
            eventData = {
                handlersKeys: [],
                triggerMethod,
                isBlocked,
                doubleRun,
                isRunning: false,
            };
            this.events.set(eventKey, eventData);
        }

        eventData.handlersKeys.push(...handlersKeys);

        return handlersKeys;
    };

    once(eventKey, handlersKeys, triggerMethod, isBlocked, doubleRun) {

        const onceKeys = [];
        for (let i = 0; i < handlersKeys.length; i++) {
            const originalHandler = this.handlers.get(handlersKeys[i]);
            if (!originalHandler) continue;

            const onceKey = `${handlersKeys[i]}_${this.onceCounter++}`;
            onceKeys.push(onceKey);

            const wrapper = async (context, next) => {
                try {
                    return await originalHandler(context, next);
                } finally {
                    this.eventOff(eventKey, [onceKey]);
                    this.#handlersOff([onceKey]);
                }
            }

            this.registerHandler(onceKey, wrapper);
        }
        this.on(eventKey, onceKeys, triggerMethod, isBlocked, doubleRun);
        return onceKeys;
    };

    async trigger(eventKey, context = {}) {
        const eventData = this.events.get(eventKey);
        if (!eventData) return false;
        
        if (eventData.isBlocked) return { eventKey, result: { ...context, blocked: true, } };
        if (eventData.isRunning && !eventData.doubleRun) return { eventKey, result: { ...context, skipped: true, } };
        
        eventData.isRunning = true;
        
        try {
            return eventData.triggerMethod === METHODS.EMIT ?
                await this.#emit(eventKey, [...eventData.handlersKeys], context)
                : await this.#chainedEmit(eventKey, [...eventData.handlersKeys], context);
        } finally {
            eventData.isRunning = false;
        }
    };

    async #emit(eventKey, handlersKeys, context) {
        const handlers = [];
        for (let i = 0; i < handlersKeys.length; i++) {
            const handler = this.handlers.get(handlersKeys[i]);
            if (!handler) continue;

            handlers.push(Promise.resolve().then(() => handler({ ...context })));
        }
        
        const settled = await Promise.allSettled(handlers);

        const errors = [];
        const values = [];
        for (let i = 0; i < settled.length; i++) {
            if (settled[i].status === 'rejected') {
                errors.push(settled[i].reason);
            } else {
                values.push(settled[i].value);
            }
        }

        context.values = values;
        context.errors = errors;

        return { eventKey, result: context };
    };

    async #chainedEmit(eventKey, handlersKeys, context) {
        const activeHandlers = [];
        for (let i = 0; i < handlersKeys.length; i++) {
            const handler = this.handlers.get(handlersKeys[i]);
            if (handler) activeHandlers.push(handler);
        }

        //let skipped = false;

        for (let i = 0; i < activeHandlers.length; i++) {

            try {
                await new Promise((resolve, reject) => {
                    let nextCalled = false;

                    const next = () => {
                        if (nextCalled) return;
                        nextCalled = true;
                        resolve();
                    };

                    try {
                        Promise.resolve(activeHandlers[i](context, next))
                            .then(() => {
                                if (!nextCalled && context.aborted) {
                                    // console.log(activeHandlers[i])
                                    // skipped = true;
                                    reject();
                                }
                            })
                            .catch(reject);
                    } catch (error) {
                        reject(error);
                    }
                });
            } catch (error) {
                context.errors = [...(context.errors || []), error];
                context.aborted = true;
                continue;
            }
            // if (skipped) break;
        }

        return { eventKey, result: context };
    };

    eventOff(eventKey, handlersKeys) {
        const eventData = this.events.get(eventKey);
        if (!eventData) return;

        if (handlersKeys.length === 0) {
            this.events.delete(eventKey);
            return;
        }

        eventData.handlersKeys = eventData.handlersKeys.filter(handlerKey => !handlersKeys.includes(handlerKey));

        if (eventData.handlersKeys.length === 0) {
            this.events.delete(eventKey);
        }
    }

    #handlersOff(handlersKeys) {
        for (let i = 0; i < handlersKeys.length; i++) {
            this.handlers.delete(handlersKeys[i]);
        }
    };

    reset() {
        this.events.clear();
        this.handlers.clear();
        this.onceCounter = 0;
    };
}