import { stripBasePath } from '../../systems/navigation/pathManipulation.js';



export const navbarNavigation = (context, next) => {
    const eventObject = context.eventObject;
    
    const targetPath = eventObject.target.closest('a.nav-bar-links')?.getAttribute('href');
    if (!targetPath) {
        return;
    }
    
    if (eventObject.metaKey || eventObject.ctrlKey || eventObject.shiftKey || eventObject.altKey) {
        return;
    }

    eventObject.preventDefault();

    context.targetPath = stripBasePath(targetPath);
    next();
};