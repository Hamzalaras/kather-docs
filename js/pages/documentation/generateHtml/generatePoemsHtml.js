const endpointsConfig = [
    {
        id: "poems-endpoint-get-poems-list",
        title: "Get poems list",
        method: "GET /v1/poems or /poems",
        optParams: "offset, limit, poetId, era, country, gender, quafia, sea, topic, sort, poemType, hasAudio, hasExplanation, q and meta.",
        exampleRequest: "/v1/poems?limit=1&offset=6767 or /poems?limit=1&offset=6767",
        response: {
  "status": "success",
  "data": [
    {
      "id": 29149,
      "name": "عيد الميلاد في بغداد",
      "poet_id": 978,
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
      "created_at": "2026-11-14T11:23:59.249Z",
      "line_count": 77,
      "verse_count": 77,
      "has_explanation": true,
      "has_audio": false,
      "poet": {
        "id": 978,
        "name_en": "Musa Al Naqdi",
        "name_ar": "موسى النقدي",
        "era": {
          "id": 11,
          "name_en": "new",
          "name_ar": "العصر الحديث"
        },
        "country": {
          "id": 6,
          "name_en": "iraq",
          "name_ar": "العراق"
        },
        "gender": "male",
        "created_at": "2026-11-14T11:23:20.488Z",
        "poem_count": 10
      }
    }
  ],
  "pagination": {
    "offset": 6767,
    "page": 6768,
    "limit": 1,
    "total": 162380,
    "total_pages": 162380,
    "has_more": true
  },
  "links": {
    "self": "/poems?limit=1&offset=6767",
    "next": "/poems?limit=1&offset=6768",
    "prev": "/poems?limit=1&offset=6766",
    "random": "/poems/random"
  },
  "meta": {
    "filters": {

    }
  }
}
    },
    {
        id: "poems-endpoint-get-poem-by-id",
        title: "Get poem by id",
        method: "GET /v1/poems/:id or /poems/:id",
        optParams: "offset and limit.",
        exampleRequest: "/v1/poems/12460?limit=1 or /poems/12460?limit=1",
        response: {
  "status": "success",
  "data": {
    "poem": {
      "id": 12460,
      "name": "واحر قلباه ممن قلبه شبم",
      "poet_id": 2088,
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
        "id": 4,
        "name_en": "bassit",
        "name_ar": "البسيط"
      },
      "quafia": {
        "id": 32,
        "name_en": "q-م",
        "name_ar": "قافية الميم (م)"
      },
      "created_at": "2026-11-14T11:23:43.924Z",
      "line_count": 76,
      "verse_count": 38,
      "has_explanation": false,
      "has_audio": true,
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
      }
    },
    "lines": [
      {
        "id": 4594534,
        "content": "واحرَّ قَلباهُ مِمَّن قَلبُهُ شَبِمُ",
        "content_nd": "واحر قلباه ممن قلبه شبم",
        "line_type": 1,
        "order": 1,
        "created_at": "2026-11-14T11:56:25.670Z"
      }
    ]
  },
  "pagination": {
    "offset": 0,
    "page": 1,
    "limit": 1,
    "total": 76,
    "total_pages": 76,
    "has_more": true
  },
  "links": {
    "self": "/poems/12460?limit=1&offset=0",
    "lines": "/poems/12460/lines?limit=1&offset=0",
    "verses": "/poems/12460/verses",
    "context": "/poems/12460/context",
    "explanation": null,
    "audio": "/poems/12460/audio",
    "poet": "/v1/poets/2088"
  },
  "meta": {
    "filters": {

    }
  }
}
    },
    {
        id: "poems-endpoint-get-poem-lines",
        title: "Get poem lines",
        method: "GET /v1/poems/:id/lines or /poems/:id/lines",
        optParams: "offset, limit, sort, lineType and q.",
        exampleRequest: "/v1/poems/25177/lines?limit=1&offset=14 or /poems/25177/lines?limit=1&offset=14",
        response: {
  "status": "success",
  "poem": {
    "id": 25177,
    "name": "ألا هبي بصحنك فاصبحين",
    "poet_id": 2347,
    "topic": {
      "id": 4,
      "name_en": "mu'allaqat",
      "name_ar": "المعلقات"
    },
    "type": {
      "id": 1,
      "name_en": "amudi",
      "name_ar": "عمودية"
    },
    "sea": {
      "id": 27,
      "name_en": "el-wafer",
      "name_ar": "الوافر"
    },
    "quafia": {
      "id": 33,
      "name_en": "q-ن",
      "name_ar": "قافية النون (ن)"
    },
    "created_at": "2026-11-14T11:23:46.184Z",
    "line_count": 206,
    "verse_count": 103,
    "has_explanation": false,
    "has_audio": false,
    "poet": {
      "id": 2347,
      "name_en": "amr ibn kulthum",
      "name_ar": "عمرو بن كلثوم",
      "era": {
        "id": 1,
        "name_en": "pre-islamic-era",
        "name_ar": "العصر الجاهلي"
      },
      "country": null,
      "gender": "male",
      "created_at": "2026-11-14T11:23:18.134Z",
      "poem_count": 44
    }
  },
  "data": [
    {
      "id": 4979832,
      "content": "وَإِنَّا سَوْفَ تُدْرِكُنَا المَنَايَا",
      "content_nd": "وإنا سوف تدركنا المنايا",
      "line_type": 1,
      "order": 15,
      "created_at": "2026-11-14T11:57:42.636Z"
    }
  ],
  "pagination": {
    "offset": 14,
    "page": 15,
    "limit": 1,
    "total": 206,
    "total_pages": 206,
    "has_more": true
  },
  "links": {
    "self": "/poems/25177/lines?limit=1&offset=14",
    "next": "/poems/25177/lines?limit=1&offset=15",
    "prev": "/poems/25177/lines?limit=1&offset=13",
    "poem": "/poems/25177",
    "context": "/poems/25177/context",
    "explanation": null,
    "audio": null,
    "verses": "/poems/25177/verses"
  },
  "meta": {
    "filters": {

    }
  }
}
    },
    {
        id: "poems-endpoint-get-poem-verses",
        title: "Get poem verses",
        method: "GET /v1/poems/:id/verses or /poems/:id/verses",
        optParams: "offset, limit, sort and q.",
        exampleRequest: "/v1/poems/25177/verses?limit=1&offset=0 or /poems/25177/verses?limit=1&offset=0",
        response: {
  "status": "success",
  "poem": {
    "id": 25177,
    "name": "ألا هبي بصحنك فاصبحين",
    "poet_id": 2347,
    "topic": {
      "id": 4,
      "name_en": "mu'allaqat",
      "name_ar": "المعلقات"
    },
    "type": {
      "id": 1,
      "name_en": "amudi",
      "name_ar": "عمودية"
    },
    "sea": {
      "id": 27,
      "name_en": "el-wafer",
      "name_ar": "الوافر"
    },
    "quafia": {
      "id": 33,
      "name_en": "q-ن",
      "name_ar": "قافية النون (ن)"
    },
    "created_at": "2026-11-14T11:23:46.184Z",
    "line_count": 206,
    "verse_count": 103,
    "has_explanation": false,
    "has_audio": false,
    "poet": {
      "id": 2347,
      "name_en": "amr ibn kulthum",
      "name_ar": "عمرو بن كلثوم",
      "era": {
        "id": 1,
        "name_en": "pre-islamic-era",
        "name_ar": "العصر الجاهلي"
      },
      "country": null,
      "gender": "male",
      "created_at": "2026-11-14T11:23:18.134Z",
      "poem_count": 44
    }
  },
  "data": [
    {
      "id": 4979818,
      "verse": "أَلاَ هُبِّي بِصَحْنِكِ فَاصْبَحِينَا وَلاَ تُبْقِي خُمُورَ الأَنْدَرِينَا",
      "verse_nd": "ألا هبي بصحنك فاصبحينا ولا تبقي خمور الأندرينا",
      "order": 1,
      "is_free_verse": false,
      "created_at": "2026-11-14T11:57:42.636Z"
    }
  ],
  "pagination": {
    "offset": 0,
    "page": 1,
    "limit": 1,
    "total": 103,
    "total_pages": 103,
    "has_more": true
  },
  "links": {
    "self": "/poems/25177/verses?limit=1&offset=0",
    "next": "/poems/25177/verses?limit=1&offset=1",
    "prev": null,
    "poem": "/poems/25177",
    "lines": "/poems/25177/lines",
    "context": "/poems/25177/context",
    "explanation": null,
    "audio": null
  },
  "meta": {
    "filters": {

    }
  }
}
    },
    {
        id: "poems-endpoint-get-poem-explanation",
        title: "Get poem explanation",
        method: "GET /v1/poems/:id/explanation or /poems/:id/explanation",
        optParams: "None.",
        exampleRequest: "/v1/poems/1/explanation or /poems/1/explanation",
        response: {
  "status": "success",
  "data": {
    "id": 1,
    "poem_id": 1,
    "general_idea": "القصيدة تعبر عن شعور الشاعر بالملل والإرهاق من تحمل الأعباء والهموم، حيث يتمنى أن يجد من يساعده في تحمل هذه الأثقال.",
    "themes": "- **الثقل النفسي:** يعبر الشاعر عن شعوره بثقل الهموم التي يحملها.\n- **الملل من المسؤوليات:** يتحدث عن شعوره بالملل من العناية بمشاكله وهمومه.\n- **الحاجة إلى الدعم:** يتمنى الشاعر أن يجد من يشاركه أو يساعده في تحمل هذه الأعباء.",
    "styles": "- **استعارة:** استخدام \"رأس\" كرمز للهموم والأعباء التي يحملها الشاعر.\n- **تكرار:** تكرار فكرة الملل والتعب، مما يعكس عمق شعور الشاعر.\n- **نداء:** استخدام \"ألا فتىً\" كنداء يعبر عن الحاجة إلى المساعدة.",
    "summary": "- الشاعر يعبر عن شعور بالإرهاق من تحمل الأعباء.\n- هناك شعور بالملل من المسؤوليات اليومية.\n- الحاجة إلى الدعم والمساعدة من الآخرين.\n- القصيدة تعكس مشاعر إنسانية مشتركة تتعلق بالضغوط النفسية.",
    "raw_text": "### 1) الفكرة العامة:\nالقصيدة تعبر عن شعور الشاعر بالملل والإرهاق من تحمل الأعباء والهموم، حيث يتمنى أن يجد من يساعده في تحمل هذه الأثقال.\n\n### 2) الموضوعات:\n- **الثقل النفسي:** يعبر الشاعر عن شعوره بثقل الهموم التي يحملها.\n- **الملل من المسؤوليات:** يتحدث عن شعوره بالملل من العناية بمشاكله وهمومه.\n- **الحاجة إلى الدعم:** يتمنى الشاعر أن يجد من يشاركه أو يساعده في تحمل هذه الأعباء.\n\n### 3) الصور/الأساليب:\n- **استعارة:** استخدام \"رأس\" كرمز للهموم والأعباء التي يحملها الشاعر.\n- **تكرار:** تكرار فكرة الملل والتعب، مما يعكس عمق شعور الشاعر.\n- **نداء:** استخدام \"ألا فتىً\" كنداء يعبر عن الحاجة إلى المساعدة.\n\n### 4) خلاصة نقاط:\n- الشاعر يعبر عن شعور بالإرهاق من تحمل الأعباء.\n- هناك شعور بالملل من المسؤوليات اليومية.\n- الحاجة إلى الدعم والمساعدة من الآخرين.\n- القصيدة تعكس مشاعر إنسانية مشتركة تتعلق بالضغوط النفسية.",
    "created_at": "2026-11-14T12:01:52.797Z"
  },
  "links": {
    "self": "/poems/1/explanation",
    "poem": "/poems/1",
    "lines": "/poems/1/lines",
    "verses": "/poems/1/verses",
    "context": "/poems/1/context",
    "audio": null
  }
}
    },
    {
        id: "poems-endpoint-get-poem-audio",
        title: "Get poem audio",
        method: "GET /v1/poems/:id/audio or /poems/:id/audio",
        optParams: "None.",
        exampleRequest: "/v1/poems/12460/audio or /poems/12460/audio",
        response: {
  "status": "success",
  "data": {
    "id": 180,
    "poem_id": 131912,
    "audio_url": "https://archive.org/download/kather_audio_1/223_131912.mp3",
    "duration": 180,
    "created_at": "2026-11-14T12:03:14.060Z"
  },
  "links": {
    "self": "/poems/131912/audio",
    "poem": "/poems/131912",
    "lines": "/poems/131912/lines",
    "verses": "/poems/131912/verses",
    "context": "/poems/131912/context",
    "explanation": null
  }
}
    },
    {
        id: "poems-endpoint-get-poem-context",
        title: "Get poem context",
        method: "GET /v1/poems/:id/context or /poems/:id/context",
        optParams: "None.",
        exampleRequest: "/v1/poems/1/context or /poems/1/context",
        response: {
  "status": "success",
  "data": {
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
    },
    "previous": null,
    "next": {
      "id": 2,
      "name": "ألا إن وجها حسن الله خلقه",
      "poet_id": 1,
      "topic": {
        "id": 26,
        "name_en": "pride",
        "name_ar": "فخر"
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
        "id": 26,
        "name_en": "q-ع",
        "name_ar": "قافية العين (ع)"
      },
      "created_at": "2026-11-14T11:23:21.962Z",
      "line_count": 4,
      "verse_count": 2,
      "has_explanation": true,
      "has_audio": false
    },
    "related_by_poet": [
      {
        "id": 2,
        "name": "ألا إن وجها حسن الله خلقه",
        "poet_id": 1,
        "topic": {
          "id": 26,
          "name_en": "pride",
          "name_ar": "فخر"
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
          "id": 26,
          "name_en": "q-ع",
          "name_ar": "قافية العين (ع)"
        },
        "created_at": "2026-11-14T11:23:21.962Z",
        "line_count": 4,
        "verse_count": 2,
        "has_explanation": true,
        "has_audio": false
      }
    ],
    "related_by_topic": [
      {
        "id": 10,
        "name": "تعرض للحمى نوال وإنما",
        "poet_id": 8,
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
          "id": 31,
          "name_en": "q-ل",
          "name_ar": "قافية اللام (ل)"
        },
        "created_at": "2026-11-14T11:23:21.962Z",
        "line_count": 4,
        "verse_count": 2,
        "has_explanation": true,
        "has_audio": false,
        "poet": {
          "id": 8,
          "name_en": "Umm al Ziba al Kilabiyya",
          "name_ar": "أم الظباء الكلابية",
          "era": {
            "id": 2,
            "name_en": "islamic-era",
            "name_ar": "العصر الإسلامي"
          },
          "country": null,
          "gender": "female",
          "created_at": "2026-11-14T11:23:16.055Z",
          "poem_count": 1
        }
      },
      {
        "id": 11,
        "name": "ما أبة ما أبة",
        "poet_id": 9,
        "type": {
          "id": 1,
          "name_en": "amudi",
          "name_ar": "عمودية"
        },
        "sea": {
          "id": 64,
          "name_en": "manhouk-el-monsareh",
          "name_ar": "منهوك المنسرح"
        },
        "quafia": null,
        "created_at": "2026-11-14T11:23:21.962Z",
        "line_count": 4,
        "verse_count": 2,
        "has_explanation": true,
        "has_audio": false,
        "poet": {
          "id": 9,
          "name_en": "Hind bint Abi Sufyan",
          "name_ar": "هند بنت أبي سفيان",
          "era": {
            "id": 2,
            "name_en": "islamic-era",
            "name_ar": "العصر الإسلامي"
          },
          "country": null,
          "gender": "female",
          "created_at": "2026-11-14T11:23:16.055Z",
          "poem_count": 1
        }
      },
      {
        "id": 14,
        "name": "أمير المؤمنين جزيت خيرا",
        "poet_id": 12,
        "type": {
          "id": 1,
          "name_en": "amudi",
          "name_ar": "عمودية"
        },
        "sea": {
          "id": 27,
          "name_en": "el-wafer",
          "name_ar": "الوافر"
        },
        "quafia": {
          "id": 33,
          "name_en": "q-ن",
          "name_ar": "قافية النون (ن)"
        },
        "created_at": "2026-11-14T11:23:21.962Z",
        "line_count": 12,
        "verse_count": 6,
        "has_explanation": true,
        "has_audio": false,
        "poet": {
          "id": 12,
          "name_en": "Umm Khalaf al Kilabiyya",
          "name_ar": "أم خلف الكلابية",
          "era": {
            "id": 2,
            "name_en": "islamic-era",
            "name_ar": "العصر الإسلامي"
          },
          "country": null,
          "gender": "female",
          "created_at": "2026-11-14T11:23:16.055Z",
          "poem_count": 1
        }
      },
      {
        "id": 36,
        "name": "قد سمعنا الذي تقول وما قد",
        "poet_id": 24,
        "type": {
          "id": 1,
          "name_en": "amudi",
          "name_ar": "عمودية"
        },
        "sea": {
          "id": 7,
          "name_en": "el-khafif",
          "name_ar": "الخفيف"
        },
        "quafia": {
          "id": 9,
          "name_en": "q-ب",
          "name_ar": "قافية الباء (ب)"
        },
        "created_at": "2026-11-14T11:23:21.962Z",
        "line_count": 6,
        "verse_count": 3,
        "has_explanation": true,
        "has_audio": false,
        "poet": {
          "id": 24,
          "name_en": "Umm Uqbah",
          "name_ar": "أم عقبة",
          "era": {
            "id": 2,
            "name_en": "islamic-era",
            "name_ar": "العصر الإسلامي"
          },
          "country": null,
          "gender": "female",
          "created_at": "2026-11-14T11:23:16.055Z",
          "poem_count": 2
        }
      },
      {
        "id": 41,
        "name": "ألا فاسقياني من شرابكما الوردي",
        "poet_id": 27,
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
          "id": 16,
          "name_en": "q-د",
          "name_ar": "قافية الدال (د)"
        },
        "created_at": "2026-11-14T11:23:21.962Z",
        "line_count": 4,
        "verse_count": 2,
        "has_explanation": true,
        "has_audio": false,
        "poet": {
          "id": 27,
          "name_en": "Umm Hakim bint Yahya",
          "name_ar": "أم حكيم بنت يحيى",
          "era": {
            "id": 2,
            "name_en": "islamic-era",
            "name_ar": "العصر الإسلامي"
          },
          "country": null,
          "gender": "female",
          "created_at": "2026-11-14T11:23:16.055Z",
          "poem_count": 1
        }
      }
    ],
    "related_by_sea": [
      {
        "id": 12,
        "name": "أعطي عبيدا من شييخ ذي عجر",
        "poet_id": 10,
        "topic": {
          "id": 24,
          "name_en": "satire",
          "name_ar": "هجاء"
        },
        "type": {
          "id": 1,
          "name_en": "amudi",
          "name_ar": "عمودية"
        },
        "quafia": null,
        "created_at": "2026-11-14T11:23:21.962Z",
        "line_count": 5,
        "verse_count": 3,
        "has_explanation": true,
        "has_audio": false,
        "poet": {
          "id": 10,
          "name_en": "Zaynab bint Arfata",
          "name_ar": "زينب بنت عرفطة",
          "era": {
            "id": 2,
            "name_en": "islamic-era",
            "name_ar": "العصر الإسلامي"
          },
          "country": null,
          "gender": "female",
          "created_at": "2026-11-14T11:23:16.055Z",
          "poem_count": 1
        }
      },
      {
        "id": 58,
        "name": "أشبه روس نفرا كراما",
        "poet_id": 37,
        "topic": {
          "id": 22,
          "name_en": "praise",
          "name_ar": "مدح"
        },
        "type": {
          "id": 1,
          "name_en": "amudi",
          "name_ar": "عمودية"
        },
        "quafia": null,
        "created_at": "2026-11-14T11:23:21.962Z",
        "line_count": 9,
        "verse_count": 5,
        "has_explanation": true,
        "has_audio": false,
        "poet": {
          "id": 37,
          "name_en": "Adiyah bint Farah",
          "name_ar": "عادية بنت فرعة",
          "era": {
            "id": 1,
            "name_en": "pre-islamic-era",
            "name_ar": "العصر الجاهلي"
          },
          "country": null,
          "gender": "female",
          "created_at": "2026-11-14T11:23:16.055Z",
          "poem_count": 1
        }
      },
      {
        "id": 64,
        "name": "لا خار ربي لأبي الفصيل",
        "poet_id": 42,
        "topic": {
          "id": 24,
          "name_en": "satire",
          "name_ar": "هجاء"
        },
        "type": {
          "id": 1,
          "name_en": "amudi",
          "name_ar": "عمودية"
        },
        "quafia": null,
        "created_at": "2026-11-14T11:23:21.962Z",
        "line_count": 7,
        "verse_count": 4,
        "has_explanation": true,
        "has_audio": false,
        "poet": {
          "id": 42,
          "name_en": "Tariqah",
          "name_ar": "طارقة",
          "era": {
            "id": 1,
            "name_en": "pre-islamic-era",
            "name_ar": "العصر الجاهلي"
          },
          "country": null,
          "gender": "female",
          "created_at": "2026-11-14T11:23:16.055Z",
          "poem_count": 2
        }
      },
      {
        "id": 65,
        "name": "يا رب رب البيت والحجاج",
        "poet_id": 43,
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
        "quafia": null,
        "created_at": "2026-11-14T11:23:21.962Z",
        "line_count": 7,
        "verse_count": 4,
        "has_explanation": true,
        "has_audio": false,
        "poet": {
          "id": 43,
          "name_en": "Maitha al Mujashiiyyah",
          "name_ar": "ميثاء المجاشعية",
          "era": {
            "id": 1,
            "name_en": "pre-islamic-era",
            "name_ar": "العصر الجاهلي"
          },
          "country": null,
          "gender": "female",
          "created_at": "2026-11-14T11:23:16.055Z",
          "poem_count": 1
        }
      },
      {
        "id": 68,
        "name": "أصبح جعد وأبو الموزون",
        "poet_id": 46,
        "topic": {
          "id": 24,
          "name_en": "satire",
          "name_ar": "هجاء"
        },
        "type": {
          "id": 1,
          "name_en": "amudi",
          "name_ar": "عمودية"
        },
        "quafia": {
          "id": 33,
          "name_en": "q-ن",
          "name_ar": "قافية النون (ن)"
        },
        "created_at": "2026-11-14T11:23:21.962Z",
        "line_count": 4,
        "verse_count": 2,
        "has_explanation": true,
        "has_audio": false,
        "poet": {
          "id": 46,
          "name_en": "Umm Ghaylan bint Jarir",
          "name_ar": "أم غيلان بنت جرير",
          "era": {
            "id": 1,
            "name_en": "pre-islamic-era",
            "name_ar": "العصر الجاهلي"
          },
          "country": null,
          "gender": "female",
          "created_at": "2026-11-14T11:23:16.055Z",
          "poem_count": 1
        }
      }
    ]
  },
  "links": {
    "self": "/poems/1/context",
    "poem": "/poems/1",
    "lines": "/poems/1/lines",
    "verses": "/poems/1/verses",
    "explanation": "/poems/1/explanation",
    "audio": null,
    "poet": "/v1/poets/1"
  }
}
    },
    {
        id: "poems-endpoint-get-random-poem",
        title: "Get random poem",
        method: "GET /v1/poems/random or /poems/random",
        optParams: "limit, poetId, era, country, gender, quafia, sea, topic, poemType, hasAudio, has_explanation and q.",
        exampleRequest: "/v1/poems/random?gender=female&limit=1 or /poems/random?gender=female&limit=1",
        response: {
  "status": "success",
  "data": {
    "poem": {
      "id": 152290,
      "name": "إنها الخمسون",
      "poet_id": 3014,
      "topic": {
        "id": 16,
        "name_en": "general",
        "name_ar": "عامه"
      },
      "type": {
        "id": 2,
        "name_en": "prose",
        "name_ar": "نثرية"
      },
      "sea": null,
      "quafia": null,
      "created_at": "2026-11-14T11:23:53.069Z",
      "line_count": 15,
      "verse_count": 15,
      "has_explanation": false,
      "has_audio": false,
      "poet": {
        "id": 3014,
        "name_en": "sanaa mostafa",
        "name_ar": "سناء مصطفى",
        "era": null,
        "country": {
          "id": 15,
          "name_en": "egypt",
          "name_ar": "مصر"
        },
        "gender": "female",
        "created_at": "2026-11-14T11:23:18.457Z",
        "poem_count": 15
      }
    },
    "lines": [
      {
        "id": 6127075,
        "content": "إنها الخمسون",
        "content_nd": "إنها الخمسون",
        "line_type": 3,
        "order": 1,
        "created_at": "2026-11-14T12:01:21.659Z"
      }
    ]
  },
  "links": {
    "self": "/poems/random?gender=female",
    "poem": "/poems/152290",
    "lines": "/poems/152290/lines",
    "verses": "/poems/152290/verses",
    "context": "/poems/152290/context",
    "explanation": null,
    "audio": null,
    "poet": "/v1/poets/3014"
  },
  "meta": {
    "filters": {
      "gender": "female"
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

export const generatePoemsHtml = () => {
    return `
        <section id="poems-endpoint" aria-labelledby="poems-endpoint-title" class="max-w-5xl mx-auto p-4 md:p-6 font-sans text-slate-800 scroll-mt-24 sm:scroll-mt-28">
            <h2 id="poems-endpoint-title" class="text-xl md:text-2xl font-bold text-slate-900 tracking-tight mb-2">Poems Endpoints</h2>
            <p id="poems-endpoint-explanation" class="text-sm text-slate-600 mb-6 leading-relaxed">
                Browse, search, and retrieve poems from a corpus of over 120,000 Arabic poems. Includes filtering by poet, era, country, meter, rhyme, topic, poem type, and availability of literary explanations or audio recitations, plus endpoints for lines, full verses, contextual recommendations, explanations, and audio.
            </p>
            <div class="space-y-3">
                ${endpointsConfig.map(config => generateEndpointHtml(config)).join('')}
            </div>
        </section>
    `;
};
