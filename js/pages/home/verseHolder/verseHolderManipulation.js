import { poolSwitch } from '../../../utils/poolSwitch.js';
import { randomArrEle } from '../../../utils/randoms.js';

const compareByY = (a, b) => a.y - b.y;

const findValidY = (verseHeight, activeVerseHolders, minY, maxY, padding) => {
    activeVerseHolders.sort(compareByY);

    let chosenStart = 0;
    let chosenEnd = 0;
    let validCount = 0;
    let gapStart = minY;

    for (let i = 0; i < activeVerseHolders.length; i++) {
        const active = activeVerseHolders[i];
        const gapEnd = active.y - padding;
        if (gapEnd - gapStart >= verseHeight) {
            validCount++;
            if (Math.random() * validCount < 1) {
                chosenStart = gapStart;
                chosenEnd = gapEnd - verseHeight;
            }
        }
        gapStart =  active.y + active.height + padding;
    }

    if (maxY - gapStart >= verseHeight) {
        validCount++;
        if (Math.random() * validCount < 1) {
            chosenStart = gapStart;
            chosenEnd = maxY - verseHeight;
        }
    }

    if (validCount === 0) {
        return null;
    }

    return chosenStart + Math.random() * (chosenEnd - chosenStart);
};

export const addVerse = (inactiveVerseHolders, activeVerseHolders, usedVerses, unusedVerses, VerseHolder, config, ctx) => {
    const verseHolder = inactiveVerseHolders.length > 0
        ? inactiveVerseHolders.pop()
        : new VerseHolder(config);

    const fromUnused = unusedVerses.length > 0;
    const verseIndex = fromUnused ? Math.floor(Math.random() * unusedVerses.length) : -1;
    verseHolder.verse = fromUnused ? unusedVerses[verseIndex] : randomArrEle(usedVerses);

    verseHolder.reset(ctx);

    const newY = findValidY(verseHolder.height, activeVerseHolders, config.minY, config.maxY(), config.padding);

    if (newY !== null) {
        verseHolder.y = newY;
        if (fromUnused) {
            poolSwitch(unusedVerses, usedVerses, verseIndex);
        }
        verseHolder.activate();
        activeVerseHolders.push(verseHolder);
    } else {
        inactiveVerseHolders.push(verseHolder);
    }
};