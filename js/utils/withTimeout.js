import { TimeOutError } from '../systems/errors/AppErrors.js';
import { makeAbortController } from './abortController.js';


export const withTimeout = async (fn, timeout, passedSignals) => {
    const { controller, signal } = makeAbortController();

    const resolvedSignal = passedSignals ? 
                                AbortSignal.any([ signal, ...passedSignals ]) :
                                signal;

    const timeoutId = setTimeout(() => controller.abort(new TimeOutError(
        'timeout exceeded',
        {
            name: 'TIME OUT ERROR',
            friendlyMessage: 'Operation time out exceeded',
        }
    )), timeout);
    try {
        return await fn(resolvedSignal);
    } catch (error) {
        if (signal.aborted) {
            throw signal.reason;
        }
        throw error;
    } finally {
        clearTimeout(timeoutId);
    }
};