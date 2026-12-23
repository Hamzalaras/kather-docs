import { fetchFunc } from '../../../../utils/fetchFunc.js';
import { makeAbortController } from '../../../../utils/abortController.js';
import { ApiFetchError } from '../../../../systems/errors/AppErrors.js';

export const sendApiCall = async (context, next) => {
    const playGroundState = context.playGroundState;

    const abortController = makeAbortController();
    playGroundState.abortController = abortController;

    const url = playGroundState.elements.endpointInput.value.trim();
    try {
        const response = await fetchFunc(url, abortController.signal);

        playGroundState.elements.responseJson.textContent = typeof response === 'string' ?
            response
            : JSON.stringify(response, null, 2);

    } catch (error) {
        if (abortController.signal.aborted || error.name === 'AbortError') {
            console.error(error);
        } else if (error instanceof ApiFetchError) {
            throw new ApiFetchError();
        } else {
            throw error;
        }
    } finally {
        playGroundState.abortController = null;
    }
    next();
};