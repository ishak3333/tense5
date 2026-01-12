// Tense Data for Mobile App
const tenseData = {
    tenses: [
        {
            id: 1,
            name: "Present Simple",
            bengaliName: "বর্তমান সাধারণ",
            category: "present",
            structure: {
                en: "Subject + V1 (s/es for 3rd person) + Object",
                bn: "কর্তা + ক্রিয়ার বর্তমান রূপ (তৃতীয় পুরুষ একবচনে s/es) + কর্ম"
            },
            usage: {
                en: ["Habits and routines", "General truths", "Fixed arrangements"],
                bn: ["অভ্যাস ও রুটিন", "সাধারণ সত্য", "স্থির ব্যবস্থা"]
            },
            examples: [
                {
                    en: "I go to school every day.",
                    bn: "আমি প্রতিদিন স্কুলে যাই।"
                },
                {
                    en: "The sun rises in the east.",
                    bn: "সূর্য পূর্ব দিকে উদিত হয়।"
                },
                {
                    en: "She teaches English.",
                    bn: "সে ইংরেজি পড়ায়।"
                }
            ],
            passive: {
                en: "Object + am/is/are + V3 + (by + Subject)",
                bn: "কর্ম + am/is/are + ক্রিয়ার past participle + (by + কর্তা)"
            },
            notes: {
                en: "Add 's' or 'es' for he/she/it. Don't forget!",
                bn: "তৃতীয় পুরুষ একবচনের জন্য 's' বা 'es' যোগ করুন। ভুলবেন না!"
            }
        },
        {
            id: 2,
            name: "Present Continuous",
            bengaliName: "বর্তমান চলমান",
            category: "present",
            structure: {
                en: "Subject + am/is/are + V1 + ing + Object",
                bn: "কর্তা + am/is/are + ক্রিয়ার মূল রূপ + ing + কর্ম"
            },
            usage: {
                en: ["Actions happening now", "Temporary situations", "Future arrangements"],
                bn: ["বর্তমানে ঘটমান কাজ", "অস্থায়ী অবস্থা", "ভবিষ্যতের ব্যবস্থা"]
            },
            examples: [
                {
                    en: "I am studying now.",
                    bn: "আমি এখন পড়ছি।"
                },
                {
                    en: "They are playing football.",
                    bn: "তারা ফুটবল খেলছে।"
                },
                {
                    en: "She is coming tomorrow.",
                    bn: "সে আগামীকাল আসছে।"
                }
            ],
            passive: {
                en: "Object + am/is/are + being + V3 + (by + Subject)",
                bn: "কর্ম + am/is/are + being + ক্রিয়ার past participle + (by + কর্তা)"
            },
            notes: {
                en: "Some verbs are not used in continuous form (like, love, know).",
                bn: "কিছু ক্রিয়া continuous রূপে ব্যবহৃত হয় না (পছন্দ করা, ভালবাসা, জানা)।"
            }
        },
        {
            id: 3,
            name: "Present Perfect",
            bengaliName: "বর্তমান পূর্ণ",
            category: "present",
            structure: {
                en: "Subject + have/has + V3 + Object",
                bn: "কর্তা + have/has + ক্রিয়ার past participle + কর্ম"
            },
            usage: {
                en: ["Completed actions with present relevance", "Life experiences", "Unfinished time periods"],
                bn: ["বর্তমান প্রাসঙ্গিকতা সহ সম্পন্ন কাজ", "জীবনের অভিজ্ঞতা", "অসমাপ্ত সময়কাল"]
            },
            examples: [
                {
                    en: "I have finished my work.",
                    bn: "আমি আমার কাজ শেষ করেছি।"
                },
                {
                    en: "She has visited Dhaka.",
                    bn: "সে ঢাকা ভ্রমণ করেছে।"
                },
                {
                    en: "We have lived here for 10 years.",
                    bn: "আমরা ১০ বছর ধরে এখানে বাস করছি।"
                }
            ],
            passive: {
                en: "Object + have/has + been + V3 + (by + Subject)",
                bn: "কর্ম + have/has + been + ক্রিয়ার past participle + (by + কর্তা)"
            },
            notes: {
                en: "Use 'for' with periods, 'since' with points in time.",
                bn: "সময়কালের সাথে 'for', নির্দিষ্ট সময়ের সাথে 'since' ব্যবহার করুন।"
            }
        },
        {
            id: 4,
            name: "Present Perfect Continuous",
            bengaliName: "বর্তমান পূর্ণ চলমান",
            category: "present",
            structure: {
                en: "Subject + have/has + been + V1 + ing + Object",
                bn: "কর্তা + have/has + been + ক্রিয়ার মূল রূপ + ing + কর্ম"
            },
            usage: {
                en: ["Actions started in past and still continuing", "Emphasizing duration"],
                bn: ["অতীতে শুরু হয়ে এখনও চলমান কাজ", "সময়কালের উপর জোর দেওয়া"]
            },
            examples: [
                {
                    en: "I have been studying for 3 hours.",
                    bn: "আমি ৩ ঘন্টা ধরে পড়ছি।"
                },
                {
                    en: "It has been raining since morning.",
                    bn: "সকাল থেকে বৃষ্টি হচ্ছিল।"
                }
            ],
            passive: {
                en: "Object + have/has + been + being + V3 + (by + Subject)",
                bn: "কর্ম + have/has + been + being + ক্রিয়ার past participle + (by + কর্তা)"
            },
            notes: {
                en: "Often used with 'for' and 'since'.",
                bn: "প্রায়ই 'for' এবং 'since' এর সাথে ব্যবহৃত হয়।"
            }
        },
        {
            id: 5,
            name: "Past Simple",
            bengaliName: "অতীত সাধারণ",
            category: "past",
            structure: {
                en: "Subject + V2 + Object",
                bn: "কর্তা + ক্রিয়ার অতীত রূপ + কর্ম"
            },
            usage: {
                en: ["Completed actions in past", "Past habits", "Sequences of past actions"],
                bn: ["অতীতে সম্পন্ন কাজ", "অতীতের অভ্যাস", "অতীতের কাজের ধারা"]
            },
            examples: [
                {
                    en: "I went to school yesterday.",
                    bn: "আমি গতকাল স্কুলে গিয়েছিলাম।"
                },
                {
                    en: "She lived in Chittagong.",
                    bn: "সে চট্টগ্রামে বাস করত।"
                }
            ],
            passive: {
                en: "Object + was/were + V3 + (by + Subject)",
                bn: "কর্ম + was/were + ক্রিয়ার past participle + (by + কর্তা)"
            },
            notes: {
                en: "Regular verbs end with 'ed', irregular verbs have special forms.",
                bn: "নিয়মিত ক্রিয়ার শেষে 'ed' যোগ হয়, অনিয়মিত ক্রিয়ার বিশেষ রূপ থাকে।"
            }
        },
        {
            id: 6,
            name: "Past Continuous",
            bengaliName: "অতীত চলমান",
            category: "past",
            structure: {
                en: "Subject + was/were + V1 + ing + Object",
                bn: "কর্তা + was/were + ক্রিয়ার মূল রূপ + ing + কর্ম"
            },
            usage: {
                en: ["Actions in progress at specific past time", "Interrupted actions", "Parallel actions"],
                bn: ["নির্দিষ্ট অতীত সময়ে চলমান কাজ", "বাধাপ্রাপ্ত কাজ", "সমান্তরাল কাজ"]
            },
            examples: [
                {
                    en: "I was studying at 9 PM yesterday.",
                    bn: "আমি গতকাল রাত ৯টায় পড়ছিলাম।"
                },
                {
                    en: "They were playing when I arrived.",
                    bn: "আমি যখন পৌঁছালাম তারা খেলছিল।"
                }
            ],
            passive: {
                en: "Object + was/were + being + V3 + (by + Subject)",
                bn: "কর্ম + was/were + being + ক্রিয়ার past participle + (by + কর্তা)"
            },
            notes: {
                en: "Use 'while' for parallel actions, 'when' for interruptions.",
                bn: "সমান্তরাল কাজের জন্য 'while', বাধার জন্য 'when' ব্যবহার করুন।"
            }
        },
        {
            id: 7,
            name: "Past Perfect",
            bengaliName: "অতীত পূর্ণ",
            category: "past",
            structure: {
                en: "Subject + had + V3 + Object",
                bn: "কর্তা + had + ক্রিয়ার past participle + কর্ম"
            },
            usage: {
                en: ["Action completed before another past action", "Reported speech", "Conditional sentences"],
                bn: ["অন্য অতীত কাজের আগে সম্পন্ন কাজ", "পরোক্ষ উক্তি", "শর্তাধীন বাক্য"]
            },
            examples: [
                {
                    en: "I had finished before she came.",
                    bn: "সে আসার আগে আমি শেষ করেছিলাম।"
                },
                {
                    en: "She said she had seen the movie.",
                    bn: "সে বলেছিল যে সে সিনেমাটি দেখেছিল।"
                }
            ],
            passive: {
                en: "Object + had + been + V3 + (by + Subject)",
                bn: "কর্ম + had + been + ক্রিয়ার past participle + (by + কর্তা)"
            },
            notes: {
                en: "Shows which action happened first in the past.",
                bn: "অতীতে কোন কাজটি প্রথমে ঘটেছিল তা দেখায়।"
            }
        },
        {
            id: 8,
            name: "Past Perfect Continuous",
            bengaliName: "অতীত পূর্ণ চলমান",
            category: "past",
            structure: {
                en: "Subject + had + been + V1 + ing + Object",
                bn: "কর্তা + had + been + ক্রিয়ার মূল রূপ + ing + কর্ম"
            },
            usage: {
                en: ["Action continuing up to another past time", "Emphasizing duration"],
                bn: ["অন্য অতীত সময় পর্যন্ত চলমান কাজ", "সময়কালের উপর জোর দেওয়া"]
            },
            examples: [
                {
                    en: "I had been waiting for 2 hours.",
                    bn: "আমি ২ ঘন্টা ধরে অপেক্ষা করছিলাম।"
                },
                {
                    en: "They had been working all day.",
                    bn: "তারা সারা দিন কাজ করছিল।"
                }
            ],
            passive: {
                en: "Object + had + been + being + V3 + (by + Subject)",
                bn: "কর্ম + had + been + being + ক্রিয়ার past participle + (by + কর্তা)"
            },
            notes: {
                en: "Similar to past perfect but emphasizes duration.",
                bn: "Past perfect এর অনুরূপ কিন্তু সময়কালের উপর জোর দেয়।"
            }
        },
        {
            id: 9,
            name: "Future Simple",
            bengaliName: "ভবিষ্যত সাধারণ",
            category: "future",
            structure: {
                en: "Subject + will/shall + V1 + Object",
                bn: "কর্তা + will/shall + ক্রিয়ার মূল রূপ + কর্ম"
            },
            usage: {
                en: ["Spontaneous decisions", "Predictions", "Promises and offers"],
                bn: ["স্বতঃস্ফূর্ত সিদ্ধান্ত", "ভবিষ্যদ্বাণী", "প্রতিশ্রুতি ও অফার"]
            },
            examples: [
                {
                    en: "I will call you tomorrow.",
                    bn: "আমি আপনাকে আগামীকাল ফোন করব।"
                },
                {
                    en: "It will rain tomorrow.",
                    bn: "আগামীকাল বৃষ্টি হবে।"
                }
            ],
            passive: {
                en: "Object + will be + V3 + (by + Subject)",
                bn: "কর্ম + will be + ক্রিয়ার past participle + (by + কর্তা)"
            },
            notes: {
                en: "'Will' is more common than 'shall' in modern English.",
                bn: "আধুনিক ইংরেজিতে 'shall' এর চেয়ে 'will' বেশি প্রচলিত।"
            }
        },
        {
            id: 10,
            name: "Future Continuous",
            bengaliName: "ভবিষ্যত চলমান",
            category: "future",
            structure: {
                en: "Subject + will be + V1 + ing + Object",
                bn: "কর্তা + will be + ক্রিয়ার মূল রূপ + ing + কর্ম"
            },
            usage: {
                en: ["Action in progress at future time", "Future arrangements", "Polite inquiries"],
                bn: ["ভবিষ্যত সময়ে চলমান কাজ", "ভবিষ্যতের ব্যবস্থা", "ভদ্র জিজ্ঞাসা"]
            },
            examples: [
                {
                    en: "I will be studying at this time tomorrow.",
                    bn: "আগামীকাল এই সময়ে আমি পড়ব।"
                },
                {
                    en: "Will you be coming to the party?",
                    bn: "আপনি কি পার্টিতে আসবেন?"
                }
            ],
            passive: {
                en: "Object + will be + being + V3 + (by + Subject)",
                bn: "কর্ম + will be + being + ক্রিয়ার past participle + (by + কর্তা)"
            },
            notes: {
                en: "Shows that an action will be in progress at specific future time.",
                bn: "নির্দিষ্ট ভবিষ্যত সময়ে একটি কাজ চলমান থাকবে তা দেখায়।"
            }
        },
        {
            id: 11,
            name: "Future Perfect",
            bengaliName: "ভবিষ্যত পূর্ণ",
            category: "future",
            structure: {
                en: "Subject + will have + V3 + Object",
                bn: "কর্তা + will have + ক্রিয়ার past participle + কর্ম"
            },
            usage: {
                en: ["Action completed before future time", "Certainty about future action"],
                bn: ["ভবিষ্যত সময়ের আগে সম্পন্ন কাজ", "ভবিষ্যতের কাজ সম্পর্কে নিশ্চিততা"]
            },
            examples: [
                {
                    en: "I will have finished by tomorrow.",
                    bn: "আমি আগামীকালের মধ্যে শেষ করব।"
                },
                {
                    en: "They will have arrived by 8 PM.",
                    bn: "তারা রাত ৮টার মধ্যে এসে পৌঁছাবে।"
                }
            ],
            passive: {
                en: "Object + will have been + V3 + (by + Subject)",
                bn: "কর্ম + will have been + ক্রিয়ার past participle + (by + কর্তা)"
            },
            notes: {
                en: "Often used with 'by' to indicate deadline.",
                bn: "শেষ সময় নির্দেশ করতে প্রায়ই 'by' এর সাথে ব্যবহৃত হয়।"
            }
        },
        {
            id: 12,
            name: "Future Perfect Continuous",
            bengaliName: "ভবিষ্যত পূর্ণ চলমান",
            category: "future",
            structure: {
                en: "Subject + will have been + V1 + ing + Object",
                bn: "কর্তা + will have been + ক্রিয়ার মূল রূপ + ing + কর্ম"
            },
            usage: {
                en: ["Action continuing up to future time", "Emphasizing duration"],
                bn: ["ভবিষ্যত সময় পর্যন্ত চলমান কাজ", "সময়কালের উপর জোর দেওয়া"]
            },
            examples: [
                {
                    en: "I will have been working for 5 hours.",
                    bn: "আমি ৫ ঘন্টা ধরে কাজ করব।"
                },
                {
                    en: "By 2025, I will have been studying for 10 years.",
                    bn: "২০২৫ সাল নাগাদ আমি ১০ বছর ধরে পড়ব।"
                }
            ],
            passive: {
                en: "Object + will have been + being + V3 + (by + Subject)",
                bn: "কর্ম + will have been + being + ক্রিয়ার past participle + (by + কর্তা)"
            },
            notes: {
                en: "The most complex future tense, rarely used in conversation.",
                bn: "সবচেয়ে জটিল ভবিষ্যত কাল, কথোপকথনে খুব কম ব্যবহৃত হয়।"
            }
        }
    ],
    
    passiveRules: [
        {
            id: 1,
            title: {
                en: "Passive Voice Basics",
                bn: "প্যাসিভ ভয়েসের মৌলিক বিষয়"
            },
            description: {
                en: "Passive voice is used when the focus is on the action, not who performs it.",
                bn: "প্যাসিভ ভয়েস ব্যবহৃত হয় যখন ফোকাস কাজের উপর থাকে, কে কাজটি করে তার উপর নয়।"
            },
            structure: {
                en: "Object + be verb + V3 + (by + Subject)",
                bn: "কর্ম + be verb + ক্রিয়ার past participle + (by + কর্তা)"
            },
            examples: [
                {
                    en: "Active: The cat chased the mouse.",
                    bn: "এক্টিভ: বিড়ালটি ইঁদুরকে তাড়া করেছিল।"
                },
                {
                    en: "Passive: The mouse was chased by the cat.",
                    bn: "প্যাসিভ: ইঁদুরটি বিড়াল দ্বারা তাড়া করা হয়েছিল।"
                }
            ]
        },
        {
            id: 2,
            title: {
                en: "When to Use Passive Voice",
                bn: "কখন প্যাসিভ ভয়েস ব্যবহার করবেন"
            },
            description: {
                en: "Use passive voice when the doer is unknown, unimportant, or obvious from context.",
                bn: "প্যাসিভ ভয়েস ব্যবহার করুন যখন কর্তা অজানা, অপ্রয়োজনীয় বা প্রসঙ্গ থেকে সুস্পষ্ট।"
            },
            structure: {
                en: "Focus on action, not doer",
                bn: "কর্তার পরিবর্তে কাজের উপর ফোকাস করুন"
            },
            examples: [
                {
                    en: "My car was stolen. (by someone unknown)",
                    bn: "আমার গাড়ি চুরি করা হয়েছিল। (কারো দ্বারা, অজানা)"
                },
                {
                    en: "English is spoken here. (by people in general)",
                    bn: "এখানে ইংরেজি বলা হয়। (সাধারণভাবে লোকেরা)"
                }
            ]
        },
        {
            id: 3,
            title: {
                en: "Tense Changes in Passive",
                bn: "প্যাসিভে কালের পরিবর্তন"
            },
            description: {
                en: "The tense of the verb changes in passive voice according to the original tense.",
                bn: "ক্রিয়ার কাল মূল কাল অনুসারে প্যাসিভ ভয়েসে পরিবর্তিত হয়।"
            },
            structure: {
                en: "Present Simple: am/is/are + V3",
                bn: "বর্তমান সাধারণ: am/is/are + V3"
            },
            examples: [
                {
                    en: "Active: He writes a letter.",
                    bn: "এক্টিভ: সে একটি চিঠি লেখে।"
                },
                {
                    en: "Passive: A letter is written by him.",
                    bn: "প্যাসিভ: একটি চিঠি তার দ্বারা লেখা হয়।"
                }
            ]
        },
        {
            id: 4,
            title: {
                en: "Modal Verbs in Passive",
                bn: "প্যাসিভে মোডাল ক্রিয়া"
            },
            description: {
                en: "Modal verbs follow the structure: Object + modal + be + V3",
                bn: "মোডাল ক্রিয়ার গঠন: কর্ম + মোডাল + be + V3"
            },
            structure: {
                en: "can/may/must/should + be + V3",
                bn: "can/may/must/should + be + V3"
            },
            examples: [
                {
                    en: "Active: You must finish the work.",
                    bn: "এক্টিভ: তোমাকে কাজটি শেষ করতে হবে।"
                },
                {
                    en: "Passive: The work must be finished by you.",
                    bn: "প্যাসিভ: কাজটি তোমার দ্বারা শেষ করতে হবে।"
                }
            ]
        }
    ]
};