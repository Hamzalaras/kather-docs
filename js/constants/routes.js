

export const ROUTES = {
    HOME: '/',
    DOCUMENTATION: '/documentation',
    PLAY_GROUND: '/play-ground',
    ABOUT: '/about',
};


export const ROUTES_ALIASES = new Map([
    [ROUTES.HOME, ROUTES.HOME],
    ['/home', ROUTES.HOME],
    ['', ROUTES.HOME],
    ['/home-page', ROUTES.HOME],

    [ROUTES.DOCUMENTATION, ROUTES.DOCUMENTATION],
    [`${ROUTES.DOCUMENTATION}-page`, ROUTES.DOCUMENTATION],

    [ROUTES.PLAY_GROUND, ROUTES.PLAY_GROUND],
    [`${ROUTES.PLAY_GROUND}-page`, ROUTES.PLAY_GROUND],

    [ROUTES.ABOUT, ROUTES.ABOUT],
    [`${ROUTES.ABOUT}-page`, ROUTES.ABOUT],
]);

export const CURRENT_PATH = 'currentPath';