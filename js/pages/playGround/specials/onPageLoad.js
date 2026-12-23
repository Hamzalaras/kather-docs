import { initPlayGroundState } from './funcs/initPlayGroundState.js';
import { showNavbar } from '../../../globals/navBar/navbarManipulation.js';


export const functionsToRunOnPageLoad = () => ([
    initPlayGroundState, showNavbar,
]);