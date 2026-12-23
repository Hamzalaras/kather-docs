import { ROUTES } from '../constants/routes.js';
import { routes } from './routes.js';

export const initRoutes = () => {
    routes.set(ROUTES.HOME, async () => (await import('../pages/home/home.js')).initHomePageRoute());
    routes.set(ROUTES.DOCUMENTATION, async () => (await import('../pages/documentation/documentation.js')).initDocumentationPageRoute());
    routes.set(ROUTES.PLAY_GROUND, async () => (await import('../pages/playGround/playGround.js')).initDocumentationPageRoute());
    routes.set(ROUTES.ABOUT, async () => (await import('../pages/about/about.js')).initDocumentationPageRoute());
};
