type LessonContent = {
  title: string
  emoji: string
  lesson: string
  examples: string[]
  assignments: string[]
}

export function getLessonContent(grade: number, subject: string): LessonContent {
  const content: Record<number, Record<string, LessonContent>> = {
    1: {
      math: {
        title: "Matematika",
        emoji: "🔢",
        lesson:
          "1-sinfda biz 1 dan 20 gacha raqamlarni o'rganamiz! Biz sanashni, kichik sonlarni qo'shishni (masalan, 2 + 3 = 5) va ayirishni (masalan, 5 - 2 = 3) mashq qilamiz. Raqamlar atrofimizda hamma joyda - o'yinchoqlar, olmalar va barmoqlarni sanash!",
        examples: [
          "🍎 + 🍎 = 2 ta olma (1 + 1 = 2)",
          "⭐⭐⭐ + ⭐⭐ = 5 ta yulduz (3 + 2 = 5)",
          "🐶🐶🐶🐶 - 🐶 = 3 ta it (4 - 1 = 3)",
        ],
        assignments: [
          "Sanang va yozing: Nechta yulduz bor? ⭐⭐⭐⭐⭐⭐",
          "Yeching: 3 + 4 = ?",
          "Yeching: 8 - 3 = ?",
          "7 ta doira chizing va ularni bo'yang!",
        ],
      },
      native: {
        title: "Ona tili",
        emoji: "📝",
        lesson:
          "Biz alifboni o'rganyapmiz! Har bir harf maxsus tovushga ega. Biz harflarni birlashtirib so'zlar hosil qilamiz. Oddiy so'zlardan boshlang: 'mushuk', 'it', 'quyosh'. Har bir harfni diqqat bilan yozishni mashq qiling.",
        examples: ["A - Olma uchun 🍎", "B - To'p uchun ⚽", "M - Mushuk uchun 🐱", "So'zlar: OLMA, IT, OY"],
        assignments: [
          "Alifboning dastlabki 5 harfini yozing: A, B, D, E, F",
          "Ushbu gapdagi barcha 'A' harflarini doira qiling: 'Anor achchiq emas'",
          "Ismingizni 3 marta yozing",
          "Rasm chizing va uni oddiy so'zlar bilan belgilang",
        ],
      },
      reading: {
        title: "O'qish",
        emoji: "📚",
        lesson:
          "O'qish qiziqarli! Biz oddiy so'zlar va qisqa jumlalarni o'qishdan boshlaymiz. Har bir harfni talaffuz qiling, keyin ularni birlashtiring. Yaxshi o'quvchi bo'lish uchun har kuni mashq qiling!",
        examples: ["Mushuk o'tiradi.", "Men itni ko'raman.", "Quyosh issiq.", "Onam va dadam meni yaxshi ko'radilar."],
        assignments: [
          "Ushbu jumlani baland ovozda o'qing: 'It tez yuguradi.'",
          "Kitobdan 'B' harfi bilan boshlanadigan 3 ta so'z toping",
          "O'qiganingizda nimani ko'rasiz: 'Katta qizil to'p'",
          "Oilangizga qisqa hikoya o'qing",
        ],
      },
      computer: {
        title: "Informatika",
        emoji: "💻",
        lesson:
          "Kompyuterlar bizga ko'p ishlarni bajarishga yordam beradi! Biz sichqoncha (bosish va harakatlantirish), klaviatura (harflarni yozish) va dasturlarni ochish haqida o'rganamiz. Internetda doimo xavfsiz bo'ling!",
        examples: [
          "Sichqoncha: Narsalarni tanlash uchun chap tugmani bosing",
          "Klaviatura: So'zlarni yozish uchun harflarni bosing",
          "Kompyuter qismlari: Monitor (ekran), Sichqoncha, Klaviatura",
          "Internet qoidasi: Hech qachon parolingizni bo'lishmang!",
        ],
        assignments: [
          "Sichqonchani 10 marta bosishni mashq qiling",
          "Klaviaturada ismingizni yozing",
          "Kompyuterning 3 ta qismini chizing va belgilang",
          "Kompyuterda qiladigan 2 ta ishni ro'yxatlang",
        ],
      },
      english: {
        title: "Ingliz tili",
        emoji: "🇬🇧",
        lesson:
          "Salom! Keling, ingliz tilini birgalikda o'rganaylik! Biz salomlashish, ranglar, raqamlar va oddiy so'zlardan boshlaymiz. So'zlarni baland ovozda aytishni mashq qiling!",
        examples: [
          "Salomlashish: Hello, Good morning, Goodbye",
          "Ranglar: Red (qizil), Blue (ko'k), Yellow (sariq), Green (yashil)",
          "Raqamlar: One (bir), Two (ikki), Three (uch), Four (to'rt), Five (besh)",
          "Oila: Mom (ona), Dad (ota), Sister (singil), Brother (aka)",
        ],
        assignments: [
          "5 kishiga 'Hello' va 'Goodbye' deb ayting",
          "Xonangizda ko'radigan 5 ta rangni nomlang",
          "Ingliz tilida 1 dan 10 gacha sanang",
          "Oilangizni chizing va inglizcha belgilang",
        ],
      },
      russian: {
        title: "Rus tili",
        emoji: "🇷🇺",
        lesson:
          "Привет! Biz rus tilini o'rganyapmiz! Kirill alifbosidan boshlang. 'мама' (ona), 'папа' (ota) kabi asosiy so'zlar va 'привет' (salom) kabi salomlashishni o'rganing.",
        examples: ["Привет - Salom", "Спасибо - Rahmat", "Мама - Ona", "Папа - Ota"],
        assignments: [
          "Yozing va ayting: Привет (Salom)",
          "3 ta rus harfini o'rganing: А, Б, В",
          "Kimgadir 'Rahmat' (Спасибо) deb ayting",
          "Oilangizni chizing va ruscha belgilang",
        ],
      },
    },
    2: {
      math: {
        title: "Matematika",
        emoji: "🔢",
        lesson:
          "2-sinfda biz 100 gacha bo'lgan sonlar bilan ishlaymiz! Biz kattaroq sonlarni qo'shish va ayirishni, o'nlik va birlikni tushunishni o'rganamiz va shakllar va naqshlar haqida o'rganishni boshlaymiz.",
        examples: [
          "24 + 15 = 39 (O'nliklarni qo'shing: 20+10=30, Birliklarni qo'shing: 4+5=9)",
          "56 - 23 = 33 (O'nliklarni ayiring: 50-20=30, Birliklarni ayiring: 6-3=3)",
          "O'rindosh qiymat: 47 = 4 o'nlik + 7 birlik",
          "Naqshlar: 2, 4, 6, 8, 10 (2 tadan sanash)",
        ],
        assignments: [
          "Yeching: 35 + 27 = ?",
          "Yeching: 68 - 34 = ?",
          "Qaysi son 3 o'nlik va 5 birlikdan iborat?",
          "Naqshni davom ettiring: 5, 10, 15, 20, ___",
        ],
      },
      native: {
        title: "Ona tili",
        emoji: "📝",
        lesson:
          "Endi biz jumlalar tuzamiz! Jumla bosh harf bilan boshlanadi va nuqta bilan tugaydi. Otlar (odamlar, joylar, narsalar) va fe'llar (harakat so'zlari) haqida o'rganing. To'liq fikrlarni yozing!",
        examples: [
          "Ot: mushuk, maktab, kitob (narsalarni nomlash so'zlari)",
          "Fe'l: yugurish, sakrash, yozish (harakat so'zlari)",
          "To'liq jumla: 'Bola tez yuguradi.'",
          "Bosh harflar: Nomlarni doimo bosh harf bilan yozing - 'Sardor o'ynaydi.'",
        ],
        assignments: [
          "Kuningiz haqida 3 ta to'liq jumla yozing",
          "Otlarni doira qiling: 'It suyakni yedi'",
          "Fe'llarni chizing: 'U sakraydi va qo'shiq aytadi'",
          "Sevimli hayvoningingiz haqida jumla yozing",
        ],
      },
      reading: {
        title: "O'qish",
        emoji: "📚",
        lesson:
          "Uzunroq hikoyalarni o'qish vaqti keldi! Ifoda bilan o'qishni mashq qiling - ovozingizni baland va past qiling. O'qigandan keyin hikoya nimalar haqida ekanligini kimgadir ayting. Bu 'xulosalash' deb ataladi.",
        examples: [
          "Tuyg'u bilan o'qing: 'Voy! Bu ajoyib!' (hayajonli ovoz bilan)",
          "Savollar bering: 'Keyin nima bo'ldi?'",
          "Xulosalash: 'Bu hikoya jasur kichik sichqon haqida.'",
          "Yangi so'zlar: Bilmagan so'zlaringizni toping va ular haqida so'rang",
        ],
        assignments: [
          "Hikoyani o'qing va kimgadir asosiy g'oyasini ayting",
          "5 ta yangi so'z toping va ularning ma'nosini yozing",
          "Oilangizga ifoda bilan bir sahifa o'qing",
          "Hikoyaning boshi, o'rtasi va oxirini chizing",
        ],
      },
      computer: {
        title: "Informatika",
        emoji: "💻",
        lesson:
          "Keling, dasturlarni o'rganaylik! Fayllarni saqlashni, papkalar yaratishni va oddiy chizish yoki yozish dasturlaridan foydalanishni o'rganing. Shuningdek, internetda xavfsiz bo'lish va boshqalarga mehribon bo'lishni o'rganamiz.",
        examples: [
          "Saqlash: Ishingizni saqlash uchun 'Fayl' ni bosing, keyin 'Saqlash' ni bosing",
          "Papkalar: Fayllarni qutilarda o'yinchoqlarni tartibga solish kabi tartibga soling",
          "Xavfsizlik: Onlayn do'stlar bilan haqiqiy hayotda hech qachon uchrashmang",
          "Mehr-shafqat: Yomon xabarlar emas, balki yaxshi xabarlar yozing",
        ],
        assignments: [
          "'Mening ishim' nomli papka yarating",
          "Qisqa paragraf yozing va uni saqlang",
          "Kompyuter dasturi yordamida rasm chizing",
          "3 ta internet xavfsizligi qoidasini ro'yxatlang",
        ],
      },
      english: {
        title: "Ingliz tili",
        emoji: "🇬🇧",
        lesson:
          "Ingliz tilida lug'atimizni kengaytirish! Oila a'zolari, hayvonlar, ovqatlar va oddiy harakatlar haqida o'rganing. 'I like apples' (Men olmani yaxshi ko'raman) yoki 'The cat is sleeping' (Mushuk uxlayapti) kabi oddiy jumlalar tuzishni mashq qiling.",
        examples: [
          "Oila: grandmother (buvi), grandfather (bobo), aunt (xola), uncle (amaki)",
          "Hayvonlar: cat (mushuk), dog (it), bird (qush), fish (baliq), elephant (fil)",
          "Ovqat: apple (olma), bread (non), milk (sut), chicken (tovuq), rice (guruch)",
          "Jumlalar: 'I like ice cream.' (Men muzqaymoqni yaxshi ko'raman.) 'She has a dog.' (Unda it bor.)",
        ],
        assignments: [
          "Oila a'zolari uchun 5 ta ingliz so'zini yozing",
          "5 ta hayvonni inglizcha nomlang va chizing",
          "3 ta jumla yozing: 'I like ___' (Men ___ ni yaxshi ko'raman)",
          "Bugun nima yeganingizni inglizcha ayting",
        ],
      },
      russian: {
        title: "Rus tili",
        emoji: "🇷🇺",
        lesson:
          "Kirill alifbosi va oddiy so'zlarni o'rganishni davom ettiring. Qisqa rus so'zlarini va jumlalarini o'qishni mashq qiling. 1 dan 10 gacha raqamlar va umumiy iboralarni o'rganing.",
        examples: [
          "Raqamlar: один (1), два (2), три (3)",
          "Ranglar: красный (qizil), синий (ko'k)",
          "Iboralar: Как дела? (Qalaysiz?)",
          "So'zlar: дом (uy), кот (mushuk), книга (kitob)",
        ],
        assignments: [
          "1 dan 10 gacha raqamlarni ruscha yozing",
          "5 ta rang nomlarini ruscha o'rganing va ayting",
          "3 ta oddiy rus so'zini o'qing va nusxa ko'chiring",
          "Kimgadir ruscha salomlashishni mashq qiling",
        ],
      },
    },
    3: {
      math: {
        title: "Matematika",
        emoji: "🔢",
        lesson:
          "3-sinf ko'paytirish va bo'lishni olib keladi! Ko'paytirish takroriy qo'shish (3 × 4 degani 4 ning 3 ta guruhi). Bo'lish teng bo'lish. Shuningdek, biz kasrlar haqida o'rganamiz - butunning qismlari!",
        examples: [
          "3 × 4 = 12 (4 ning 3 ta guruhi)",
          "12 ÷ 3 = 4 (12 ni 3 ta guruhga bo'lish)",
          "Kasr: 1/2 ikki teng qismdan bitta qismni bildiradi (yarmi)",
          "Masala: 'Agar 15 ta konfetingiz va 3 ta do'stingiz bo'lsa, har biriga nechtadan tegadi?'",
        ],
        assignments: [
          "Yeching: 6 × 7 = ?",
          "Yeching: 24 ÷ 4 = ?",
          "Doira chizing va uning 1/4 qismini bo'yang",
          "Ko'paytirish masalasini tuzing",
        ],
      },
      native: {
        title: "Ona tili",
        emoji: "📝",
        lesson:
          "Keling, yozishni yaxshilaylik! Sifatdoshlar (ta'riflovchi so'zlar) va paragraflar qanday yozilishi haqida o'rganing. Paragrafda asosiy g'oya va qo'llab-quvvatlovchi tafsilotlar bor. Boshi, o'rtasi va oxiri bo'lgan hikoyalar yozishni mashq qiling.",
        examples: [
          "Sifatdoshlar: katta, kichik, baxtli, ko'k, tez",
          "Paragraf tuzilishi: Mavzu jumlasi + tafsilotlar + xulosa",
          "Hikoya qismlari: Boshlanish (tanishish), O'rta (harakat), Oxir (xulosa)",
          "Ta'riflovchi yozuv: 'Yumshoq, oq mushuk sekin xirilladi.'",
        ],
        assignments: [
          "Sevimli mashg'ulotingiz haqida paragraf yozing",
          "Ushbu jumlaga 3 ta sifatdosh qo'shing: 'It ___ yugurdi ___'",
          "Boshi, o'rtasi va oxiri bo'lgan qisqa hikoya yozing",
          "Eng yaxshi do'stingizni 5 ta sifatdosh bilan tasvirlang",
        ],
      },
      reading: {
        title: "O'qish",
        emoji: "📚",
        lesson:
          "Tushunish uchun o'qish! O'qiganingizda, qahramonlar (kim), muhit (qayerda va qachon) va syujet (nima sodir bo'ladi) haqida o'ylang. Keyin nima bo'lishini taxmin qiling!",
        examples: [
          "Qahramonlar: Hikoyada kim bor? Ular qanday?",
          "Muhit: Hikoya qayerda sodir bo'ladi? Qachon?",
          "Syujet: Qahramonlar qanday muammoga duch keladi? Ular uni qanday hal qiladi?",
          "Taxmin: 'Menimcha, qahramon xazinani topadi, chunki...'",
        ],
        assignments: [
          "Bir bobni o'qing va asosiy qahramonlarni ro'yxatlang",
          "Sevimli hikoyangizning muhitini tasvirlang",
          "Qahramon qanday muammoni hal qildi?",
          "Kitobingizda keyin nima bo'lishini taxmin qiling va nima uchun",
        ],
      },
      computer: {
        title: "Informatika",
        emoji: "💻",
        lesson:
          "Dasturlashga kirish! Dasturlash kompyuterga ko'rsatmalar berish. Biz ketma-ketliklar (tartibdagi qadamlar) va tsikllardan (takrorlanadigan harakatlar) foydalanamiz. Oddiy blokli dasturlash o'yinlarini sinab ko'ring!",
        examples: [
          "Ketma-ketlik: Avval buni qiling, keyin uni qiling, nihoyat buni qiling",
          "Tsikl: '5 marta sakra' ni takrorlang",
          "Algoritm: Muammoni hal qilish uchun qadam-baqadam ko'rsatmalar",
          "Xatolarni tuzatish: Koddagi xatolarni topish va tuzatish",
        ],
        assignments: [
          "Sendvich tayyorlash bo'yicha ko'rsatmalar yozing (algoritm)",
          "Ketma-ketlik yarating: Tishlaringizni qanday yuvasiz",
          "Oddiy takrorlanuvchi naqsh yarating (tsikl)",
          "Asosiy dasturlash o'yinini onlayn sinab ko'ring (o'qituvchi/ota-onadan so'rang)",
        ],
      },
      english: {
        title: "Ingliz tili",
        emoji: "🇬🇧",
        lesson:
          "Ingliz tilimizni kengaytirish! Murakkabroq jumlalar, hozirgi zamon fe'llari va ta'riflovchi lug'atni o'rganing. Suhbatlarni va savollar berishni mashq qiling.",
        examples: [
          "Hozirgi zamon: I eat (men yeyман), You run (siz yugurasiz), He reads (u o'qiydi), She writes (u yozadi)",
          "Savollar: What? (Nima?) Where? (Qayerda?) When? (Qachon?) Why? (Nega?) How? (Qanday?)",
          "Suhbat: 'How are you?' (Qalay sizning ahvolingiz?) 'I am fine, thank you.' (Yaxshi, rahmat.)",
          "Ta'riflar: 'The tall, green tree has many leaves.' (Baland, yashil daraxtda ko'p barglar bor.)",
        ],
        assignments: [
          "Hozirgi zamon fe'llaridan foydalangan holda 5 ta jumla yozing",
          "Inglizcha 5 ta savol bering va javob bering",
          "Sinfingizni 5 ta ingliz jumlasida tasvirlang",
          "Kimgadir inglizcha 2 daqiqalik suhbat qiling",
        ],
      },
      russian: {
        title: "Rus tili",
        emoji: "🇷🇺",
        lesson:
          "Oddiy rus matnlarini o'qish! Qisqa hikoyalar va dialoglarni o'qishni mashq qiling. Rus tilining asosiy grammatikasi haqida bilib oling va kundalik so'zlar bilan lug'atingizni kengaytiring.",
        examples: [
          "O'qish: 'Мама готовит обед' (Ona tushlik tayyorlayapti)",
          "Dialog: 'Привет! Как дела?' 'Хорошо, спасибо!'",
          "Lug'at: школа (maktab), друг (do'st), учитель (o'qituvchi)",
          "Grammatika: Asosiy jumla tuzilishi",
        ],
        assignments: [
          "Qisqa rus paragrafini baland ovozda o'qing",
          "Kuningiz haqida 5 ta rus jumlasini yozing",
          "10 ta yangi rus so'zini o'rganing va ularni jumlalarda ishlating",
          "Sherik bilan oddiy rus dialogini mashq qiling",
        ],
      },
    },
    4: {
      math: {
        title: "Matematika",
        emoji: "🔢",
        lesson:
          "4-sinf matematikasi kattaroq sonlar, o'nlik kasrlar va murakkabroq kasrlar bilan ishlashni o'z ichiga oladi. Shuningdek, biz burchaklar, yuza va perimetr haqida o'rganamiz. Muammolarni hal qilish yanada qiyinlashadi!",
        examples: [
          "O'nlik kasrlar: 3.5 = 3 va 5 o'ndan bir qism",
          "Kasrlar: 3/4 + 1/4 = 4/4 = 1 butun",
          "Yuza: Uzunlik × Kenglik (5sm × 3sm to'rtburchak yuzasi 15sm²)",
          "Burchaklar: To'g'ri burchak = 90°, To'g'ri chiziq burchagi = 180°",
        ],
        assignments: [
          "Yeching: 2.5 + 1.75 = ?",
          "Kasrlarni qo'shing: 2/5 + 1/5 = ?",
          "To'rtburchakning yuzasini toping: 8sm × 6sm",
          "Tomoni 7sm bo'lgan kvadratning perimetrini hisoblang",
        ],
      },
      native: {
        title: "Ona tili",
        emoji: "📝",
        lesson:
          "Ilg'or yozish ko'nikmalari! Turli xil yozuv turlari haqida bilib oling: hikoya (hikoyalar), ma'lumot beruvchi (faktlar) va fikr (nima deb o'ylaysiz). 'chunki', 'garchi' va 'ammo' kabi bog'lovchilar bilan murakkab jumlalardan foydalaning.",
        examples: [
          "Hikoya: Dialog va tasvir bilan hikoya ayting",
          "Ma'lumot beruvchi: 'Itlar sodiq uy hayvonlari, chunki ular egalar bilan bog'lanadi.'",
          "Fikr: 'Menimcha, o'qish muhim, chunki u tasavvurni yaxshilaydi.'",
          "Bog'lovchilar: va, lekin, yoki, chunki, garchi, ammo",
        ],
        assignments: [
          "Dialog bilan hikoya (1 sahifa) yozing",
          "Sevimli hayvoningingiz haqida ma'lumot beruvchi paragraf yozing",
          "Maktab formasi haqida 3 ta sabab bilan fikringizni yozing",
          "Bog'lovchilar yordamida jumlalarni birlashtiring: 'Men pitsani yaxshi ko'raman ___ singlim pasta yaxshi ko'radi'",
        ],
      },
      reading: {
        title: "O'qish",
        emoji: "📚",
        lesson:
          "Chuqur o'qishni tushunish! Mavzularni (katta g'oyani) qidiring, qahramonlarning motivatsiyasini tahlil qiling (ular nima uchun shunday qiladi) va turli matnlarni solishtiring. Xulosa chiqaring - muallif to'g'ridan-to'g'ri aytmaydigan narsalarni aniqlang.",
        examples: [
          "Mavzu: 'Hikoya bizga halollik muhimligini o'rgatadi.'",
          "Qahramon motivatsiyasi: 'U yordam berdi, chunki u mehribon va g'amxo'r.'",
          "Xulosa: 'U qashshoqlanib ketdi va jo'nab ketdi' u xafa ekanligini ko'rsatadi.",
          "Solishtirish: Bu ikki hikoya qanday o'xshash? Farqli?",
        ],
        assignments: [
          "Hozirgi kitobingizning mavzusi nima?",
          "Bosh qahramon nima uchun bu tanlovni qildi?",
          "Hikoyadagi tafsilotlarga asoslanib 3 ta xulosa chiqaring",
          "Turli kitoblardan ikki qahramonni solishtiring",
        ],
      },
      computer: {
        title: "Informatika",
        emoji: "💻",
        lesson:
          "Murakkab dasturlash tushunchalari! Shartlar (agar-keyin iboralari), o'zgaruvchilar (ma'lumotni saqlash) va interaktiv dasturlar yaratish haqida bilib oling. Kompyuterlar qanday qarorlar qabul qilishini tushunish.",
        examples: [
          "Shart: AGAR yomg'ir yog'sa, KEYIN soyabon olib boring",
          "O'zgaruvchi: ball = 10 (raqamni saqlash)",
          "Shart bilan tsikl: ball < 100 bo'lsa, o'ynashda davom eting",
          "Interaktiv: Foydalanuvchi tugmani bosadi → dastur javob beradi",
        ],
        assignments: [
          "Dastur yozing: 'Agar och bo'lsa, keyin gazak yeydi'",
          "Yoshingizni saqlash uchun o'zgaruvchi yarating",
          "Qoidalar bilan oddiy o'yin loyihalash (qog'ozda)",
          "Svetofor shartlardan qanday foydalanishini tushuntiring",
        ],
      },
      english: {
        title: "Ingliz tili",
        emoji: "🇬🇧",
        lesson:
          "Ravonroq inglizcha muloqot! O'tgan va kelajak zamonlarni o'rganing, inglizcha paragraflar yozing va uzoqroq suhbatlar qiling. Akademik lug'atni kengaytiring.",
        examples: [
          "O'tgan zamon: I went (men bordim), She ate (u yedi), They played (ular o'ynashdi)",
          "Kelajak zamon: I will go (men boraman), She will eat (u yeydi), They will play (ular o'ynaydilar)",
          "Paragraf: Mavzu jumlasi + 3 ta tafsilot + xulosa",
          "Akademik so'zlar: analyze (tahlil qilish), compare (solishtirish), explain (tushuntirish), describe (tasvirlash)",
        ],
        assignments: [
          "So'nggi ta'tilingiz haqida paragraf yozing (o'tgan zamon)",
          "Kelajak rejalaringizni 5 ta jumlada tasvirlang (kelajak zamon)",
          "10 ta akademik ingliz so'zini o'rganing va ularni jumlalarda ishlating",
          "Do'stingizga inglizcha xat yozing",
        ],
      },
      russian: {
        title: "Rus tili",
        emoji: "🇷🇺",
        lesson:
          "Ilg'or rus tilida o'qish va yozish! Uzoqroq matnlarni o'qing, grammatika qoidalarini tushunish va qisqa insho yozing. Fe'l tuslanishi va ot kelishiklarini mashq qiling.",
        examples: [
          "Fe'l tuslanishi: я читаю, ты читаешь, он читает",
          "O'qishni tushunish: O'qing va savollarga javob bering",
          "Yozish: 5 jumlali paragraflar tuzing",
          "Grammatika: Ot kelishiklari (nominativ, akkuzativ va boshqalar)",
        ],
        assignments: [
          "Rus hikoyasini o'qing va xulosa qiling",
          "3 ta umumiy rus fe'lini tuslanish qiling",
          "Maktabingiz haqida ruscha paragraf yozing",
          "10 ta inglizcha jumlani ruscha tarjima qiling",
        ],
      },
    },
  }

  return (
    content[grade]?.[subject] || {
      title: "Fan",
      emoji: "📚",
      lesson: "Ushbu fanga xush kelibsiz! Kontent ishlab chiqilmoqda.",
      examples: ["Tez orada misol..."],
      assignments: ["Tez orada mashq topshirig'i..."],
    }
  )
}
