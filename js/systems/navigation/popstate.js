import { changePageTo } from './changePageTo.js';
import { getCurrentPath } from './helpers/pathManipulation.js';

const popstateHandler = async (event) => {
    try {
        await changePageTo({
            currentPath: event.state?.pagePath,
            targetPath: getCurrentPath(), 
            addToHistory: false,
        });
    } catch (error) {
    }
};

export const activePopstateListener = () => window.addEventListener('popstate', popstateHandler);
