import { ApiFetchError } from '../systems/errors/AppErrors.js';


export const fetchFunc = async (url, signal) => {
    const response = await fetch(url, { signal });

    const contentType = response?.headers?.get('content-type');

    if (!contentType) {
        throw new ApiFetchError(
            'fetch failed',
            {
                name: 'API FETCH ERROR',
                friendlyMessage: 'Couldn\'t connect to the api server :(',
            }
        );
    };
    const data = contentType.includes('application/json') ? 
                    await response.json()
                    : await response.text();
    return data;
};