const endpointsConfig = [
    {
        id: "poets-endpoint-get-poets-list",
        title: "Get poets list",
        method: "GET /v1/poets or /poets",
        optParams: "offset, limit, era, country, gender, sort, q and meta.",
        exampleRequest: "/v1/poets?limit=1 or /poets?limit=1",
        response: {
  "status": "success",
  "data": [
    {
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
  ],
  "pagination": {
    "offset": 0,
    "page": 1,
    "limit": 1,
    "total": 3665,
    "total_pages": 3665,
    "has_more": true
  },
  "links": {
    "self": "/poets?limit=1&offset=0",
    "next": "/poets?limit=1&offset=1",
    "prev": null,
    "random": "/poets/random"
  },
  "meta": {
    "filters": {

    }
  }
}
    },
    {
        id: "poets-endpoint-get-poet-by-id",
        title: "Get poet by ID",
        method: "GET /v1/poets/:id or /poets/:id",
        optParams: "None.",
        exampleRequest: "/v1/poets/2088 or /poets/2088",
        response: {
  "status": "success",
  "data": {
    "id": 2088,
    "name_en": "Mutanabi",
    "name_ar": "المتنبي",
    "era": {
      "id": 3,
      "name_en": "abbasid-era",
      "name_ar": "العصر العباسي"
    },
    "country": null,
    "gender": "male",
    "created_at": "2026-11-14T11:23:17.789Z",
    "poem_count": 323,
    "bio": "أبو الطيب المتنبي (303هـ – 354هـ / 915م – 965م)\nهو أحمد بن الحسين بن الحسن بن عبدالصمد الجعفي الكوفي الكندي، من أعظم شعراء العرب على مر العصور، واشتهر بلقبه \"المتنبي\". ولد في الكوفة في حي يعرف بـ\"كندة\"، فنسب إليه. عرف بالشاعر الحكيم، وصاحب الحكم البليغة والأمثال السائرة والمعاني المبتكرة، حتى قيل إنه أشعر الإسلاميين.\n\nنشأ في الشام، ثم تنقل في بادية السماوة بين الكوفة والشام يطلب الأدب والعربية وأخبار الناس، وقال الشعر وهو صبي. ادعى النبوة في البادية، فتبعه أناس، وقبل أن ينتشر أمره قبض عليه لؤلؤ، أمير حمص ونائب الإخشيد، فسجنه حتى رجع عن دعواه وتاب.\n\nفي سنة 337هـ وفد على سيف الدولة الحمداني في حلب، فمدحه ونال حظوة كبيرة عنده. ثم انتقل إلى مصر ومدح كافور الإخشيدي، وطمع في ولاية منه، فلما لم يحقق له كافور مطلبه، غضب المتنبي وهجاه بأشعار شهيرة، ثم غادر مصر قاصدا العراق.\n\nقرأ عليه الناس ديوانه في العراق، وزار بلاد فارس فمر بأرجان، ومدح ابن العميد، وكان بينهما مساجلات أدبية. ثم انتقل إلى شيراز ومدح عضد الدولة البويهي، وعاد بعدها قاصدا بغداد ثم الكوفة. وفي طريقه إلى هناك، اعترضه فاتك بن أبي جهل الأسدي، خال ضبة بن يزيد الأسدي الذي هجاه المتنبي في قصيدته البائية المعروفة، فدار قتال بين الطرفين قتل فيه المتنبي مع ابنه محسد وغلامه مفلح، وذلك في النعمانية قرب دير العاقول على الضفة الغربية من سواد بغداد.\n\nخلف المتنبي ديوانا شعريا ضخما شرح شرحا وافيا، وضمن الصاحب ابن عباد مجموعة من أمثاله وحكمه في كتاب \"نخبة من أمثال المتنبي وحكمه\". وقد تنافس العلماء والكتاب قديما وحديثا في دراسته، ومن أبرز من كتب عنه:\n\nالجرجاني في \"الوساطة بين المتنبي وخصومه\"\n\nالحاتمي في \"الرسالة الموضحة في سرقات أبي الطيب وساقط شعره\"\n\nالبديعي في \"الصبح المنبي عن حيثية المتنبي\"\n\nالصاحب ابن عباد في \"الكشف عن مساوئ شعر المتنبي\"\n\nالثعالبي في \"ما له وما عليه\"\n\nالمتيم الإفريقي في \"الانتصار المنبي عن فضل المتنبي\"\n\nعبد الوهاب عزام في \"ذكرى أبي الطيب بعد ألف عام\"\n\nشفيق جبري، وطه حسين في \"مع المتنبي\" (جزآن)\n\nمحمد عبد المجيد، محمد مهدي علام، محمد كمال حلمي، فؤاد البستاني، محمود محمد شاكر، وزكي المحاسني في مؤلفات مستقلة تناولت حياته وشعره وفلسفته الأدبية."
  },
  "links": {
    "self": "/poets/2088",
    "poems": "/poets/2088/poems",
    "lines": "/poets/2088/lines",
    "verses": "/poets/2088/verses",
    "stats": "/poets/2088/stats",
    "random": "/poets/random"
  }
}
    },
    {
        id: "poets-endpoint-get-poet-poems",
        title: "Get poet poems",
        method: "GET /v1/poets/:id/poems or /poets/:id/poems",
        optParams: "offset, limit, sort, topic, poemType, sea, quafia and q.",
        exampleRequest: "/v1/poets/2034/poems?q=أراك عصي الدمع or /poets/2034/poems?q=أراك عصي الدمع",
        response: {
  "status": "success",
  "poet": {
    "id": 2034,
    "name_en": "abu firas al hamdani",
    "name_ar": "أبو فراس الحمداني",
    "era": {
      "id": 3,
      "name_en": "abbasid-era",
      "name_ar": "العصر العباسي"
    },
    "country": null,
    "gender": "male",
    "created_at": "2026-11-14T11:23:17.291Z",
    "poem_count": 271
  },
  "data": [
    {
      "id": 117124,
      "name": "أراك عصي الدمع شيمتك الصبر",
      "poet_id": 2034,
      "topic": {
        "id": 17,
        "name_en": "reproach",
        "name_ar": "عتاب"
      },
      "type": {
        "id": 1,
        "name_en": "amudi",
        "name_ar": "عمودية"
      },
      "sea": {
        "id": 13,
        "name_en": "el-tawil",
        "name_ar": "الطويل"
      },
      "quafia": {
        "id": 18,
        "name_en": "q-ر",
        "name_ar": "قافية الراء (ر)"
      },
      "created_at": "2026-11-14T11:23:35.255Z",
      "line_count": 108,
      "verse_count": 54,
      "has_explanation": false,
      "has_audio": false
    }
  ],
  "pagination": {
    "offset": 0,
    "page": 1,
    "limit": 50,
    "total": 1,
    "total_pages": 1,
    "has_more": false
  },
  "links": {
    "self": "/poets/2034/poems?limit=50&offset=0&q=%D8%A3%D8%B1%D8%A7%D9%83+%D8%B9%D8%B5%D9%8A+%D8%A7%D9%84%D8%AF%D9%85%D8%B9",
    "next": null,
    "prev": null,
    "poet": "/poets/2034"
  },
  "meta": {
    "filters": {
      "q": "أراك عصي الدمع"
    }
  }
}
    },
    {
        id: "poets-endpoint-get-poet-lines",
        title: "Get poet lines",
        method: "GET /v1/poets/:id/lines or /poets/:id/lines",
        optParams: "offset, limit, lineType, sort and q.",
        exampleRequest: "/v1/poets/2088/lines?limit=1&offset=0 or /poets/2088/lines?limit=1&offset=0",
        response: {
  "status": "success",
  "poet": {
    "id": 2088,
    "name_en": "Mutanabi",
    "name_ar": "المتنبي",
    "era": {
      "id": 3,
      "name_en": "abbasid-era",
      "name_ar": "العصر العباسي"
    },
    "country": null,
    "gender": "male",
    "created_at": "2026-11-14T11:23:17.789Z",
    "poem_count": 323
  },
  "data": [
    {
      "id": 4591478,
      "content": "خُذْ في البُكَا إنّ الخَليطَ مُقَوِّضُ",
      "content_nd": "خذ في البكا إن الخليط مقوض",
      "line_type": 1,
      "order": 1,
      "created_at": "2026-11-14T11:56:25.670Z"
    }
  ],
  "pagination": {
    "offset": 0,
    "page": 1,
    "limit": 1,
    "total": 11273,
    "total_pages": 11273,
    "has_more": true
  },
  "links": {
    "self": "/poets/2088/lines?limit=1&offset=0",
    "next": "/poets/2088/lines?limit=1&offset=1",
    "prev": null,
    "verses": "/poets/2088/verses",
    "poet": "/poets/2088"
  },
  "meta": {
    "filters": {

    }
  }
}
    },
    {
        id: "poets-endpoint-get-poet-verses",
        title: "Get poet verses",
        method: "GET /v1/poets/:id/verses or /poets/:id/verses",
        optParams: "offset, limit, sort and q.",
        exampleRequest: "/v1/poets/2088/verses?limit=1&offset=0 or /poets/2088/verses?limit=1&offset=0",
        response: {
  "status": "success",
  "poet": {
    "id": 2088,
    "name_en": "Mutanabi",
    "name_ar": "المتنبي",
    "era": {
      "id": 3,
      "name_en": "abbasid-era",
      "name_ar": "العصر العباسي"
    },
    "country": null,
    "gender": "male",
    "created_at": "2026-11-14T11:23:17.789Z",
    "poem_count": 323
  },
  "data": [
    {
      "id": 4591478,
      "verse": "خُذْ في البُكَا إنّ الخَليطَ مُقَوِّضُ فمُصَرِّحٌ بِفِراقِهِمْ ومُعَرِّضُ",
      "verse_nd": "خذ في البكا إن الخليط مقوض فمصرح بفراقهم ومعرض",
      "order": 1,
      "is_free_verse": false,
      "created_at": "2026-11-14T11:56:25.670Z"
    }
  ],
  "pagination": {
    "offset": 0,
    "page": 1,
    "limit": 1,
    "total": 5637,
    "total_pages": 5637,
    "has_more": true
  },
  "links": {
    "self": "/poets/2088/verses?limit=1&offset=0",
    "next": "/poets/2088/verses?limit=1&offset=1",
    "prev": null,
    "lines": "/poets/2088/lines",
    "poet": "/poets/2088"
  },
  "meta": {
    "filters": {

    }
  }
}
    },
    {
        id: "poets-endpoint-get-poet-stats",
        title: "Get poet stats",
        method: "GET /v1/poets/:id/stats or /poets/:id/stats",
        optParams: "None.",
        exampleRequest: "/v1/poets/2033/stats or /poets/2033/stats",
        response: {
  "status": "success",
  "data": {
    "poet": {
      "id": 2033,
      "name_en": "yazid bin muawiyah",
      "name_ar": "يزيد بن معاوية",
      "era": {
        "id": 7,
        "name_en": "umayyad-era",
        "name_ar": "العصر الأموي"
      },
      "country": null,
      "gender": "male",
      "created_at": "2026-11-14T11:23:17.291Z",
      "poem_count": 52,
      "bio": "يزيد بن معاوية بن أبي سفيان الأموي.\nثاني ملوك الدولة الأموية في الشام، ولد بالماطرون، ونشأ في دمشق.\nولي الخلافة بعد وفاة أبيه سنة 60 هـ وأبى البيعة له عبد الله بن الزبير والحسين بن علي، فانصرف الأول إلى مكة والثاني إلى الكوفة، وفي أيام يزيد كانت فاجعة الشهيد (الحسين بن علي) إذ قتله رجاله في كربلاء سنة 61هـ. \nوخلع أهل المدينة طاعته سنة (63 هـ) فأرسل إليهم مسلم بن عقبة المري وأمره أن يستبيحها ثلاثة أيام وأن يبايع أهلها على أنهم خول وعبيد ليزيد، ففعل بهم مسلم الأفاعيل القبيحة، وقتل فيها الكثير من الصحابة والتابعين.\nوفي زمن يزيد فتح المغرب الأقصى على يد الأمير (عقبة بن نافع) وفتح (مسلم بن زياد) بخارى \nوخوارزم.\nويقال إن يزيد أول من خدم الكعبة وكساها الديباج الخسرواني.\nوتوفي بجوارين من أرض حمص وكان نزوعا إلى اللهو، وينسب له شعر رقيق وإليه ينسب (نهر يزيد) في دمشق."
    },
    "poems_count": 52,
    "lines_count": 438,
    "verses_count": 221,
    "top_topics": [
      {
        "name_en": "general",
        "name_ar": "عامه",
        "poem_count": 50
      },
      {
        "name_en": "ghazal",
        "name_ar": "غزل",
        "poem_count": 2
      }
    ],
    "top_seas": [
      {
        "name_en": "el-tawil",
        "name_ar": "الطويل",
        "poem_count": 23
      },
      {
        "name_en": "bassit",
        "name_ar": "البسيط",
        "poem_count": 5
      },
      {
        "name_en": "el-wafer",
        "name_ar": "الوافر",
        "poem_count": 4
      },
      {
        "name_en": "el-kamel",
        "name_ar": "الكامل",
        "poem_count": 4
      },
      {
        "name_en": "el-rijz",
        "name_ar": "الرجز",
        "poem_count": 3
      }
    ]
  },
  "links": {
    "self": "/poets/2033/stats",
    "poet": "/poets/2033",
    "poems": "/poets/2033/poems",
    "lines": "/poets/2033/lines",
    "verses": "/poets/2033/verses"
  }
}
    },
    {
        id: "poets-endpoint-get-random-poet",
        title: "Get random poet",
        method: "GET /v1/poets/random or /poets/random",
        optParams: "era, country, gender, q and meta.",
        exampleRequest: "/v1/poets/random?gender=male or /poets/random?gender=male",
        response: {
  "status": "success",
  "data": {
    "id": 1777,
    "name_en": "Muhammad Khudair",
    "name_ar": "محمد خضير",
    "era": {
      "id": 11,
      "name_en": "new",
      "name_ar": "العصر الحديث"
    },
    "country": {
      "id": 16,
      "name_en": "jordan",
      "name_ar": "الأردن"
    },
    "gender": "male",
    "created_at": "2026-11-14T11:23:16.738Z",
    "poem_count": 57,
    "bio": "محمد خضير ولد في العام 1968م، لعائلة فلسطينية لجأت إلى مخيم الطالبية جنوب عمان، عضو الهيئة الإدارية لرابطة الكتاب الأردنيين وأمين النشر والإعلام فيها، ومدير تحرير مجلة أوراق الصادرة عنها 2019-2021، يعد الشاعر محمد خضير من أبرز الشعراء الذين برزوا في فترة ما يسمى بالربيع العربي، وله عدة إصدارات في الشعر والرواية والنقد."
  },
  "links": {
    "self": "/poets/random",
    "poet": "/poets/1777",
    "poems": "/poets/1777/poems",
    "lines": "/poets/1777/lines",
    "verses": "/poets/1777/verses",
    "stats": "/poets/1777/stats"
  },
  "meta": {
    "filters": {
      "gender": "male"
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

export const generatePoetsHtml = () => {
    return `
        <section id="poets-endpoint" aria-labelledby="poets-endpoint-title" class="max-w-5xl mx-auto p-4 md:p-6 font-sans text-slate-800 scroll-mt-24 sm:scroll-mt-28">
            <h2 id="poets-endpoint-title" class="text-xl md:text-2xl font-bold text-slate-900 tracking-tight mb-2">Poets Endpoints</h2>
            <p id="poets-endpoint-explanation" class="text-sm text-slate-600 mb-6 leading-relaxed">
                Explore and query a structured registry of over 2,000 poets. These endpoints provide access to poet profiles, statistics, poems, lines, and full verses across historical eras, countries of origin, and genders, using fast trigram substring indexes for optimized lookups.
            </p>
            <div class="space-y-3">
                ${endpointsConfig.map(config => generateEndpointHtml(config)).join('')}
            </div>
        </section>
    `;
};
