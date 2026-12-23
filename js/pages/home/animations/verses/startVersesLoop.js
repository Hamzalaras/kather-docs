import { poolSwitch } from '../../../../utils/poolSwitch.js';
import { addVerse } from '../../verseHolder/verseHolderManipulation.js';

export const startVersesLoop = (routeVal) => {
    const homeState = routeVal.depot.states.homeState;
    const versesAnimation = homeState.core.animations.versesAnimation;
    if (versesAnimation.isActive === true) {
        return;
    }
    versesAnimation.isActive = true;

    const verseHolderConfig = homeState.core.configs.verseHolderConfig;

    const { versesCanvas, versesCanvasCtx } = homeState.elements;
    versesCanvasCtx.textBaseline = 'top';
    versesCanvasCtx.direction = 'rtl';
    versesCanvasCtx.textAlign = 'right';
    versesCanvasCtx.fillStyle = 'black';

    const { inactiveVerseHolders, activeVerseHolders, usedVerses, unusedVerses } = homeState.entities.pools;

    const loop = (timestamp) => {
        if (versesAnimation.isActive === false) return;
        const deltaTime = Math.min(100, timestamp - (versesAnimation.lastLoop ?? timestamp));
        versesAnimation.lastLoop = timestamp;

        if (versesAnimation.nextVerseSpawn < timestamp||
            versesAnimation.nextVerseSpawn == null
        ) {
            addVerse(
                inactiveVerseHolders, activeVerseHolders, usedVerses, unusedVerses,
                homeState.entities.classes.VerseHolder, verseHolderConfig, versesCanvasCtx
            );
            versesAnimation.nextVerseSpawn = timestamp + verseHolderConfig.spawnCooldown;
        }

        versesCanvasCtx.clearRect(0, 0, versesCanvas.width, versesCanvas.height);

        versesCanvasCtx.direction = 'rtl';
        versesCanvasCtx.textAlign = 'right';
        versesCanvasCtx.textBaseline = 'top';
        versesCanvasCtx.fillStyle = 'black';
        for (let i = 0; i < activeVerseHolders.length; i++) {
            const isActive = activeVerseHolders[i].update(deltaTime, versesCanvas.width);
            if (!isActive) {
                poolSwitch(activeVerseHolders, inactiveVerseHolders, i);
                i--;
                continue
            }
            activeVerseHolders[i].draw(versesCanvasCtx);
        }

        versesAnimation.lastFrameId = requestAnimationFrame(loop);
    };

    versesAnimation.lastFrameId = requestAnimationFrame(loop);
};