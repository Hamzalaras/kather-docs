
export const routes = new Map();
export const cachedRoutes = new Map();

const MAX_CACHE_SIZE = 6;

const stableRoutes = () => {
    if (cachedRoutes.size < MAX_CACHE_SIZE) return;
    cachedRoutes.delete(cachedRoutes.keys().next().value);
};

export const getRouteVal = async (pathName) => {
    if (cachedRoutes.has(pathName)) {
        const val = cachedRoutes.get(pathName);
        cachedRoutes.delete(val);
        cachedRoutes.set(pathName, val);
        return val;
    }

    const loadVal = routes.get(pathName);
    if (!loadVal) return null;
    
    const val = await loadVal();
    cachedRoutes.set(pathName, val);
    stableRoutes();
    return val;
};

export const getCachedRouteVal = (pathName) => {
    const val = cachedRoutes.get(pathName);
    cachedRoutes.delete(pathName);
    cachedRoutes.set(pathName, val);
    return val;
};