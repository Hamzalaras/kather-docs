

export class AppError extends Error {
    constructor(message, { name, source, cause, friendlyMessage, eventHandler } = {}) {
        super(message, cause !== undefined ? { cause } : undefined);
        this.name = name || new.target.name;
        this.source = source;
        this.friendlyMessage = friendlyMessage || 'An unexpected error has occur :(';
        this.eventHandler = eventHandler;
    }
}

export class ApiFetchError extends AppError {
    constructor(message, meta) {
        super(message, meta);
    }
}

export class TimeOutError extends AppError {
    constructor(message, meta) {
        super(message, meta);
    }
}

export class NotFoundError extends AppError {
    constructor(message, meta) {
        super(message, meta);
    }
}