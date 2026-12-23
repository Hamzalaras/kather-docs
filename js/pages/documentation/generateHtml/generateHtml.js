import { generateIntroductionHtml } from './generateIntroductionHtml.js';
import { generateQueryParametersHtml } from './generateQueryHtml.js';
import { generateSystemHtml } from './generateSystemHtml.js';
import { generateCatalogHtml } from './generateCatalogHtml.js';
import { generatePoetsHtml } from './generatePoetsHtml.js';
import { generatePoemsHtml } from './generatePoemsHtml.js';
import { generateLinesHtml } from './generateLinesHtml.js';
import { generateVersesHtml } from './generateVersesHtml.js';
import { generateErrorsHtml } from './generateErrorHtml.js';

export const generateDocumentationPageHtml = () => {
    return `
        <main id="documentation-container" class="min-h-dvh w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-24 sm:pt-28 pb-24">
            <div class="animate-page-in">
                ${generateIntroductionHtml()}
                <section id="documentation-main" aria-label="API Reference" class="mt-12">
                    ${generateQueryParametersHtml()}
                    ${generateSystemHtml()}
                    ${generateCatalogHtml()}
                    ${generatePoetsHtml()}
                    ${generatePoemsHtml()}
                    ${generateLinesHtml()}
                    ${generateVersesHtml()}
                    ${generateErrorsHtml()}
                </section>
            </div>
        </main>
    `;
};
