import { CATALOG_BASE, LINES_BASE, POEMS_BASE, POETS_BASE, VERSES_BASE } from '../../constants/http.js';
import { fetchFunc } from '../../utils/fetchFunc.js';

const MAX_RETRY = 5;

export const fetchInfo = async (context, next) => {
    const urls = [
        POETS_BASE, POEMS_BASE, LINES_BASE, VERSES_BASE,
    ];

    let results;
    for (let attempts = 0; attempts <= MAX_RETRY; attempts++) {
        try {
            results = await Promise.all(
                [
                    ...urls.map(url => fetchFunc(`${url}?limit=1`)),
                    fetchFunc(`${VERSES_BASE}?limit=1&poemType=1`),
                    fetchFunc(CATALOG_BASE),
                ]
            );
            break;
        } catch (error) {
            if (attempts === MAX_RETRY) {
                throw error;
            }
        }

    }

    const [poets, poems, lines, verses, versesPoemType1, catalog] = results;

    context.katherInfo = { poets, poems, lines, verses, versesPoemType1, catalog };
    next();
}; 