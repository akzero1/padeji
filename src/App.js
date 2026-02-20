import { useState, useRef, useEffect } from "react";

const CASES_DATA = [
  {
    id: "nominative",
    ru: "Именительный падеж",
    tr: "Yalın Hâl",
    emoji: "🏷️",
    color: "#E8C547",
    questions: ["Кто? — Kim?", "Что? — Ne?"],
    description:
      "Bu, Rusça'nın temel hâlidir. Cümlenin öznesi (yapan kişi/şey) her zaman bu hâldedir. Sözlüklerde kelimeler bu hâlde verilir. Türkçedeki yalın hâl gibi düşünebilirsiniz — hiçbir hâl eki almamış kelime.",
    trAnalogy:
      "Türkçe karşılığı: Yalın hâl (-siz ek). 'Öğrenci geldi' → öğrenci (yalın). Rusça: 'Студент пришёл' → студент (именительный). Sözlükte gördüğünüz kelime bu hâldedir.",
    endings: [
      {
        type: "Eril (erkek) tekil",
        ending: "— (ek yok)",
        examples: [
          "стол (masa)",
          "студент (öğrenci)",
          "день (gün)",
          "город (şehir)",
        ],
      },
      {
        type: "Dişil (kadın) tekil",
        ending: "-а / -я / -ь",
        examples: ["книга (kitap)", "неделя (hafta)", "мать (anne)"],
      },
      {
        type: "Nötr tekil",
        ending: "-о / -е",
        examples: ["окно (pencere)", "море (deniz)", "солнце (güneş)"],
      },
      {
        type: "Eril çoğul",
        ending: "-ы / -и",
        examples: [
          "столы (masalar)",
          "студенты (öğrenciler)",
          "города (şehirler)",
        ],
      },
      {
        type: "Dişil çoğul",
        ending: "-ы / -и",
        examples: ["книги (kitaplar)", "недели (haftalar)"],
      },
      {
        type: "Nötr çoğul",
        ending: "-а / -я",
        examples: ["окна (pencereler)", "моря (denizler)"],
      },
    ],
    usages: [
      {
        title: "1. Cümlenin Öznesi (kim yapıyor?)",
        examples: [
          {
            ru: "Студент читает.",
            tr: "Öğrenci okuyor.",
            highlight: "Студент",
          },
          {
            ru: "Мама готовит ужин.",
            tr: "Anne akşam yemeği hazırlıyor.",
            highlight: "Мама",
          },
          { ru: "Собака спит.", tr: "Köpek uyuyor.", highlight: "Собака" },
        ],
      },
      {
        title: "2. 'Это' (bu) ile tanımlama",
        examples: [
          {
            ru: "Это мой друг Иван.",
            tr: "Bu benim arkadaşım İvan.",
            highlight: "друг",
          },
          { ru: "Это Москва.", tr: "Bu Moskova.", highlight: "Москва" },
          {
            ru: "Это хорошая книга.",
            tr: "Bu iyi bir kitap.",
            highlight: "книга",
          },
        ],
      },
      {
        title: "3. Kimlik / Meslek belirtme (olmak)",
        examples: [
          { ru: "Я — студент.", tr: "Ben öğrenciyim.", highlight: "студент" },
          { ru: "Она — врач.", tr: "O doktordur.", highlight: "врач" },
          {
            ru: "Он — мой брат.",
            tr: "O benim kardeşimdir.",
            highlight: "брат",
          },
        ],
      },
    ],
    examples: [
      {
        ru: "Это студент.",
        tr: "Bu bir öğrenci.",
        highlight: "студент",
        note: "özne",
      },
      {
        ru: "Книга очень интересная.",
        tr: "Kitap çok ilginç.",
        highlight: "Книга",
        note: "özne",
      },
      { ru: "Мама дома.", tr: "Anne evde.", highlight: "Мама", note: "özne" },
      {
        ru: "Москва — красивый город.",
        tr: "Moskova güzel bir şehir.",
        highlight: "Москва",
        note: "özne",
      },
      {
        ru: "Кот спит на диване.",
        tr: "Kedi divanda uyuyor.",
        highlight: "Кот",
        note: "özne",
      },
      {
        ru: "Эти студенты умные.",
        tr: "Bu öğrenciler zeki.",
        highlight: "студенты",
        note: "çoğul özne",
      },
      {
        ru: "Погода сегодня хорошая.",
        tr: "Bugün hava güzel.",
        highlight: "Погода",
        note: "özne",
      },
      {
        ru: "Мой друг живёт в Анкаре.",
        tr: "Arkadaşım Ankara'da yaşıyor.",
        highlight: "друг",
        note: "özne",
      },
    ],
    commonPhrases: [
      { ru: "Кто это?", tr: "Bu kim?" },
      { ru: "Что это?", tr: "Bu ne?" },
      { ru: "Это мой друг.", tr: "Bu benim arkadaşım." },
      { ru: "Как вас зовут?", tr: "Adınız ne?" },
      { ru: "Я — учитель.", tr: "Ben öğretmenim." },
      { ru: "Вот моя семья.", tr: "İşte ailem." },
    ],
    tip: "💡 En kolay hâl! Sözlükte gördüğünüz kelime zaten bu hâldedir. Cümlenin öznesi (kim yapıyor?) sorusuna cevap veriyorsa, yalın hâlde demektir.",
    quiz: [
      {
        q: "'Кот' (kedi) kelimesinin yalın hâli nedir?",
        options: ["кота", "коту", "кот", "котом"],
        correct: 2,
      },
      {
        q: "'Книга' (kitap) kelimesi hangi soruya cevap verir?",
        options: ["Kime?", "Ne?", "Neyle?", "Nerede?"],
        correct: 1,
      },
      {
        q: "'Студенты пришли' cümlesinde 'студенты' hangi hâldedir?",
        options: ["İyelik", "Yalın", "Belirtme", "Araç"],
        correct: 1,
      },
      {
        q: "Hangi kelime yalın hâldedir?",
        options: ["книгу", "книге", "книга", "книгой"],
        correct: 2,
      },
    ],
  },
  {
    id: "genitive",
    ru: "Родительный падеж",
    tr: "İyelik / Ayrılma Hâli",
    emoji: "🔗",
    color: "#4ECDC4",
    questions: ["Кого? — Kimin? / Kimi?", "Чего? — Neyin? / Neyi?"],
    description:
      "En sık kullanılan hâllerden biri! Sahiplik (kimin?), yokluk (yok), miktar ve ayrılma ifadelerinde kullanılır. Türkçedeki '-ın/-in/-un/-ün' iyelik ekine ve 'yok' ifadesine benzer.",
    trAnalogy:
      "Türkçe '-ın/-in/-un/-ün' ekine benzer. 'Öğrencinin kitabı' = 'книга студента'. Ayrıca 'У меня нет + [iyelik hâli]' = 'Benim ... yok' yapısı çok sık kullanılır! Sayılardan sonra da bu hâl gelir.",
    endings: [
      {
        type: "Eril tekil",
        ending: "-а / -я",
        examples: ["студента (öğrencinin)", "дня (günün)", "города (şehrin)"],
      },
      {
        type: "Dişil tekil",
        ending: "-ы / -и",
        examples: [
          "книги (kitabın)",
          "недели (haftanın)",
          "России (Rusya'nın)",
        ],
      },
      {
        type: "Nötr tekil",
        ending: "-а / -я",
        examples: ["окна (pencerenin)", "моря (denizin)"],
      },
      {
        type: "Eril çoğul",
        ending: "-ов / -ей / — (sıfır)",
        examples: ["студентов", "учителей", "городов"],
      },
      {
        type: "Dişil çoğul",
        ending: "— (sıfır) / -ей",
        examples: ["книг", "недель", "матерей"],
      },
      {
        type: "Nötr çoğul",
        ending: "— (sıfır) / -ей",
        examples: ["окон", "морей"],
      },
    ],
    usages: [
      {
        title: "1. Sahiplik — Kimin? (-ın/-in eki gibi)",
        examples: [
          {
            ru: "Это книга студента.",
            tr: "Bu öğrencinin kitabı.",
            highlight: "студента",
          },
          {
            ru: "Имя мамы — Лена.",
            tr: "Annenin adı Lena.",
            highlight: "мамы",
          },
          {
            ru: "Столица России — Москва.",
            tr: "Rusya'nın başkenti Moskova.",
            highlight: "России",
          },
          {
            ru: "Телефон друга.",
            tr: "Arkadaşın telefonu.",
            highlight: "друга",
          },
        ],
      },
      {
        title: "2. Yokluk — нет + iyelik hâli (Türkçe 'yok')",
        examples: [
          {
            ru: "У меня нет времени.",
            tr: "Benim zamanım yok.",
            highlight: "времени",
          },
          {
            ru: "У него нет денег.",
            tr: "Onun parası yok.",
            highlight: "денег",
          },
          {
            ru: "Здесь нет молока.",
            tr: "Burada süt yok.",
            highlight: "молока",
          },
          { ru: "У меня нет машины.", tr: "Arabam yok.", highlight: "машины" },
          { ru: "Нет проблем!", tr: "Sorun yok!", highlight: "проблем" },
        ],
      },
      {
        title: "3. Sahip olma — У + iyelik + есть",
        examples: [
          {
            ru: "У меня есть кошка.",
            tr: "Benim kedim var.",
            highlight: "меня",
          },
          { ru: "У тебя есть время?", tr: "Vaktin var mı?", highlight: "тебя" },
          {
            ru: "У нас есть вопрос.",
            tr: "Bizim sorimuz var.",
            highlight: "нас",
          },
          {
            ru: "У него есть машина.",
            tr: "Onun arabası var.",
            highlight: "него",
          },
        ],
      },
      {
        title: "4. Miktar / Sayılar",
        examples: [
          { ru: "Стакан воды.", tr: "Bir bardak su.", highlight: "воды" },
          { ru: "Килограмм яблок.", tr: "Bir kilo elma.", highlight: "яблок" },
          { ru: "Много людей.", tr: "Çok insan.", highlight: "людей" },
          { ru: "Пять студентов.", tr: "Beş öğrenci.", highlight: "студентов" },
          { ru: "Два часа.", tr: "İki saat.", highlight: "часа" },
        ],
      },
      {
        title: "5. Edatlarla: без, из, до, после, для, от, у...",
        examples: [
          { ru: "Без молока.", tr: "Sütsüz.", highlight: "молока" },
          { ru: "Из Москвы.", tr: "Moskova'dan.", highlight: "Москвы" },
          { ru: "После работы.", tr: "İşten sonra.", highlight: "работы" },
          { ru: "До встречи!", tr: "Görüşmek üzere!", highlight: "встречи" },
          { ru: "Для тебя.", tr: "Senin için.", highlight: "тебя" },
        ],
      },
    ],
    examples: [
      {
        ru: "Это книга студента.",
        tr: "Bu öğrencinin kitabı.",
        highlight: "студента",
        note: "sahiplik",
      },
      {
        ru: "У меня нет времени.",
        tr: "Zamanım yok.",
        highlight: "времени",
        note: "yokluk",
      },
      {
        ru: "Стакан воды.",
        tr: "Bir bardak su.",
        highlight: "воды",
        note: "miktar",
      },
      {
        ru: "Нет проблем!",
        tr: "Sorun yok!",
        highlight: "проблем",
        note: "yokluk",
      },
      {
        ru: "Это далеко от центра.",
        tr: "Bu merkezden uzak.",
        highlight: "центра",
        note: "ayrılma",
      },
      {
        ru: "Пять минут назад.",
        tr: "Beş dakika önce.",
        highlight: "минут",
        note: "sayı",
      },
      {
        ru: "Без тебя скучно.",
        tr: "Sensiz can sıkıcı.",
        highlight: "тебя",
        note: "edat",
      },
      {
        ru: "После работы устал.",
        tr: "İşten sonra yoruldum.",
        highlight: "работы",
        note: "edat",
      },
    ],
    commonPhrases: [
      { ru: "У меня нет...", tr: "Benim ... yok" },
      { ru: "У вас есть...?", tr: "Sizin ... var mı?" },
      { ru: "Много/мало + ...", tr: "Çok/az ..." },
      { ru: "Без + ...", tr: "...siz / ...suz (olmadan)" },
      { ru: "После + ...", tr: "... sonra" },
      { ru: "До + ...", tr: "... önce / ... kadar" },
      { ru: "Из + ...", tr: "...'den / ...'dan" },
      { ru: "Для + ...", tr: "... için" },
    ],
    tip: "💡 SAYILAR: 2, 3, 4 → tekil iyelik hâli (два студента), 5-20 → çoğul iyelik (пять студентов). 'У меня нет + iyelik' = 'Bende ... yok'. En çok kullanılan hâllerden biri!",
    quiz: [
      {
        q: "'Книга' (kitap) kelimesinin iyelik hâli nedir?",
        options: ["книге", "книги", "книгу", "книгой"],
        correct: 1,
      },
      {
        q: "'У меня нет ___' — 'время' hangi biçimi alır?",
        options: ["время", "времени", "временем", "времён"],
        correct: 1,
      },
      {
        q: "'Пять ___' (Beş ...) — 'студент' hangi biçimi alır?",
        options: ["студент", "студенту", "студентов", "студентом"],
        correct: 2,
      },
      {
        q: "Hangi edattan sonra iyelik hâli gelir?",
        options: ["в (içinde)", "на (üstünde)", "без (olmadan)", "с (ile)"],
        correct: 2,
      },
    ],
  },
  {
    id: "dative",
    ru: "Дательный падеж",
    tr: "Yönelme Hâli",
    emoji: "➡️",
    color: "#A78BFA",
    questions: ["Кому? — Kime?", "Чему? — Neye?"],
    description:
      "Bir şeyin yöneldiği kişi veya nesneyi gösterir. Türkçedeki '-a/-e' yönelme ekine birebir karşılık gelir. Ayrıca yaş, duygular ve zorunluluk ifadelerinde de kullanılır.",
    trAnalogy:
      "Türkçe '-a/-e' ekine çok benzer! 'Anneye veriyorum' → 'Я даю маме'. 'Мне нравится' = 'Hoşuma gidiyor' (kelimesi kelimesine: Bana hoşuma gidiyor). Yaş sorma: 'Сколько тебе лет?' = Kaç yaşındasın?",
    endings: [
      {
        type: "Eril tekil",
        ending: "-у / -ю",
        examples: [
          "студенту (öğrenciye)",
          "учителю (öğretmene)",
          "другу (arkadaşa)",
        ],
      },
      {
        type: "Dişil tekil",
        ending: "-е / -и",
        examples: ["книге (kitaba)", "маме (anneye)", "России (Rusya'ya)"],
      },
      {
        type: "Nötr tekil",
        ending: "-у / -ю",
        examples: ["окну (pencereye)", "морю (denize)"],
      },
      {
        type: "Eril çoğul",
        ending: "-ам / -ям",
        examples: ["студентам (öğrencilere)", "учителям (öğretmenlere)"],
      },
      {
        type: "Dişil çoğul",
        ending: "-ам / -ям",
        examples: ["книгам (kitaplara)", "мамам (annelere)"],
      },
      {
        type: "Nötr çoğul",
        ending: "-ам / -ям",
        examples: ["окнам (pencerelere)", "морям (denizlere)"],
      },
    ],
    usages: [
      {
        title: "1. Verme / Söyleme (kime?)",
        examples: [
          {
            ru: "Я дал книгу студенту.",
            tr: "Öğrenciye kitap verdim.",
            highlight: "студенту",
          },
          { ru: "Позвони маме!", tr: "Anneye telefon et!", highlight: "маме" },
          { ru: "Напиши другу.", tr: "Arkadaşına yaz.", highlight: "другу" },
          {
            ru: "Скажи мне правду.",
            tr: "Bana gerçeği söyle.",
            highlight: "мне",
          },
          {
            ru: "Отправь письмо учителю.",
            tr: "Öğretmene mektup gönder.",
            highlight: "учителю",
          },
        ],
      },
      {
        title: "2. Yaş ifadesi — ... лет + dativ zamir",
        examples: [
          {
            ru: "Мне двадцать лет.",
            tr: "Ben yirmi yaşındayım.",
            highlight: "Мне",
          },
          { ru: "Ему тридцать лет.", tr: "O otuz yaşında.", highlight: "Ему" },
          { ru: "Сколько тебе лет?", tr: "Kaç yaşındasın?", highlight: "тебе" },
          { ru: "Ей пятьдесят лет.", tr: "O elli yaşında.", highlight: "Ей" },
        ],
      },
      {
        title: "3. Duygular / Beğeni — нравиться",
        examples: [
          {
            ru: "Мне нравится Москва.",
            tr: "Moskova'yı seviyorum.",
            highlight: "Мне",
          },
          {
            ru: "Тебе нравится музыка?",
            tr: "Müzikten hoşlanıyor musun?",
            highlight: "Тебе",
          },
          {
            ru: "Ей нравится читать.",
            tr: "O okumaktan hoşlanıyor.",
            highlight: "Ей",
          },
          {
            ru: "Нам нравится Турция.",
            tr: "Türkiye'yi seviyoruz.",
            highlight: "Нам",
          },
        ],
      },
      {
        title: "4. Zorunluluk — нужно / надо",
        examples: [
          { ru: "Мне нужно идти.", tr: "Gitmem gerekiyor.", highlight: "Мне" },
          {
            ru: "Тебе надо учиться.",
            tr: "Çalışman gerekiyor.",
            highlight: "Тебе",
          },
          {
            ru: "Нам нужна помощь.",
            tr: "Yardıma ihtiyacımız var.",
            highlight: "Нам",
          },
          {
            ru: "Ему нужен врач.",
            tr: "Doktora ihtiyacı var.",
            highlight: "Ему",
          },
        ],
      },
      {
        title: "5. Edatlarla: к, по",
        examples: [
          {
            ru: "Иду к другу.",
            tr: "Arkadaşıma gidiyorum.",
            highlight: "другу",
          },
          {
            ru: "Еду к маме.",
            tr: "Annemin yanına gidiyorum.",
            highlight: "маме",
          },
          { ru: "По дороге.", tr: "Yol boyunca.", highlight: "дороге" },
        ],
      },
    ],
    examples: [
      {
        ru: "Я дал книгу студенту.",
        tr: "Öğrenciye kitap verdim.",
        highlight: "студенту",
        note: "verme",
      },
      {
        ru: "Позвони маме.",
        tr: "Anneye telefon et.",
        highlight: "маме",
        note: "yönelme",
      },
      {
        ru: "Мне нравится Москва.",
        tr: "Moskova'yı seviyorum.",
        highlight: "Мне",
        note: "duygu",
      },
      {
        ru: "Сколько лет тебе?",
        tr: "Kaç yaşındasın?",
        highlight: "тебе",
        note: "yaş",
      },
      {
        ru: "Это подарок другу.",
        tr: "Bu arkadaşa hediye.",
        highlight: "другу",
        note: "için",
      },
      {
        ru: "Помоги мне!",
        tr: "Bana yardım et!",
        highlight: "мне",
        note: "yardım",
      },
      {
        ru: "Рад тебе!",
        tr: "Seni görmek güzel!",
        highlight: "тебе",
        note: "duygu",
      },
      {
        ru: "Иду к другу.",
        tr: "Arkadaşıma gidiyorum.",
        highlight: "другу",
        note: "к edatı",
      },
    ],
    commonPhrases: [
      { ru: "Мне нравится...", tr: "... hoşuma gidiyor / seviyorum" },
      { ru: "Мне нужно...", tr: "... gerekiyor" },
      { ru: "Сколько тебе лет?", tr: "Kaç yaşındasın?" },
      { ru: "Дай мне...", tr: "Bana ver..." },
      { ru: "Позвони мне.", tr: "Beni ara." },
      { ru: "к + ...", tr: "...-a doğru / ...-nın yanına" },
      { ru: "Скажи мне...", tr: "Bana söyle..." },
    ],
    tip: "💡 'Мне нравится' = 'Ben seviyorum' ama kelimesi kelimesine 'Bana hoşuma gidiyor'. Нравится fiili Türkçedeki 'hoşuma gitmek' gibi çalışır. Yaş için: 'Мне 25 лет' = Ben 25 yaşındayım.",
    quiz: [
      {
        q: "'Мама' (anne) kelimesinin yönelme hâli nedir?",
        options: ["маму", "мамой", "маме", "мамы"],
        correct: 2,
      },
      {
        q: "'Я звоню ___' — 'друг' hangi biçimi alır?",
        options: ["другу", "друга", "друг", "другом"],
        correct: 0,
      },
      {
        q: "'Мне ___ лет' yapısı ne anlatır?",
        options: ["Nerede olduğumu", "Yaşımı", "Mesleğimi", "Evimi"],
        correct: 1,
      },
      {
        q: "'Мне нравится музыка' cümlesinde 'мне' kimi ifade eder?",
        options: ["Ona", "Sana", "Bana", "Onlara"],
        correct: 2,
      },
    ],
  },
  {
    id: "accusative",
    ru: "Винительный падеж",
    tr: "Belirtme Hâli",
    emoji: "🎯",
    color: "#F97316",
    questions: ["Кого? — Kimi?", "Что? — Neyi?"],
    description:
      "Eylemin doğrudan hedefi olan nesneyi gösterir. Türkçedeki '-ı/-i/-u/-ü' belirtme ekine karşılık gelir. ÖNEMLİ: Canlı varlıklar (insanlar, hayvanlar) ile cansız nesneler FARKLI ekler alır!",
    trAnalogy:
      "Türkçe '-ı/-i/-u/-ü' belirtme ekine benzer. 'Kitabı görüyorum' = 'Я вижу книгу'. Ancak dikkat: canlı varlıklar (insan/hayvan) için eril isimler genitif gibi değişir! Cansız eril isimler değişmez.",
    endings: [
      {
        type: "Eril CANLI tekil",
        ending: "-а / -я (genitif gibi!)",
        examples: [
          "вижу студента (öğrenciyi görüyorum)",
          "люблю брата (kardeşimi seviyorum)",
          "вижу кота (kediyi görüyorum)",
        ],
      },
      {
        type: "Eril CANSIZ tekil",
        ending: "— (değişmez!)",
        examples: [
          "вижу стол (masayı görüyorum)",
          "читаю журнал (dergi okuyorum)",
          "хочу чай (çay istiyorum)",
        ],
      },
      {
        type: "Dişil tekil",
        ending: "-у / -ю",
        examples: [
          "книгу (kitabı)",
          "маму (anneyi)",
          "неделю (haftayı)",
          "Москву (Moskova'yı)",
        ],
      },
      {
        type: "Nötr tekil",
        ending: "— (değişmez)",
        examples: ["вижу окно (pencereyi görüyorum)", "море (denizi)"],
      },
      {
        type: "CANLI çoğul",
        ending: "genitif çoğul gibi",
        examples: [
          "вижу студентов (öğrencileri görüyorum)",
          "люблю кошек (kedileri seviyorum)",
        ],
      },
      {
        type: "CANSIZ çoğul",
        ending: "nominatif çoğul gibi",
        examples: [
          "вижу столы (masaları görüyorum)",
          "читаю книги (kitapları okuyorum)",
        ],
      },
    ],
    usages: [
      {
        title: "1. Doğrudan Nesne (neyi? kimi?)",
        examples: [
          {
            ru: "Я вижу студента.",
            tr: "Öğrenciyi görüyorum.",
            highlight: "студента",
          },
          { ru: "Я читаю книгу.", tr: "Kitabı okuyorum.", highlight: "книгу" },
          { ru: "Я люблю маму.", tr: "Annemi seviyorum.", highlight: "маму" },
          { ru: "Он смотрит фильм.", tr: "Film izliyor.", highlight: "фильм" },
          {
            ru: "Мы слушаем музыку.",
            tr: "Müzik dinliyoruz.",
            highlight: "музыку",
          },
          { ru: "Я хочу кофе.", tr: "Kahve istiyorum.", highlight: "кофе" },
        ],
      },
      {
        title: "2. Hareket yönü — в/на + belirtme (nereye?)",
        examples: [
          {
            ru: "Я еду в Москву.",
            tr: "Moskova'ya gidiyorum.",
            highlight: "Москву",
          },
          { ru: "Иду на работу.", tr: "İşe gidiyorum.", highlight: "работу" },
          {
            ru: "Поедем в Стамбул!",
            tr: "İstanbul'a gidelim!",
            highlight: "Стамбул",
          },
          { ru: "Еду на море.", tr: "Denize gidiyorum.", highlight: "море" },
        ],
      },
      {
        title: "3. Zaman ifadeleri — в + gün/hafta",
        examples: [
          {
            ru: "В среду я работаю.",
            tr: "Çarşamba günü çalışıyorum.",
            highlight: "среду",
          },
          {
            ru: "В пятницу вечером.",
            tr: "Cuma akşamı.",
            highlight: "пятницу",
          },
          { ru: "Каждый день.", tr: "Her gün.", highlight: "день" },
          { ru: "В прошлый раз.", tr: "Geçen sefer.", highlight: "раз" },
        ],
      },
    ],
    examples: [
      {
        ru: "Я вижу студента.",
        tr: "Öğrenciyi görüyorum.",
        highlight: "студента",
        note: "canlı eril",
      },
      {
        ru: "Я читаю книгу.",
        tr: "Kitabı okuyorum.",
        highlight: "книгу",
        note: "dişil",
      },
      {
        ru: "Я люблю маму.",
        tr: "Annemi seviyorum.",
        highlight: "маму",
        note: "dişil canlı",
      },
      {
        ru: "Он смотрит фильм.",
        tr: "Film izliyor.",
        highlight: "фильм",
        note: "eril cansız",
      },
      {
        ru: "Я еду в Москву.",
        tr: "Moskova'ya gidiyorum.",
        highlight: "Москву",
        note: "yön",
      },
      {
        ru: "Я хочу чай.",
        tr: "Çay istiyorum.",
        highlight: "чай",
        note: "eril cansız",
      },
      {
        ru: "Она любит кошку.",
        tr: "Kediyi seviyor.",
        highlight: "кошку",
        note: "dişil canlı",
      },
      {
        ru: "Мы слушаем музыку.",
        tr: "Müzik dinliyoruz.",
        highlight: "музыку",
        note: "dişil",
      },
    ],
    commonPhrases: [
      { ru: "Я хочу...", tr: "... istiyorum" },
      { ru: "Я люблю...", tr: "... seviyorum" },
      { ru: "Я вижу...", tr: "... görüyorum" },
      { ru: "Я читаю...", tr: "... okuyorum" },
      { ru: "Еду в + ...", tr: "...-a/-e gidiyorum" },
      { ru: "Иду на + ...", tr: "...-a/-e gidiyorum" },
      { ru: "Я понимаю...", tr: "... anlıyorum" },
    ],
    tip: "💡 ALTIN KURAL: Canlı varlıklar (insan, hayvan) → eril isimler -а ekini alır. Cansız eril isimler değişmez! Dişil isimler her zaman -у/-ю alır. Kafanız karışırsa: 'Bu canlı mı?' → evet: -а ekler; hayır: değişmez.",
    quiz: [
      {
        q: "'Книга' (kitap) kelimesinin belirtme hâli nedir?",
        options: ["книги", "книге", "книгу", "книгой"],
        correct: 2,
      },
      {
        q: "'Я вижу ___' — 'кот' (kedi, canlı) hangi biçimi alır?",
        options: ["кот", "коту", "кота", "котом"],
        correct: 2,
      },
      {
        q: "'Я еду в ___' — 'Москва' hangi biçimi alır?",
        options: ["Москва", "Москвы", "Москве", "Москву"],
        correct: 3,
      },
      {
        q: "Cansız eril isimler belirtme hâlinde ne olur?",
        options: [
          "Değişmez",
          "-а ekini alır",
          "-у ekini alır",
          "-е ekini alır",
        ],
        correct: 0,
      },
    ],
  },
  {
    id: "instrumental",
    ru: "Творительный падеж",
    tr: "Araç / Birliktelik Hâli",
    emoji: "🛠️",
    color: "#34D399",
    questions: ["Кем? — Kimle? / Kim olarak?", "Чем? — Neyle? / Ne olarak?"],
    description:
      "Araç (neyle?), birliktelik (kimle?) ve meslek/kimlik (ne olarak?) ifadelerinde kullanılır. Türkçedeki '-la/-le' ekine benzer, ayrıca 'olmak' fiiliyle meslek ve kimlik belirtir.",
    trAnalogy:
      "Türkçe '-la/-le' ekine benzer. 'Kalemle yazıyorum' = 'Я пишу ручкой'. 'Arkadaşımla gidiyorum' = 'Я иду с другом'. Meslek için: 'Doktor oldu' = 'Он стал врачом'. Zamanlar: утром (sabah), зимой (kışın).",
    endings: [
      {
        type: "Eril / Nötr tekil",
        ending: "-ом / -ем",
        examples: [
          "студентом (öğrenci olarak)",
          "учителем (öğretmen)",
          "карандашом (kalemle)",
          "морем (denizle)",
        ],
      },
      {
        type: "Dişil tekil -а/-я",
        ending: "-ой / -ей",
        examples: [
          "ручкой (kalemle)",
          "неделей (hafta olarak)",
          "мамой (anne olarak)",
        ],
      },
      {
        type: "Dişil tekil -ь",
        ending: "-ью",
        examples: ["матерью (anne olarak)", "дочерью (kız çocuğu olarak)"],
      },
      {
        type: "Çoğul (tüm cinsler)",
        ending: "-ами / -ями",
        examples: [
          "студентами (öğrencilerle)",
          "книгами (kitaplarla)",
          "учителями",
        ],
      },
    ],
    usages: [
      {
        title: "1. Araç (neyle? kullanarak)",
        examples: [
          {
            ru: "Я пишу ручкой.",
            tr: "Kalemle yazıyorum.",
            highlight: "ручкой",
          },
          {
            ru: "Мы едем автобусом.",
            tr: "Otobüsle gidiyoruz.",
            highlight: "автобусом",
          },
          {
            ru: "Режу хлеб ножом.",
            tr: "Ekmeği bıçakla kesiyorum.",
            highlight: "ножом",
          },
          { ru: "Плачу картой.", tr: "Kartla ödüyorum.", highlight: "картой" },
        ],
      },
      {
        title: "2. Birliktelik — с + araç hâli (kimle?)",
        examples: [
          {
            ru: "Я иду с другом.",
            tr: "Arkadaşımla gidiyorum.",
            highlight: "другом",
          },
          { ru: "Чай с молоком.", tr: "Sütlü çay.", highlight: "молоком" },
          { ru: "Пицца с сыром.", tr: "Peynirli pizza.", highlight: "сыром" },
          {
            ru: "Я живу с семьёй.",
            tr: "Ailemle yaşıyorum.",
            highlight: "семьёй",
          },
          { ru: "Хлеб с маслом.", tr: "Tereyağlı ekmek.", highlight: "маслом" },
        ],
      },
      {
        title: "3. Meslek / Kimlik — быть/стать + araç hâli",
        examples: [
          { ru: "Он стал врачом.", tr: "O doktor oldu.", highlight: "врачом" },
          {
            ru: "Она работает учителем.",
            tr: "O öğretmen olarak çalışıyor.",
            highlight: "учителем",
          },
          {
            ru: "Хочу быть инженером.",
            tr: "Mühendis olmak istiyorum.",
            highlight: "инженером",
          },
          {
            ru: "Он является студентом.",
            tr: "O öğrencidir.",
            highlight: "студентом",
          },
        ],
      },
      {
        title: "4. Zaman — günün bölümleri ve mevsimler",
        examples: [
          {
            ru: "Утром я занимаюсь спортом.",
            tr: "Sabah spor yapıyorum.",
            highlight: "Утром",
          },
          {
            ru: "Вечером смотрю TV.",
            tr: "Akşam TV izliyorum.",
            highlight: "Вечером",
          },
          { ru: "Зимой холодно.", tr: "Kışın soğuk olur.", highlight: "Зимой" },
          {
            ru: "Летом едем на море.",
            tr: "Yazın denize gidiyoruz.",
            highlight: "Летом",
          },
          {
            ru: "Весной красиво.",
            tr: "Baharda güzel oluyor.",
            highlight: "Весной",
          },
          {
            ru: "Осенью идут дожди.",
            tr: "Sonbaharda yağmur yağar.",
            highlight: "Осенью",
          },
        ],
      },
      {
        title: "5. Diğer edatlarla — перед, за, под, над, между",
        examples: [
          { ru: "Перед работой.", tr: "İşten önce.", highlight: "работой" },
          { ru: "Под столом.", tr: "Masanın altında.", highlight: "столом" },
          { ru: "За домом.", tr: "Evin arkasında.", highlight: "домом" },
          { ru: "Над городом.", tr: "Şehrin üstünde.", highlight: "городом" },
        ],
      },
    ],
    examples: [
      {
        ru: "Я пишу ручкой.",
        tr: "Kalemle yazıyorum.",
        highlight: "ручкой",
        note: "araç",
      },
      {
        ru: "Я иду с другом.",
        tr: "Arkadaşımla gidiyorum.",
        highlight: "другом",
        note: "birliktelik",
      },
      {
        ru: "Он стал врачом.",
        tr: "O doktor oldu.",
        highlight: "врачом",
        note: "meslek",
      },
      {
        ru: "Чай с молоком.",
        tr: "Sütlü çay.",
        highlight: "молоком",
        note: "с edatı",
      },
      {
        ru: "Утром я занимаюсь спортом.",
        tr: "Sabahları spor yapıyorum.",
        highlight: "Утром",
        note: "zaman",
      },
      {
        ru: "Летом мы едем на море.",
        tr: "Yazın denize gidiyoruz.",
        highlight: "Летом",
        note: "mevsim",
      },
      {
        ru: "Я горжусь тобой.",
        tr: "Seninle gurur duyuyorum.",
        highlight: "тобой",
        note: "duygu",
      },
      {
        ru: "Перед работой пью кофе.",
        tr: "İşten önce kahve içiyorum.",
        highlight: "работой",
        note: "edat",
      },
    ],
    commonPhrases: [
      { ru: "с + ...", tr: "...-la / ...-le (birlikte)" },
      { ru: "перед + ...", tr: "...-dan önce / önünde" },
      { ru: "за + ...", tr: "...-nın arkasında / için" },
      { ru: "под + ...", tr: "...-nın altında" },
      { ru: "над + ...", tr: "...-nın üstünde" },
      { ru: "между + ...", tr: "...-nın arasında" },
      { ru: "Я горжусь + ...", tr: "... ile gurur duyuyorum" },
    ],
    tip: "💡 MEVSİM & ZAMAN: утром (sabah), днём (öğle), вечером (akşam), ночью (gece) — hepsi araç hâlinde! Mevsimler de: зимой (kışın), весной (baharda), летом (yazın), осенью (sonbaharda). Çok yaygın!",
    quiz: [
      {
        q: "'Ручка' (kalem) kelimesinin araç hâli nedir?",
        options: ["ручке", "ручки", "ручку", "ручкой"],
        correct: 3,
      },
      {
        q: "'Он работает ___' — 'учитель' hangi biçimi alır?",
        options: ["учителя", "учителем", "учителю", "учитель"],
        correct: 1,
      },
      {
        q: "'Зимой' kelimesi ne anlama gelir?",
        options: ["Sonbaharda", "Baharda", "Yazın", "Kışın"],
        correct: 3,
      },
      {
        q: "'Я иду с ___' — 'друг' hangi biçimi alır?",
        options: ["другу", "друга", "другом", "друге"],
        correct: 2,
      },
    ],
  },
  {
    id: "prepositional",
    ru: "Предложный падеж",
    tr: "Edat Hâli / Bulunma Hâli",
    emoji: "📍",
    color: "#F472B6",
    questions: [
      "О ком? — Kim hakkında?",
      "О чём? — Ne hakkında?",
      "Где? — Nerede?",
    ],
    description:
      "Her zaman bir edatla kullanılır — tek başına ASLA kullanılmaz! Konum (nerede?), konu (hakkında) ve düşünme ifadelerinde geçer. 'Предложный' adı 'edat' (предлог) kelimesinden gelir.",
    trAnalogy:
      "Türkçe '-da/-de/-ta/-te' bulunma ekine benzer. 'Evde' = 'в доме', 'Masada' = 'на столе'. 'Hakkında' anlamında 'о/об' edatıyla: 'Seni düşünüyorum' = 'Я думаю о тебе'. Her zaman edat gerekir!",
    endings: [
      {
        type: "Eril tekil (çoğunlukla)",
        ending: "-е",
        examples: [
          "в столе (masada)",
          "о брате (kardeş hakkında)",
          "в городе (şehirde)",
        ],
      },
      {
        type: "Eril -ий / -ей sonucu",
        ending: "-ии",
        examples: [
          "в санатории (sanatoryumda)",
          "в музее (müzede)",
          "в планетарии",
        ],
      },
      {
        type: "Dişil tekil -а/-я",
        ending: "-е",
        examples: [
          "в книге (kitapta)",
          "о маме (anne hakkında)",
          "в школе (okulda)",
        ],
      },
      {
        type: "Dişil tekil -ия/-ья",
        ending: "-ии",
        examples: ["о России (Rusya hakkında)", "в Турции (Türkiye'de)"],
      },
      {
        type: "Nötr tekil",
        ending: "-е",
        examples: ["в море (denizde)", "в окне (pencerede)"],
      },
      {
        type: "Çoğul (tüm cinsler)",
        ending: "-ах / -ях",
        examples: [
          "в городах (şehirlerde)",
          "о книгах (kitaplar hakkında)",
          "в странах (ülkelerde)",
        ],
      },
    ],
    usages: [
      {
        title: "1. Konum — 'в' (içinde) + edat hâli",
        examples: [
          {
            ru: "Я живу в Москве.",
            tr: "Moskova'da yaşıyorum.",
            highlight: "Москве",
          },
          {
            ru: "Он работает в школе.",
            tr: "Okulda çalışıyor.",
            highlight: "школе",
          },
          {
            ru: "Мы в ресторане.",
            tr: "Restorandayız.",
            highlight: "ресторане",
          },
          {
            ru: "Я учусь в университете.",
            tr: "Üniversitede okuyorum.",
            highlight: "университете",
          },
          { ru: "Книги в сумке.", tr: "Kitaplar çantada.", highlight: "сумке" },
        ],
      },
      {
        title: "2. Konum — 'на' (üstünde/da) + edat hâli",
        examples: [
          {
            ru: "Книга на столе.",
            tr: "Kitap masanın üstünde.",
            highlight: "столе",
          },
          { ru: "Мы на море.", tr: "Denizedeyiz.", highlight: "море" },
          { ru: "Я на работе.", tr: "İşteyim.", highlight: "работе" },
          {
            ru: "На улице холодно.",
            tr: "Dışarısı soğuk.",
            highlight: "улице",
          },
          {
            ru: "Живу на севере.",
            tr: "Kuzeyde yaşıyorum.",
            highlight: "севере",
          },
        ],
      },
      {
        title: "3. Konu — 'о/об' (hakkında)",
        examples: [
          {
            ru: "Мы говорим о России.",
            tr: "Rusya hakkında konuşuyoruz.",
            highlight: "России",
          },
          { ru: "Я думаю о тебе.", tr: "Seni düşünüyorum.", highlight: "тебе" },
          { ru: "Расскажи о себе.", tr: "Kendini tanıt.", highlight: "себе" },
          { ru: "Фильм о любви.", tr: "Aşk filmi.", highlight: "любви" },
          {
            ru: "Мечтаю о море.",
            tr: "Deniz hakkında hayal kuruyorum.",
            highlight: "море",
          },
        ],
      },
      {
        title: "4. Ülkeler ve şehirler",
        examples: [
          {
            ru: "Я живу в Турции.",
            tr: "Türkiye'de yaşıyorum.",
            highlight: "Турции",
          },
          {
            ru: "Работаю в Анкаре.",
            tr: "Ankara'da çalışıyorum.",
            highlight: "Анкаре",
          },
          {
            ru: "Был в Германии.",
            tr: "Almanya'daydım.",
            highlight: "Германии",
          },
          {
            ru: "В Стамбуле много людей.",
            tr: "İstanbul'da çok insan var.",
            highlight: "Стамбуле",
          },
        ],
      },
    ],
    examples: [
      {
        ru: "Я живу в Москве.",
        tr: "Moskova'da yaşıyorum.",
        highlight: "Москве",
        note: "в + konum",
      },
      {
        ru: "Книга на столе.",
        tr: "Kitap masada.",
        highlight: "столе",
        note: "на + konum",
      },
      {
        ru: "Мы говорим о России.",
        tr: "Rusya hakkında konuşuyoruz.",
        highlight: "России",
        note: "о + konu",
      },
      {
        ru: "Я думаю о тебе.",
        tr: "Seni düşünüyorum.",
        highlight: "тебе",
        note: "о + konu",
      },
      {
        ru: "Он учится в университете.",
        tr: "Üniversitede okuyor.",
        highlight: "университете",
        note: "в + konum",
      },
      {
        ru: "Мы на море.",
        tr: "Denizedeyiz.",
        highlight: "море",
        note: "на + konum",
      },
      {
        ru: "Расскажи о себе.",
        tr: "Kendini tanıt.",
        highlight: "себе",
        note: "о + konu",
      },
      {
        ru: "Я живу в Турции.",
        tr: "Türkiye'de yaşıyorum.",
        highlight: "Турции",
        note: "ülke",
      },
    ],
    commonPhrases: [
      { ru: "в + ...", tr: "...-da/-de (içinde)" },
      { ru: "на + ...", tr: "...-da/-de (üstünde)" },
      { ru: "о/об + ...", tr: "... hakkında" },
      { ru: "Где...?", tr: "Nerede?" },
      { ru: "Я живу в...", tr: "...-da/-de yaşıyorum" },
      { ru: "Я думаю о...", tr: "... düşünüyorum" },
      { ru: "Я работаю в...", tr: "...-da/-de çalışıyorum" },
    ],
    tip: "💡 'В' mi 'НА' mi? Kapalı mekanlar → 'в' (в магазине, в школе). Açık alanlar/yüzeyler → 'на' (на улице, на столе). Ülkeler için HEP 'в': в России, в Турции, в Германии. İşler için genellikle 'на': на работе.",
    quiz: [
      {
        q: "'Москва' kelimesinin edat hâli nedir?",
        options: ["Москву", "Москвой", "Москве", "Москвы"],
        correct: 2,
      },
      {
        q: "'Я живу ___ Стамбуле' — boşluğa ne gelir?",
        options: ["в", "на", "о", "с"],
        correct: 0,
      },
      {
        q: "'Я думаю ___ тебе' — boşluğa ne gelir?",
        options: ["в", "на", "о", "с"],
        correct: 2,
      },
      {
        q: "'Турция' kelimesinin edat hâli nedir?",
        options: ["Турцию", "Турции", "Турцией", "Турция"],
        correct: 1,
      },
    ],
  },
];

const PRONOUNS_TABLE = [
  {
    pr: "я (ben)",
    nom: "я",
    gen: "меня",
    dat: "мне",
    acc: "меня",
    ins: "мной",
    prep: "мне",
  },
  {
    pr: "ты (sen)",
    nom: "ты",
    gen: "тебя",
    dat: "тебе",
    acc: "тебя",
    ins: "тобой",
    prep: "тебе",
  },
  {
    pr: "он (o-e.)",
    nom: "он",
    gen: "его",
    dat: "ему",
    acc: "его",
    ins: "им",
    prep: "нём",
  },
  {
    pr: "она (o-d.)",
    nom: "она",
    gen: "её",
    dat: "ей",
    acc: "её",
    ins: "ей",
    prep: "ней",
  },
  {
    pr: "оно (nötr)",
    nom: "оно",
    gen: "его",
    dat: "ему",
    acc: "его",
    ins: "им",
    prep: "нём",
  },
  {
    pr: "мы (biz)",
    nom: "мы",
    gen: "нас",
    dat: "нам",
    acc: "нас",
    ins: "нами",
    prep: "нас",
  },
  {
    pr: "вы (siz)",
    nom: "вы",
    gen: "вас",
    dat: "вам",
    acc: "вас",
    ins: "вами",
    prep: "вас",
  },
  {
    pr: "они (onlar)",
    nom: "они",
    gen: "их",
    dat: "им",
    acc: "их",
    ins: "ими",
    prep: "них",
  },
];

const VERBS_CASES = [
  {
    case: "Belirtme Hâlini Gerektirenler (-у/-ю / -а)",
    color: "#F97316",
    verbs: [
      { verb: "любить", tr: "sevmek", ex: "Я люблю музыку." },
      { verb: "видеть", tr: "görmek", ex: "Я вижу кота." },
      { verb: "читать", tr: "okumak", ex: "Читаю книгу." },
      { verb: "слушать", tr: "dinlemek", ex: "Слушаю музыку." },
      { verb: "смотреть", tr: "bakmak / izlemek", ex: "Смотрю фильм." },
      { verb: "хотеть", tr: "istemek", ex: "Хочу чай." },
      { verb: "знать", tr: "bilmek", ex: "Знаю правду." },
      { verb: "понимать", tr: "anlamak", ex: "Понимаю тебя." },
      { verb: "покупать", tr: "satın almak", ex: "Покупаю хлеб." },
      { verb: "писать", tr: "yazmak", ex: "Пишу письмо." },
      { verb: "учить", tr: "öğrenmek", ex: "Учу русский язык." },
      { verb: "пить", tr: "içmek", ex: "Пью кофе." },
      { verb: "есть", tr: "yemek", ex: "Ем пиццу." },
      { verb: "ждать", tr: "beklemek", ex: "Жду тебя." },
    ],
  },
  {
    case: "Yönelme Hâlini Gerektirenler (-е/-и)",
    color: "#A78BFA",
    verbs: [
      { verb: "звонить", tr: "telefon etmek", ex: "Звоню маме." },
      { verb: "давать", tr: "vermek", ex: "Даю книгу другу." },
      { verb: "говорить", tr: "söylemek (kime)", ex: "Говорю тебе правду." },
      { verb: "помогать", tr: "yardım etmek", ex: "Помогаю другу." },
      { verb: "отвечать", tr: "cevap vermek", ex: "Отвечаю учителю." },
      { verb: "нравиться", tr: "hoşa gitmek", ex: "Мне нравится музыка." },
      { verb: "верить", tr: "inanmak", ex: "Верю тебе." },
      { verb: "объяснять", tr: "açıklamak", ex: "Объясняю студенту." },
      { verb: "показывать", tr: "göstermek", ex: "Показываю маме." },
      { verb: "писать", tr: "yazmak (kime)", ex: "Пишу другу письмо." },
    ],
  },
  {
    case: "İyelik Hâlini Gerektirenler (-ы/-и)",
    color: "#4ECDC4",
    verbs: [
      { verb: "бояться", tr: "korkmak", ex: "Боюсь собаки." },
      { verb: "ждать", tr: "beklemek (neyi)", ex: "Жду автобуса." },
      { verb: "просить", tr: "istemek / dilemek", ex: "Прошу помощи." },
      { verb: "желать", tr: "dilemek", ex: "Желаю счастья." },
      { verb: "достигать", tr: "ulaşmak", ex: "Достигаю цели." },
      { verb: "хотеть", tr: "istemek (soyut)", ex: "Хочу воды / мира." },
    ],
  },
  {
    case: "Araç Hâlini Gerektirenler (-ом/-ой)",
    color: "#34D399",
    verbs: [
      { verb: "быть", tr: "olmak (meslek)", ex: "Он был врачом." },
      { verb: "стать", tr: "olmak (dönüşüm)", ex: "Стала учителем." },
      { verb: "работать", tr: "çalışmak (meslek)", ex: "Работает инженером." },
      { verb: "гордиться", tr: "gurur duymak", ex: "Горжусь тобой." },
      { verb: "интересоваться", tr: "ilgilenmek", ex: "Интересуюсь музыкой." },
      { verb: "заниматься", tr: "meşgul olmak", ex: "Занимаюсь спортом." },
      { verb: "пользоваться", tr: "kullanmak", ex: "Пользуюсь телефоном." },
      { verb: "являться", tr: "olmak (resmi)", ex: "Является директором." },
    ],
  },
  {
    case: "Edat Hâlini Gerektirenler (-е/-и)",
    color: "#F472B6",
    verbs: [
      { verb: "говорить о", tr: "hakkında konuşmak", ex: "Говорю о работе." },
      { verb: "думать о", tr: "hakkında düşünmek", ex: "Думаю о тебе." },
      { verb: "мечтать о", tr: "hayal kurmak", ex: "Мечтаю о море." },
      { verb: "знать о", tr: "hakkında bilmek", ex: "Знаю о проблеме." },
      {
        verb: "рассказывать о",
        tr: "hakkında anlatmak",
        ex: "Рассказываю о России.",
      },
      { verb: "жить в", tr: "yaşamak (nerede)", ex: "Живу в Москве." },
      {
        verb: "работать в/на",
        tr: "çalışmak (nerede)",
        ex: "Работаю в школе.",
      },
    ],
  },
];

const PREPOSITIONS = [
  {
    prep: "в",
    cases: "Belirtme veya Edat",
    meaning: "içine (hareket) / içinde (konum)",
    tr: "...-a (hareket) / ...-da (konum)",
    ex: "в Москву (Moskova'ya) / в Москве (Moskova'da)",
  },
  {
    prep: "на",
    cases: "Belirtme veya Edat",
    meaning: "üstüne (hareket) / üstünde (konum)",
    tr: "...-a / ...-da",
    ex: "на стол (masaya) / на столе (masada)",
  },
  {
    prep: "о / об",
    cases: "Edat",
    meaning: "hakkında",
    tr: "... hakkında",
    ex: "о тебе (sen hakkında) / об Анкаре (Ankara hakkında)",
  },
  {
    prep: "с",
    cases: "Araç",
    meaning: "ile / birlikte",
    tr: "-la/-le",
    ex: "с другом (arkadaşla)",
  },
  {
    prep: "с",
    cases: "İyelik",
    meaning: "...-dan (ayrılma)",
    tr: "...-dan/-den",
    ex: "со стола (masadan)",
  },
  {
    prep: "из",
    cases: "İyelik",
    meaning: "...-dan/den (içeriden)",
    tr: "içinden çıkma",
    ex: "из Москвы (Moskova'dan)",
  },
  {
    prep: "без",
    cases: "İyelik",
    meaning: "olmadan",
    tr: "...siz/...suz",
    ex: "без молока (sütsüz)",
  },
  {
    prep: "до",
    cases: "İyelik",
    meaning: "...-a kadar / önce",
    tr: "...-a kadar",
    ex: "до работы (işe kadar)",
  },
  {
    prep: "после",
    cases: "İyelik",
    meaning: "...-dan sonra",
    tr: "... sonra",
    ex: "после работы (işten sonra)",
  },
  {
    prep: "для",
    cases: "İyelik",
    meaning: "için",
    tr: "için",
    ex: "для тебя (senin için)",
  },
  {
    prep: "у",
    cases: "İyelik",
    meaning: "yanında / ait",
    tr: "...-ın yanında / ...-nın",
    ex: "у меня (bende/benim)",
  },
  {
    prep: "от",
    cases: "İyelik",
    meaning: "...-dan (uzaklaşma)",
    tr: "...-dan",
    ex: "от друга (arkadaştan)",
  },
  {
    prep: "к",
    cases: "Yönelme",
    meaning: "doğru / yanına",
    tr: "...-a doğru",
    ex: "к другу (arkadaşa doğru)",
  },
  {
    prep: "по",
    cases: "Yönelme",
    meaning: "boyunca / göre / dile göre",
    tr: "boyunca / -ca",
    ex: "по улице (sokakta/boyunca)",
  },
  {
    prep: "перед",
    cases: "Araç",
    meaning: "...-nın önünde / önce",
    tr: "önünde / önce",
    ex: "перед домом (evin önünde)",
  },
  {
    prep: "за",
    cases: "Araç",
    meaning: "...-nın arkasında / için",
    tr: "arkasında",
    ex: "за домом (evin arkasında)",
  },
  {
    prep: "под",
    cases: "Araç",
    meaning: "altında",
    tr: "altında",
    ex: "под столом (masanın altında)",
  },
  {
    prep: "над",
    cases: "Araç",
    meaning: "üstünde (temas yok)",
    tr: "üstünde (havada)",
    ex: "над городом (şehrin üstünde)",
  },
  {
    prep: "между",
    cases: "Araç",
    meaning: "arasında",
    tr: "arasında",
    ex: "между нами (aramızda)",
  },
];

export default function App() {
  const [screen, setScreen] = useState("home");
  const [selectedCase, setSelectedCase] = useState(null);
  const [caseTab, setCaseTab] = useState("info");
  const [quizState, setQuizState] = useState({
    caseId: null,
    q: 0,
    score: 0,
    answered: null,
    done: false,
  });
  const [chatMessages, setChatMessages] = useState([
    {
      role: "assistant",
      content:
        "Привет! Merhaba! 👋 Ben Rusça падежleri öğreten yapay zeka öğretmeninizim!\n\nHer türlü soruyu sorabilirsiniz:\n• Hangi hâl ne zaman kullanılır?\n• Bu kelime hangi hâli alır?\n• Türkçe ile farkı nedir?\n• Örnek cümle ver!\n• Bu cümle doğru mu?\n\nHaydi başlayalım! 🚀",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [megaQuiz, setMegaQuiz] = useState(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const openCase = (c) => {
    setSelectedCase(c);
    setCaseTab("info");
    setScreen("case");
  };

  const startQuiz = (caseId) => {
    setQuizState({ caseId, q: 0, score: 0, answered: null, done: false });
    setScreen("quiz");
  };

  const startMegaQuiz = () => {
    const all = CASES_DATA.flatMap((c) =>
      c.quiz.map((q) => ({ ...q, caseName: c.tr, caseColor: c.color }))
    );
    const shuffled = all.sort(() => Math.random() - 0.5);
    setMegaQuiz({
      questions: shuffled,
      q: 0,
      score: 0,
      answered: null,
      done: false,
    });
    setScreen("megaquiz");
  };

  const answerQuiz = (idx) => {
    const cs = CASES_DATA.find((c) => c.id === quizState.caseId);
    const q = cs.quiz[quizState.q];
    setQuizState((prev) => ({
      ...prev,
      answered: idx,
      score: idx === q.correct ? prev.score + 1 : prev.score,
    }));
  };

  const nextQuiz = () => {
    const cs = CASES_DATA.find((c) => c.id === quizState.caseId);
    const next = quizState.q + 1;
    if (next >= cs.quiz.length)
      setQuizState((prev) => ({ ...prev, done: true }));
    else setQuizState((prev) => ({ ...prev, q: next, answered: null }));
  };

  const answerMega = (idx) => {
    const q = megaQuiz.questions[megaQuiz.q];
    setMegaQuiz((prev) => ({
      ...prev,
      answered: idx,
      score: idx === q.correct ? prev.score + 1 : prev.score,
    }));
  };

  const nextMega = () => {
    const next = megaQuiz.q + 1;
    if (next >= megaQuiz.questions.length)
      setMegaQuiz((prev) => ({ ...prev, done: true }));
    else setMegaQuiz((prev) => ({ ...prev, q: next, answered: null }));
  };

  const sendChat = async () => {
    if (!chatInput.trim() || chatLoading) return;
    const userMsg = chatInput.trim();
    setChatInput("");
    setChatMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setChatLoading(true);
    try {
      const history = [...chatMessages, { role: "user", content: userMsg }];
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1200,
          system: `Sen Rusça öğreten deneyimli bir yapay zeka öğretmensin. Türk öğrencilere Rusça падежleri (hâller) öğretiyorsun.

KURALLAR:
- HER ZAMAN Türkçe yaz, Rusça örnekler ver ve hemen Türkçe çevirisini ekle
- Kısa, net, anlaşılır cevaplar ver (çok uzun yazma)
- Mutlaka somut örneklerle açıkla
- Türkçe gramer eklerine benzetmeler yap (örn: "Türkçedeki '-a/-e' eki gibi")
- 6 падеж: Именительный (Yalın), Родительный (İyelik), Дательный (Yönelme), Винительный (Belirtme), Творительный (Araç), Предложный (Bulunma/Edat)
- Eğer öğrenci bir cümle yazarsa, doğru mu yanlış mı kontrol et ve düzelt
- Teşvik edici ve sabırlı ol
- Cevabında mutlaka en az 1-2 örnek cümle ver`,
          messages: history.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.content?.[0]?.text || "Bir hata oluştu.",
        },
      ]);
    } catch {
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Bağlantı hatası. Lütfen tekrar deneyin.",
        },
      ]);
    }
    setChatLoading(false);
  };

  const C = {
    app: {
      minHeight: "100vh",
      background:
        "linear-gradient(135deg, #080818 0%, #12123a 50%, #0c1825 100%)",
      fontFamily: "'Palatino Linotype','Book Antiqua',Palatino,Georgia,serif",
      color: "#e8e4d9",
      position: "relative",
      overflow: "hidden",
    },
    grain: {
      position: "fixed",
      inset: 0,
      opacity: 0.03,
      pointerEvents: "none",
      zIndex: 0,
      backgroundImage:
        "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
    },
    wrap: {
      maxWidth: 960,
      margin: "0 auto",
      padding: "20px 16px",
      position: "relative",
      zIndex: 1,
    },
    head: { textAlign: "center", padding: "36px 0 24px" },
    bigRu: {
      fontSize: 90,
      lineHeight: 1,
      color: "rgba(232,197,71,0.07)",
      letterSpacing: -6,
      fontWeight: 900,
      userSelect: "none",
      marginBottom: -24,
    },
    title: {
      fontSize: 36,
      fontWeight: 900,
      letterSpacing: -1,
      color: "#e8c547",
      textShadow: "0 0 60px rgba(232,197,71,0.2)",
      marginBottom: 6,
    },
    sub: {
      fontSize: 14,
      color: "#6a6580",
      fontStyle: "italic",
      marginBottom: 28,
    },
    nav: {
      display: "flex",
      gap: 8,
      justifyContent: "center",
      flexWrap: "wrap",
      marginBottom: 28,
    },
    nb: (a) => ({
      padding: "8px 18px",
      borderRadius: 999,
      border: `1px solid ${a ? "#e8c547" : "rgba(255,255,255,0.1)"}`,
      background: a ? "rgba(232,197,71,0.12)" : "transparent",
      color: a ? "#e8c547" : "#6a6580",
      cursor: "pointer",
      fontSize: 13,
      fontFamily: "inherit",
      transition: "all 0.2s",
    }),
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
      gap: 14,
      marginBottom: 20,
    },
    card: (col) => ({
      background: "rgba(255,255,255,0.025)",
      border: `1px solid ${col}1a`,
      borderRadius: 16,
      padding: 22,
      cursor: "pointer",
      transition: "all 0.25s",
      position: "relative",
      overflow: "hidden",
    }),
    cardTop: (col) => ({
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 3,
      background: `linear-gradient(90deg, ${col}, transparent)`,
    }),
    panel: {
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 14,
      padding: 20,
      marginBottom: 16,
    },
    secTitle: (col) => ({
      fontSize: 11,
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: 2.5,
      color: col || "#6a6580",
      marginBottom: 12,
    }),
    ex: (col) => ({
      padding: "12px 16px",
      borderRadius: 10,
      marginBottom: 10,
      background: `${col}09`,
      border: `1px solid ${col}18`,
    }),
    hl: (col) => ({
      background: `${col}28`,
      padding: "1px 5px",
      borderRadius: 4,
      color: col,
      fontWeight: 700,
    }),
    btn: (col = "#e8c547") => ({
      padding: "10px 24px",
      borderRadius: 999,
      background: `${col}18`,
      border: `1px solid ${col}55`,
      color: col,
      cursor: "pointer",
      fontSize: 14,
      fontFamily: "inherit",
      transition: "all 0.2s",
      fontWeight: 600,
    }),
    back: {
      padding: "8px 16px",
      borderRadius: 999,
      border: "1px solid rgba(255,255,255,0.12)",
      background: "transparent",
      color: "#6a6580",
      cursor: "pointer",
      fontSize: 13,
      fontFamily: "inherit",
      marginBottom: 20,
    },
    opt: (st) => ({
      width: "100%",
      padding: "12px 16px",
      borderRadius: 10,
      marginBottom: 8,
      cursor: st !== "neutral" ? "default" : "pointer",
      background:
        st === "correct"
          ? "rgba(52,211,153,0.12)"
          : st === "wrong"
          ? "rgba(248,113,113,0.12)"
          : "rgba(255,255,255,0.025)",
      border: `1px solid ${
        st === "correct"
          ? "#34D399"
          : st === "wrong"
          ? "#F87171"
          : "rgba(255,255,255,0.08)"
      }`,
      color:
        st === "correct" ? "#34D399" : st === "wrong" ? "#F87171" : "#e8e4d9",
      textAlign: "left",
      fontSize: 14,
      fontFamily: "inherit",
    }),
    bubble: (r) => ({
      maxWidth: "82%",
      padding: "12px 16px",
      borderRadius: r === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
      background:
        r === "user" ? "rgba(232,197,71,0.1)" : "rgba(255,255,255,0.045)",
      border: `1px solid ${
        r === "user" ? "rgba(232,197,71,0.22)" : "rgba(255,255,255,0.07)"
      }`,
      marginLeft: r === "user" ? "auto" : 0,
      marginBottom: 10,
      fontSize: 14,
      lineHeight: 1.65,
    }),
    td: (h, col) => ({
      padding: "9px 12px",
      border: "1px solid rgba(255,255,255,0.06)",
      background: h ? "rgba(255,255,255,0.04)" : "transparent",
      fontSize: h ? 11 : 13,
      fontWeight: h ? 700 : 400,
      color: col || (h ? "#6a6580" : "#e8e4d9"),
      whiteSpace: "nowrap",
    }),
    tab: (a, col) => ({
      padding: "7px 16px",
      borderRadius: 999,
      border: `1px solid ${a ? col + "55" : "rgba(255,255,255,0.08)"}`,
      background: a ? `${col}15` : "transparent",
      color: a ? col : "#6a6580",
      cursor: "pointer",
      fontSize: 12,
      fontFamily: "inherit",
      fontWeight: a ? 700 : 400,
    }),
    badge: (col) => ({
      padding: "2px 8px",
      borderRadius: 999,
      background: `${col}20`,
      border: `1px solid ${col}40`,
      color: col,
      fontSize: 11,
      fontWeight: 700,
    }),
    tip: {
      background: "rgba(232,197,71,0.05)",
      border: "1px solid rgba(232,197,71,0.15)",
      borderRadius: 12,
      padding: "14px 18px",
      marginBottom: 16,
      fontSize: 14,
      lineHeight: 1.7,
      fontStyle: "italic",
    },
  };

  // QUIZ
  if (screen === "quiz") {
    const cs = CASES_DATA.find((c) => c.id === quizState.caseId);
    const q = cs?.quiz[quizState.q];
    if (quizState.done) {
      const pct = Math.round((quizState.score / cs.quiz.length) * 100);
      return (
        <div style={C.app}>
          <div style={C.grain} />
          <div style={{ ...C.wrap, textAlign: "center", paddingTop: 80 }}>
            <div style={{ fontSize: 72, marginBottom: 16 }}>
              {pct === 100 ? "🏆" : pct >= 75 ? "🌟" : pct >= 50 ? "👍" : "📚"}
            </div>
            <h2 style={{ ...C.title, fontSize: 26 }}>
              {quizState.score}/{cs.quiz.length} doğru!
            </h2>
            <div
              style={{
                fontSize: 42,
                color: cs.color,
                fontWeight: 900,
                marginBottom: 8,
              }}
            >
              {pct}%
            </div>
            <p style={{ color: "#6a6580" }}>
              {pct === 100
                ? "Mükemmel! Tebrikler! 🎉"
                : pct >= 50
                ? "İyi gidiyorsunuz, devam!"
                : "Tekrar çalışmanızı öneririm."}
            </p>
            <div
              style={{
                display: "flex",
                gap: 12,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <button style={C.btn(cs.color)} onClick={() => startQuiz(cs.id)}>
                Tekrar Dene
              </button>
              <button style={C.btn()} onClick={() => setScreen("case")}>
                Konuya Dön
              </button>
              <button style={C.btn()} onClick={() => setScreen("home")}>
                Ana Sayfa
              </button>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div style={C.app}>
        <div style={C.grain} />
        <div style={C.wrap}>
          <button style={C.back} onClick={() => setScreen("home")}>
            ← Geri
          </button>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 6,
            }}
          >
            <span style={{ color: "#6a6580", fontSize: 13 }}>
              {cs.emoji} {cs.tr} • Soru {quizState.q + 1}/{cs.quiz.length}
            </span>
            <span style={{ color: cs.color, fontWeight: 700, fontSize: 13 }}>
              Puan: {quizState.score}
            </span>
          </div>
          <div
            style={{
              height: 4,
              background: "rgba(255,255,255,0.07)",
              borderRadius: 2,
              marginBottom: 24,
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${(quizState.q / cs.quiz.length) * 100}%`,
                background: cs.color,
                borderRadius: 2,
                transition: "width 0.3s",
              }}
            />
          </div>
          <div style={{ ...C.panel, marginBottom: 24 }}>
            <p style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>{q.q}</p>
          </div>
          {q.options.map((opt, i) => {
            let st = "neutral";
            if (quizState.answered !== null) {
              if (i === q.correct) st = "correct";
              else if (i === quizState.answered) st = "wrong";
            }
            return (
              <button
                key={i}
                style={C.opt(st)}
                onClick={() => quizState.answered === null && answerQuiz(i)}
              >
                {st === "correct" ? "✓ " : st === "wrong" ? "✗ " : ""}
                {opt}
              </button>
            );
          })}
          {quizState.answered !== null && (
            <div style={{ textAlign: "center", marginTop: 16 }}>
              {quizState.answered !== q.correct && (
                <p style={{ color: "#F87171", fontSize: 13, marginBottom: 12 }}>
                  Doğru cevap:{" "}
                  <strong style={{ color: "#34D399" }}>
                    {q.options[q.correct]}
                  </strong>
                </p>
              )}
              <button style={C.btn(cs.color)} onClick={nextQuiz}>
                {quizState.q + 1 < cs.quiz.length
                  ? "Sonraki Soru →"
                  : "Sonucu Gör"}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // MEGA QUIZ
  if (screen === "megaquiz" && megaQuiz) {
    if (megaQuiz.done) {
      const pct = Math.round(
        (megaQuiz.score / megaQuiz.questions.length) * 100
      );
      return (
        <div style={C.app}>
          <div style={C.grain} />
          <div style={{ ...C.wrap, textAlign: "center", paddingTop: 80 }}>
            <div style={{ fontSize: 80, marginBottom: 16 }}>
              {pct >= 90 ? "🏆" : pct >= 70 ? "🌟" : pct >= 50 ? "💪" : "📚"}
            </div>
            <h2 style={{ ...C.title, fontSize: 28 }}>Mega Quiz Bitti!</h2>
            <div
              style={{
                fontSize: 56,
                color: "#e8c547",
                fontWeight: 900,
                marginBottom: 4,
              }}
            >
              {pct}%
            </div>
            <div style={{ color: "#6a6580", marginBottom: 20 }}>
              {megaQuiz.score}/{megaQuiz.questions.length} doğru cevap
            </div>
            <p
              style={{ color: "#a0999b", maxWidth: 400, margin: "0 auto 24px" }}
            >
              {pct >= 80
                ? "Harika! Rusça падежlerinde ustalaşıyorsunuz!"
                : pct >= 50
                ? "İyi ilerliyorsunuz! Zor olanları tekrar çalışın."
                : "Endişelenmeyin — tekrar deneyin!"}
            </p>
            <div
              style={{
                display: "flex",
                gap: 12,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <button style={C.btn("#e8c547")} onClick={startMegaQuiz}>
                Tekrar Dene
              </button>
              <button style={C.btn()} onClick={() => setScreen("home")}>
                Ana Sayfa
              </button>
            </div>
          </div>
        </div>
      );
    }
    const q = megaQuiz.questions[megaQuiz.q];
    return (
      <div style={C.app}>
        <div style={C.grain} />
        <div style={C.wrap}>
          <button style={C.back} onClick={() => setScreen("home")}>
            ← Geri
          </button>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 6,
            }}
          >
            <span style={C.badge(q.caseColor)}>{q.caseName}</span>
            <span style={{ color: "#e8c547", fontWeight: 700, fontSize: 13 }}>
              {megaQuiz.q + 1}/{megaQuiz.questions.length} • {megaQuiz.score}{" "}
              puan
            </span>
          </div>
          <div
            style={{
              height: 5,
              background: "rgba(255,255,255,0.07)",
              borderRadius: 3,
              marginBottom: 24,
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${(megaQuiz.q / megaQuiz.questions.length) * 100}%`,
                background: `linear-gradient(90deg,#e8c547,${q.caseColor})`,
                borderRadius: 3,
                transition: "width 0.3s",
              }}
            />
          </div>
          <div style={{ ...C.panel, marginBottom: 24 }}>
            <p style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>{q.q}</p>
          </div>
          {q.options.map((opt, i) => {
            let st = "neutral";
            if (megaQuiz.answered !== null) {
              if (i === q.correct) st = "correct";
              else if (i === megaQuiz.answered) st = "wrong";
            }
            return (
              <button
                key={i}
                style={C.opt(st)}
                onClick={() => megaQuiz.answered === null && answerMega(i)}
              >
                {st === "correct" ? "✓ " : st === "wrong" ? "✗ " : ""}
                {opt}
              </button>
            );
          })}
          {megaQuiz.answered !== null && (
            <div style={{ textAlign: "center", marginTop: 16 }}>
              {megaQuiz.answered !== q.correct && (
                <p style={{ color: "#F87171", fontSize: 13, marginBottom: 12 }}>
                  Doğru:{" "}
                  <strong style={{ color: "#34D399" }}>
                    {q.options[q.correct]}
                  </strong>
                </p>
              )}
              <button style={C.btn("#e8c547")} onClick={nextMega}>
                {megaQuiz.q + 1 < megaQuiz.questions.length
                  ? "Sonraki →"
                  : "Sonucu Gör"}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // CHAT
  if (screen === "chat") {
    return (
      <div style={{ ...C.app, display: "flex", flexDirection: "column" }}>
        <div style={C.grain} />
        <div
          style={{
            ...C.wrap,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            maxHeight: "100vh",
          }}
        >
          <button style={C.back} onClick={() => setScreen("home")}>
            ← Geri
          </button>
          <h2 style={{ ...C.title, fontSize: 22, marginBottom: 2 }}>
            🤖 AI Öğretmen
          </h2>
          <p style={{ color: "#6a6580", fontSize: 13, marginBottom: 14 }}>
            Падежler hakkında her şeyi sorabilirsiniz! Cümle yazıp kontrol
            ettirebilirsiniz.
          </p>
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              minHeight: 250,
              maxHeight: "58vh",
              paddingRight: 4,
              marginBottom: 12,
            }}
          >
            {chatMessages.map((m, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: m.role === "user" ? "flex-end" : "flex-start",
                }}
              >
                <div style={C.bubble(m.role)}>
                  {m.content.split("\n").map((line, j) => (
                    <div key={j}>{line || <br />}</div>
                  ))}
                </div>
              </div>
            ))}
            {chatLoading && (
              <div style={{ display: "flex" }}>
                <div style={{ ...C.bubble("assistant"), color: "#6a6580" }}>
                  ✍️ Yazıyor...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
            <input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendChat()}
              placeholder="Sorunuzu yazın... (Enter ile gönderin)"
              style={{
                flex: 1,
                padding: "12px 16px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#e8e4d9",
                fontFamily: "inherit",
                fontSize: 14,
                outline: "none",
              }}
            />
            <button style={C.btn()} onClick={sendChat} disabled={chatLoading}>
              Gönder
            </button>
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {[
              "Dativ ne zaman kullanılır?",
              "Genitif ile Akuzatif farkı?",
              "'Нравится' nasıl kullanılır?",
              "В ve НА farkı nedir?",
              "Meslek nasıl belirtilir?",
              "'У меня нет' ne demek?",
              "Canlı/cansız farkı ne?",
              "Yaş nasıl söylenir?",
            ].map((q) => (
              <button
                key={q}
                style={{ ...C.nb(false), fontSize: 11, padding: "5px 12px" }}
                onClick={() => setChatInput(q)}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // PRONOUNS
  if (screen === "pronouns") {
    const cols = ["Yalın", "İyelik", "Yönelme", "Belirtme", "Araç", "Bulunma"];
    const colColors = CASES_DATA.map((c) => c.color);
    return (
      <div style={C.app}>
        <div style={C.grain} />
        <div style={C.wrap}>
          <button style={C.back} onClick={() => setScreen("home")}>
            ← Geri
          </button>
          <h2 style={{ ...C.title, fontSize: 24, marginBottom: 4 }}>
            🔤 Zamirler — Tüm Hâller
          </h2>
          <p style={{ color: "#6a6580", fontSize: 13, marginBottom: 20 }}>
            Kişi zamirlerinin 6 hâldeki biçimleri
          </p>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                borderCollapse: "collapse",
                width: "100%",
                marginBottom: 20,
              }}
            >
              <thead>
                <tr>
                  <td style={C.td(true)}>Zamir</td>
                  {cols.map((c, i) => (
                    <td key={c} style={{ ...C.td(true), color: colColors[i] }}>
                      {c}
                    </td>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PRONOUNS_TABLE.map((row, i) => (
                  <tr
                    key={i}
                    style={{
                      background:
                        i % 2 === 0 ? "rgba(255,255,255,0.012)" : "transparent",
                    }}
                  >
                    <td
                      style={{ ...C.td(true), fontSize: 12, color: "#a0999b" }}
                    >
                      {row.pr}
                    </td>
                    {[
                      row.nom,
                      row.gen,
                      row.dat,
                      row.acc,
                      row.ins,
                      row.prep,
                    ].map((val, j) => (
                      <td
                        key={j}
                        style={{
                          ...C.td(),
                          color: colColors[j],
                          fontWeight: 600,
                          fontSize: 14,
                        }}
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={C.tip}>
            💡 Edat kullanıldığında 3. şahıs zamirleri başına 'н' eklenir:
            его→него, ему→нему, им→ним, ей→ней, их→них. Örnek: 'О нём' (onun
            hakkında), 'с ней' (onunla), 'у них' (onlarda).
          </div>
          <div style={{ ...C.panel, borderColor: "rgba(232,197,71,0.2)" }}>
            <div style={C.secTitle("#e8c547")}>Örnek Cümleler</div>
            {[
              { ru: "Я дал ей книгу.", tr: "Ona kitap verdim. (Ей = dativ)" },
              { ru: "Я думаю о нём.", tr: "Onu düşünüyorum. (О нём = edat)" },
              { ru: "Я иду с ними.", tr: "Onlarla gidiyorum. (С ними = araç)" },
              {
                ru: "У неё есть кошка.",
                tr: "Onun kedisi var. (У неё = iyelik)",
              },
            ].map((e, i) => (
              <div key={i} style={C.ex("#e8c547")}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 3 }}>
                  {e.ru}
                </div>
                <div style={{ color: "#6a6580", fontSize: 13 }}>{e.tr}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // PREPOSITIONS
  if (screen === "preps") {
    return (
      <div style={C.app}>
        <div style={C.grain} />
        <div style={C.wrap}>
          <button style={C.back} onClick={() => setScreen("home")}>
            ← Geri
          </button>
          <h2 style={{ ...C.title, fontSize: 24, marginBottom: 4 }}>
            📌 Edatlar ve Hâller
          </h2>
          <p style={{ color: "#6a6580", fontSize: 13, marginBottom: 20 }}>
            Her edatın hangi hâli gerektirdiği ve anlamı
          </p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ borderCollapse: "collapse", width: "100%" }}>
              <thead>
                <tr>
                  <td style={C.td(true)}>Edat</td>
                  <td style={C.td(true)}>Hâl</td>
                  <td style={C.td(true)}>Türkçe Anlamı</td>
                  <td style={C.td(true)}>Örnek</td>
                </tr>
              </thead>
              <tbody>
                {PREPOSITIONS.map((p, i) => (
                  <tr
                    key={i}
                    style={{
                      background:
                        i % 2 === 0 ? "rgba(255,255,255,0.012)" : "transparent",
                    }}
                  >
                    <td
                      style={{
                        ...C.td(),
                        color: "#e8c547",
                        fontWeight: 700,
                        fontSize: 18,
                        width: 60,
                      }}
                    >
                      {p.prep}
                    </td>
                    <td style={{ ...C.td(), color: "#a0999b", fontSize: 12 }}>
                      {p.cases}
                    </td>
                    <td style={C.td()}>{p.tr}</td>
                    <td
                      style={{
                        ...C.td(),
                        color: "#6a6580",
                        fontSize: 12,
                        whiteSpace: "normal",
                      }}
                    >
                      {p.ex}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // VERBS
  if (screen === "verbs") {
    return (
      <div style={C.app}>
        <div style={C.grain} />
        <div style={C.wrap}>
          <button style={C.back} onClick={() => setScreen("home")}>
            ← Geri
          </button>
          <h2 style={{ ...C.title, fontSize: 24, marginBottom: 4 }}>
            ⚡ Fiiller ve Hâller
          </h2>
          <p style={{ color: "#6a6580", fontSize: 13, marginBottom: 20 }}>
            Her fiil hangi hâli gerektirir? Öğrenmesi çok önemli!
          </p>
          {VERBS_CASES.map((group, gi) => (
            <div
              key={gi}
              style={{
                ...C.panel,
                borderColor: `${group.color}1a`,
                marginBottom: 16,
              }}
            >
              <div style={C.secTitle(group.color)}>{group.case}</div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
                  gap: 8,
                }}
              >
                {group.verbs.map((v, vi) => (
                  <div
                    key={vi}
                    style={{
                      background: `${group.color}08`,
                      border: `1px solid ${group.color}15`,
                      borderRadius: 8,
                      padding: "10px 12px",
                    }}
                  >
                    <div
                      style={{
                        color: group.color,
                        fontWeight: 700,
                        fontSize: 14,
                      }}
                    >
                      {v.verb}
                    </div>
                    <div
                      style={{
                        color: "#6a6580",
                        fontSize: 12,
                        marginBottom: 5,
                      }}
                    >
                      {v.tr}
                    </div>
                    <div
                      style={{
                        color: "#a0999b",
                        fontSize: 12,
                        fontStyle: "italic",
                      }}
                    >
                      {v.ex}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // CASE DETAIL
  if (screen === "case" && selectedCase) {
    const c = selectedCase;
    const tabs = [
      { id: "info", label: "📖 Açıklama" },
      { id: "endings", label: "📐 Ekler" },
      { id: "examples", label: "💬 Örnekler" },
      { id: "usage", label: "🎯 Kullanım" },
      { id: "phrases", label: "🗣️ Kalıplar" },
    ];
    return (
      <div style={C.app}>
        <div style={C.grain} />
        <div style={C.wrap}>
          <button style={C.back} onClick={() => setScreen("home")}>
            ← Geri
          </button>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginBottom: 20,
            }}
          >
            <span style={{ fontSize: 44 }}>{c.emoji}</span>
            <div>
              <div style={{ fontSize: 12, color: "#6a6580", marginBottom: 2 }}>
                {c.ru}
              </div>
              <h1
                style={{ ...C.title, fontSize: 26, margin: 0, color: c.color }}
              >
                {c.tr}
              </h1>
              <div
                style={{
                  fontSize: 12,
                  color: c.color,
                  opacity: 0.75,
                  marginTop: 3,
                }}
              >
                {c.questions.join("  ·  ")}
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              gap: 6,
              flexWrap: "wrap",
              marginBottom: 20,
            }}
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                style={C.tab(caseTab === t.id, c.color)}
                onClick={() => setCaseTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {caseTab === "info" && (
            <>
              <div style={{ ...C.panel, borderColor: `${c.color}1a` }}>
                <div style={C.secTitle(c.color)}>Nedir?</div>
                <p style={{ margin: 0, lineHeight: 1.8 }}>{c.description}</p>
              </div>
              <div
                style={{
                  ...C.panel,
                  background: `${c.color}07`,
                  borderColor: `${c.color}1a`,
                }}
              >
                <div style={C.secTitle(c.color)}>
                  🇹🇷 Türkçe ile Karşılaştırma
                </div>
                <p style={{ margin: 0, lineHeight: 1.8, color: "#c8c4b9" }}>
                  {c.trAnalogy}
                </p>
              </div>
              <div style={C.tip}>{c.tip}</div>
            </>
          )}

          {caseTab === "endings" && (
            <div style={C.panel}>
              <div style={C.secTitle(c.color)}>Ekler ve Örnekler</div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <td style={C.td(true)}>Tür</td>
                    <td style={{ ...C.td(true), color: c.color }}>Ek</td>
                    <td style={C.td(true)}>Örnekler</td>
                  </tr>
                </thead>
                <tbody>
                  {c.endings.map((e, i) => (
                    <tr
                      key={i}
                      style={{
                        background:
                          i % 2 === 0
                            ? "rgba(255,255,255,0.012)"
                            : "transparent",
                      }}
                    >
                      <td
                        style={{
                          ...C.td(),
                          color: "#a0999b",
                          fontSize: 12,
                          whiteSpace: "normal",
                        }}
                      >
                        {e.type}
                      </td>
                      <td
                        style={{
                          ...C.td(),
                          color: c.color,
                          fontWeight: 700,
                          fontSize: 15,
                        }}
                      >
                        {e.ending}
                      </td>
                      <td
                        style={{
                          ...C.td(),
                          whiteSpace: "normal",
                          fontSize: 12,
                        }}
                      >
                        {e.examples.join(" / ")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {caseTab === "examples" && (
            <div style={C.panel}>
              <div style={C.secTitle(c.color)}>
                Örnek Cümleler ({c.examples.length} örnek)
              </div>
              {c.examples.map((ex, i) => {
                const parts = ex.ru.split(ex.highlight);
                return (
                  <div key={i} style={C.ex(c.color)}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                      }}
                    >
                      <div
                        style={{
                          fontWeight: 700,
                          fontSize: 15,
                          marginBottom: 4,
                        }}
                      >
                        {parts[0]}
                        <span style={C.hl(c.color)}>{ex.highlight}</span>
                        {parts.slice(1).join(ex.highlight)}
                      </div>
                      {ex.note && (
                        <span
                          style={{
                            ...C.badge(c.color),
                            fontSize: 10,
                            flexShrink: 0,
                            marginLeft: 8,
                          }}
                        >
                          {ex.note}
                        </span>
                      )}
                    </div>
                    <div style={{ color: "#6a6580", fontSize: 13 }}>
                      {ex.tr}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {caseTab === "usage" && (
            <>
              {(c.usages || []).map((u, ui) => (
                <div key={ui} style={{ ...C.panel, marginBottom: 14 }}>
                  <div style={C.secTitle(c.color)}>{u.title}</div>
                  {u.examples.map((ex, i) => {
                    const parts = ex.ru.split(ex.highlight);
                    return (
                      <div key={i} style={C.ex(c.color)}>
                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: 14,
                            marginBottom: 3,
                          }}
                        >
                          {parts[0]}
                          <span style={C.hl(c.color)}>{ex.highlight}</span>
                          {parts.slice(1).join(ex.highlight)}
                        </div>
                        <div style={{ color: "#6a6580", fontSize: 13 }}>
                          {ex.tr}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </>
          )}

          {caseTab === "phrases" && (
            <div style={C.panel}>
              <div style={C.secTitle(c.color)}>Yaygın Kalıplar ve İfadeler</div>
              {(c.commonPhrases || []).map((p, i) => (
                <div
                  key={i}
                  style={{
                    ...C.ex(c.color),
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{ color: c.color, fontWeight: 600, fontSize: 15 }}
                  >
                    {p.ru}
                  </span>
                  <span style={{ color: "#6a6580", fontSize: 13 }}>
                    = {p.tr}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div
            style={{ textAlign: "center", marginTop: 20, paddingBottom: 24 }}
          >
            <button
              style={{ ...C.btn(c.color), padding: "12px 32px", fontSize: 15 }}
              onClick={() => startQuiz(c.id)}
            >
              🎯 {c.tr} Testini Yap ({c.quiz.length} soru)
            </button>
          </div>
        </div>
      </div>
    );
  }

  // HOME
  return (
    <div style={C.app}>
      <div style={C.grain} />
      <div style={C.wrap}>
        <div style={C.head}>
          <div style={C.bigRu}>ПАДЕЖИ</div>
          <h1 style={C.title}>Rusça Hâller</h1>
          <p style={C.sub}>
            Türk öğrenciler için kapsamlı Rusça падежleri rehberi · 6 hâl ·
            Örnekler · Testler · AI Öğretmen
          </p>
          <div style={C.nav}>
            <button style={C.nb(true)} onClick={() => setScreen("home")}>
              📚 Hâller
            </button>
            <button style={C.nb(false)} onClick={() => setScreen("pronouns")}>
              🔤 Zamirler
            </button>
            <button style={C.nb(false)} onClick={() => setScreen("verbs")}>
              ⚡ Fiiller
            </button>
            <button style={C.nb(false)} onClick={() => setScreen("preps")}>
              📌 Edatlar
            </button>
            <button style={C.nb(false)} onClick={startMegaQuiz}>
              🏆 Mega Test
            </button>
            <button style={C.nb(false)} onClick={() => setScreen("chat")}>
              🤖 AI Öğretmen
            </button>
          </div>
        </div>

        <div
          style={{
            ...C.panel,
            background: "rgba(232,197,71,0.04)",
            borderColor: "rgba(232,197,71,0.15)",
            marginBottom: 22,
          }}
        >
          <div style={C.secTitle("#e8c547")}>
            🇷🇺 Rusça'da Падежler (Hâller) Nedir?
          </div>
          <p
            style={{
              margin: 0,
              lineHeight: 1.8,
              fontSize: 14,
              color: "#c8c4b9",
            }}
          >
            Rusça'da isimler, sıfatlar ve zamirler cümledeki görevlerine göre
            şekil değiştirir — buna{" "}
            <strong style={{ color: "#e8c547" }}>падеж (hâl)</strong> sistemi
            denir. Türkçe'ye çok benzer! Türkçede de "ev→eve, evde, evden" diye
            kelimeler değişir. Rusça'da da aynı mantık geçerli — sadece{" "}
            <strong style={{ color: "#e8c547" }}>6 farklı hâl</strong> var. Her
            hâl "hangi soruya cevap veriyor?" sorusuna dayanır. Bir hâli
            öğrenmek için: soruyu öğren, eki öğren, birkaç örnek ezberle — hepsi
            bu!
          </p>
        </div>

        <div style={C.secTitle("#6a6580")}>
          6 Hâli Keşfet — bir tıkla detaylara bak
        </div>
        <div style={C.grid}>
          {CASES_DATA.map((c) => (
            <div
              key={c.id}
              style={C.card(c.color)}
              onClick={() => openCase(c)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.borderColor = c.color + "33";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "";
                e.currentTarget.style.borderColor = c.color + "1a";
              }}
            >
              <div style={C.cardTop(c.color)} />
              <div style={{ fontSize: 34, marginBottom: 8 }}>{c.emoji}</div>
              <div style={{ fontSize: 11, color: "#6a6580", marginBottom: 2 }}>
                {c.ru}
              </div>
              <div
                style={{
                  fontSize: 19,
                  fontWeight: 800,
                  color: c.color,
                  marginBottom: 6,
                }}
              >
                {c.tr}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "#8a8599",
                  marginBottom: 14,
                  lineHeight: 1.6,
                }}
              >
                {c.questions.join("\n")}
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontSize: 11, color: "#6a6580" }}>
                  {c.examples.length} örnek · {c.quiz.length} soru
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    startQuiz(c.id);
                  }}
                  style={{
                    fontSize: 11,
                    padding: "4px 10px",
                    borderRadius: 999,
                    background: `${c.color}18`,
                    border: `1px solid ${c.color}30`,
                    color: c.color,
                    cursor: "pointer",
                  }}
                >
                  Test
                </button>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: 10,
            marginBottom: 24,
          }}
        >
          {[
            {
              label: "🔤 Zamirler Tablosu",
              desc: "я, ты, он, она... tüm hâllerde",
              action: () => setScreen("pronouns"),
              col: "#4ECDC4",
            },
            {
              label: "⚡ Fiil → Hâl",
              desc: "Hangi fiil hangi hâli ister?",
              action: () => setScreen("verbs"),
              col: "#F97316",
            },
            {
              label: "📌 Edatlar",
              desc: "в, на, с, о, без... hangi hâl?",
              action: () => setScreen("preps"),
              col: "#A78BFA",
            },
            {
              label: "🤖 AI Öğretmen",
              desc: "Soru sor, anında cevap al",
              action: () => setScreen("chat"),
              col: "#E8C547",
            },
          ].map((item, i) => (
            <div
              key={i}
              onClick={item.action}
              style={{
                ...C.panel,
                cursor: "pointer",
                borderColor: `${item.col}1a`,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = item.col + "33";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = item.col + "1a";
                e.currentTarget.style.transform = "";
              }}
            >
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: item.col,
                  marginBottom: 4,
                }}
              >
                {item.label}
              </div>
              <div style={{ fontSize: 12, color: "#6a6580" }}>{item.desc}</div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", padding: "16px 0 40px" }}>
          <button
            style={{ ...C.btn("#e8c547"), padding: "14px 40px", fontSize: 16 }}
            onClick={startMegaQuiz}
          >
            🏆 Tüm Hâlleri Test Et — Mega Quiz
          </button>
          <div style={{ marginTop: 10, color: "#6a6580", fontSize: 12 }}>
            24 soruluk kapsamlı test • Tüm hâller karışık
          </div>
        </div>
      </div>
    </div>
  );
}
