import { clearFetchLines } from '../fetchData/fetch.js';
import { stopVersesLoop } from '../animations/verses/stopVersesLoop.js';


export const functionsToRunOnPageClose = () => ([
    stopVersesLoop, clearFetchLines,
]);