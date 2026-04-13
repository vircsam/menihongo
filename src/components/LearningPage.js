import React from "react";
import CategoryFilter from "./CategoryFilter";
import AddWordForm from "./AddWordForm";

const GROUPS = [
  {
    title: "Personal Pronouns",
    items: [
      { jp: "わたし", romaji: "watashi", meaning: "I (formal/neutral)" },
      { jp: "わたくし", romaji: "watakushi", meaning: "I (very formal)" },
      { jp: "ぼく", romaji: "boku", meaning: "I (used by males, casual)" },
      { jp: "おれ", romaji: "ore", meaning: "I (very casual, masculine)" },
      { jp: "あなた", romaji: "anata", meaning: "you" },
      { jp: "きみ", romaji: "kimi", meaning: "you (casual)" },
      { jp: "かれ", romaji: "kare", meaning: "he / boyfriend" },
      { jp: "かのじょ", romaji: "kanojo", meaning: "she / girlfriend" },
    ],
  },
  {
    title: "Plural Forms",
    items: [
      { jp: "わたしたち", romaji: "watashitachi", meaning: "we" },
      {
        jp: "わたしたち",
        romaji: "watashitachi",
        meaning: "we (same, alt writing)",
      },
      { jp: "ぼくたち", romaji: "bokutachi", meaning: "we (male casual)" },
      { jp: "みなさん", romaji: "minasan", meaning: "everyone (polite)" },
      { jp: "みんな", romaji: "minna", meaning: "everyone (casual)" },
      { jp: "かれら", romaji: "karera", meaning: "they" },
    ],
  },
  {
    title: "Family (Your Own Family)",
    items: [
      { jp: "かぞく", romaji: "kazoku", meaning: "family" },
      { jp: "ちち", romaji: "chichi", meaning: "(my) father" },
      { jp: "はは", romaji: "haha", meaning: "(my) mother" },
      { jp: "あに", romaji: "ani", meaning: "(my) older brother" },
      { jp: "あね", romaji: "ane", meaning: "(my) older sister" },
      { jp: "おとうと", romaji: "otouto", meaning: "younger brother" },
      { jp: "いもうと", romaji: "imouto", meaning: "younger sister" },
    ],
  },
  {
    title: "Family (Polite / Others)",
    items: [
      { jp: "おとうさん", romaji: "otousan", meaning: "father" },
      { jp: "おかあさん", romaji: "okaasan", meaning: "mother" },
      { jp: "おにいさん", romaji: "oniisan", meaning: "older brother" },
      { jp: "おねえさん", romaji: "oneesan", meaning: "older sister" },
      { jp: "おとうとさん", romaji: "otoutosan", meaning: "younger brother" },
      { jp: "いもうとさん", romaji: "imoutosan", meaning: "younger sister" },
    ],
  },
  {
    title: "People in General",
    items: [
      { jp: "ひと", romaji: "hito", meaning: "person" },
      { jp: "ひとびと", romaji: "hitobito", meaning: "people" },
      { jp: "かた", romaji: "kata", meaning: "person (very polite)" },
      { jp: "みんな", romaji: "minna", meaning: "everyone" },
    ],
  },
  {
    title: "Roles & Occupations",
    items: [
      { jp: "せんせい", romaji: "sensei", meaning: "teacher" },
      { jp: "がくせい", romaji: "gakusei", meaning: "student" },
      { jp: "いしゃ", romaji: "isha", meaning: "doctor" },
      { jp: "かいしゃいん", romaji: "kaishain", meaning: "company employee" },
      { jp: "しゃいん", romaji: "shain", meaning: "employee" },
      { jp: "てんいん", romaji: "tenin", meaning: "shop staff" },
      { jp: "ぎんこういん", romaji: "ginkouin", meaning: "bank employee" },
      { jp: "かんごし", romaji: "kangoshi", meaning: "nurse" },
    ],
  },
  {
    title: "Relationships",
    items: [
      { jp: "ともだち", romaji: "tomodachi", meaning: "friend" },
      { jp: "こいびと", romaji: "koibito", meaning: "lover" },
      { jp: "おっと", romaji: "otto", meaning: "husband" },
      { jp: "つま", romaji: "tsuma", meaning: "wife" },
    ],
  },
  {
    title: "Age & Status",
    items: [
      { jp: "こども", romaji: "kodomo", meaning: "child" },
      { jp: "おとな", romaji: "otona", meaning: "adult" },
      { jp: "おとこのこ", romaji: "otokonoko", meaning: "boy" },
      { jp: "おんなのこ", romaji: "onnanoko", meaning: "girl" },
      { jp: "おとこ", romaji: "otoko", meaning: "man" },
      { jp: "おんな", romaji: "onna", meaning: "woman" },
    ],
  },
  {
    title: "Respect & Titles",
    items: [
      { jp: "\u301c\u3055\u3093", romaji: "-san", meaning: "Mr./Ms." },
      { jp: "\u301c\u3055\u307e", romaji: "-sama", meaning: "very polite" },
      { jp: "\u301c\u304f\u3093", romaji: "-kun", meaning: "for boys/juniors" },
      { jp: "\u301c\u3061\u3083\u3093", romaji: "-chan", meaning: "cute/familiar" },
      { jp: "\u305b\u3093\u3071\u3044", romaji: "senpai", meaning: "senior" },
      { jp: "\u3053\u3046\u306f\u3044", romaji: "kouhai", meaning: "junior" },
    ],
  },
];

const NUMBER_GROUPS = [
  {
    title: "Basic Numbers (0-10)",
    items: [
      { jp: "れい / ゼロ", romaji: "rei / zero", meaning: "zero" },
      { jp: "いち", romaji: "ichi", meaning: "one" },
      { jp: "に", romaji: "ni", meaning: "two" },
      { jp: "さん", romaji: "san", meaning: "three" },
      { jp: "よん / し", romaji: "yon / shi", meaning: "four" },
      { jp: "ご", romaji: "go", meaning: "five" },
      { jp: "ろく", romaji: "roku", meaning: "six" },
      { jp: "なな / しち", romaji: "nana / shichi", meaning: "seven" },
      { jp: "はち", romaji: "hachi", meaning: "eight" },
      { jp: "きゅう / く", romaji: "kyuu / ku", meaning: "nine" },
      { jp: "じゅう", romaji: "juu", meaning: "ten" },
    ],
  },
  {
    title: "Tens (10-100)",
    items: [
      { jp: "にじゅう", romaji: "nijuu", meaning: "twenty" },
      { jp: "さんじゅう", romaji: "sanjuu", meaning: "thirty" },
      { jp: "よんじゅう", romaji: "yonjuu", meaning: "forty" },
      { jp: "ごじゅう", romaji: "gojuu", meaning: "fifty" },
      { jp: "ろくじゅう", romaji: "rokujuu", meaning: "sixty" },
      { jp: "ななじゅう", romaji: "nanajuu", meaning: "seventy" },
      { jp: "はちじゅう", romaji: "hachijuu", meaning: "eighty" },
      { jp: "きゅうじゅう", romaji: "kyuujuu", meaning: "ninety" },
      { jp: "ひゃく", romaji: "hyaku", meaning: "one hundred" },
    ],
  },
  {
    title: "Hundreds & Thousands",
    items: [
      { jp: "にひゃく", romaji: "nihyaku", meaning: "200" },
      { jp: "さんびゃく", romaji: "sanbyaku", meaning: "300" },
      { jp: "よんひゃく", romaji: "yonhyaku", meaning: "400" },
      { jp: "ごひゃく", romaji: "gohyaku", meaning: "500" },
      { jp: "ろっぴゃく", romaji: "roppyaku", meaning: "600" },
      { jp: "ななひゃく", romaji: "nanahyaku", meaning: "700" },
      { jp: "はっぴゃく", romaji: "happyaku", meaning: "800" },
      { jp: "きゅうひゃく", romaji: "kyuuhyaku", meaning: "900" },
      { jp: "せん", romaji: "sen", meaning: "1000" },
      { jp: "にせん", romaji: "nisen", meaning: "2000" },
      { jp: "さんぜん", romaji: "sanzen", meaning: "3000" },
      { jp: "よんせん", romaji: "yonsen", meaning: "4000" },
      { jp: "はっせん", romaji: "hassen", meaning: "8000" },
      { jp: "いちまん", romaji: "ichiman", meaning: "10,000 (ten thousand)" },
    ],
  },
  {
    title: "General Counter (つ Counter)",
    items: [
      { jp: "ひとつ", romaji: "hitotsu", meaning: "one thing" },
      { jp: "ふたつ", romaji: "futatsu", meaning: "two things" },
      { jp: "みっつ", romaji: "mittsu", meaning: "three things" },
      { jp: "よっつ", romaji: "yottsu", meaning: "four things" },
      { jp: "いつつ", romaji: "itsutsu", meaning: "five things" },
      { jp: "むっつ", romaji: "muttsu", meaning: "six things" },
      { jp: "ななつ", romaji: "nanatsu", meaning: "seven things" },
      { jp: "やっつ", romaji: "yattsu", meaning: "eight things" },
      { jp: "ここのつ", romaji: "kokonotsu", meaning: "nine things" },
      { jp: "とお", romaji: "too", meaning: "ten things" },
    ],
  },
  {
    title: "Days of the Month",
    items: [
      { jp: "ついたち", romaji: "tsuitachi", meaning: "1st" },
      { jp: "ふつか", romaji: "futsuka", meaning: "2nd" },
      { jp: "みっか", romaji: "mikka", meaning: "3rd" },
      { jp: "よっか", romaji: "yokka", meaning: "4th" },
      { jp: "いつか", romaji: "itsuka", meaning: "5th" },
      { jp: "むいか", romaji: "muika", meaning: "6th" },
      { jp: "なのか", romaji: "nanoka", meaning: "7th" },
      { jp: "ようか", romaji: "youka", meaning: "8th" },
      { jp: "ここのか", romaji: "kokonoka", meaning: "9th" },
      { jp: "とおか", romaji: "tooka", meaning: "10th" },
      { jp: "じゅうよっか", romaji: "juuyokka", meaning: "14th" },
      { jp: "はつか", romaji: "hatsuka", meaning: "20th" },
    ],
  },
  {
    title: "Time Counters",
    items: [
      { jp: "〜時", romaji: "ji", meaning: "hour" },
      { jp: "いちじ", romaji: "ichiji", meaning: "1 o’clock" },
      { jp: "にじ", romaji: "niji", meaning: "2 o’clock" },
      { jp: "よじ", romaji: "yoji", meaning: "4 o’clock" },
      { jp: "しちじ", romaji: "shichiji", meaning: "7 o’clock" },
      { jp: "くじ", romaji: "kuji", meaning: "9 o’clock" },
      { jp: "〜分", romaji: "fun / pun", meaning: "minutes" },
      { jp: "いっぷん", romaji: "ippun", meaning: "1 min" },
      { jp: "さんぷん", romaji: "sanpun", meaning: "3 min" },
      { jp: "ろっぷん", romaji: "roppun", meaning: "6 min" },
      { jp: "じゅっぷん", romaji: "juppun", meaning: "10 min" },
    ],
  },
  {
    title: "Counters for Time/Order",
    items: [
      { jp: "〜にん", romaji: "nin", meaning: "people" },
      { jp: "ひとり", romaji: "hitori", meaning: "one person" },
      { jp: "ふたり", romaji: "futari", meaning: "two people" },
      { jp: "〜かい", romaji: "kai", meaning: "times / floors" },
      { jp: "いっかい", romaji: "ikkai", meaning: "once / 1st floor" },
      { jp: "にかい", romaji: "nikai", meaning: "twice / 2nd floor" },
      { jp: "〜さい", romaji: "sai", meaning: "age" },
      { jp: "いっさい", romaji: "issai", meaning: "1 year old" },
      { jp: "はっさい", romaji: "hassai", meaning: "8 years old" },
      { jp: "じゅっさい", romaji: "jussai", meaning: "10 years old" },
    ],
  },
  {
    title: "Common Counters (N5 Level)",
    items: [
      { jp: "〜ほん", romaji: "hon", meaning: "long objects" },
      { jp: "〜まい", romaji: "mai", meaning: "flat objects" },
      { jp: "〜だい", romaji: "dai", meaning: "machines" },
      { jp: "〜さつ", romaji: "satsu", meaning: "books" },
      { jp: "〜ひき", romaji: "hiki", meaning: "small animals" },
      { jp: "〜にん", romaji: "nin", meaning: "people" },
      { jp: "〜こ", romaji: "ko", meaning: "small items" },
    ],
  },
  {
    title: "Important N5 Number Words",
    items: [
      { jp: "なん", romaji: "nan", meaning: "what number" },
      { jp: "いくつ", romaji: "ikutsu", meaning: "how many" },
      { jp: "いくら", romaji: "ikura", meaning: "how much" },
    ],
  },
];

const TIME_GROUPS = [
  {
    title: "Basic Time Words",
    items: [
      { jp: "時", romaji: "ji", meaning: "hour, o'clock" },
      { jp: "分", romaji: "fun / pun", meaning: "minute" },
      { jp: "半", romaji: "han", meaning: "half" },
      { jp: "午前", romaji: "gozen", meaning: "AM (morning)" },
      { jp: "午後", romaji: "gogo", meaning: "PM (afternoon)" },
    ],
  },
  {
    title: "Asking Time",
    items: [
      { jp: "今", romaji: "ima", meaning: "now" },
      { jp: "何時", romaji: "nanji", meaning: "what time" },
      { jp: "何分", romaji: "nanpun", meaning: "what minute" },
    ],
  },
  {
    title: "Days of the Week",
    items: [
      { jp: "月曜日", romaji: "getsuyoubi", meaning: "Monday" },
      { jp: "火曜日", romaji: "kayoubi", meaning: "Tuesday" },
      { jp: "水曜日", romaji: "suiyoubi", meaning: "Wednesday" },
      { jp: "木曜日", romaji: "mokuyoubi", meaning: "Thursday" },
      { jp: "金曜日", romaji: "kinyoubi", meaning: "Friday" },
      { jp: "土曜日", romaji: "doyoubi", meaning: "Saturday" },
      { jp: "日曜日", romaji: "nichiyoubi", meaning: "Sunday" },
    ],
  },
  {
    title: "Days (Dates of Month) 1-10",
    items: [
      { jp: "一日", romaji: "tsuitachi", meaning: "1st" },
      { jp: "二日", romaji: "futsuka", meaning: "2nd" },
      { jp: "三日", romaji: "mikka", meaning: "3rd" },
      { jp: "四日", romaji: "yokka", meaning: "4th" },
      { jp: "五日", romaji: "itsuka", meaning: "5th" },
      { jp: "六日", romaji: "muika", meaning: "6th" },
      { jp: "七日", romaji: "nanoka", meaning: "7th" },
      { jp: "八日", romaji: "youka", meaning: "8th" },
      { jp: "九日", romaji: "kokonoka", meaning: "9th" },
      { jp: "十日", romaji: "tooka", meaning: "10th" },
    ],
  },
  {
    title: "Days (Dates of Month) 11-20",
    items: [
      { jp: "十一日", romaji: "juuichinichi", meaning: "11th" },
      { jp: "十二日", romaji: "juuninichi", meaning: "12th" },
      { jp: "十三日", romaji: "juusannichi", meaning: "13th" },
      { jp: "十四日", romaji: "juuyokka", meaning: "14th" },
      { jp: "十五日", romaji: "juugonichi", meaning: "15th" },
      { jp: "十六日", romaji: "juurokunichi", meaning: "16th" },
      { jp: "十七日", romaji: "juushichinichi", meaning: "17th" },
      { jp: "十八日", romaji: "juuhachinichi", meaning: "18th" },
      { jp: "十九日", romaji: "juukunichi", meaning: "19th" },
      { jp: "二十日", romaji: "hatsuka", meaning: "20th" },
    ],
  },
  {
    title: "Days (Dates of Month) 21-31",
    items: [
      { jp: "二十一日", romaji: "nijuuichinichi", meaning: "21st" },
      { jp: "二十二日", romaji: "nijuuninichi", meaning: "22nd" },
      { jp: "二十三日", romaji: "nijuusannichi", meaning: "23rd" },
      { jp: "二十四日", romaji: "nijuuyokka", meaning: "24th" },
      { jp: "二十五日", romaji: "nijuugonichi", meaning: "25th" },
      { jp: "二十六日", romaji: "nijuurokunichi", meaning: "26th" },
      { jp: "二十七日", romaji: "nijuushichinichi", meaning: "27th" },
      { jp: "二十八日", romaji: "nijuuhachinichi", meaning: "28th" },
      { jp: "二十九日", romaji: "nijuukunichi", meaning: "29th" },
      { jp: "三十日", romaji: "sanjuunichi", meaning: "30th" },
      { jp: "三十一日", romaji: "sanjuuichinichi", meaning: "31st" },
    ],
  },
  {
    title: "Months",
    items: [
      { jp: "一月", romaji: "ichigatsu", meaning: "January" },
      { jp: "二月", romaji: "nigatsu", meaning: "February" },
      { jp: "三月", romaji: "sangatsu", meaning: "March" },
      { jp: "四月", romaji: "shigatsu", meaning: "April" },
      { jp: "五月", romaji: "gogatsu", meaning: "May" },
      { jp: "六月", romaji: "rokugatsu", meaning: "June" },
      { jp: "七月", romaji: "shichigatsu", meaning: "July" },
      { jp: "八月", romaji: "hachigatsu", meaning: "August" },
      { jp: "九月", romaji: "kugatsu", meaning: "September" },
      { jp: "十月", romaji: "juugatsu", meaning: "October" },
      { jp: "十一月", romaji: "juuichigatsu", meaning: "November" },
      { jp: "十二月", romaji: "juunigatsu", meaning: "December" },
    ],
  },
  {
    title: "Relative Time Words",
    items: [
      { jp: "今日", romaji: "kyou", meaning: "today" },
      { jp: "明日", romaji: "ashita", meaning: "tomorrow" },
      { jp: "昨日", romaji: "kinou", meaning: "yesterday" },
      { jp: "今週", romaji: "konshuu", meaning: "this week" },
      { jp: "来週", romaji: "raishuu", meaning: "next week" },
      { jp: "先週", romaji: "senshuu", meaning: "last week" },
      { jp: "今月", romaji: "kongetsu", meaning: "this month" },
      { jp: "来月", romaji: "raigetsu", meaning: "next month" },
      { jp: "先月", romaji: "sengetsu", meaning: "last month" },
      { jp: "今年", romaji: "kotoshi", meaning: "this year" },
      { jp: "来年", romaji: "rainen", meaning: "next year" },
      { jp: "去年", romaji: "kyonen", meaning: "last year" },
    ],
  },
  {
    title: "Duration & Frequency",
    items: [
      { jp: "毎日", romaji: "mainichi", meaning: "every day" },
      { jp: "毎週", romaji: "maishuu", meaning: "every week" },
      { jp: "毎月", romaji: "maitsuki", meaning: "every month" },
      { jp: "朝", romaji: "asa", meaning: "morning" },
      { jp: "昼", romaji: "hiru", meaning: "noon/daytime" },
      { jp: "夜", romaji: "yoru", meaning: "night" },
      { jp: "晩", romaji: "ban", meaning: "evening" },
    ],
  },
];

const DAILY_LIFE_GROUPS = [
  {
    title: "Home (House & Rooms)",
    items: [
      { jp: "家", romaji: "ie", meaning: "house" },
      { jp: "部屋", romaji: "heya", meaning: "room" },
      { jp: "台所", romaji: "daidokoro", meaning: "kitchen" },
      { jp: "お風呂", romaji: "ofuro", meaning: "bath" },
      { jp: "トイレ", romaji: "toire", meaning: "toilet" },
      { jp: "玄関", romaji: "genkan", meaning: "entrance" },
      { jp: "庭", romaji: "niwa", meaning: "garden" },
    ],
  },
  {
    title: "Furniture & Household Items",
    items: [
      { jp: "椅子", romaji: "isu", meaning: "chair" },
      { jp: "机", romaji: "tsukue", meaning: "desk" },
      { jp: "テーブル", romaji: "teeburu", meaning: "table" },
      { jp: "ベッド", romaji: "beddo", meaning: "bed" },
      { jp: "冷蔵庫", romaji: "reizouko", meaning: "refrigerator" },
      { jp: "洗濯機", romaji: "sentakuki", meaning: "washing machine" },
      { jp: "テレビ", romaji: "terebi", meaning: "TV" },
      { jp: "エアコン", romaji: "eakon", meaning: "air conditioner" },
      { jp: "電気", romaji: "denki", meaning: "electricity/light" },
      { jp: "窓", romaji: "mado", meaning: "window" },
      { jp: "ドア", romaji: "doa", meaning: "door" },
      { jp: "カーテン", romaji: "kaaten", meaning: "curtain" },
    ],
  },
  {
    title: "Kitchen & Eating",
    items: [
      { jp: "ご飯", romaji: "gohan", meaning: "meal/rice" },
      { jp: "朝ご飯", romaji: "asagohan", meaning: "breakfast" },
      { jp: "昼ご飯", romaji: "hirugohan", meaning: "lunch" },
      { jp: "晩ご飯", romaji: "bangohan", meaning: "dinner" },
      { jp: "水", romaji: "mizu", meaning: "water" },
      { jp: "お茶", romaji: "ocha", meaning: "tea" },
      { jp: "皿", romaji: "sara", meaning: "plate" },
      { jp: "茶碗", romaji: "chawan", meaning: "rice bowl" },
      { jp: "コップ", romaji: "koppu", meaning: "cup/glass" },
      { jp: "箸", romaji: "hashi", meaning: "chopsticks" },
      { jp: "スプーン", romaji: "supuun", meaning: "spoon" },
      { jp: "フォーク", romaji: "fooku", meaning: "fork" },
    ],
  },
  {
    title: "Daily Activities (Verbs)",
    items: [
      { jp: "起きる", romaji: "okiru", meaning: "to wake up" },
      { jp: "寝る", romaji: "neru", meaning: "to sleep" },
      { jp: "食べる", romaji: "taberu", meaning: "to eat" },
      { jp: "飲む", romaji: "nomu", meaning: "to drink" },
      { jp: "作る", romaji: "tsukuru", meaning: "to make" },
      { jp: "買う", romaji: "kau", meaning: "to buy" },
      { jp: "行く", romaji: "iku", meaning: "to go" },
      { jp: "来る", romaji: "kuru", meaning: "to come" },
      { jp: "帰る", romaji: "kaeru", meaning: "to return home" },
    ],
  },
  {
    title: "Cleaning & Household Chores",
    items: [
      { jp: "掃除", romaji: "souji", meaning: "cleaning" },
      { jp: "洗濯", romaji: "sentaku", meaning: "laundry" },
      { jp: "洗う", romaji: "arau", meaning: "to wash" },
      { jp: "片付ける", romaji: "katazukeru", meaning: "to tidy up" },
    ],
  },
  {
    title: "Clothing (Daily Life)",
    items: [
      { jp: "服", romaji: "fuku", meaning: "clothes" },
      { jp: "シャツ", romaji: "shatsu", meaning: "shirt" },
      { jp: "ズボン", romaji: "zubon", meaning: "pants" },
      { jp: "靴", romaji: "kutsu", meaning: "shoes" },
      { jp: "帽子", romaji: "boushi", meaning: "hat" },
    ],
  },
  {
    title: "Bathroom & Personal Care",
    items: [
      { jp: "顔", romaji: "kao", meaning: "face" },
      { jp: "手", romaji: "te", meaning: "hand" },
      { jp: "歯", romaji: "ha", meaning: "tooth" },
      { jp: "歯ブラシ", romaji: "haburashi", meaning: "toothbrush" },
      { jp: "洗う", romaji: "arau", meaning: "to wash" },
      { jp: "入る", romaji: "hairu", meaning: "to enter (bath)" },
    ],
  },
  {
    title: "Daily Routine Words",
    items: [
      { jp: "毎日", romaji: "mainichi", meaning: "every day" },
      { jp: "いつも", romaji: "itsumo", meaning: "always" },
      { jp: "ときどき", romaji: "tokidoki", meaning: "sometimes" },
      { jp: "よく", romaji: "yoku", meaning: "often" },
      { jp: "あまり", romaji: "amari", meaning: "not much" },
      { jp: "全然", romaji: "zenzen", meaning: "not at all" },
    ],
  },
  {
    title: "Common Daily Expressions",
    items: [
      { jp: "いってきます", romaji: "ittekimasu", meaning: "I'm leaving (home)" },
      { jp: "いってらっしゃい", romaji: "itterasshai", meaning: "take care" },
      { jp: "ただいま", romaji: "tadaima", meaning: "I'm home" },
      { jp: "おかえり", romaji: "okaeri", meaning: "welcome back" },
      { jp: "おやすみ", romaji: "oyasumi", meaning: "good night" },
    ],
  },
];

const DAILY_LIFE_TIPS = [
  {
    label: "Ru-verbs",
    detail: "Many daily-life verbs are ru-verbs (る verbs) → easier to conjugate.",
  },
  {
    label: "Katakana",
    detail: "Katakana words are borrowed English (TV, table, etc.).",
  },
  {
    label: "Particles",
    detail: "Learn verbs with particles: ご飯を食べる / 水を飲む.",
  },
];

const TIME_TIPS = [
  {
    label: "Irregular dates",
    detail:
      "1st, 2nd, 3rd, 4th, 5th, 10th, 14th, 20th, 24th must be memorized.",
  },
  {
    label: "4 in dates",
    detail: "「よん」 is preferred over 「し」 for 4 in dates.",
  },
  {
    label: "7 in dates",
    detail: "「しち」 and 「なな」 both exist, but dates often use 「しち」.",
  },
];

const TIPS = [
  {
    label: "ou / oo",
    detail: "long 'o' (\u304a\u3068\u3046\u3055\u3093 = otoosan)",
  },
  {
    label: "ei",
    detail: "long 'e' (\u305b\u3093\u305b\u3044 = sensei)",
  },
  {
    label: "r",
    detail: "soft (between r/l/d sound)",
  },
];

export default function LearningPage({
  categories,
  filterCategories,
  selectedCategory,
  onCategoryChange,
  onAddWord,
}) {
  const showPeople =
    selectedCategory === "all" || selectedCategory === "people";
  const showNumbers =
    selectedCategory === "all" || selectedCategory === "numbers and counting";
  const showTime =
    selectedCategory === "all" || selectedCategory === "time and duration";
  const showDailyLife =
    selectedCategory === "all" || selectedCategory === "daily life and home";

  return (
    <section className="learning">
      <div className="learning-header">
        <h2>Learning Page</h2>
        <p className="muted">
          People & Pronouns, Numbers & Counting, Time & Duration, and Daily Life
          & Home grouped for fast review. This section is separate from the quiz
          filter so you can browse without changing your practice flow.
        </p>
        <CategoryFilter
          categories={filterCategories}
          value={selectedCategory}
          onChange={onCategoryChange}
        />
      </div>

      {showPeople ? (
        <div className="learning-card card">
          <h3>People & Pronouns</h3>
          <div className="learning-grid">
            {GROUPS.map((group) => (
              <div className="learning-section" key={group.title}>
                <h4>{group.title}</h4>
                <ul className="learning-list">
                  {group.items.map((item, index) => (
                    <li
                      className="learning-item"
                      key={`${group.title}-${index}`}
                    >
                      <span className="jp">{item.jp}</span>
                      <span className="romaji">{item.romaji}</span>
                      <span className="meaning">{item.meaning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {showNumbers ? (
        <div className="learning-card card">
          <h3>Numbers and Counting</h3>
          <div className="learning-grid">
            {NUMBER_GROUPS.map((group) => (
              <div className="learning-section" key={group.title}>
                <h4>{group.title}</h4>
                <ul className="learning-list">
                  {group.items.map((item, index) => (
                    <li
                      className="learning-item"
                      key={`${group.title}-${index}`}
                    >
                      <span className="jp">{item.jp}</span>
                      <span className="romaji">{item.romaji}</span>
                      <span className="meaning">{item.meaning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {showTime ? (
        <div className="learning-card card">
          <h3>Time and Duration</h3>
          <div className="learning-grid">
            {TIME_GROUPS.map((group) => (
              <div className="learning-section" key={group.title}>
                <h4>{group.title}</h4>
                <ul className="learning-list">
                  {group.items.map((item, index) => (
                    <li
                      className="learning-item"
                      key={`${group.title}-${index}`}
                    >
                      <span className="jp">{item.jp}</span>
                      <span className="romaji">{item.romaji}</span>
                      <span className="meaning">{item.meaning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {showTime ? (
        <div className="learning-card card">
          <h3>Time & Duration Tips (N5)</h3>
          <ul className="tips-list">
            {TIME_TIPS.map((tip) => (
              <li key={tip.label}>
                <span className="tip-label">{tip.label}</span>
                <span className="tip-detail">{tip.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {showDailyLife ? (
        <div className="learning-card card">
          <h3>Daily Life & Home</h3>
          <div className="learning-grid">
            {DAILY_LIFE_GROUPS.map((group) => (
              <div className="learning-section" key={group.title}>
                <h4>{group.title}</h4>
                <ul className="learning-list">
                  {group.items.map((item, index) => (
                    <li
                      className="learning-item"
                      key={`${group.title}-${index}`}
                    >
                      <span className="jp">{item.jp}</span>
                      <span className="romaji">{item.romaji}</span>
                      <span className="meaning">{item.meaning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {showDailyLife ? (
        <div className="learning-card card">
          <h3>Daily Life Tips (N5)</h3>
          <ul className="tips-list">
            {DAILY_LIFE_TIPS.map((tip) => (
              <li key={tip.label}>
                <span className="tip-label">{tip.label}</span>
                <span className="tip-detail">{tip.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="learning-card card">
        <h3>Quick Pronunciation Tips</h3>
        <ul className="tips-list">
          {TIPS.map((tip) => (
            <li key={tip.label}>
              <span className="tip-label">{tip.label}</span>
              <span className="tip-detail">{tip.detail}</span>
            </li>
          ))}
        </ul>
      </div>

      <AddWordForm categories={categories} onAddWord={onAddWord} />
    </section>
  );
}
