

export const generateAboutHtml = () => {
    return `
        <main id="about-container" aria-labelledby="about-title" class="min-h-dvh w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 pt-24 sm:pt-28 pb-24">
            <div class="animate-page-in">
                <header class="max-w-5xl mx-auto px-2 sm:px-4 text-center mb-8">
                    <h1 id="about-title" lang="ar" dir="rtl" class="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 leading-snug mb-3">
                        مُحْتَقَرٌ فِي هِمَّتِي
                    </h1>
                    <p class="text-slate-600 text-sm sm:text-base md:text-lg font-light leading-relaxed">
                        Learn about this project and its mission
                    </p>
                </header>

                <section id="about-main" aria-label="About details" class="max-w-5xl mx-auto mt-8 space-y-4 font-sans text-slate-800">
                    <section id="who-section" aria-labelledby="who-title" class="px-2 sm:px-4 py-2">
                        <h2 id="who-title" class="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mb-2">Who</h2>
                        <p id="who-content" class="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed">
                            I am a self-taught web developer and a computer science student. I have dedicated myself to mastering web development and building impactful projects. Currently, my focus is directed toward performance, optimization, and creating efficient systems.
                        </p>
                    </section>

                    <hr aria-hidden="true" class="border-t border-slate-400/40">

                    <section id="why-section" aria-labelledby="why-title" class="px-2 sm:px-4 py-2">
                        <h2 id="why-title" class="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mb-2">Why</h2>
                        <p id="why-content" class="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed">
                            I built this Arabic Poetry API to bridge a major gap in open-source Arabic digital resources. There is a noticeable shortage of accessible, well-structured APIs dedicated to Arabic literature and metadata. This project aims to make classical and contemporary poetry readily available for developers, researchers, and creators without the barriers of paywalls or proprietary restrictions.
                        </p>
                    </section>

                    <hr aria-hidden="true" class="border-t border-slate-400/40">

                    <section id="missing-information-section" aria-labelledby="missing-information-title" class="px-2 sm:px-4 py-2">
                        <h2 id="missing-information-title" class="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mb-2">Missing Information</h2>
                        <p id="missing-information-content" class="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed">
                            If you notice any discrepancies in the database—such as poems incorrectly attributed to a poet, historical data mismatches, or missing entries—your help in correcting them would be highly appreciated. Please feel free to open a pull request in the <a href="https://github.com/Hamzalaras/KATHER" target="_blank" rel="noopener noreferrer" class="text-blue-800 font-semibold underline rounded touch-manipulation transition duration-200 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e3d4c1]">GitHub repository</a>. Open-source contributions ensure this remains a reliable resource for everyone.
                        </p>
                    </section>

                    <hr aria-hidden="true" class="border-t border-slate-400/40">

                    <section id="connect-section" aria-labelledby="connect-title" class="px-2 sm:px-4 py-2">
                        <h2 id="connect-title" class="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mb-2">Let's Connect</h2>
                        <p id="connect-content" class="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed">
                            You can explore my projects and contributions directly on GitHub. Feel free to use the shortcut link provided in the footer of this website. I am always open to discussing app development, technical challenges regarding Arabic text processing, and potential collaborative open-source projects.
                        </p>
                    </section>
                </section>
            </div>
        </main>
    `;
};