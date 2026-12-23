const endpointsConfig = [
    {
        id: "lines-endpoint-get-lines-list",
        title: "Get lines list",
        method: "GET /v1/lines or /lines",
        optParams: "offset, limit, poetId, poemId, era, country, gender, quafia, sea, topic, sort, poemType, lineType, hasAudio, hasExplanation, q and meta.",
        exampleRequest: "/v1/lines?limit=1&sort=-order or /lines?limit=1&sort=-order",
        response: {
                "status": "success",
                "data": [
                    {
                    "id": 2945107,
                    "content": "تبعوهم من بعد بالاحسان",
                    "content_nd": "تبعوهم من بعد بالاحسان",
                    "line_type": 2,
                    "order": 11608,
                    "created_at": "2026-11-14T11:49:33.907Z",
                    "poem": {
                        "id": 69334,
                        "name": "حكم المحبة ثابت الأركان ( نونية)",
                        "poet_id": 1766,
                        "topic": {
                        "id": 16,
                        "name_en": "general",
                        "name_ar": "عامه"
                        },
                        "type": {
                        "id": 1,
                        "name_en": "amudi",
                        "name_ar": "عمودية"
                        },
                        "sea": {
                        "id": 15,
                        "name_en": "el-kamel",
                        "name_ar": "الكامل"
                        },
                        "quafia": {
                        "id": 33,
                        "name_en": "q-ن",
                        "name_ar": "قافية النون (ن)"
                        },
                        "created_at": "2026-11-14T11:23:24.386Z",
                        "line_count": 11608,
                        "verse_count": 5804,
                        "has_explanation": true,
                        "has_audio": false
                    },
                    "poet": {
                        "id": 1766,
                        "name_en": "Ibn Qayyim al Jawziyya",
                        "name_ar": "ابن قيم الجوزية",
                        "era": {
                        "id": 9,
                        "name_en": "mamluk-era",
                        "name_ar": "العصر المملوكي"
                        },
                        "country": null,
                        "gender": "male",
                        "created_at": "2026-11-14T11:23:16.738Z",
                        "poem_count": 2
                    }
                    }
                ],
                "pagination": {
                    "offset": 0,
                    "page": 1,
                    "limit": 1,
                    "total": 4643374,
                    "total_pages": 4643374,
                    "has_more": true
                },
                "links": {
                    "self": "/lines?sort=-order&limit=1&offset=0",
                    "next": "/lines?sort=-order&limit=1&offset=1",
                    "prev": null,
                    "random": "/lines/random?sort=-order"
                },
                "meta": {
                    "filters": {
                    "sort": "-order"
                    }
                }
        }
    },
    {
        id: "lines-endpoint-get-line-by-id",
        title: "Get line by id",
        method: "GET /v1/lines/:id or /lines/:id",
        optParams: "None.",
        exampleRequest: "/v1/lines/3329812 or /lines/3329812",
            response: {
                "status": "success",
                "data": {
                    "id": 3181386,
                    "content": "قَتَلنَنا ثُمَّ لَم يُحيينَ قَتلانا",
                    "content_nd": "قتلننا ثم لم يحيين قتلانا",
                    "line_type": 2,
                    "order": 4,
                    "created_at": "2026-11-14T11:50:17.704Z",
                    "poem": {
                    "id": 78928,
                    "name": "إن العيون التي في طرفها حور",
                    "poet_id": 1847,
                    "topic": {
                        "id": 21,
                        "name_en": "short",
                        "name_ar": "قصيره"
                    },
                    "type": {
                        "id": 1,
                        "name_en": "amudi",
                        "name_ar": "عمودية"
                    },
                    "sea": {
                        "id": 15,
                        "name_en": "el-kamel",
                        "name_ar": "الكامل"
                    },
                    "quafia": {
                        "id": 33,
                        "name_en": "q-ن",
                        "name_ar": "قافية النون (ن)"
                    },
                    "created_at": "2026-11-14T11:23:24.386Z",
                    "line_count": 8,
                    "verse_count": 4,
                    "has_explanation": false,
                    "has_audio": false
                    },
                    "poet": {
                    "id": 1847,
                    "name_en": "hasan alsairafi",
                    "name_ar": "حسن كامل الصيرفي",
                    "era": {
                        "id": 11,
                        "name_en": "new",
                        "name_ar": "العصر الحديث"
                    },
                    "country": {
                        "id": 15,
                        "name_en": "egypt",
                        "name_ar": "مصر"
                    },
                    "gender": "male",
                    "created_at": "2026-11-14T11:23:16.738Z",
                    "poem_count": 283
                    }
                },
                "links": {
                    "self": "/v1/lines/3181386",
                    "poem": "/v1/poems/78928",
                    "poet": "/v1/poets/1847",
                    "random": "/v1/lines/random"
                }
        }
    },
    {
        id: "lines-endpoint-get-random-line",
        title: "Get random line",
        method: "GET /v1/lines/random or /lines/random",
        optParams: "poetId, poemId, era, country, gender, quafia, sea, topic, poemType, lineType, hasAudio, has_explanation and q.",
        exampleRequest: "/v1/lines/random or /lines/random",
        response: {
  "status": "success",
  "data": {
    "id": 2696720,
    "content": "دُنيا تَغُرُّ بِوَصلِها وَستَقطَعُ",
    "content_nd": "دنيا تغر بوصلها وستقطع",
    "line_type": 2,
    "order": 2,
    "created_at": "2026-11-14T11:48:44.572Z",
    "poem": {
      "id": 58343,
      "name": "لاتخدعنك بعد طول تجارب",
      "poet_id": 1643,
      "topic": {
        "id": 21,
        "name_en": "short",
        "name_ar": "قصيره"
      },
      "type": {
        "id": 1,
        "name_en": "amudi",
        "name_ar": "عمودية"
      },
      "sea": {
        "id": 15,
        "name_en": "el-kamel",
        "name_ar": "الكامل"
      },
      "quafia": {
        "id": 26,
        "name_en": "q-ع",
        "name_ar": "قافية العين (ع)"
      },
      "created_at": "2026-11-14T11:24:06.093Z",
      "line_count": 4,
      "verse_count": 2,
      "has_explanation": false,
      "has_audio": false
    },
    "poet": {
      "id": 1643,
      "name_en": "Ibn abi Hussaynah",
      "name_ar": "ابن أبي حصينة",
      "era": {
        "id": 9,
        "name_en": "mamluk-era",
        "name_ar": "العصر المملوكي"
      },
      "country": null,
      "gender": "male",
      "created_at": "2026-11-14T11:23:21.573Z",
      "poem_count": 132
    }
  },
  "links": {
    "self": "/v1/lines/random",
    "line": "/v1/lines/2696720",
    "poem": "/v1/poems/58343",
    "poet": "/v1/poets/1643"
  },
  "meta": {
    "filters": {

    }
  }
},
    }
];

const generateEndpointHtml = ({ id, title, method, optParams, exampleRequest, response }) => {
    const optParamsSection = optParams
        ? `<p id="${id}-optParams" class="text-sm text-slate-600 leading-relaxed">
                    <strong class="text-slate-700">Optional params:</strong> ${optParams}
                </p>`
        : '';

    return `
        <div id="${id}">
            <button type="button" id="${id}-more" aria-expanded="false" aria-controls="${id}-docs" class="w-full flex justify-between items-center gap-3 text-left bg-[#1B2A4A] text-[#E8D5B0] p-4 font-medium rounded-xl cursor-pointer select-none touch-manipulation transition duration-200 hover:bg-[#1B2A4A]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e3d4c1]">
                <span>${title}</span>
                <span aria-hidden="true" class="shrink-0 text-xs opacity-80">▼</span>
            </button>
            <div id="${id}-docs" class="hidden p-5 border-x border-b border-slate-200/80 rounded-b-xl space-y-4 bg-slate-50/50">
                <p id="${id}-method" class="text-sm font-medium text-slate-800">
                    <span class="inline-block max-w-full break-words bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded font-semibold">${method}</span>
                </p>
                ${optParamsSection}
                <div id="${id}-example" class="space-y-2">
                    <p class="text-sm text-slate-600">
                        <strong class="text-slate-700">Example request:</strong> <code class="bg-slate-100 px-1 py-0.5 rounded text-xs break-words">${exampleRequest}</code>
                    </p>
                    <p class="text-sm font-medium text-slate-700 pt-2">Response:</p>
                    <pre id="${id}-example-response" class="max-h-80 w-full overflow-auto bg-[#111C32] text-slate-200 p-4 rounded-lg font-mono text-xs md:text-sm border border-slate-800 scrollbar-thin"><code>${JSON.stringify(response, null, 4)}</code></pre>
                </div>
            </div>
        </div>
    `;
};

export const generateLinesHtml = () => {
    return `
        <section id="lines-endpoint" aria-labelledby="lines-endpoint-title" class="max-w-5xl mx-auto p-4 md:p-6 font-sans text-slate-800 scroll-mt-24 sm:scroll-mt-28">
            <h2 id="lines-endpoint-title" class="text-xl md:text-2xl font-bold text-slate-900 tracking-tight mb-2">Lines Endpoints</h2>
            <p id="lines-endpoint-explanation" class="text-sm text-slate-600 mb-6 leading-relaxed">
                Access and query individual lines (hemistichs) from a massive corpus of more than 3 million lines. Supports line-type, audio, and explanation filters alongside a specialized diacritic-stripped search fallback mechanism when no diacritics are provided.
            </p>
            <div class="space-y-3">
                ${endpointsConfig.map(config => generateEndpointHtml(config)).join('')}
            </div>
        </section>
    `;
};
