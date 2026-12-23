import { ROUTES, ROUTES_ALIASES } from '../../constants/routes.js';

const BASE_PATH = '/kather-docs';

export const stripBasePath = (pathname) => {
    if (pathname === BASE_PATH || pathname.startsWith(`${BASE_PATH}/`)) {
        return pathname.slice(BASE_PATH.length) || ROUTES.HOME;
    }
    return pathname || ROUTES.HOME;
};

const withBasePath = (internalPath) => {
    const normalized = internalPath.startsWith('/') ? internalPath : `/${internalPath}`;
    return `${BASE_PATH}${normalized}`;
};

export const getTargetPath = (eventObject) => {
    return eventObject?.currentTarget?.dataset?.to
        ?? eventObject?.target?.closest?.('[data-to]')?.dataset?.to
        ?? ROUTES.HOME;
};

export const getCurrentPath = () => {
    const pathName = ROUTES_ALIASES.get(stripBasePath(window.location.pathname));
    return pathName ?? null;
};

export const addPathToHistory = (state, targetPath) => {
    history.pushState(state, '', withBasePath(targetPath));
};

export const reloadWebApp = (eventObject, targetPath) => {
    window.location.href = withBasePath(targetPath ?? getTargetPath(eventObject));
};