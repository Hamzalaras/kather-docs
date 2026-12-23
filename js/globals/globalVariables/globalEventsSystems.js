let globalsEventsSystems;

export const setGlobalsEventsSystems = (globalsEventsSystemsMap) => globalsEventsSystems = globalsEventsSystemsMap;

export const getAGlobalEventSystem = (name) => globalsEventsSystems.get(name).eventSystem;