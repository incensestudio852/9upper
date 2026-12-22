import type { QuizEntry } from "./types";

/**
 * Complete bilingual 9upper / 吹水王 question deck (97 entries).
 * Migrated from legacy app.js (quizBank) + quiz-en.js (termEn, hintEn).
 */
export const QUIZ_DECK: readonly QuizEntry[] = [
  {
    "id": 1,
    "word": {
      "zh": "烏爾帝國王棋",
      "en": "Royal Game of Ur"
    },
    "realHint": {
      "zh": "歷史文物",
      "en": "Historical artifacts"
    },
    "fakeHints": [
      {
        "zh": "軍事武器",
        "en": "Weapons"
      },
      {
        "zh": "宗教法器",
        "en": "Ritual objects"
      }
    ],
    "desc": {
      "zh": "1920年代於美索不達米亞發現的古老雙人博弈遊戲，歷史超過四千年，是已知最古老且仍能遊玩的桌遊之一。",
      "en": "A two-player board game found in Mesopotamia in the 1920s, more than four thousand years old and one of the oldest games still playable today."
    }
  },
  {
    "id": 2,
    "word": {
      "zh": "卡爾達肖夫指數",
      "en": "Kardashev scale"
    },
    "realHint": {
      "zh": "天文學",
      "en": "Astronomy"
    },
    "fakeHints": [
      {
        "zh": "數學公式",
        "en": "Mathematical formulas"
      },
      {
        "zh": "地質學",
        "en": "Geology"
      }
    ],
    "desc": {
      "zh": "一種根據宇宙文明可以利用的能源總量，來衡量該文明技術先進程度的等級劃分方法。",
      "en": "A way of ranking how advanced a civilisation is by how much energy it can command."
    }
  },
  {
    "id": 3,
    "word": {
      "zh": "費米悖論",
      "en": "Fermi paradox"
    },
    "realHint": {
      "zh": "天文學",
      "en": "Astronomy"
    },
    "fakeHints": [
      {
        "zh": "物理學定律",
        "en": "Laws of physics"
      },
      {
        "zh": "經濟學",
        "en": "Economics"
      }
    ],
    "desc": {
      "zh": "闡述對地外文明存在性的高估計與缺乏相關證據或接觸之間的強烈矛盾。",
      "en": "The contradiction between how likely alien civilisations seem and the complete absence of evidence or contact."
    }
  },
  {
    "id": 4,
    "word": {
      "zh": "安提基特拉機械",
      "en": "Antikythera mechanism"
    },
    "realHint": {
      "zh": "考古文物",
      "en": "Archaeological artifacts"
    },
    "fakeHints": [
      {
        "zh": "航海儀器",
        "en": "Navigational instruments"
      },
      {
        "zh": "工業機械",
        "en": "Industrial machinery"
      }
    ],
    "desc": {
      "zh": "古希臘時期用於計算天體運行的青銅手搖式天文儀器，被譽為史上第一台模擬計算機。",
      "en": "A hand-cranked bronze instrument from ancient Greece for calculating the motions of celestial bodies; often called the first analogue computer."
    }
  },
  {
    "id": 5,
    "word": {
      "zh": "契訶夫之槍",
      "en": "Chekhov's gun"
    },
    "realHint": {
      "zh": "文學理論",
      "en": "Literary theory"
    },
    "fakeHints": [
      {
        "zh": "軍事武器",
        "en": "Weapons"
      },
      {
        "zh": "心理學",
        "en": "Psychology"
      }
    ],
    "desc": {
      "zh": "戲劇與文學創作原則，主張故事中出現的每個元素都必須有其必要性，第一幕出現的槍後續必須發射。",
      "en": "A rule of drama and fiction: every element in a story has to be necessary. A gun shown in the first act must be fired later."
    }
  },
  {
    "id": 6,
    "word": {
      "zh": "帕斯卡賭注",
      "en": "Pascal's wager"
    },
    "realHint": {
      "zh": "哲學思想",
      "en": "Philosophy"
    },
    "fakeHints": [
      {
        "zh": "數學概率",
        "en": "Probability"
      },
      {
        "zh": "金融投資",
        "en": "Investing"
      }
    ],
    "desc": {
      "zh": "哲學家帕斯卡提出的論證，認為理性的人應該相信上帝存在，因為潛在收益無限而風險極低。",
      "en": "Pascal's argument that a rational person should believe in God, because the potential gain is infinite and the cost is slight."
    }
  },
  {
    "id": 7,
    "word": {
      "zh": "死人頭蛾",
      "en": "Death's-head hawkmoth"
    },
    "realHint": {
      "zh": "昆蟲",
      "en": "Insects"
    },
    "fakeHints": [
      {
        "zh": "毒藥",
        "en": "Poisons"
      },
      {
        "zh": "雕刻藝術",
        "en": "Sculpture"
      }
    ],
    "desc": {
      "zh": "一種胸部背板上有類似人類頭骨紋路圖案的蛾類，主要分布於歐洲與非洲。",
      "en": "A moth with a human-skull pattern on its back, found mainly in Europe and Africa."
    }
  },
  {
    "id": 8,
    "word": {
      "zh": "巴拿姆效應",
      "en": "Barnum effect"
    },
    "realHint": {
      "zh": "心理學",
      "en": "Psychology"
    },
    "fakeHints": [
      {
        "zh": "視覺藝術",
        "en": "Visual arts"
      },
      {
        "zh": "物理學",
        "en": "Physics"
      }
    ],
    "desc": {
      "zh": "心理學現象，指人們容易認為一種籠統、廣泛的模糊描述極為精準地符合自己。",
      "en": "The habit of accepting a vague, general description as an accurate portrait of oneself."
    }
  },
  {
    "id": 9,
    "word": {
      "zh": "奧卡姆剃刀",
      "en": "Occam's razor"
    },
    "realHint": {
      "zh": "哲學思想",
      "en": "Philosophy"
    },
    "fakeHints": [
      {
        "zh": "醫療工具",
        "en": "Medical tools"
      },
      {
        "zh": "古代刑具",
        "en": "Ancient torture devices"
      }
    ],
    "desc": {
      "zh": "哲學與科學推理原則，主張在對同一現象有多種解釋時，假設最少、最簡單的解釋通常最合理。",
      "en": "When several explanations fit the same fact, the one with the fewest assumptions is usually the right one."
    }
  },
  {
    "id": 10,
    "word": {
      "zh": "克拉馬角",
      "en": "Corinthian capital"
    },
    "realHint": {
      "zh": "建築",
      "en": "Architecture"
    },
    "fakeHints": [
      {
        "zh": "地理學",
        "en": "Geography"
      },
      {
        "zh": "軍事防禦",
        "en": "Fortifications"
      }
    ],
    "desc": {
      "zh": "古希臘建築風格中的一種柱式裝飾，源自植物捲曲葉片的結構美學。",
      "en": "The ornament on top of a classical column, modelled on the curling leaves of a plant."
    }
  },
  {
    "id": 11,
    "word": {
      "zh": "達克效應",
      "en": "Dunning-Kruger effect"
    },
    "realHint": {
      "zh": "心理學",
      "en": "Psychology"
    },
    "fakeHints": [
      {
        "zh": "物理學",
        "en": "Physics"
      },
      {
        "zh": "經濟學",
        "en": "Economics"
      }
    ],
    "desc": {
      "zh": "一種認知偏差現象，指能力不足的人因無法客觀評估自己，因而產生盲目自信；而能力過人者則傾向低估自己的能力。",
      "en": "People with little skill overrate themselves because they cannot judge skill, while very capable people tend to underrate theirs."
    }
  },
  {
    "id": 12,
    "word": {
      "zh": "羅塞塔石碑",
      "en": "Rosetta Stone"
    },
    "realHint": {
      "zh": "考古文物",
      "en": "Archaeological artifacts"
    },
    "fakeHints": [
      {
        "zh": "天文學",
        "en": "Astronomy"
      },
      {
        "zh": "宗教文物",
        "en": "Religious artifacts"
      }
    ],
    "desc": {
      "zh": "製作於公元前196年的古埃及石碑，刻有三種對照文字，是現代學者破解古埃及象形文字的關鍵。",
      "en": "An Egyptian slab carved in 196 BC with the same text in three scripts; the key to reading hieroglyphs."
    }
  },
  {
    "id": 13,
    "word": {
      "zh": "薛丁格的貓",
      "en": "Schrödinger's cat"
    },
    "realHint": {
      "zh": "物理學",
      "en": "Physics"
    },
    "fakeHints": [
      {
        "zh": "童話故事",
        "en": "Fairy tales"
      },
      {
        "zh": "生物學",
        "en": "Biology"
      }
    ],
    "desc": {
      "zh": "物理學家薛丁格提出的思想實驗，用以闡述量子力學中微觀粒子處於疊加態的概念。",
      "en": "A thought experiment for quantum superposition: a cat sealed in a box is neither alive nor dead until someone looks."
    }
  },
  {
    "id": 14,
    "word": {
      "zh": "伏尼契手稿",
      "en": "Voynich manuscript"
    },
    "realHint": {
      "zh": "歷史文物",
      "en": "Historical artifacts"
    },
    "fakeHints": [
      {
        "zh": "音樂樂譜",
        "en": "Sheet music"
      },
      {
        "zh": "地理地圖",
        "en": "Maps"
      }
    ],
    "desc": {
      "zh": "一份撰寫於15世紀的神秘手稿，書中使用未知文字和符號，並繪有大量的奇怪植物與天文插圖，至今無人破解。",
      "en": "A fifteenth-century manuscript in an unknown script, full of strange plants and astronomical drawings. Nobody has read it."
    }
  },
  {
    "id": 15,
    "word": {
      "zh": "納斯卡線",
      "en": "Nazca Lines"
    },
    "realHint": {
      "zh": "考古遺跡",
      "en": "Archaeological sites"
    },
    "fakeHints": [
      {
        "zh": "軍事防禦",
        "en": "Fortifications"
      },
      {
        "zh": "地質現象",
        "en": "Geological phenomena"
      }
    ],
    "desc": {
      "zh": "位於秘魯納斯卡沙漠上的巨大地面圖案，包含數百個幾何圖形與動物圖樣，需從空中俯瞰才能看清全貌。",
      "en": "Huge desert drawings in Peru: hundreds of geometric shapes and animal figures that only make sense from the air."
    }
  },
  {
    "id": 16,
    "word": {
      "zh": "打生樁",
      "en": "Foundation sacrifice"
    },
    "realHint": {
      "zh": "民俗",
      "en": "Folk customs"
    },
    "fakeHints": [
      {
        "zh": "武術",
        "en": "Martial arts"
      },
      {
        "zh": "農業",
        "en": "Agriculture"
      }
    ],
    "desc": {
      "zh": "東亞古代修橋築城時的一種辟邪民俗，指在動工前將活人或其物品埋入地基中，祈求工程順利與建築穩固。",
      "en": "An old East Asian custom: something living was buried under the foundations before a bridge or city wall went up, to keep the work safe."
    }
  },
  {
    "id": 17,
    "word": {
      "zh": "極限燙衣",
      "en": "Extreme ironing"
    },
    "realHint": {
      "zh": "運動",
      "en": "Sports"
    },
    "fakeHints": [
      {
        "zh": "工藝",
        "en": "Craftsmanship"
      },
      {
        "zh": "家務",
        "en": "Housework"
      }
    ],
    "desc": {
      "zh": "一種結合極限運動與家務勞動的極限競技，參賽者帶著燙衣板前往懸崖、海底或高空等極端環境中進行燙衣服挑戰。",
      "en": "Housework as an extreme sport: competitors haul an ironing board to a cliff, the seabed or mid-air and press a shirt there."
    }
  },
  {
    "id": 18,
    "word": {
      "zh": "那伽",
      "en": "Naga"
    },
    "realHint": {
      "zh": "神話",
      "en": "Mythology"
    },
    "fakeHints": [
      {
        "zh": "生物",
        "en": "Creatures"
      },
      {
        "zh": "地理",
        "en": "Geography"
      }
    ],
    "desc": {
      "zh": "泰寮湄公河流域民間信仰中的守護神獸，形象為頭戴冠冕的蛇形水神，棲息於湄公河底，執掌河流與降水。2021年泰國政府正式確立其為國家象徵。",
      "en": "A crowned serpent water spirit in the Mekong folklore of Thailand and Laos, living under the river and ruling its flow and rain. Thailand named it a national symbol in 2021."
    }
  },
  {
    "id": 19,
    "word": {
      "zh": "卡峇雅",
      "en": "Kebaya"
    },
    "realHint": {
      "zh": "服飾",
      "en": "Clothing"
    },
    "fakeHints": [
      {
        "zh": "建築",
        "en": "Architecture"
      },
      {
        "zh": "音樂",
        "en": "Music"
      }
    ],
    "desc": {
      "zh": "東南亞女性傳統服飾，前開襟長袖上衣配精緻刺繡。2024年由印尼、馬來西亞、新加坡、文萊、泰國五國聯合申遺成功，列入聯合國教科文組織人類非物質文化遺產名錄。",
      "en": "A Southeast Asian blouse with a front opening, long sleeves and fine embroidery. Five countries jointly listed it with UNESCO in 2024."
    }
  },
  {
    "id": 20,
    "word": {
      "zh": "格羅麻",
      "en": "Krama"
    },
    "realHint": {
      "zh": "紡織",
      "en": "Weaving"
    },
    "fakeHints": [
      {
        "zh": "飲食",
        "en": "Food"
      },
      {
        "zh": "農業",
        "en": "Agriculture"
      }
    ],
    "desc": {
      "zh": "柬埔寨傳統棉質或絹質織物，典型紅白或黑白格紋，用途極廣，可作頭巾、腰帶、圍巾、兒童吊床等。2018年一條近1150米長的格羅麻創下吉尼斯世界紀錄。",
      "en": "A Cambodian cotton or silk cloth, usually checked red-and-white or black-and-white, worn as a scarf, a belt or a child's hammock. A 1,150-metre krama set a Guinness record in 2018."
    }
  },
  {
    "id": 21,
    "word": {
      "zh": "南塔妮",
      "en": "Nang Tani"
    },
    "realHint": {
      "zh": "民俗傳說",
      "en": "Folk legends"
    },
    "fakeHints": [
      {
        "zh": "植物學",
        "en": "Botany"
      },
      {
        "zh": "動物學",
        "en": "Zoology"
      }
    ],
    "desc": {
      "zh": "泰國民間信仰中的女鬼/樹精，棲息於野蕉叢中，外表為綠膚年輕女子，腳不沾地，滿月夜現身。傳說流傳於泰國、老撾、柬埔寨。",
      "en": "A tree spirit in Thai folklore who lives in a wild banana grove: a green-skinned young woman whose feet never touch the ground, said to appear on full-moon nights."
    }
  },
  {
    "id": 22,
    "word": {
      "zh": "拉普拉斯的惡魔",
      "en": "Laplace's demon"
    },
    "realHint": {
      "zh": "物理學",
      "en": "Physics"
    },
    "fakeHints": [
      {
        "zh": "神話傳說",
        "en": "Myth"
      },
      {
        "zh": "恐怖文學",
        "en": "Horror fiction"
      }
    ],
    "desc": {
      "zh": "1814年由法國數學家拉普拉斯提出的思想實驗：若有一個智者知曉宇宙中每個原子的確切位置和動量，便能推演過去與未來的一切。後世稱為「拉普拉斯的惡魔」。",
      "en": "Laplace's thought experiment of 1814: an intellect that knew the position and momentum of every atom could work out all of the past and all of the future."
    }
  },
  {
    "id": 23,
    "word": {
      "zh": "布里丹之驢",
      "en": "Buridan's ass"
    },
    "realHint": {
      "zh": "哲學思想",
      "en": "Philosophy"
    },
    "fakeHints": [
      {
        "zh": "動物學",
        "en": "Zoology"
      },
      {
        "zh": "農業",
        "en": "Agriculture"
      }
    ],
    "desc": {
      "zh": "以14世紀法國哲學家布里丹命名的悖論：一隻完全理性的驢處於兩堆等量等質的乾草中間，因無法決定先吃哪堆而餓死。此悖論挑戰了絕對理性選擇的可行性。",
      "en": "A donkey with perfect reason, placed between two identical piles of hay, starves because it cannot choose between them."
    }
  },
  {
    "id": 24,
    "word": {
      "zh": "卡珊德拉效應",
      "en": "Cassandra effect"
    },
    "realHint": {
      "zh": "心理學",
      "en": "Psychology"
    },
    "fakeHints": [
      {
        "zh": "神話",
        "en": "Mythology"
      },
      {
        "zh": "文學",
        "en": "Literature"
      }
    ],
    "desc": {
      "zh": "源於希臘神話：卡珊德拉被阿波羅賜予預言能力，卻因拒絕其求愛而被詛咒「無人相信其預言」。後世指代發出正當警告卻不被他人相信的現象。",
      "en": "From Greek myth: Cassandra could see what was coming but was cursed never to be believed. The name now covers any accurate warning nobody heeds."
    }
  },
  {
    "id": 25,
    "word": {
      "zh": "波莉安娜效應",
      "en": "Pollyanna principle"
    },
    "realHint": {
      "zh": "心理學",
      "en": "Psychology"
    },
    "fakeHints": [
      {
        "zh": "文學",
        "en": "Literature"
      },
      {
        "zh": "音樂",
        "en": "Music"
      }
    ],
    "desc": {
      "zh": "又稱「樂觀原則」，指人們傾向注意和加工積極信息，即使面對困難也樂觀地相信一切會好轉。名稱源自小說《波莉安娜》中的樂觀女孩角色。",
      "en": "Also called the positivity bias: people notice good information more readily and expect things to turn out well. Named after the optimistic girl in the novel Pollyanna."
    }
  },
  {
    "id": 26,
    "word": {
      "zh": "齊夫定律",
      "en": "Zipf's law"
    },
    "realHint": {
      "zh": "語言學",
      "en": "Linguistics"
    },
    "fakeHints": [
      {
        "zh": "數學",
        "en": "Mathematics"
      },
      {
        "zh": "經濟學",
        "en": "Economics"
      }
    ],
    "desc": {
      "zh": "1949年哈佛語言學家齊夫發表的實驗定律：在自然語言中，一個單詞出現的頻率與它在頻率表中的排名成反比。即第2高頻詞約為第1高頻詞的一半，第n高頻詞約為第1高頻詞的1/n。",
      "en": "Harvard linguist George Zipf found in 1949 that a word's frequency is inversely proportional to its rank: the second most common word appears about half as often as the first, the nth about one n-th as often."
    }
  },
  {
    "id": 27,
    "word": {
      "zh": "皮格馬利翁效應",
      "en": "Pygmalion effect"
    },
    "realHint": {
      "zh": "心理學",
      "en": "Psychology"
    },
    "fakeHints": [
      {
        "zh": "神話",
        "en": "Mythology"
      },
      {
        "zh": "藝術",
        "en": "Art"
      }
    ],
    "desc": {
      "zh": "又稱「期望效應」，由心理學家羅森塔爾實驗驗證：教育者的真誠期望和信任會使學習者的行為逐漸接近預期。名稱源於希臘神話中愛上自己雕塑的國王皮格馬利翁。",
      "en": "The expectation effect, shown in Rosenthal's experiments: real belief and trust from a teacher pull a learner's behaviour toward what was expected. Named after the mythical king who loved his own statue."
    }
  },
  {
    "id": 28,
    "word": {
      "zh": "黑暗森林法則",
      "en": "Dark forest hypothesis"
    },
    "realHint": {
      "zh": "科幻文學",
      "en": "Science fiction"
    },
    "fakeHints": [
      {
        "zh": "生態學",
        "en": "Ecology"
      },
      {
        "zh": "軍事",
        "en": "Military"
      }
    ],
    "desc": {
      "zh": "劉慈欣《三體》系列中的宇宙社會學理論。基於生存是文明首要目標、宇宙物質總量不變兩條公理，加上猜疑鏈與技術爆炸假設，推導出文明間「發現即毀滅」的黑暗森林狀態。",
      "en": "The cosmic sociology of Liu Cixin's Three-Body series: survival comes first and matter is finite, so with the chain of suspicion and sudden technological leaps, one civilisation finding another means destroying it."
    }
  },
  {
    "id": 29,
    "word": {
      "zh": "蒸汽朋克",
      "en": "Steampunk"
    },
    "realHint": {
      "zh": "文學流派",
      "en": "Literary movements"
    },
    "fakeHints": [
      {
        "zh": "音樂",
        "en": "Music"
      },
      {
        "zh": "建築",
        "en": "Architecture"
      }
    ],
    "desc": {
      "zh": "1980年代由美國科幻作家K.W. Jeter創造的科幻流派，融合維多利亞時代蒸汽工業文明與朋克文化。典型元素包括齒輪、鉚釘、蒸汽機車、飛艇，代表作有《差分機》《天空之城》。",
      "en": "A science-fiction style named by K. W. Jeter in the 1980s, mixing Victorian steam engineering with punk culture: gears, rivets, locomotives, airships. The Difference Engine and Castle in the Sky sit in it."
    }
  },
  {
    "id": 30,
    "word": {
      "zh": "海鳥號",
      "en": "Sea Bird"
    },
    "realHint": {
      "zh": "歷史謎團",
      "en": "Historical mysteries"
    },
    "fakeHints": [
      {
        "zh": "神話傳說",
        "en": "Myth"
      },
      {
        "zh": "海軍",
        "en": "Naval history"
      }
    ],
    "desc": {
      "zh": "18世紀發現於美國海灘的無人漂流船，被發現時船上物資齊備，連咖啡都還在爐上沸騰，但所有船員均憑空失蹤。",
      "en": "An unmanned ship found drifting off an American beach in the eighteenth century, fully stocked, coffee still boiling on the stove, and every crew member gone."
    }
  },
  {
    "id": 31,
    "word": {
      "zh": "女兒牆",
      "en": "Parapet"
    },
    "realHint": {
      "zh": "建築",
      "en": "Architecture"
    },
    "fakeHints": [
      {
        "zh": "傳統習俗",
        "en": "Traditional custom"
      },
      {
        "zh": "育兒設施",
        "en": "Childcare facilities"
      }
    ],
    "desc": {
      "zh": "指建築物屋頂外圍或陽台邊緣所設的矮牆，主要起到安全防護、防止人員墜落以及阻隔雨水侵蝕的作用。",
      "en": "The low wall along the edge of a roof or balcony that stops people falling and keeps the rain off."
    }
  },
  {
    "id": 32,
    "word": {
      "zh": "祖父悖論",
      "en": "Grandfather paradox"
    },
    "realHint": {
      "zh": "哲學思想",
      "en": "Philosophy"
    },
    "fakeHints": [
      {
        "zh": "法律",
        "en": "Law"
      },
      {
        "zh": "倫理學",
        "en": "Ethics"
      }
    ],
    "desc": {
      "zh": "關於時間旅行的著名邏輯悖論，指若有人回到過去並在父親出生前殺死親祖父，將導致自己無法出生，進而無法回到過去殺死祖父。",
      "en": "The time-travel paradox: kill your grandfather before your father is born and you are never born, so you cannot go back to do it."
    }
  },
  {
    "id": 33,
    "word": {
      "zh": "弄蝶毛毛蟲",
      "en": "Skipper caterpillar"
    },
    "realHint": {
      "zh": "動物",
      "en": "Animals"
    },
    "fakeHints": [
      {
        "zh": "植物",
        "en": "Plants"
      },
      {
        "zh": "建築",
        "en": "Architecture"
      }
    ],
    "desc": {
      "zh": "一種昆蟲幼蟲，會將糞便以高速彈射到體長38倍遠（約1.5米）的距離外，目的是消除氣味痕跡，讓寄生蜂、螞蟻等天敵無法循氣味找到牠的藏身處。",
      "en": "A caterpillar that flicks its droppings up to thirty-eight body lengths away, about 1.5 metres, so the smell does not lead parasitic wasps or ants to it."
    }
  },
  {
    "id": 34,
    "word": {
      "zh": "特雷門琴",
      "en": "Theremin"
    },
    "realHint": {
      "zh": "樂器",
      "en": "Musical instruments"
    },
    "fakeHints": [
      {
        "zh": "通信設備",
        "en": "Communications equipment"
      },
      {
        "zh": "醫療儀器",
        "en": "Medical instruments"
      }
    ],
    "desc": {
      "zh": "一種電子樂器，1920年由蘇聯發明家列夫·特雷門發明。演奏者不需觸碰樂器，透過手與兩根天線的距離改變電容來控制音高與音量。",
      "en": "An electronic instrument from 1920 that is never touched: the distance from each hand to an antenna changes the capacitance and sets pitch and volume."
    }
  },
  {
    "id": 35,
    "word": {
      "zh": "巴拿赫-塔斯基悖論",
      "en": "Banach-Tarski paradox"
    },
    "realHint": {
      "zh": "數學",
      "en": "Mathematics"
    },
    "fakeHints": [
      {
        "zh": "物理學",
        "en": "Physics"
      },
      {
        "zh": "哲學",
        "en": "Philosophy"
      }
    ],
    "desc": {
      "zh": "1924年提出的數學定理，指出在三維空間中，可以將一個實心球分成有限部分，僅通過旋轉和平移重新組合，就能得到兩個與原球半徑相同的完整球體。因違反直覺而被稱為悖論。",
      "en": "A 1924 theorem: a solid ball can be cut into finitely many pieces and put back together by rotation and translation alone as two balls the size of the original."
    }
  },
  {
    "id": 36,
    "word": {
      "zh": "仙女圈",
      "en": "Fairy circles"
    },
    "realHint": {
      "zh": "自然現象",
      "en": "Natural phenomena"
    },
    "fakeHints": [
      {
        "zh": "外星遺跡",
        "en": "Alien ruins"
      },
      {
        "zh": "真菌病害",
        "en": "Fungal disease"
      }
    ],
    "desc": {
      "zh": "納米比亞草原上數千個直徑2至12米的圓形裸地，周圍草長得較高，成因至今仍有爭議，有白蟻活動、植物水分競爭等假說。",
      "en": "Thousands of bare circles two to twelve metres across in the Namibian grassland, ringed by taller grass. Termites and competition for water are both still argued about."
    }
  },
  {
    "id": 37,
    "word": {
      "zh": "奧帕茨",
      "en": "OOPArt"
    },
    "realHint": {
      "zh": "考古",
      "en": "Archaeology"
    },
    "fakeHints": [
      {
        "zh": "地理",
        "en": "Geography"
      },
      {
        "zh": "生物",
        "en": "Creatures"
      }
    ],
    "desc": {
      "zh": "英文「OOPArt」（Out of Place Artifact）的音譯，指出現在考古或古生物記錄中、與所在地層時代不相符合的出土物，例如被誤讀為「法老直升機」的埃及聖書體雕刻。",
      "en": "Short for out-of-place artifact: an object recovered from a layer far older than it should be, such as the Egyptian carving read as a pharaoh's helicopter."
    }
  },
  {
    "id": 38,
    "word": {
      "zh": "奧伯斯佯謬",
      "en": "Olbers' paradox"
    },
    "realHint": {
      "zh": "天文學",
      "en": "Astronomy"
    },
    "fakeHints": [
      {
        "zh": "數學",
        "en": "Mathematics"
      },
      {
        "zh": "光學",
        "en": "Optics"
      }
    ],
    "desc": {
      "zh": "1823年由德國天文學家奧伯斯提出的佯謬：如果宇宙是無限、均勻且永恆的，夜空應該被無數恆星的光照亮，但實際上夜空是黑暗的。此矛盾後來以宇宙膨脹與有限年齡來解釋。",
      "en": "Olbers asked in 1823 why the night sky is dark at all: an infinite, uniform, eternal universe should blaze with starlight. Expansion and a finite age answer it."
    }
  },
  {
    "id": 39,
    "word": {
      "zh": "麥高芬",
      "en": "MacGuffin"
    },
    "realHint": {
      "zh": "電影",
      "en": "Cinema"
    },
    "fakeHints": [
      {
        "zh": "文學",
        "en": "Literature"
      },
      {
        "zh": "軍事",
        "en": "Military"
      }
    ],
    "desc": {
      "zh": "由導演希區考克推廣的電影敘事術語，指故事中推動情節發展、但本身內容並不重要的元素，例如間諜片中的機密文件或寶物，角色們爭相追逐，觀眾卻不需知道它到底是什麼。",
      "en": "Hitchcock's word for the secret papers or priceless object everyone in a film chases. It moves the plot and does not need to matter in itself."
    }
  },
  {
    "id": 40,
    "word": {
      "zh": "中文房間",
      "en": "Chinese room"
    },
    "realHint": {
      "zh": "哲學思想",
      "en": "Philosophy"
    },
    "fakeHints": [
      {
        "zh": "建築",
        "en": "Architecture"
      },
      {
        "zh": "語言學",
        "en": "Linguistics"
      }
    ],
    "desc": {
      "zh": "1980年哲學家約翰·瑟爾提出的思想實驗，用以反駁強人工智慧：一個不懂中文的人被關在房間裡，依照規則手冊回應中文紙條，外界卻以為他懂中文。瑟爾主張這說明「符號操作」並不等於真正的理解。",
      "en": "Searle's 1980 argument against strong AI: someone who knows no Chinese answers Chinese notes by following a rulebook, and looks fluent from outside. Shuffling symbols is not understanding."
    }
  },
  {
    "id": 41,
    "word": {
      "zh": "球形奶牛",
      "en": "Spherical cow"
    },
    "realHint": {
      "zh": "科學哲學",
      "en": "Philosophy of science"
    },
    "fakeHints": [
      {
        "zh": "農業",
        "en": "Agriculture"
      },
      {
        "zh": "物理實驗",
        "en": "Physics experiments"
      }
    ],
    "desc": {
      "zh": "一個幽默比喻，形容科學研究中為簡化複雜現象而建立的過度簡化模型。源於一則笑話：理論物理學家對牧場主人說「我有解決方案了，不過前提是在真空狀態且奶牛為球體的時候才有效」。",
      "en": "A joke about over-simplified models: the physicist tells the farmer he has a solution, but it only works in a vacuum and for spherical cows."
    }
  },
  {
    "id": 42,
    "word": {
      "zh": "忒修斯之船",
      "en": "Ship of Theseus"
    },
    "realHint": {
      "zh": "哲學思想",
      "en": "Philosophy"
    },
    "fakeHints": [
      {
        "zh": "航海歷史",
        "en": "Maritime history"
      },
      {
        "zh": "文學隱喻",
        "en": "Literary metaphor"
      }
    ],
    "desc": {
      "zh": "古希臘哲學家普魯塔克提出的同一性悖論：如果忒修斯船上的木頭被逐漸替換，直到所有木頭都不是原來的，那這艘船還是原來的那艘嗎？若用舊木頭重新組裝，哪一艘才是真正的忒修斯之船？",
      "en": "Plutarch's paradox: replace every plank of a ship one by one and is it still the same ship? Rebuild the old planks into a second hull and which one is real?"
    }
  },
  {
    "id": 43,
    "word": {
      "zh": "八家將",
      "en": "Ba Jia Jiang"
    },
    "realHint": {
      "zh": "民俗陣頭",
      "en": "Folk procession troupes"
    },
    "fakeHints": [
      {
        "zh": "軍事編制",
        "en": "Military ranks"
      },
      {
        "zh": "家族稱謂",
        "en": "Family terms"
      }
    ],
    "desc": {
      "zh": "台灣民間信仰中的陣頭形式，由八位（或更多）神將組成，負責為神明出巡開路、驅邪。成員畫臉譜、穿神將服，步伐與陣法有嚴格規範。屬台灣無形文化資產中的「民俗」類別。",
      "en": "A Taiwanese temple troupe of eight or more painted generals who walk ahead of the god's procession to drive off evil, in strict steps and formations. Listed as intangible folk heritage."
    }
  },
  {
    "id": 44,
    "word": {
      "zh": "食盆",
      "en": "Poon choi"
    },
    "realHint": {
      "zh": "飲食習俗",
      "en": "Dining customs"
    },
    "fakeHints": [
      {
        "zh": "烹飪技法",
        "en": "Cooking techniques"
      },
      {
        "zh": "餐具名稱",
        "en": "Tableware"
      }
    ],
    "desc": {
      "zh": "香港圍村傳統宴席形式，又稱「盆菜」。將豬肉,雞,冬菇,魚蝦等食材按次序層層疊放於大木盆中，村民圍坐共享。源於宗族祭祀後的聚餐傳統，體現圍村社群凝聚力。",
      "en": "The walled-village feast of Hong Kong: pork, chicken, mushrooms, fish and prawns layered in one great wooden basin that the whole village eats from. It began as ancestral-hall gatherings."
    }
  },
  {
    "id": 45,
    "word": {
      "zh": "題目立",
      "en": "Daimokutate"
    },
    "realHint": {
      "zh": "表演藝術",
      "en": "Performing arts"
    },
    "fakeHints": [
      {
        "zh": "考試制度",
        "en": "Examinations"
      },
      {
        "zh": "書法創作",
        "en": "Calligraphy"
      }
    ],
    "desc": {
      "zh": "日本奈良市八柱神社傳承的民俗表演。年輕男子穿武士服、持彎弓站成半圓，長者念出源平合戰人物名，表演者憑記憶誦出對應台詞，無音樂無扮演，2009年列入聯合國非遺名錄。",
      "en": "A folk performance kept at Yahashira Shrine in Nara: young men in samurai dress stand in a half-circle with bows while elders call out names from the Genpei War and each answers from memory. No music, no acting. UNESCO-listed in 2009."
    }
  },
  {
    "id": 46,
    "word": {
      "zh": "半夏生",
      "en": "Hangeshō"
    },
    "realHint": {
      "zh": "節氣習俗",
      "en": "Seasonal customs"
    },
    "fakeHints": [
      {
        "zh": "植物學",
        "en": "Botany"
      },
      {
        "zh": "中醫",
        "en": "Traditional Chinese medicine"
      }
    ],
    "desc": {
      "zh": "日本雜節之一，指夏至後第11天。關西地區吃章魚（祈願稻子像吸盤一樣豐收）、香川吃烏冬、福井吃青花魚、奈良吃黃豆粉年糕，各地食俗不同。",
      "en": "The eleventh day after the summer solstice in the Japanese calendar. Kansai eats octopus, Kagawa udon, Fukui mackerel, Nara soybean-flour rice cakes."
    }
  },
  {
    "id": 47,
    "word": {
      "zh": "劈懶神",
      "en": "Namahage"
    },
    "realHint": {
      "zh": "民俗活動",
      "en": "Folk festivals"
    },
    "fakeHints": [
      {
        "zh": "妖怪傳說",
        "en": "Yokai folklore"
      },
      {
        "zh": "懲罰儀式",
        "en": "Punishment rituals"
      }
    ],
    "desc": {
      "zh": "日本秋田縣男鹿半島的除夕民俗。青年扮成猙獰鬼面、披蓑衣，挨家挨戶吼「有沒有偷懶的孩子」，主人以酒食款待。語源來自冬天烤火手變紅（Namomi=懶證據）加上剝去（Hagu），寓意「剝除懶惰」。",
      "en": "A New Year's Eve custom on the Oga peninsula in Akita: masked young men in straw capes go door to door growling for lazy children and are fed and given sake. The name pairs hands reddened by the hearth with the verb to peel off."
    }
  },
  {
    "id": 48,
    "word": {
      "zh": "土佐節",
      "en": "Tosa-bushi"
    },
    "realHint": {
      "zh": "食品工藝",
      "en": "Food production"
    },
    "fakeHints": [
      {
        "zh": "地方戲曲",
        "en": "Regional opera"
      },
      {
        "zh": "方言",
        "en": "Dialects"
      }
    ],
    "desc": {
      "zh": "日本高知縣（舊稱土佐）的傳統鰹魚乾製作技藝。將鰹魚反覆熏烤、發酵、晾曬，製成極硬的「枯節」，是日本料理高湯的核心原料。2021年登錄為日本登錄無形民俗文化財。",
      "en": "How Kōchi, old Tosa, makes dried bonito: the fish is smoked, fermented and dried again and again into a block hard as wood, the base of Japanese dashi. Registered as folk heritage in 2021."
    }
  },
  {
    "id": 49,
    "word": {
      "zh": "恐怖谷",
      "en": "Uncanny valley"
    },
    "realHint": {
      "zh": "心理學",
      "en": "Psychology"
    },
    "fakeHints": [
      {
        "zh": "地理學",
        "en": "Geography"
      },
      {
        "zh": "恐怖文學",
        "en": "Horror fiction"
      }
    ],
    "desc": {
      "zh": "1970年由日本機器人學家森政弘提出的心理學假說：當非人對象（如機器人、人偶）與人類相似度極高但未完全一致時，會引發強烈的厭惡與恐懼感。",
      "en": "Masahiro Mori's 1970 idea: when a robot or a doll is almost but not quite human, the gap triggers disgust and fear."
    }
  },
  {
    "id": 50,
    "word": {
      "zh": "鄧巴數",
      "en": "Dunbar's number"
    },
    "realHint": {
      "zh": "人類學",
      "en": "Anthropology"
    },
    "fakeHints": [
      {
        "zh": "數學",
        "en": "Mathematics"
      },
      {
        "zh": "經濟學",
        "en": "Economics"
      }
    ],
    "desc": {
      "zh": "由英國人類學家鄧巴提出，指人類能維持穩定社交關係的人數上限約為150人。此數字與靈長類動物大腦新皮層大小相關，是社群規模的自然限制。",
      "en": "Robin Dunbar's estimate that a person can hold about 150 stable relationships, a ceiling tied to the size of the primate neocortex."
    }
  },
  {
    "id": 51,
    "word": {
      "zh": "塔西佗陷阱",
      "en": "Tacitus trap"
    },
    "realHint": {
      "zh": "政治學",
      "en": "Political science"
    },
    "fakeHints": [
      {
        "zh": "地理學",
        "en": "Geography"
      },
      {
        "zh": "軍事學",
        "en": "Military science"
      }
    ],
    "desc": {
      "zh": "源自古羅馬歷史學家塔西佗的觀察：當政府或組織失去公信力時，無論其說真話還是假話、做好事還是壞事，都會被公眾認為是在說謊或做壞事。",
      "en": "Tacitus noticed that once a government has lost public trust, whatever it says is taken as a lie and whatever it does as a wrong."
    }
  },
  {
    "id": 52,
    "word": {
      "zh": "史翠珊效應",
      "en": "Streisand effect"
    },
    "realHint": {
      "zh": "心理學",
      "en": "Psychology"
    },
    "fakeHints": [
      {
        "zh": "音樂",
        "en": "Music"
      },
      {
        "zh": "影視",
        "en": "Film and TV"
      }
    ],
    "desc": {
      "zh": "指試圖掩蓋或壓制某些資訊，反而使該資訊更廣為傳播的現象。名稱源自美國歌手芭芭拉·史翠珊試圖移除網路上其住宅照片，結果照片反而被大量轉發。",
      "en": "Trying to bury a piece of information draws more attention to it. Barbra Streisand's attempt to remove a photo of her house spread the photo everywhere."
    }
  },
  {
    "id": 53,
    "word": {
      "zh": "林迪效應",
      "en": "Lindy effect"
    },
    "realHint": {
      "zh": "經濟學",
      "en": "Economics"
    },
    "fakeHints": [
      {
        "zh": "物理學",
        "en": "Physics"
      },
      {
        "zh": "生物學",
        "en": "Biology"
      }
    ],
    "desc": {
      "zh": "指事物經歷的時間越長，其預期剩餘壽命就越長。例如一本書已流傳50年，它可能再流傳50年；但若只流傳1年，則可能很快消失。常用於投資與文化產品預測。",
      "en": "The longer something has already survived, the longer it should last: a book in print for fifty years may run another fifty, one that lasted a year may vanish."
    }
  },
  {
    "id": 54,
    "word": {
      "zh": "馬太效應",
      "en": "Matthew effect"
    },
    "realHint": {
      "zh": "社會學",
      "en": "Sociology"
    },
    "fakeHints": [
      {
        "zh": "宗教",
        "en": "Religion"
      },
      {
        "zh": "數學",
        "en": "Mathematics"
      }
    ],
    "desc": {
      "zh": "源自《聖經·馬太福音》：「凡有的，還要加給他；沒有的，連他所有的也要奪過來。」指強者越強、弱者越弱的社會現象，常用於解釋資源分配、學術聲望與財富累積。",
      "en": "From the Gospel of Matthew, to those who have shall more be given: the strong get stronger and the weak fall further behind. Used to explain how money and reputation pile up."
    }
  },
  {
    "id": 55,
    "word": {
      "zh": "紅皇后假說",
      "en": "Red Queen hypothesis"
    },
    "realHint": {
      "zh": "生物學",
      "en": "Biology"
    },
    "fakeHints": [
      {
        "zh": "文學",
        "en": "Literature"
      },
      {
        "zh": "政治學",
        "en": "Political science"
      }
    ],
    "desc": {
      "zh": "由生物學家范瓦倫提出，名稱源自《愛麗絲鏡中奇遇》紅皇后名言「必須拼命奔跑，才能留在原地」。指物種間持續協同進化，捕食者與獵物、寄生者與宿主互相軍備競賽，沒有一方取得永久優勢。",
      "en": "Van Valen's idea, named for the Red Queen in Through the Looking-Glass: species run an endless arms race of co-evolution and nobody holds a lead for long."
    }
  },
  {
    "id": 56,
    "word": {
      "zh": "彭羅斯階梯",
      "en": "Penrose stairs"
    },
    "realHint": {
      "zh": "幾何",
      "en": "Geometry"
    },
    "fakeHints": [
      {
        "zh": "建築",
        "en": "Architecture"
      },
      {
        "zh": "物理學",
        "en": "Physics"
      }
    ],
    "desc": {
      "zh": "一個著名的幾何學視覺錯覺悖論，指一個連續封閉的階梯結構，人在上面無論順時針或逆時針走，都會永遠在向上或向下爬。",
      "en": "A staircase drawn as a closed loop, so that whoever climbs it keeps going up and never gets higher."
    }
  },
  {
    "id": 57,
    "word": {
      "zh": "綠閃光",
      "en": "Green flash"
    },
    "realHint": {
      "zh": "光學",
      "en": "Optics"
    },
    "fakeHints": [
      {
        "zh": "植物學",
        "en": "Botany"
      },
      {
        "zh": "物理學",
        "en": "Physics"
      }
    ],
    "desc": {
      "zh": "一種極為罕見的大氣光學現象，常在日出或日落瞬間出現，太陽上緣會閃爍出持續僅幾秒鐘的綠色光芒。",
      "en": "A rare trick of the atmosphere at the instant of sunrise or sunset, when the top edge of the sun goes green for a second or two."
    }
  },
  {
    "id": 58,
    "word": {
      "zh": "拉班舞譜",
      "en": "Labanotation"
    },
    "realHint": {
      "zh": "藝術",
      "en": "Art"
    },
    "fakeHints": [
      {
        "zh": "音樂",
        "en": "Music"
      },
      {
        "zh": "密碼學",
        "en": "Cryptography"
      }
    ],
    "desc": {
      "zh": "由魯道夫·拉班創立的身體動作記錄系統，利用符號精準記錄人類動作的方向、節奏與空間軌跡，常用於舞蹈與動作分析。",
      "en": "Rudolf Laban's system of symbols for writing down human movement, its direction, rhythm and path through space, used in dance and motion analysis."
    }
  },
  {
    "id": 59,
    "word": {
      "zh": "巴斯克維爾效應",
      "en": "Baskerville effect"
    },
    "realHint": {
      "zh": "心理學",
      "en": "Psychology"
    },
    "fakeHints": [
      {
        "zh": "生物學",
        "en": "Biology"
      },
      {
        "zh": "動物學",
        "en": "Zoology"
      }
    ],
    "desc": {
      "zh": "一種心理學效應，指文化迷信或心理恐懼（如忌諱特定凶日或數字）所帶來的極大精神壓力，進而引發心臟病發作或猝死。",
      "en": "Fear of an unlucky date or number can raise the stress of people who believe in it enough to bring on a heart attack or sudden death."
    }
  },
  {
    "id": 60,
    "word": {
      "zh": "皮金語",
      "en": "Pidgin"
    },
    "realHint": {
      "zh": "語言學",
      "en": "Linguistics"
    },
    "fakeHints": [
      {
        "zh": "宗教",
        "en": "Religion"
      },
      {
        "zh": "動物學",
        "en": "Zoology"
      }
    ],
    "desc": {
      "zh": "兩種或多種不同語言的母語者在貿易或交流時，為了溝通而臨時組合、簡化構成的混合過渡語言。",
      "en": "A cut-down, mixed-up language that speakers of different tongues build on the spot to trade and get along."
    }
  },
  {
    "id": 61,
    "word": {
      "zh": "瑪麗·賽勒斯特號",
      "en": "Mary Celeste"
    },
    "realHint": {
      "zh": "歷史謎團",
      "en": "Historical mysteries"
    },
    "fakeHints": [
      {
        "zh": "海軍",
        "en": "Naval history"
      },
      {
        "zh": "貿易",
        "en": "Trade"
      }
    ],
    "desc": {
      "zh": "1872年於大西洋被發現的無人帆船，船上貨物與救生艇齊備且毫無打鬥痕跡，但所有船員均神秘失蹤，成為史上最知名的幽靈船謎案。",
      "en": "A brig found adrift in the Atlantic in 1872: cargo and lifeboat intact, no sign of a struggle, and every person aboard gone."
    }
  },
  {
    "id": 62,
    "word": {
      "zh": "阿基米德爪",
      "en": "Archimedes' claw"
    },
    "realHint": {
      "zh": "古代軍事",
      "en": "Ancient warfare"
    },
    "fakeHints": [
      {
        "zh": "哲學",
        "en": "Philosophy"
      },
      {
        "zh": "解剖學",
        "en": "Anatomy"
      }
    ],
    "desc": {
      "zh": "由阿基米德設計的古希臘防禦軍事武器，裝有起重機式的巨大起重鉤爪，能將近岸的敵方戰艦抓起並吊入半空後重摔沉沒。",
      "en": "A defensive crane of ancient Syracuse with a huge grappling hook that lifted enemy ships out of the water at the wall and dropped them."
    }
  },
  {
    "id": 63,
    "word": {
      "zh": "黃金唱片",
      "en": "Golden Record"
    },
    "realHint": {
      "zh": "太空探測",
      "en": "Space probes"
    },
    "fakeHints": [
      {
        "zh": "音樂",
        "en": "Music"
      },
      {
        "zh": "考古",
        "en": "Archaeology"
      }
    ],
    "desc": {
      "zh": "1977年隨旅行者探測器升空的鍍金銅板唱片，收錄了地球的聲音、圖像及多國語言問候，旨在向潛在的地外智慧生命展現文明信息。",
      "en": "A gold-plated copper disc sent up on the Voyager probes in 1977, carrying the sounds and pictures of Earth and greetings in many languages."
    }
  },
  {
    "id": 64,
    "word": {
      "zh": "卡諾莎之行",
      "en": "Road to Canossa"
    },
    "realHint": {
      "zh": "中世紀歷史",
      "en": "Medieval history"
    },
    "fakeHints": [
      {
        "zh": "宗教",
        "en": "Religion"
      },
      {
        "zh": "地理",
        "en": "Geography"
      }
    ],
    "desc": {
      "zh": "1077年神聖羅馬帝國皇帝亨利四世為了解除教皇的絕罰，赤腳前往卡諾莎城堡在雪地中下跪三日，向教皇請罪的歷史事件。",
      "en": "In 1077 the Holy Roman Emperor Henry IV stood barefoot in the snow for three days outside Canossa Castle until the pope lifted his excommunication."
    }
  },
  {
    "id": 65,
    "word": {
      "zh": "伊普斯威奇鬼影",
      "en": "Ipswich ghost"
    },
    "realHint": {
      "zh": "氣象學",
      "en": "Meteorology"
    },
    "fakeHints": [
      {
        "zh": "超自然",
        "en": "The supernatural"
      },
      {
        "zh": "歷史古蹟",
        "en": "Historic sites"
      }
    ],
    "desc": {
      "zh": "指在特定氣象與濃霧條件下，光線折射將遠處建築或船隻影投射至高空，形成類似巨大的鬼魅蜃景現象。",
      "en": "In certain fog and weather, refraction lifts a distant building or ship into the sky as a huge ghostly mirage."
    }
  },
  {
    "id": 66,
    "word": {
      "zh": "特快車效應",
      "en": "Express-train effect"
    },
    "realHint": {
      "zh": "社會學",
      "en": "Sociology"
    },
    "fakeHints": [
      {
        "zh": "鐵路運輸",
        "en": "Railways"
      },
      {
        "zh": "物理學",
        "en": "Physics"
      }
    ],
    "desc": {
      "zh": "社會學現象，指當社會大眾普遍認為某項發展或趨勢不可避免時，眾人盲目順應的行為將大幅加速該趨勢的爆發與實現。",
      "en": "Once the public decides a trend cannot be stopped, everyone's rush to get on board is what makes it arrive."
    }
  },
  {
    "id": 67,
    "word": {
      "zh": "高斯符號",
      "en": "Floor function"
    },
    "realHint": {
      "zh": "數學",
      "en": "Mathematics"
    },
    "fakeHints": [
      {
        "zh": "密碼學",
        "en": "Cryptography"
      },
      {
        "zh": "考古",
        "en": "Archaeology"
      }
    ],
    "desc": {
      "zh": "數學中一種常見的取整函數符號（通常記為 [x]），表示不一定大於該實數的最大整數。",
      "en": "The symbol, usually [x], for the greatest integer that does not exceed a given number."
    }
  },
  {
    "id": 68,
    "word": {
      "zh": "克魯克斯管",
      "en": "Crookes tube"
    },
    "realHint": {
      "zh": "物理學",
      "en": "Physics"
    },
    "fakeHints": [
      {
        "zh": "醫療",
        "en": "Medicine"
      },
      {
        "zh": "化學",
        "en": "Chemistry"
      }
    ],
    "desc": {
      "zh": "早期用於研究陰極射線的密封玻璃真空管，物理學家藉由它發現了電子以及 X 射線的存在。",
      "en": "An early evacuated glass tube for studying cathode rays; with tubes like it physicists found the electron and X-rays."
    }
  },
  {
    "id": 69,
    "word": {
      "zh": "比鄰星b",
      "en": "Proxima Centauri b"
    },
    "realHint": {
      "zh": "天文學",
      "en": "Astronomy"
    },
    "fakeHints": [
      {
        "zh": "占星",
        "en": "Astrology"
      },
      {
        "zh": "航太",
        "en": "Aerospace"
      }
    ],
    "desc": {
      "zh": "位於半人馬座比鄰星宜居帶內的系外行星，距離地球約4.2光年，是目前已知距離太陽系最近的潛在宜居行星。",
      "en": "A planet in the habitable zone of Proxima Centauri, about 4.2 light-years away and the nearest possibly habitable world we know of."
    }
  },
  {
    "id": 70,
    "word": {
      "zh": "死水現象",
      "en": "Dead water"
    },
    "realHint": {
      "zh": "物理學",
      "en": "Physics"
    },
    "fakeHints": [
      {
        "zh": "水污染",
        "en": "Water pollution"
      },
      {
        "zh": "水族養殖",
        "en": "Aquariums"
      }
    ],
    "desc": {
      "zh": "當船隻航行於下層鹽水、上層淡水交界處時，船隻推進力會激發水下內波，導致船隻速度劇降甚至像被黏住無法前進的現象。",
      "en": "A ship crossing the boundary between fresh water on top and salt water below stirs an internal wave that can drag it almost to a halt."
    }
  },
  {
    "id": 71,
    "word": {
      "zh": "電梯悖論",
      "en": "Elevator paradox"
    },
    "realHint": {
      "zh": "統計學",
      "en": "Statistics"
    },
    "fakeHints": [
      {
        "zh": "機械",
        "en": "Machinery"
      },
      {
        "zh": "建築",
        "en": "Architecture"
      }
    ],
    "desc": {
      "zh": "統計學與概率論現象，指身處高樓層的人常覺得電梯總是在往上走，而低樓層的人常覺得電梯總是在往下走的心測偏差。",
      "en": "A bias in how probability feels: people high in a tower think the lifts always go up, people on low floors think they always go down."
    }
  },
  {
    "id": 72,
    "word": {
      "zh": "聖埃爾摩之火",
      "en": "St. Elmo's fire"
    },
    "realHint": {
      "zh": "物理現象",
      "en": "Physical phenomena"
    },
    "fakeHints": [
      {
        "zh": "宗教",
        "en": "Religion"
      },
      {
        "zh": "火山",
        "en": "Volcanoes"
      }
    ],
    "desc": {
      "zh": "雷雨天時，船隻桅桿或建築尖端因強大電場激發空氣電離，而產生藍白色火花狀強光的自然放電現象。",
      "en": "In a thunderstorm a strong electric field ionises the air around a mast or spire into a blue-white glow."
    }
  },
  {
    "id": 73,
    "word": {
      "zh": "烏鴉悖論",
      "en": "Raven paradox"
    },
    "realHint": {
      "zh": "邏輯學",
      "en": "Logic"
    },
    "fakeHints": [
      {
        "zh": "鳥類生態",
        "en": "Bird ecology"
      },
      {
        "zh": "寓言",
        "en": "Fables"
      }
    ],
    "desc": {
      "zh": "哲學與邏輯學悖論，提出「所有烏鴉都是黑的」在邏輯上等價於「所有非黑的東西都不是烏鴉」，挑戰了歸納法的直覺常理。",
      "en": "All ravens are black is logically the same as all non-black things are not ravens, so a green apple tells you something about ravens."
    }
  },
  {
    "id": 74,
    "word": {
      "zh": "卡利古拉號",
      "en": "Caligula's barges"
    },
    "realHint": {
      "zh": "羅馬歷史",
      "en": "Roman history"
    },
    "fakeHints": [
      {
        "zh": "神話",
        "en": "Mythology"
      },
      {
        "zh": "海盜",
        "en": "Pirates"
      }
    ],
    "desc": {
      "zh": "古羅馬皇帝卡利古拉在內米湖上建造的奢華巨型平底船，配有大理石建築、花園與浴室，展現極致的帝王奢華與工程技術。",
      "en": "The pleasure ships Caligula had built on Lake Nemi, with marble rooms, gardens and baths: imperial excess and engineering in one hull."
    }
  },
  {
    "id": 75,
    "word": {
      "zh": "水猴子",
      "en": "Water monkey"
    },
    "realHint": {
      "zh": "民俗傳說",
      "en": "Folk legends"
    },
    "fakeHints": [
      {
        "zh": "水生動物",
        "en": "Aquatic animals"
      },
      {
        "zh": "水利工具",
        "en": "Water tools"
      }
    ],
    "desc": {
      "zh": "東亞民間傳說中的水棲妖怪（水鬼），相傳棲息於池塘或河流中，力大無窮且會將落水者拉入水中溺斃。",
      "en": "A water spirit of East Asian folklore said to live in ponds and rivers, immensely strong, that pulls swimmers under."
    }
  },
  {
    "id": 76,
    "word": {
      "zh": "美洲豹戰士",
      "en": "Jaguar warrior"
    },
    "realHint": {
      "zh": "古代軍事",
      "en": "Ancient warfare"
    },
    "fakeHints": [
      {
        "zh": "部落圖騰",
        "en": "Tribal totems"
      },
      {
        "zh": "獵人",
        "en": "Hunters"
      }
    ],
    "desc": {
      "zh": "阿茲特克帝國的精英勇士階級，穿著豹皮戰服、手持木劍，專門在戰場上活捉敵軍以進行獻祭。",
      "en": "An elite Aztec rank that fought in jaguar skins with a wooden sword and was expected to take prisoners alive for sacrifice."
    }
  },
  {
    "id": 77,
    "word": {
      "zh": "莫比烏斯帶",
      "en": "Möbius strip"
    },
    "realHint": {
      "zh": "數學",
      "en": "Mathematics"
    },
    "fakeHints": [
      {
        "zh": "金屬飾品",
        "en": "Metal jewellery"
      },
      {
        "zh": "光學",
        "en": "Optics"
      }
    ],
    "desc": {
      "zh": "一種只有一個面和一條邊的曲面結構，只需將一條紙帶旋轉180度後將兩端黏合即可製成，常用於拓撲學研究。",
      "en": "A surface with one side and one edge, made by giving a strip of paper a half twist and joining the ends."
    }
  },
  {
    "id": 78,
    "word": {
      "zh": "食鐵獸",
      "en": "Iron-eating beast"
    },
    "realHint": {
      "zh": "動物",
      "en": "Animals"
    },
    "fakeHints": [
      {
        "zh": "神話",
        "en": "Mythology"
      },
      {
        "zh": "冶鐵",
        "en": "Iron smelting"
      }
    ],
    "desc": {
      "zh": "中國古代文獻中對大熊貓的俗稱，相傳因其咬合力強大，偶爾會進村舔舐或啃咬鐵鍋而得名。",
      "en": "An old Chinese name for the giant panda, from its bite and a story that it came into villages to lick the iron pots."
    }
  },
  {
    "id": 79,
    "word": {
      "zh": "法拉第籠",
      "en": "Faraday cage"
    },
    "realHint": {
      "zh": "物理學",
      "en": "Physics"
    },
    "fakeHints": [
      {
        "zh": "捕魚",
        "en": "Fishing"
      },
      {
        "zh": "心理諮商",
        "en": "Therapy"
      }
    ],
    "desc": {
      "zh": "由金屬導體構成的封閉籠狀結構，能有效阻隔外部電場與電磁波干擾，使籠內部不受電擊或電磁輻射影響。",
      "en": "A closed metal shell that keeps outside electric fields and electromagnetic waves away from whatever is inside it."
    }
  },
  {
    "id": 80,
    "word": {
      "zh": "空椅技巧",
      "en": "Empty chair technique"
    },
    "realHint": {
      "zh": "心理學",
      "en": "Psychology"
    },
    "fakeHints": [
      {
        "zh": "魔術",
        "en": "Magic tricks"
      },
      {
        "zh": "禮儀",
        "en": "Etiquette"
      }
    ],
    "desc": {
      "zh": "完形心理治療中的一種技巧，讓來訪者對著面前的空椅子進行對話，以角色扮演方式抒發內心衝突或未完成的心結。",
      "en": "A Gestalt therapy method: the client talks to an empty chair, playing the person or the feeling they are stuck on."
    }
  },
  {
    "id": 81,
    "word": {
      "zh": "四物農樂",
      "en": "Samul nori"
    },
    "realHint": {
      "zh": "表演藝術",
      "en": "Performing arts"
    },
    "fakeHints": [
      {
        "zh": "農業",
        "en": "Agriculture"
      },
      {
        "zh": "宗教",
        "en": "Religion"
      }
    ],
    "desc": {
      "zh": "韓國傳統農樂表演形式，以鑼、鼓、長鼓、小鼓四種打擊樂器組成，原為農忙時期的集體勞動音樂，後發展為獨立的舞台表演藝術，是韓國重要的無形文化遺產。",
      "en": "Korean percussion for four instruments, gong, drum, hourglass drum and small drum, grown out of farm work songs into a stage art."
    }
  },
  {
    "id": 82,
    "word": {
      "zh": "盤索里",
      "en": "Pansori"
    },
    "realHint": {
      "zh": "表演藝術",
      "en": "Performing arts"
    },
    "fakeHints": [
      {
        "zh": "樂器",
        "en": "Musical instruments"
      },
      {
        "zh": "飲食",
        "en": "Food"
      }
    ],
    "desc": {
      "zh": "韓國傳統說唱藝術，由一名歌者與一名鼓手組成，歌者以說唱方式演繹長篇故事，內容多為民間傳說與歷史題材。2003年列入聯合國教科文組織人類非物質文化遺產名錄。",
      "en": "Korean narrative singing: one singer and one drummer carrying a long story of folk tales and history. UNESCO-listed in 2003."
    }
  },
  {
    "id": 83,
    "word": {
      "zh": "韓山苧麻織",
      "en": "Hansan ramie weaving"
    },
    "realHint": {
      "zh": "傳統工藝",
      "en": "Traditional craft"
    },
    "fakeHints": [
      {
        "zh": "農業",
        "en": "Agriculture"
      },
      {
        "zh": "建築",
        "en": "Architecture"
      }
    ],
    "desc": {
      "zh": "韓國忠清南道韓山地區傳承的苧麻織造技藝，以當地種植的苧麻為原料，經多道手工工序織成夏季衣料。2011年列入聯合國教科文組織人類非物質文化遺產名錄。",
      "en": "The ramie weaving of Hansan in South Chungcheong: local fibre through many hand stages into summer cloth. UNESCO-listed in 2011."
    }
  },
  {
    "id": 84,
    "word": {
      "zh": "處容舞",
      "en": "Cheoyongmu"
    },
    "realHint": {
      "zh": "表演藝術",
      "en": "Performing arts"
    },
    "fakeHints": [
      {
        "zh": "宗教",
        "en": "Religion"
      },
      {
        "zh": "軍事",
        "en": "Military"
      }
    ],
    "desc": {
      "zh": "韓國傳統宮廷舞蹈，源自新羅時期處容郎驅疫辟邪的傳說。舞者戴面具、穿彩衣，動作緩慢莊重，原為宮廷宴會與驅邪儀式所用，現為韓國重要無形文化財。",
      "en": "Korean court dance from the Silla tale of Cheoyong driving out plague: masked dancers in coloured robes, slow and solemn, once performed at banquets and at exorcisms."
    }
  },
  {
    "id": 85,
    "word": {
      "zh": "甜甜圈效應",
      "en": "Doughnut effect"
    },
    "realHint": {
      "zh": "城市規劃",
      "en": "Urban planning"
    },
    "fakeHints": [
      {
        "zh": "飲食文化",
        "en": "Food culture"
      },
      {
        "zh": "消費行為",
        "en": "Consumer behaviour"
      }
    ],
    "desc": {
      "zh": "指疫情後大城市市中心人口與商業活動空洞化、居民遷往郊區的現象，因城市核心像甜甜圈中間被掏空而得名。",
      "en": "City centres hollowed out after the pandemic as people and businesses moved out, leaving a ring of activity round an empty middle."
    }
  },
  {
    "id": 86,
    "word": {
      "zh": "綠洲假說",
      "en": "Oasis hypothesis"
    },
    "realHint": {
      "zh": "考古學",
      "en": "Archaeology"
    },
    "fakeHints": [
      {
        "zh": "地理學",
        "en": "Geography"
      },
      {
        "zh": "氣候學",
        "en": "Climatology"
      }
    ],
    "desc": {
      "zh": "考古學家龐佩利提出的農業起源理論，認為末次冰期後乾旱迫使人類聚集於綠洲，從而開始植物馴化；後續研究未能證實。",
      "en": "Pumpelly's theory that drought after the last ice age pushed people into oases and they began domesticating plants there. Later work did not confirm it."
    }
  },
  {
    "id": 87,
    "word": {
      "zh": "海德堡之吻",
      "en": "Heidelberg kiss"
    },
    "realHint": {
      "zh": "甜點工藝",
      "en": "Confectionery"
    },
    "fakeHints": [
      {
        "zh": "浪漫傳說",
        "en": "Romantic legends"
      },
      {
        "zh": "地理景點",
        "en": "Landmarks"
      }
    ],
    "desc": {
      "zh": "19世紀海德堡咖啡店老闆為幫助受監護人嚴管的學生情侶傳情，發明的巧克力餅乾，名為「學生之吻」。",
      "en": "A chocolate biscuit invented by a Heidelberg café owner in the nineteenth century so students under strict guardians could send a token of love, the Student's Kiss."
    }
  },
  {
    "id": 88,
    "word": {
      "zh": "泰勒展開式",
      "en": "Taylor series"
    },
    "realHint": {
      "zh": "高等數學",
      "en": "Advanced mathematics"
    },
    "fakeHints": [
      {
        "zh": "服裝設計",
        "en": "Fashion design"
      },
      {
        "zh": "裁縫技術",
        "en": "Tailoring"
      }
    ],
    "desc": {
      "zh": "微積分中將函數以多項式近似表示的方法，透過函數在某一點的導數值建構無窮級數，是分析學的核心工具之一。",
      "en": "Approximating a function with a polynomial built from its derivatives at one point; a core tool of calculus."
    }
  },
  {
    "id": 89,
    "word": {
      "zh": "吉芬商品",
      "en": "Giffen good"
    },
    "realHint": {
      "zh": "經濟學",
      "en": "Economics"
    },
    "fakeHints": [
      {
        "zh": "日常消費",
        "en": "Everyday spending"
      },
      {
        "zh": "市場行銷",
        "en": "Marketing"
      }
    ],
    "desc": {
      "zh": "一種特殊低檔商品，價格上升時需求量反而增加，因收入效應大於替代效應，典型例子為19世紀愛爾蘭土豆。",
      "en": "A good whose demand rises when its price rises, because the income effect beats the substitution effect. The Irish potato of the nineteenth century is the standard case."
    }
  },
  {
    "id": 90,
    "word": {
      "zh": "金絲雀陷阱",
      "en": "Canary trap"
    },
    "realHint": {
      "zh": "資訊安全",
      "en": "Cybersecurity"
    },
    "fakeHints": [
      {
        "zh": "鳥類飼養",
        "en": "Aviculture"
      },
      {
        "zh": "礦業安全",
        "en": "Mine safety"
      }
    ],
    "desc": {
      "zh": "資安領域的欺敵手法，向不同對象洩漏略微不同的版本資訊，藉此追蹤洩密來源；現代研究將其延伸為生成大量假文件以混淆駭客。",
      "en": "A security tactic: give each recipient a slightly different version of a document and the leaked copy tells you who leaked it."
    }
  },
  {
    "id": 91,
    "word": {
      "zh": "楚門錯覺",
      "en": "Truman Show delusion"
    },
    "realHint": {
      "zh": "心理學",
      "en": "Psychology"
    },
    "fakeHints": [
      {
        "zh": "影視娛樂",
        "en": "Screen entertainment"
      },
      {
        "zh": "社會運動",
        "en": "Social movements"
      }
    ],
    "desc": {
      "zh": "患者相信自己正活在實境秀中、被鏡頭監視，身邊所有人都是演員。由高德兄弟於2008年以電影《楚門的世界》命名。",
      "en": "The belief that you are living inside a reality show, watched by cameras, with actors all around you. Named by the Gold brothers in 2008 after the film."
    }
  },
  {
    "id": 92,
    "word": {
      "zh": "齊加尼克效應",
      "en": "Zeigarnik effect"
    },
    "realHint": {
      "zh": "心理學",
      "en": "Psychology"
    },
    "fakeHints": [
      {
        "zh": "工作效率",
        "en": "Productivity"
      },
      {
        "zh": "記憶訓練",
        "en": "Memory training"
      }
    ],
    "desc": {
      "zh": "心理學家蔡格尼克發現，人們對未完成任務的記憶比已完成任務更深刻，源於未完成事項帶來的精神緊張持續存在。",
      "en": "Zeigarnik found that unfinished tasks are remembered better than finished ones, because the tension of incompleteness keeps them active."
    }
  },
  {
    "id": 93,
    "word": {
      "zh": "敘事者謬誤",
      "en": "Narrative fallacy"
    },
    "realHint": {
      "zh": "心理學",
      "en": "Psychology"
    },
    "fakeHints": [
      {
        "zh": "文學批評",
        "en": "Literary criticism"
      },
      {
        "zh": "歷史研究",
        "en": "Historiography"
      }
    ],
    "desc": {
      "zh": "由塔勒布推廣的概念，指人們傾向將零散事實強行串連成有因果關係的故事，以降低理解成本，卻往往扭曲了真相。",
      "en": "Taleb's term for forcing scattered facts into a causal story because a story is easier to hold, usually at the cost of the truth."
    }
  },
  {
    "id": 94,
    "word": {
      "zh": "白象禮物",
      "en": "White elephant"
    },
    "realHint": {
      "zh": "社會習俗",
      "en": "Social customs"
    },
    "fakeHints": [
      {
        "zh": "動物保護",
        "en": "Animal welfare"
      },
      {
        "zh": "宗教祭祀",
        "en": "Ritual offerings"
      }
    ],
    "desc": {
      "zh": "源自暹羅傳說：國王將神聖白象贈與厭惡之人，受禮者因飼養成本高昂且不可轉讓而破產。後指昂貴卻無用的禮物或資產。",
      "en": "From Siam: a king gave a sacred white elephant to someone he disliked and the cost of keeping it ruined them. Now any expensive, useless gift."
    }
  },
  {
    "id": 95,
    "word": {
      "zh": "羅賓漢效應",
      "en": "Robin Hood effect"
    },
    "realHint": {
      "zh": "經濟學",
      "en": "Economics"
    },
    "fakeHints": [
      {
        "zh": "民間傳說",
        "en": "Folklore"
      },
      {
        "zh": "影視改編",
        "en": "Screen adaptations"
      }
    ],
    "desc": {
      "zh": "經濟學術語，指財富從富人向窮人重新分配的現象，可透過累進稅制、社會福利等政策實現，名稱取自劫富濟貧的羅賓漢傳說。",
      "en": "Wealth moving from rich to poor through progressive tax or welfare, named after the folk hero who took from the rich."
    }
  },
  {
    "id": 96,
    "word": {
      "zh": "湯姆森問題",
      "en": "Thomson problem"
    },
    "realHint": {
      "zh": "數學物理",
      "en": "Mathematical physics"
    },
    "fakeHints": [
      {
        "zh": "新聞採訪",
        "en": "Journalism"
      },
      {
        "zh": "出版編輯",
        "en": "Publishing"
      }
    ],
    "desc": {
      "zh": "1904年J.J.湯姆森提出：求N個電子在單位球面上相互排斥時的最低靜電勢能構型。與Smale問題相關，僅少數N有嚴格解。",
      "en": "J. J. Thomson's 1904 question: how do N electrons, all repelling each other, arrange themselves on a sphere at the lowest energy? Exact answers exist for only a few N."
    }
  },
  {
    "id": 97,
    "word": {
      "zh": "科斯定理",
      "en": "Coase theorem"
    },
    "realHint": {
      "zh": "經濟學",
      "en": "Economics"
    },
    "fakeHints": [
      {
        "zh": "法律條文",
        "en": "Legal statutes"
      },
      {
        "zh": "數學定理",
        "en": "Mathematical theorems"
      }
    ],
    "desc": {
      "zh": "若交易成本為零且產權界定清晰，資源最終配置將不受產權初始分配影響，市場談判可達成效率結果。由斯蒂格勒歸納命名。",
      "en": "With zero transaction costs and clear property rights, resources end up in the same hands whoever starts with the rights, because the parties can bargain to the efficient outcome. Stigler named it."
    }
  },
  {
    "id": 98,
    "word": {
      "zh": "眼鏡蛇效應",
      "en": "Cobra effect"
    },
    "realHint": {
      "zh": "經濟學",
      "en": "Economics"
    },
    "fakeHints": [
      {
        "zh": "動物學",
        "en": "Zoology"
      },
      {
        "zh": "軍事學",
        "en": "Military science"
      }
    ],
    "desc": {
      "zh": "經濟學家霍斯特·西伯特提出的反常激勵現象：針對問題推出的激勵政策反而令問題惡化。源自英屬印度德里政府懸賞捕殺眼鏡蛇，結果民眾為賺賞金大量私養眼鏡蛇，取消賞金後將蛇放生，令蛇患更嚴重。",
      "en": "A perverse incentive coined by economist Horst Siebert where a policy makes the problem worse. Named after colonial Delhi's bounty on dead cobras: locals bred snakes for the reward, then released them when the bounty ended."
    }
  },
  {
    "id": 99,
    "word": {
      "zh": "凱斯勒症候群",
      "en": "Kessler syndrome"
    },
    "realHint": {
      "zh": "航太",
      "en": "Aerospace"
    },
    "fakeHints": [
      {
        "zh": "醫療",
        "en": "Medicine"
      },
      {
        "zh": "心理學",
        "en": "Psychology"
      }
    ],
    "desc": {
      "zh": "1978年由NASA科學家凱斯勒等人提出的理論：當近地軌道太空垃圾密度過高，一次碰撞產生的碎片會引發連鎖撞擊反應，最終令整個地球軌道被碎片包圍而難以發射火箭或衛星。",
      "en": "Proposed by NASA scientist Donald Kessler in 1978: when space debris in low Earth orbit becomes dense enough, one collision triggers a cascading chain of impacts that could make orbit unusable for generations."
    }
  },
  {
    "id": 100,
    "word": {
      "zh": "希爾伯特旅館",
      "en": "Hilbert's hotel"
    },
    "realHint": {
      "zh": "高等數學",
      "en": "Advanced mathematics"
    },
    "fakeHints": [
      {
        "zh": "建築",
        "en": "Architecture"
      },
      {
        "zh": "電影",
        "en": "Cinema"
      }
    ],
    "desc": {
      "zh": "德國數學家希爾伯特提出的思想實驗：一間有無窮多間客房且已全部客滿的旅館，只需請每位房客搬到下一個房號，就能騰出房間接待新客人，用來展示「無窮集合」的反直覺特性。",
      "en": "David Hilbert's thought experiment showing how infinity defies intuition: a hotel with infinitely many full rooms can still fit new guests by moving every guest from room n to room n+1."
    }
  },
  {
    "id": 101,
    "word": {
      "zh": "波將金村",
      "en": "Potemkin village"
    },
    "realHint": {
      "zh": "政治學",
      "en": "Political science"
    },
    "fakeHints": [
      {
        "zh": "地理景點",
        "en": "Landmarks"
      },
      {
        "zh": "建築",
        "en": "Architecture"
      }
    ],
    "desc": {
      "zh": "源自1787年俄國大臣波將金為迎接女皇巡視，傳聞沿河搭建只有華麗彩繪外牆的假村莊。後世泛指專為掩飾糟糕現況而刻意營造的虛假繁榮表象或「面子工程」。",
      "en": "From a 1787 legend of Russian minister Grigory Potemkin erecting painted wooden village facades along the Dnieper for Empress Catherine II. Now means any deceptive facade built to hide a grim reality."
    }
  },
  {
    "id": 102,
    "word": {
      "zh": "死貓反彈",
      "en": "Dead cat bounce"
    },
    "realHint": {
      "zh": "金融投資",
      "en": "Investing"
    },
    "fakeHints": [
      {
        "zh": "動物學",
        "en": "Zoology"
      },
      {
        "zh": "物理學",
        "en": "Physics"
      }
    ],
    "desc": {
      "zh": "金融市場術語，指股票或資產價格暴跌後短暫出現的小幅回升，隨後又繼續下跌。比喻「即使是一隻死貓，從夠高的地方掉下來也會反彈一下」。",
      "en": "A financial term for a brief, small recovery in the price of a falling stock or asset before it drops again—from the dark Wall Street joke that even a dead cat bounces if dropped from high enough."
    }
  },
  {
    "id": 103,
    "word": {
      "zh": "橡皮鴨除錯法",
      "en": "Rubber duck debugging"
    },
    "realHint": {
      "zh": "電腦科學",
      "en": "Computer science"
    },
    "fakeHints": [
      {
        "zh": "心理諮商",
        "en": "Therapy"
      },
      {
        "zh": "工業設計",
        "en": "Industrial design"
      }
    ],
    "desc": {
      "zh": "源自《程式設計師修煉之道》的軟體工程除錯技巧：工程師在桌上放一隻橡皮鴨，逐行向它口頭解釋程式碼的運作邏輯，往往講到一半就能自己發現錯誤所在。",
      "en": "A software debugging method from The Pragmatic Programmer: a developer explains their code line by line out loud to a rubber duck, causing logic bugs to jump out mid-explanation."
    }
  }
];

export const DECK_SIZE = QUIZ_DECK.length;

export function getQuestionById(id: number | null): QuizEntry | null {
  if (id === null) return null;
  return QUIZ_DECK.find((q) => q.id === id) ?? null;
}
