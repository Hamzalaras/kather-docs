const endpointsConfig = [
    {
        id: "verses-endpoint-get-verses-list",
        title: "Get verses list",
        method: "GET /v1/verses or /verses",
        optParams: "offset, limit, poetId, poemId, era, country, gender, quafia, sea, topic, sort, poemType, hasAudio, hasExplanation, q and meta.",
        exampleRequest: "/v1/verses?limit=1&sort=-order or /verses?limit=1&sort=-order",
        response: {
  "status": "success",
  "data": [
    {
      "id": 2945106,
      "verse": "وعلى صحابته جميعا والألى تبعوهم من بعد بالاحسان",
      "verse_nd": "وعلى صحابته جميعا والألى تبعوهم من بعد بالاحسان",
      "order": 5804,
      "is_free_verse": false,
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
    "total": 2775653,
    "total_pages": 2775653,
    "has_more": true
  },
  "links": {
    "self": "/verses?sort=-order&limit=1&offset=0",
    "next": "/verses?sort=-order&limit=1&offset=1",
    "prev": null,
    "random": "/verses/random?sort=-order"
  },
  "meta": {
    "filters": {
      "sort": "-order"
    }
  }
}
    },
    {
        id: "verses-endpoint-get-verse-by-id",
        title: "Get verse by id",
        method: "GET /v1/verses/:id or /verses/:id",
        optParams: "None.",
        exampleRequest: "/v1/verses/1 or /verses/1",
        response: {
  "status": "success",
  "data": {
    "id": 1,
    "verse": "أَحمِلُ رَأساً قَد سَئِمتُ حَملَه وَقَد مَلَلتُ دَهنَهُ وَغَسلَه",
    "verse_nd": "أحمل رأسا قد سئمت حمله وقد مللت دهنه وغسله",
    "order": 1,
    "is_free_verse": false,
    "created_at": "2026-11-14T11:24:09.470Z",
    "poem": {
      "id": 1,
      "name": "أحمل رأسا قد سئمت حمله",
      "poet_id": 1,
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
        "id": 9,
        "name_en": "el-rijz",
        "name_ar": "الرجز"
      },
      "quafia": null,
      "created_at": "2026-11-14T11:23:21.962Z",
      "line_count": 3,
      "verse_count": 2,
      "has_explanation": true,
      "has_audio": false
    },
    "poet": {
      "id": 1,
      "name_en": "Um Hakim Al Kharijiyya",
      "name_ar": "أم حكيم الخارجية",
      "era": {
        "id": 7,
        "name_en": "umayyad-era",
        "name_ar": "العصر الأموي"
      },
      "country": null,
      "gender": "female",
      "created_at": "2026-11-14T11:23:16.055Z",
      "poem_count": 2
    }
  },
  "links": {
    "self": "/verses/1",
    "poem": "/v1/poems/1",
    "poet": "/v1/poets/1",
    "random": "/verses/random"
  }
}
    },
    {
        id: "verses-endpoint-get-random-verse",
        title: "Get random verse",
        method: "GET /v1/verses/random or /verses/random",
        optParams: "poetId, poemId, era, country, gender, quafia, sea, topic, poemType, hasAudio, has_explanation and q.",
        exampleRequest: "/v1/verses/random or /verses/random",
        response: {
  "status": "success",
  "data": {
    "id": 737036,
    "verse": "حينَ يرحلُ النَّهارْ",
    "verse_nd": "حين يرحل النهار",
    "order": 2,
    "is_free_verse": true,
    "created_at": "2026-11-14T11:26:41.147Z",
    "poem": {
      "id": 46056,
      "name": "السقوط",
      "poet_id": 1455,
      "topic": {
        "id": 16,
        "name_en": "general",
        "name_ar": "عامه"
      },
      "type": {
        "id": 3,
        "name_en": "tafila",
        "name_ar": "التفعيلة"
      },
      "sea": null,
      "quafia": null,
      "created_at": "2026-11-14T11:24:02.885Z",
      "line_count": 51,
      "verse_count": 51,
      "has_explanation": true,
      "has_audio": false
    },
    "poet": {
      "id": 1455,
      "name_en": "ahmed al majati",
      "name_ar": "أحمد المجاطي",
      "era": {
        "id": 11,
        "name_en": "new",
        "name_ar": "العصر الحديث"
      },
      "country": {
        "id": 7,
        "name_en": "morocco",
        "name_ar": "المغرب"
      },
      "gender": "male",
      "created_at": "2026-11-14T11:23:21.151Z",
      "poem_count": 21
    }
  },
  "links": {
    "self": "/verses/random",
    "verse": "/verses/737036",
    "poem": "/v1/poems/46056",
    "poet": "/v1/poets/1455"
  },
  "meta": {
    "filters": {

    }
  }
}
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

export const generateVersesHtml = () => {
    return `
        <section id="verses-endpoint" aria-labelledby="verses-endpoint-title" class="max-w-5xl mx-auto p-4 md:p-6 font-sans text-slate-800 scroll-mt-24 sm:scroll-mt-28">
            <h2 id="verses-endpoint-title" class="text-xl md:text-2xl font-bold text-slate-900 tracking-tight mb-2">Verses Endpoints</h2>
            <p id="verses-endpoint-explanation" class="text-sm text-slate-600 mb-6 leading-relaxed">
                Explore and search complete poetic verses (paired hemistichs or free verse entries). Supports filtering by poet, poem, catalog attributes, poem type, audio, and explanation availability alongside UTF-8 safe trigram search.
            </p>
            <div class="space-y-3">
                ${endpointsConfig.map(config => generateEndpointHtml(config)).join('')}
            </div>
        </section>
    `;
};
