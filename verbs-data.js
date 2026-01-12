// Right Form of Verbs Data
const verbRulesData = {
    rules: [
        {
            id: 1,
            number: "Rule 01",
            title: {
                en: "Subject-Verb Agreement",
                bn: "কর্তা-ক্রিয়া সমন্বয়"
            },
            description: {
                en: "Verb must agree with subject in number and person.",
                bn: "ক্রিয়াকে কর্তার সংখ্যা ও পুরুষের সাথে সামঞ্জস্য রাখতে হবে।"
            },
            details: {
                en: [
                    "Singular subject takes singular verb (He walks)",
                    "Plural subject takes plural verb (They walk)",
                    "Collective nouns can be singular or plural depending on context"
                ],
                bn: [
                    "একবচন কর্তা একবচন ক্রিয়া নেয় (He walks)",
                    "বহুবচন কর্তা বহুবচন ক্রিয়া নেয় (They walk)",
                    "সমষ্টিবাচক বিশেষ্য প্রসঙ্গের উপর নির্ভর করে একবচন বা বহুবচন হতে পারে"
                ]
            },
            examples: [
                {
                    en: "The boy plays football. (singular)",
                    bn: "ছেলেটি ফুটবল খেলে। (একবচন)"
                },
                {
                    en: "The boys play football. (plural)",
                    bn: "ছেলেরা ফুটবল খেলে। (বহুবচন)"
                },
                {
                    en: "The committee is meeting. (as unit)",
                    bn: "কমিটি বৈঠক করছে। (একক হিসাবে)"
                }
            ]
        },
        {
            id: 2,
            number: "Rule 02",
            title: {
                en: "Present Tense Rules",
                bn: "বর্তমান কালের নিয়ম"
            },
            description: {
                en: "Rules for using correct verb forms in present tense.",
                bn: "বর্তমান কালে সঠিক ক্রিয়ারূপ ব্যবহারের নিয়ম।"
            },
            details: {
                en: [
                    "Add 's' or 'es' for third person singular (he, she, it)",
                    "Use base form for other persons (I, you, we, they)",
                    "For negative and questions, use 'do/does' + base form"
                ],
                bn: [
                    "তৃতীয় পুরুষ একবচনের জন্য 's' বা 'es' যোগ করুন (he, she, it)",
                    "অন্যান্য পুরুষের জন্য মূল রূপ ব্যবহার করুন (I, you, we, they)",
                    "নেতিবাচক ও প্রশ্নের জন্য 'do/does' + মূল রূপ ব্যবহার করুন"
                ]
            },
            examples: [
                {
                    en: "He goes to school. (adds 'es')",
                    bn: "সে স্কুলে যায়। ('es' যোগ)"
                },
                {
                    en: "They go to school. (base form)",
                    bn: "তারা স্কুলে যায়। (মূল রূপ)"
                },
                {
                    en: "Does she like music?",
                    bn: "সে কি সঙ্গীত পছন্দ করে?"
                }
            ]
        },
        {
            id: 3,
            number: "Rule 03",
            title: {
                en: "Past Tense Rules",
                bn: "অতীত কালের নিয়ম"
            },
            description: {
                en: "Rules for using correct verb forms in past tense.",
                bn: "অতীত কালে সঠিক ক্রিয়ারূপ ব্যবহারের নিয়ম।"
            },
            details: {
                en: [
                    "Regular verbs: add 'ed' to base form (walk → walked)",
                    "Irregular verbs: memorize special forms (go → went)",
                    "For negative and questions, use 'did' + base form"
                ],
                bn: [
                    "নিয়মিত ক্রিয়া: মূল রূপে 'ed' যোগ করুন (walk → walked)",
                    "অনিয়মিত ক্রিয়া: বিশেষ রূপ মুখস্থ করুন (go → went)",
                    "নেতিবাচক ও প্রশ্নের জন্য 'did' + মূল রূপ ব্যবহার করুন"
                ]
            },
            examples: [
                {
                    en: "I worked yesterday. (regular)",
                    bn: "আমি গতকাল কাজ করেছিলাম। (নিয়মিত)"
                },
                {
                    en: "She went to market. (irregular)",
                    bn: "সে বাজারে গিয়েছিল। (অনিয়মিত)"
                },
                {
                    en: "Did you see the movie?",
                    bn: "তুমি কি সিনেমাটি দেখেছিলে?"
                }
            ]
        },
        {
            id: 4,
            number: "Rule 04",
            title: {
                en: "Future Tense Rules",
                bn: "ভবিষ্যত কালের নিয়ম"
            },
            description: {
                en: "Rules for using correct verb forms in future tense.",
                bn: "ভবিষ্যত কালে সঠিক ক্রিয়ারূপ ব্যবহারের নিয়ম।"
            },
            details: {
                en: [
                    "Use 'will' or 'shall' + base form of verb",
                    "'Will' is more common in modern English",
                    "For plans/arrangements, use 'be going to' + base form"
                ],
                bn: [
                    "'Will' বা 'shall' + ক্রিয়ার মূল রূপ ব্যবহার করুন",
                    "আধুনিক ইংরেজিতে 'will' বেশি প্রচলিত",
                    "পরিকল্পনা/ব্যবস্থার জন্য 'be going to' + মূল রূপ ব্যবহার করুন"
                ]
            },
            examples: [
                {
                    en: "I will call you tomorrow.",
                    bn: "আমি আপনাকে আগামীকাল ফোন করব।"
                },
                {
                    en: "She is going to study medicine.",
                    bn: "সে মেডিসিন পড়তে যাচ্ছে।"
                },
                {
                    en: "They shall know the truth.",
                    bn: "তারা সত্য জানবে।"
                }
            ]
        },
        {
            id: 5,
            number: "Rule 05",
            title: {
                en: "Continuous Tense Forms",
                bn: "চলমান কালের রূপ"
            },
            description: {
                en: "Rules for forming continuous/progressive tenses.",
                bn: "চলমান কাল গঠনের নিয়ম।"
            },
            details: {
                en: [
                    "Use appropriate 'be' verb + V1 + ing",
                    "Present: am/is/are + V1 + ing",
                    "Past: was/were + V1 + ing",
                    "Future: will be + V1 + ing"
                ],
                bn: [
                    "উপযুক্ত 'be' verb + V1 + ing ব্যবহার করুন",
                    "বর্তমান: am/is/are + V1 + ing",
                    "অতীত: was/were + V1 + ing",
                    "ভবিষ্যত: will be + V1 + ing"
                ]
            },
            examples: [
                {
                    en: "I am reading a book. (present)",
                    bn: "আমি একটি বই পড়ছি। (বর্তমান)"
                },
                {
                    en: "She was cooking dinner. (past)",
                    bn: "সে রাতের খাবার রান্না করছিল। (অতীত)"
                },
                {
                    en: "They will be waiting. (future)",
                    bn: "তারা অপেক্ষা করবে। (ভবিষ্যত)"
                }
            ]
        },
        {
            id: 6,
            number: "Rule 06",
            title: {
                en: "Perfect Tense Forms",
                bn: "পূর্ণ কালের রূপ"
            },
            description: {
                en: "Rules for forming perfect tenses.",
                bn: "পূর্ণ কাল গঠনের নিয়ম।"
            },
            details: {
                en: [
                    "Use appropriate 'have' verb + V3",
                    "Present: have/has + V3",
                    "Past: had + V3",
                    "Future: will have + V3"
                ],
                bn: [
                    "উপযুক্ত 'have' verb + V3 ব্যবহার করুন",
                    "বর্তমান: have/has + V3",
                    "অতীত: had + V3",
                    "ভবিষ্যত: will have + V3"
                ]
            },
            examples: [
                {
                    en: "I have finished my work. (present)",
                    bn: "আমি আমার কাজ শেষ করেছি। (বর্তমান)"
                },
                {
                    en: "He had left before I arrived. (past)",
                    bn: "আমি পৌঁছানোর আগে সে চলে গিয়েছিল। (অতীত)"
                },
                {
                    en: "They will have completed it. (future)",
                    bn: "তারা এটি সম্পন্ন করবে। (ভবিষ্যত)"
                }
            ]
        },
        {
            id: 7,
            number: "Rule 07",
            title: {
                en: "Modal Auxiliaries",
                bn: "মোডাল সহায়ক ক্রিয়া"
            },
            description: {
                en: "Rules for using modal verbs correctly.",
                bn: "মোডাল ক্রিয়া সঠিকভাবে ব্যবহারের নিয়ম।"
            },
            details: {
                en: [
                    "Modal verbs are followed by base form of main verb",
                    "Common modals: can, could, may, might, must, shall, should, will, would",
                    "Modals don't change form for different subjects"
                ],
                bn: [
                    "মোডাল ক্রিয়ার পরে মূল ক্রিয়ার মূল রূপ আসে",
                    "সাধারণ মোডাল: can, could, may, might, must, shall, should, will, would",
                    "বিভিন্ন কর্তার জন্য মোডালের রূপ পরিবর্তন হয় না"
                ]
            },
            examples: [
                {
                    en: "I can speak English.",
                    bn: "আমি ইংরেজি বলতে পারি।"
                },
                {
                    en: "You should study regularly.",
                    bn: "তোমাকে নিয়মিত পড়াশোনা করা উচিত।"
                },
                {
                    en: "He must complete his homework.",
                    bn: "তাকে তার বাড়ির কাজ শেষ করতে হবে।"
                }
            ]
        },
        {
            id: 8,
            number: "Rule 08",
            title: {
                en: "Infinitive Forms",
                bn: "অনির্দেশক রূপ"
            },
            description: {
                en: "Rules for using infinitives (to + V1).",
                bn: "অনির্দেশক রূপ (to + V1) ব্যবহারের নিয়ম।"
            },
            details: {
                en: [
                    "Use 'to' + base form after certain verbs (want, need, decide)",
                    "Some verbs are followed by bare infinitive (without 'to')",
                    "Infinitives can function as nouns, adjectives, or adverbs"
                ],
                bn: [
                    "নির্দিষ্ট ক্রিয়ার পরে 'to' + মূল রূপ ব্যবহার করুন (চাওয়া, প্রয়োজন, সিদ্ধান্ত নেওয়া)",
                    "কিছু ক্রিয়ার পরে bare infinitive আসে ('to' ছাড়া)",
                    "অনির্দেশক বিশেষ্য, বিশেষণ বা ক্রিয়াবিশেষণ হিসেবে কাজ করতে পারে"
                ]
            },
            examples: [
                {
                    en: "I want to learn English.",
                    bn: "আমি ইংরেজি শিখতে চাই।"
                },
                {
                    en: "Let me go now. (bare infinitive)",
                    bn: "আমাকে এখন যেতে দাও। (bare infinitive)"
                },
                {
                    en: "To err is human.",
                    bn: "ভুল করা মানুষের স্বভাব।"
                }
            ]
        },
        {
            id: 9,
            number: "Rule 09",
            title: {
                en: "Gerund Forms",
                bn: "ক্রিয়াবাচক বিশেষ্য রূপ"
            },
            description: {
                en: "Rules for using gerunds (V1 + ing as noun).",
                bn: "ক্রিয়াবাচক বিশেষ্য রূপ (বিশেষ্য হিসেবে V1 + ing) ব্যবহারের নিয়ম।"
            },
            details: {
                en: [
                    "Gerund = verb + ing that functions as noun",
                    "Use after prepositions (interested in, good at)",
                    "Use after certain verbs (enjoy, avoid, finish)"
                ],
                bn: [
                    "ক্রিয়াবাচক বিশেষ্য = ক্রিয়া + ing যা বিশেষ্য হিসেবে কাজ করে",
                    "পূর্বসর্গের পরে ব্যবহার করুন (interested in, good at)",
                    "নির্দিষ্ট ক্রিয়ার পরে ব্যবহার করুন (উপভোগ করা, এড়ানো, শেষ করা)"
                ]
            },
            examples: [
                {
                    en: "Swimming is good exercise.",
                    bn: "সাঁতার কাটা ভাল ব্যায়াম।"
                },
                {
                    en: "I am interested in learning English.",
                    bn: "আমি ইংরেজি শিখতে আগ্রহী।"
                },
                {
                    en: "She enjoys reading books.",
                    bn: "সে বই পড়তে উপভোগ করে।"
                }
            ]
        },
        {
            id: 10,
            number: "Rule 10",
            title: {
                en: "Conditional Sentences",
                bn: "শর্তাধীন বাক্য"
            },
            description: {
                en: "Rules for verb forms in conditional sentences.",
                bn: "শর্তাধীন বাক্যে ক্রিয়ারূপের নিয়ম।"
            },
            details: {
                en: [
                    "Type 1 (real): If + present, will + base form",
                    "Type 2 (unreal): If + past, would + base form",
                    "Type 3 (past unreal): If + past perfect, would have + V3"
                ],
                bn: [
                    "প্রকার ১ (বাস্তব): If + present, will + মূল রূপ",
                    "প্রকার ২ (অবাস্তব): If + past, would + মূল রূপ",
                    "প্রকার ৩ (অতীত অবাস্তব): If + past perfect, would have + V3"
                ]
            },
            examples: [
                {
                    en: "If it rains, I will stay home. (Type 1)",
                    bn: "যদি বৃষ্টি হয়, আমি বাড়িতে থাকব। (প্রকার ১)"
                },
                {
                    en: "If I were rich, I would travel. (Type 2)",
                    bn: "যদি আমি ধনী হতাম, আমি ভ্রমণ করতাম। (প্রকার ২)"
                },
                {
                    en: "If I had studied, I would have passed. (Type 3)",
                    bn: "যদি আমি পড়াশোনা করতাম, আমি পাস করতাম। (প্রকার ৩)"
                }
            ]
        },
        {
            id: 11,
            number: "Rule 11",
            title: {
                en: "Reported Speech",
                bn: "পরোক্ষ উক্তি"
            },
            description: {
                en: "Rules for changing verb forms in reported speech.",
                bn: "পরোক্ষ উক্তিতে ক্রিয়ারূপ পরিবর্তনের নিয়ম।"
            },
            details: {
                en: [
                    "Present tense becomes past tense",
                    "Present perfect becomes past perfect",
                    "Past tense becomes past perfect",
                    "Modals change: can → could, will → would, may → might"
                ],
                bn: [
                    "বর্তমান কাল হয়ে যায় অতীত কাল",
                    "বর্তমান পূর্ণ হয়ে যায় অতীত পূর্ণ",
                    "অতীত কাল হয়ে যায় অতীত পূর্ণ",
                    "মোডাল পরিবর্তন: can → could, will → would, may → might"
                ]
            },
            examples: [
                {
                    en: "Direct: 'I am tired.'",
                    bn: "প্রত্যক্ষ: 'আমি ক্লান্ত।'"
                },
                {
                    en: "Reported: He said he was tired.",
                    bn: "পরোক্ষ: সে বলেছিল যে সে ক্লান্ত ছিল।"
                },
                {
                    en: "Direct: 'I will help you.'",
                    bn: "প্রত্যক্ষ: 'আমি তোমাকে সাহায্য করব।'"
                },
                {
                    en: "Reported: She said she would help me.",
                    bn: "পরোক্ষ: সে বলেছিল যে সে আমাকে সাহায্য করবে।"
                }
            ]
        },
        {
            id: 12,
            number: "Rule 12",
            title: {
                en: "Causative Verbs",
                bn: "কারক ক্রিয়া"
            },
            description: {
                en: "Rules for using causative verbs (make, have, let, get).",
                bn: "কারক ক্রিয়া (make, have, let, get) ব্যবহারের নিয়ম।"
            },
            details: {
                en: [
                    "Make/Have/Let + object + base form (without 'to')",
                    "Get + object + to + base form",
                    "Shows someone causes another to do something"
                ],
                bn: [
                    "Make/Have/Let + কর্ম + মূল রূপ ('to' ছাড়া)",
                    "Get + কর্ম + to + মূল রূপ",
                    "কাউকে কিছু করতে বাধ্য করা বা অনুমতি দেওয়া বোঝায়"
                ]
            },
            examples: [
                {
                    en: "I made him clean the room.",
                    bn: "আমি তাকে ঘর পরিষ্কার করতে বাধ্য করলাম।"
                },
                {
                    en: "She had her hair cut.",
                    bn: "সে তার চুল কাটালো।"
                },
                {
                    en: "He got me to help him.",
                    bn: "সে আমাকে তাকে সাহায্য করতে রাজি করালো।"
                }
            ]
        }
    ]
};