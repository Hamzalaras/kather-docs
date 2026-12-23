import { KATHER_ENDPOINTS } from './http.js';
import { KATHER_INFO_KEYS } from '../globals/katherInfo/constants.js';

const BASIC_SORT = ['id', '-id', 'created_at', '-created_at'];
const ORDER_SORT = ['order', '-order'];
const POET_ID_SORT = ['poetId', '-poetId'];
const POEM_ID_SORT = ['poemId', '-poemId'];

export const POETS_SORT = [...BASIC_SORT, 'name_en', '-name_en', 'name_ar', '-name_ar'];
export const POEMS_SORT = [...BASIC_SORT, ...POET_ID_SORT];
export const LINES_SORT = [...BASIC_SORT, ...ORDER_SORT, ...POEM_ID_SORT];
export const VERSES_SORT = [...BASIC_SORT, ...ORDER_SORT, ...POEM_ID_SORT];

export const CATALOG_KEYS = {
    COUNTRIES: 'countries',
    ERAS: 'eras',
    QAWAFI: 'quawafi',
    SEAS: 'seas',
    TOPICS: 'topics',
    POEMS_TYPES: 'poemsTypes',
};

const GENDERS = ['male', 'female'];
const LINE_TYPES = [1, 2, 3];
const LIMITS = [1, 5, 10, 20];

export const CATALOG_VALUE_MODES = ['id', 'name_en', 'name_ar', 'aliases'];

const staticParam = (values) => ({ type: 'static', values });
const catalogParam = (key, modes = CATALOG_VALUE_MODES) => ({ type: 'catalog', key, modes });

const PAGINATION_FILTERS = {
    limit: staticParam(LIMITS),
};

const POET_FILTERS = {
    gender: staticParam(GENDERS),
    country: catalogParam(CATALOG_KEYS.COUNTRIES),
    era: catalogParam(CATALOG_KEYS.ERAS),
};

const POEM_FILTERS = {
    topic: catalogParam(CATALOG_KEYS.TOPICS),
    sea: catalogParam(CATALOG_KEYS.SEAS),
    poemType: catalogParam(CATALOG_KEYS.POEMS_TYPES),
    quafia: catalogParam(CATALOG_KEYS.QAWAFI),
};

const LINE_FILTERS = {
    lineType: staticParam(LINE_TYPES),
};

const POETS_BASE_PARAMS = { ...PAGINATION_FILTERS, ...POET_FILTERS, sort: staticParam(POETS_SORT) };
const POETS_RANDOM_PARAMS = { ...POET_FILTERS, sort: staticParam(POETS_SORT) };

const POEMS_BASE_PARAMS = { ...PAGINATION_FILTERS, ...POET_FILTERS, ...POEM_FILTERS, sort: staticParam(POEMS_SORT) };
const POEMS_RANDOM_PARAMS = { ...POET_FILTERS, ...POEM_FILTERS, sort: staticParam(POEMS_SORT) };
const POEMS_OF_POET_PARAMS = { ...PAGINATION_FILTERS, ...POEM_FILTERS, sort: staticParam(POEMS_SORT) };

const LINES_BASE_PARAMS = { ...PAGINATION_FILTERS, ...POET_FILTERS, ...POEM_FILTERS, ...LINE_FILTERS, sort: staticParam(LINES_SORT) };
const LINES_RANDOM_PARAMS = { ...POET_FILTERS, ...POEM_FILTERS, ...LINE_FILTERS, sort: staticParam(LINES_SORT) };
const LINES_SCOPED_PARAMS = { ...PAGINATION_FILTERS, ...LINE_FILTERS, sort: staticParam(LINES_SORT) };

const VERSES_BASE_PARAMS = { ...PAGINATION_FILTERS, ...POET_FILTERS, ...POEM_FILTERS, sort: staticParam(VERSES_SORT) };
const VERSES_RANDOM_PARAMS = { ...POET_FILTERS, ...POEM_FILTERS, sort: staticParam(VERSES_SORT) };

export const SUGGESTION_ENDPOINTS = [
    { url: KATHER_ENDPOINTS.POETS.BASE, params: POETS_BASE_PARAMS, weight: 3 },
    { url: KATHER_ENDPOINTS.POETS.RANDOM, params: POETS_RANDOM_PARAMS, weight: 3 },
    { url: KATHER_ENDPOINTS.POETS.BY_ID, totalKey: KATHER_INFO_KEYS.POETS_TOTAL, weight: 2 },
    { url: KATHER_ENDPOINTS.POETS.STATS, totalKey: KATHER_INFO_KEYS.POETS_TOTAL, weight: 2 },
    { url: KATHER_ENDPOINTS.POETS.POEMS, totalKey: KATHER_INFO_KEYS.POETS_TOTAL, params: POEMS_OF_POET_PARAMS, weight: 3 },
    { url: KATHER_ENDPOINTS.POETS.LINES, totalKey: KATHER_INFO_KEYS.POETS_TOTAL, params: LINES_SCOPED_PARAMS, weight: 2 },

    { url: KATHER_ENDPOINTS.POEMS.BASE, params: POEMS_BASE_PARAMS, weight: 3 },
    { url: KATHER_ENDPOINTS.POEMS.RANDOM, params: POEMS_RANDOM_PARAMS, weight: 3 },
    { url: KATHER_ENDPOINTS.POEMS.BY_ID, totalKey: KATHER_INFO_KEYS.POEMS_TOTAL, weight: 2 },
    { url: KATHER_ENDPOINTS.POEMS.CONTEXT, totalKey: KATHER_INFO_KEYS.POEMS_TOTAL, weight: 2 },
    { url: KATHER_ENDPOINTS.POEMS.LINES, totalKey: KATHER_INFO_KEYS.POEMS_TOTAL, params: LINES_SCOPED_PARAMS, weight: 3 },
    { url: KATHER_ENDPOINTS.POEMS.EXPLANATION, totalKey: KATHER_INFO_KEYS.POEMS_TOTAL, weight: 1 },
    { url: KATHER_ENDPOINTS.POEMS.AUDIO, totalKey: KATHER_INFO_KEYS.POEMS_TOTAL, weight: 1 },

    { url: KATHER_ENDPOINTS.LINES.BASE, params: LINES_BASE_PARAMS, weight: 3 },
    { url: KATHER_ENDPOINTS.LINES.RANDOM, params: LINES_RANDOM_PARAMS, weight: 3 },
    { url: KATHER_ENDPOINTS.LINES.BY_ID, totalKey: KATHER_INFO_KEYS.LINES_TOTAL, weight: 2 },

    { url: KATHER_ENDPOINTS.VERSES.BASE, params: VERSES_BASE_PARAMS, weight: 3 },
    { url: KATHER_ENDPOINTS.VERSES.RANDOM, params: VERSES_RANDOM_PARAMS, weight: 3 },
    { url: KATHER_ENDPOINTS.VERSES.BY_ID, totalKey: KATHER_INFO_KEYS.VERSES_TOTAL, weight: 2 },

    { url: KATHER_ENDPOINTS.CATALOG.BASE, weight: 1 },
    { url: KATHER_ENDPOINTS.CATALOG.ERAS, weight: 1 },
    { url: KATHER_ENDPOINTS.CATALOG.COUNTRIES, weight: 1 },
    { url: KATHER_ENDPOINTS.CATALOG.QAWAFI, weight: 1 },
    { url: KATHER_ENDPOINTS.CATALOG.SEAS, weight: 1 },
    { url: KATHER_ENDPOINTS.CATALOG.TOPICS, weight: 1 },
    { url: KATHER_ENDPOINTS.CATALOG.POEMS_TYPES, weight: 1 },
];