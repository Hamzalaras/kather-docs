import { AppError } from './AppErrors.js';
import { getAGlobalEventSystem } from '../../globals/globalVariables/globalEventsSystems.js';
import { ERRORS_EVENTS_KEYS, ERRORS_SYSTEM_NAME } from '../../globals/constants/eventsKeys.js';

const normalizeErrors = (eventOutcome) => {
    if (!eventOutcome || typeof eventOutcome === 'boolean' || !eventOutcome.result) return false;

    const result = eventOutcome.result;
    if (typeof result === 'boolean') return false;

    if (!result.errors || !Array.isArray(result.errors) || result.errors.length === 0) return false;
    return result.errors; 
};

export const errorManager = async (eventOutcome) => {
    const errors = normalizeErrors(eventOutcome);
    if (!errors) return;

    const errorsEventSystem = getAGlobalEventSystem(ERRORS_SYSTEM_NAME);

    for (let i = 0; i < errors.length; i++) {
        const currentError = errors[i];
        const targetEvent = currentError instanceof AppError && currentError.eventHandler
            ? currentError.eventHandler
            : ERRORS_EVENTS_KEYS.HANDLE_UNEXPECTED_ERROR;

        try {
            const outcome = await errorsEventSystem.trigger(targetEvent, { error: currentError });

            if (!outcome) {
                console.error(`Unregistered error event: ${targetEvent}`, currentError);
            } else if (outcome.result?.errors?.length) {
                console.error('Error while handling error:', outcome.result.errors);
            }
        } catch (error) {            
            console.error(error);
        }
    }
};