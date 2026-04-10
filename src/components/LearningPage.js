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

  return (
    <section className="learning">
      <div className="learning-header">
        <h2>Learning Page</h2>
        <p className="muted">
          People & Pronouns plus Numbers & Counting grouped for fast review.
          This section is separate from the quiz filter so you can browse
          without changing your practice flow.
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
