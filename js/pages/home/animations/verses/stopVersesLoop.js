


export const stopVersesLoop = (routeVal) => {
    const homeState = routeVal.depot.states.homeState;
    const versesAnimation = homeState.core.animations.versesAnimation;

    if (versesAnimation.isActive === false) return;
    versesAnimation.isActive = false;

    cancelAnimationFrame(versesAnimation.lastFrameId);
    homeState.elements.versesCanvasCtx.clearRect(0, 0, homeState.elements.versesCanvas.width, homeState.elements.versesCanvas.height);
    versesAnimation.reset();
};