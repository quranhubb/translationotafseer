// Comprehensive Tafseer & Verse Analysis for Para 2 (Surah Al-Baqarah Verses 142 to 163)
// Based on Tafseer Maarif-ul-Quran (Grand Mufti Muhammad Shafi رحمہ اللہ) and classical exegesis

export interface Para2AyahDetail {
  arabic: string;
  translationUr: string;
  translationEn: string;
  words: { arabic: string; transliteration?: string; translationEn: string; translationUr: string }[];
  tafseerUr: string;
  tafseerEn: string;
}

export const PARA2_VERSES_PART1: Record<number, Para2AyahDetail> = {
  142: {
    arabic: '۞ سَيَقُولُ السُّفَهَاءُ مِنَ النَّاسِ مَا وَلَّاهُمْ عَن قِبْلَتِهِمُ الَّتِي كَانُوا عَلَيْهَا ۚ قُل لِّلَّهِ الْمَشْرِقُ وَالْمَغْرِبُ ۚ يَهْدِي مَن يَشَاءُ إِلَىٰ صِرَاطٍ مُّسْتَقِيمٍ',
    translationUr: 'عنقریب نادان لوگ کہیں گے کہ ان (مسلمانوں) کو ان کے اس قبلہ سے کس چیز نے پھیر دیا جس پر وہ پہلے تھے؟ آپ فرما دیجیے کہ مشرق اور مغرب سب اللہ ہی کے ہیں، وہ جسے چاہتا ہے صراطِ مستقیم کی ہدایت عطا فرماتا ہے۔',
    translationEn: 'The foolish among the people will say, "What has turned them away from their Qiblah which they used to face?" Say, "To Allah belongs the east and the west. He guides whom He wills to a straight path."',
    words: [
      { arabic: '۞ سَيَقُولُ', transliteration: 'Sayaqoolu', translationEn: 'Will say', translationUr: 'عنقریب کہیں گے' },
      { arabic: 'السُّفَهَاءُ', transliteration: 'as-sufaha\'u', translationEn: 'the foolish', translationUr: 'بے وقوف و نادان لوگ' },
      { arabic: 'مِنَ النَّاسِ', transliteration: 'mina an-nas', translationEn: 'among the people', translationUr: 'لوگوں میں سے' },
      { arabic: 'مَا وَلَّاهُمْ', transliteration: 'ma wallahum', translationEn: 'What has turned them', translationUr: 'کس چیز نے پھیر دیا ان کو' },
      { arabic: 'عَن قِبْلَتِهِمُ', transliteration: '\'an qiblatihimu', translationEn: 'from their Qiblah', translationUr: 'ان کے قبلہ سے' },
      { arabic: 'الَّتِي كَانُوا عَلَيْهَا', transliteration: 'allatee kanoo \'alayha', translationEn: 'which they used to face', translationUr: 'جس پر وہ پہلے قائم تھے' },
      { arabic: 'قُل لِّلَّهِ', transliteration: 'Qul lillahi', translationEn: 'Say: To Allah belongs', translationUr: 'آپ فرما دیجیے: اللہ ہی کی ملکیت ہے' },
      { arabic: 'الْمَشْرِقُ وَالْمَغْرِبُ', transliteration: 'al-mashriqu wal-maghrib', translationEn: 'the east and the west', translationUr: 'مشرق اور مغرب' },
      { arabic: 'يَهْدِي مَن يَشَاءُ', transliteration: 'yahdee man yasha\'u', translationEn: 'He guides whom He wills', translationUr: 'وہ ہدایت دیتا ہے جسے چاہتا ہے' },
      { arabic: 'إِلَىٰ صِرَاطٍ مُّسْتَقِيمٍ', transliteration: 'ila siratin mustaqeem', translationEn: 'to a straight path', translationUr: 'سیدھے راستے کی طرف' }
    ],
    tafseerUr: `# آیت ۱۴۲ — دوسرے پارے کا آغاز: مشرق و مغرب سب اللہ کے ہیں

### ۞ سَيَقُولُ السُّفَهَاءُ مِنَ النَّاسِ مَا وَلَّاهُمْ عَن قِبْلَتِهِمُ الَّتِي كَانُوا عَلَيْهَا ۚ قُل لِّلَّهِ الْمَشْرِقُ وَالْمَغْرِبُ ۚ يَهْدِي مَن يَشَاءُ إِلَىٰ صِرَاطٍ مُّسْتَقِيمٍ

**ترجمہ (مفہوم):**
عنقریب نادان لوگ کہیں گے: "انہیں ان کے پہلے قبلے سے کس چیز نے پھیر دیا؟" کہہ دو: "مشرق اور مغرب سب اللہ ہی کے ہیں؛ وہ جسے چاہتا ہے سیدھے راستے کی طرف ہدایت دیتا ہے۔"

![کعبہ شریف اور حرم کا پُر نور صحن — مشرق و مغرب سب اللہ کے حکم کے تابع ہیں](/src/assets/images/kabah_sacred_sanctuary_1794589556284.jpg)

---

## جب قبلہ بدلا تو لوگوں نے کیا کہا؟
اس آیت سے **قرآن مجید کا دوسرا پارہ (سیقول)** شروع ہوتا ہے!

ہجرتِ مدینہ کے بعد تقریباً **۱۶ سے ۱۷ مہینے** تک نبی کریم ﷺ اور صحابہ کرامؓ بیت المقدس (مسجدِ اقصیٰ) کی طرف رخ کر کے نماز پڑھتے رہے۔ پھر جب اللہ کے حکم سے قبلہ دوبارہ **خانہ کعبہ (مکہ مکرمہ)** کی طرف پھیرا گیا، تو مدینہ کے مخالفین، منافقین اور معترضین کو تنقید کا ایک نیا بہانہ مل گیا۔

قرآن نے یہ اعتراض ہونے سے پہلے ہی پیشین گوئی کر دی: **"عنقریب نادان لوگ کہیں گے..."**

انہوں نے طعنہ دیا: *"یہ کیسا دین ہے؟ پہلے اس طرف نماز پڑھتے تھے، اب دوسری طرف مڑ گئے!"*

---

## انہیں "نادان" کیوں کہا گیا؟
کسی کا مذاق اڑانے کے لیے نہیں—بلکہ ایک گہری حقیقت سمجھانے کے لیے!

وہ لوگ یہ نہیں سمجھ سکے کہ **کسی سمت کی اپنی کوئی خدائی نہیں ہوتی۔** چاہے بیت المقدس ہو یا کعبہ، تمام مشرق و مغرب، شمال و جنوب اللہ ہی کی ملکیت ہیں۔

**"قُل لِّلَّهِ الْمَشْرِقُ وَالْمَغْرِبُ"** — کہہ دو: مشرق اور مغرب سب اللہ ہی کے ہیں!

اگر اللہ نے کل بیت المقدس کی طرف منہ کرنے کا حکم دیا تو اطاعت وہاں تھی۔ اور جب آج اس نے کعبہ کی طرف رخ کرنے کا حکم دیا تو اطاعت یہاں ہے۔ **مومن سمت کا پجاری نہیں—رب کے حکم کا مطیع ہوتا ہے!**

[سوال: نماز میں قبلہ کی طرف منہ کرنا کیوں ضروری ہے جب اللہ ہر جگہ موجود ہے؟ | جواب: اللہ کسی ایک سمت میں قید نہیں، لیکن اس نے امت کو ایک دل، ایک صف اور ایک مرکز پر متحد کرنے کے لیے کعبہ کو عبادت کی سمت مقرر فرمایا ہے۔ اس سے دنیا بھر کے کروڑوں مسلمان ایک ہی مرکز کی طرف جھکتے ہیں۔]

---

## جب لوگ آپ کے صحیح بدلاؤ پر تنقید کریں
آج کی زندگی میں بھی ایسا اکثر ہوتا ہے: جب آپ بری عادت چھوڑ کر نماز شروع کرتے ہیں، یا اپنی سوچ اور راستہ اللہ کی خاطر بہتر بناتے ہیں، تو کچھ لوگ ضرور طعنہ دیتے ہیں: *"ارے، کل تک تو تم ویسے تھے، آج اچانک کیسے بدل گئے؟"*

یہ آیت آپ کے دل کو مضبوط کرتی ہے: **لوگوں کے شور پر نہیں، اللہ کے حکم پر چلو!** جو لوگ تبدیلی کا مطلب نہیں سمجھتے وہ بولتے رہتے ہیں—لیکن اللہ سچے بندے کو سیدھے راستے پر قائم رکھتا ہے۔

[سوال: لفظ 'السُّفَهَاء' سے کون لوگ مراد ہیں؟ | جواب: وہ کم فہم اور ہٹ دھرم لوگ (چاہے مخالف علماء ہوں، منافقین ہوں یا مشرکین) جو اصل حکمت سمجھنے کے بجائے صرف اعتراض اور وسوسے پھیلانے میں لگے رہے۔]

---

# زندگی کا سبق
**سمتیں، عادتیں اور رائے بدل سکتی ہیں—مگر اصل وفا اللہ کے حکم سے ہے! جب وہ رخ بدلنے کو کہے، تو لوگوں کی باتوں سے ڈرے بغیر فوراً مڑ جاؤ۔**`,
    tafseerEn: `# Ayah 142 — The Opening of Para 2: East and West Both Belong to Allah

### ۞ سَيَقُولُ السُّفَهَاءُ مِنَ النَّاسِ مَا وَلَّاهُمْ عَن قِبْلَتِهِمُ الَّتِي كَانُوا عَلَيْهَا ۚ قُل لِّلَّهِ الْمَشْرِقُ وَالْمَغْرِبُ ۚ يَهْدِي مَن يَشَاءُ إِلَىٰ صِرَاطٍ مُّسْتَقِيمٍ

**Translation (meaning):**
The foolish among the people will say, "What has turned them away from their previous Qiblah?" Say, "To Allah belongs the east and the west. He guides whom He wills to a straight path."

![Illuminated sanctuary of the Ka'bah at twilight — the unifying center of prayer](/src/assets/images/kabah_sacred_sanctuary_1794589556284.jpg)

---

## When the Direction of Prayer Changed
With this verse opens the **second Juz (Para 2 — Sayaqool)** of the Qur'an—and one of the most defining moments in early Muslim history.

For roughly **16 to 17 months** after migrating to Medina, Prophet Muhammad ﷺ and his companions prayed facing Bayt al-Maqdis (Jerusalem). When Allah commanded them to turn toward the **Ka'bah in Makkah**, critics eagerly jumped on the change: *"What made them abandon their old direction? Why do they keep switching?"*

Before the chatter even spread, Allah foretold it with one word: **"Sayaqool"**—*soon they will say.*

---

## Why Were Those Critics Called "Foolish"?
Because they mistook a **direction** for **God Himself**.

No compass point owns sanctity on its own. Allah answers with calm majesty:

**"To Allah belongs the east and the west."**

Yesterday, when Allah commanded prayer toward Jerusalem, obedience lived in facing Jerusalem. Today, when Allah commands prayer toward Makkah, obedience lives in facing Makkah. A true believer doesn't worship geography—**a believer worships Allah by obeying whatever He asks.**

[QUESTION: If Allah is not limited to one direction, why do Muslims all face the Ka'bah in prayer? | ANSWER: Facing one Qiblah doesn't limit Allah—it unites His servants. From every continent and time zone, millions of hearts face a single humble house, reminding us we are one family bowing to One Creator.]

---

## When People Mock a Change for the Better
Think about how closely this touches modern life. Whenever a person leaves behind bad habits, starts guarding their prayers, or changes course to obey Allah, voices inevitably whisper: *"Look at them—yesterday they were just like us, and suddenly they've changed!"*

This ayah hands you quiet confidence: **you don't owe your obedience to people's expectations.** Let the critics talk. Walk toward the direction Allah loves, and trust Him to keep your feet on the straight path.

[QUESTION: Who were "as-Sufaha" (the foolish ones) in this ayah? | ANSWER: Critics among the opponents, hypocrites, and skeptics who turned a wise divine command into mockery instead of pausing to understand that all directions belong to Allah.]

---

# Life Lesson
**A believer's loyalty is never trapped in a habit or a compass direction—it belongs to Allah. When His command asks you to turn, turn without fear of what crowds will say.**`
  },

  143: {
    arabic: 'وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا لِّتَكُونُوا شُهَدَاءَ عَلَى النَّاسِ وَيَكُونَ الرَّسُولُ عَلَيْكُمْ شَهِيدًا ۗ وَمَا جَعَلْنَا الْقِبْلَةَ الَّتِي كُنتَ عَلَيْهَا إِلَّا لِنَعْلَمَ مَن يَتَّبِعُ الرَّسُولَ مِمَّن يَنقَلِبُ عَلَىٰ عَقِبَيْهِ ۚ وَإِن كَانَتْ لَكَبِيرَةً إِلَّا عَلَى الَّذِينَ هَدَى اللَّهُ ۗ وَمَا كَانَ اللَّهُ لِيُضِيعَ إِيمَانَكُمْ ۚ إِنَّ اللَّهَ بِالنَّاسِ لَرَءُوفٌ رَّحِيمٌ',
    translationUr: 'اور اسی طرح ہم نے تمہیں ایک معتدل اور بہترین امت بنایا تاکہ تم تمام لوگوں پر گواہ بنو اور یہ رسول (ﷺ) تم پر گواہ بنیں، اور آپ جس قبلہ پر پہلے تھے ہم نے اسے صرف اس لیے مقرر کیا تھا تاکہ ہم جان لیں کہ کون رسول کی پیروی کرتا ہے اور کون الٹے پاؤں پھر جاتا ہے، اور یہ بات بہت بھاری تھی مگر ان پر نہیں جنہیں اللہ نے ہدایت دی، اور اللہ تمہارے ایمان (بیت المقدس کی طرف پڑھی گئی نمازوں) کو ہرگز ضائع نہیں کرے گا، بے شک اللہ لوگوں پر بہت مہربان، نہایت رحم فرمانے والا ہے۔',
    translationEn: 'And thus We have made you a just, balanced community that you will be witnesses over the people and the Messenger will be a witness over you. And We did not make the Qiblah which you used to face except that We might make evident who would follow the Messenger from who would turn back on his heels. And indeed, it was difficult except for those whom Allah has guided. And never would Allah allow your faith to be lost. Indeed Allah is, to the people, Kind and Merciful.',
    words: [
      { arabic: 'وَكَذَٰلِكَ', transliteration: 'Wa kathalika', translationEn: 'And thus', translationUr: 'اور اسی طرح' },
      { arabic: 'جَعَلْنَاكُمْ', transliteration: 'ja\'alnakum', translationEn: 'We have made you', translationUr: 'ہم نے تمہیں بنایا' },
      { arabic: 'أُمَّةً وَسَطًا', transliteration: 'ummatan wasatan', translationEn: 'a just/balanced community', translationUr: 'ایک معتدل و بہترین امت' },
      { arabic: 'لِّتَكُونُوا شُهَدَاءَ', transliteration: 'litakoonoo shuhada\'a', translationEn: 'that you will be witnesses', translationUr: 'تاکہ تم گواہ بنو' },
      { arabic: 'عَلَى النَّاسِ', transliteration: '\'ala an-nas', translationEn: 'over the people', translationUr: 'تمام انسانوں پر' },
      { arabic: 'وَيَكُونَ الرَّسُولُ', transliteration: 'wa yakuna ar-rasoolu', translationEn: 'and the Messenger will be', translationUr: 'اور ہوں رسول (ﷺ)' },
      { arabic: 'عَلَيْكُمْ شَهِيدًا', transliteration: '\'alaykum shaheeda', translationEn: 'a witness over you', translationUr: 'تم پر گواہ' },
      { arabic: 'وَمَا كَانَ اللَّهُ', transliteration: 'wa ma kana Allahu', translationEn: 'And never would Allah', translationUr: 'اور اللہ کی یہ شان نہیں کہ' },
      { arabic: 'لِيُضِيعَ إِيمَانَكُمْ', transliteration: 'liyudee\'a eemanakum', translationEn: 'let your faith/prayers be lost', translationUr: 'ضائع کرے تمہارے ایمان (نمازوں) کو' },
      { arabic: 'إِنَّ اللَّهَ بِالنَّاسِ', transliteration: 'inna Allaha bin-nasi', translationEn: 'Indeed Allah to people is', translationUr: 'بے شک اللہ لوگوں پر' },
      { arabic: 'لَرَءُوفٌ رَّحِيمٌ', transliteration: 'lara\'oofun raheem', translationEn: 'Full of Kindness, Most Merciful', translationUr: 'بہت شفقت فرمانے والا، نہایت رحم والا ہے' }
    ],
    tafseerUr: `# آیت ۱۴۳ — امتِ وسط: توازن، گواہی اور رب کی مہربانی

### وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا لِّتَكُونُوا شُهَدَاءَ عَلَى النَّاسِ وَيَكُونَ الرَّسُولُ عَلَيْكُمْ شَهِيدًا ۗ وَمَا جَعَلْنَا الْقِبْلَةَ الَّتِي كُنتَ عَلَيْهَا إِلَّا لِنَعْلَمَ مَن يَتَّبِعُ الرَّسُولَ مِمَّن يَنقَلِبُ عَلَىٰ عَقِبَيْهِ ۚ وَإِن كَانَتْ لَكَبِيرَةً إِلَّا عَلَى الَّذِينَ هَدَى اللَّهُ ۗ وَمَا كَانَ اللَّهُ لِيُضِيعَ إِيمَانَكُمْ ۚ إِنَّ اللَّهَ بِالنَّاسِ لَرَءُوفٌ رَّحِيمٌ

**ترجمہ (مفہوم):**
اور اسی طرح ہم نے تمہیں ایک معتدل اور بہترین امت بنایا تاکہ تم لوگوں پر گواہ بنو اور رسول ﷺ تم پر گواہ بنیں۔ اور ہم نے پہلا قبلہ صرف اس لیے رکھا تھا تاکہ ظاہر ہو جائے کہ کون رسول کی پیروی کرتا ہے اور کون الٹے پاؤں پھر جاتا ہے—اور یہ بہت بھاری بات تھی مگر جنہیں اللہ نے ہدایت دی۔ اور اللہ تمہارے ایمان (پہلی نمازوں) کو ہرگز ضائع نہیں کرے گا۔ بے شک اللہ لوگوں پر بہت شفقت والا، نہایت رحم فرمانے والا ہے۔

![روشن اور متوازن اسلامی صحن — اعتدال، عدل اور ذمہ دار گواہی کا استعارہ](/src/assets/images/islamic_courtyard_wisdom_1794589557218.jpg)

---

## "أُمَّةً وَسَطًا" — درمیانی اور متوازن امت
قرآن کی سب سے حسین پہچان یہاں دی گئی ہے: اللہ نے مسلمانوں کو **"أُمَّةً وَسَطًا"** یعنی ایک **معتدل، منصف اور بہترین امت** بنایا۔

عربی میں "وسط" کا مطلب محض "درمیان" نہیں بلکہ **بہترین توازن اور انصاف** ہے:
- **عقیدے میں توازن:** نہ کسی نبی کی توہین و انکار، نہ کسی نبی کو خدا کا درجہ دینا—بلکہ خالص توحید اور ہر نبی کی سچی عزت!
- **زندگی میں توازن:** نہ دنیا سے کٹ کر جنگلوں میں جا بیٹھنا، اور نہ پیسے کے پیچھے بھاگ کر آخرت بھول جانا۔
- **اخلاق میں توازن:** نہ ضرورت سے زیادہ سختی اور نفرت، نہ حق بات پر بزدلی اور کمزوری۔

اللہ نے یہ مقام صرف فخر کے لیے نہیں، ایک **ذمہ داری** کے لیے دیا: تاکہ تم اپنے کردار سے دنیا کے لیے سچائی کے گواہ بنو، اور قیامت کے دن رسول اللہ ﷺ تمہاری گواہی کی تصدیق فرمائیں!

---

## قبلہ کی تبدیلی ایک دل کو جانچنے والا امتحان تھی
پھر اللہ نے ایک بڑا پیارا راز کھولا کہ پہلے بیت المقدس کی طرف نماز کیوں رکھی گئی تھی؟

یہ ایک امتحان تھا: *"کون رسول اللہ ﷺ کی محبت اور اطاعت میں جہاں وہ مڑیں وہیں مڑ جاتا ہے، اور کون پرانی عادت یا تعصب کی وجہ سے الٹے پاؤں پھر جاتا ہے؟"*

ہمیشہ کی طرح، جس دل کو اللہ نے ہدایت دی تھی اس کے لیے یہ حکم **آسان اور خوشی کا سبب** بن گیا، اور جس دل میں شک تھا اس کے لیے یہ بہت بھاری ہو گیا!

---

## ایک نازک پریشانی اور اللہ کا بے حد نرم جواب
جب قبلہ بدلا تو صحابہ کرامؓ کے دل میں ایک نہایت مخلص خیال آیا: *"یا رسول اللہ! ہمارے جو ساتھی بیت المقدس کی طرف نماز پڑھتے پڑھتے وفات پا گئے، کیا ان کی نمازیں ضائع ہو گئیں؟"*

اللہ تعالیٰ کا جواب دیکھیے—کتنی شفقت اور محبت ہے اس میں!

**"وَمَا كَانَ اللَّهُ لِيُضِيعَ إِيمَانَكُمْ"**
*(اللہ کی یہ شان نہیں کہ تمہارے ایمان کو ضائع کر دے!)*

دھیان دیجیے: اللہ نے ان کی **پہلی نمازوں** کو "ایمان" کہا! اور آیت کا اختتام اپنے دو سب سے نرم ناموں پر کیا: **"لَرَءُوفٌ رَّحِيمٌ"** — بہت شفیق، نہایت مہربان!

[سوال: کیا اس کا مطلب ہے کہ اگر کسی انسان نے خلوص سے کسی حکم پر عمل کیا ہو، تو اللہ اس کی کوئی نیکی ضائع نہیں کرتا؟ | جواب: جی ہاں! چاہے وہ حکم بعد میں بدل گیا ہو یا بندے سے انجانے میں کوئی کمی رہ گئی ہو—اللہ نیت کی سچائی دیکھتا ہے اور مخلص کوشش کا ایک ذرہ بھی ضائع نہیں ہونے دیتا۔]

[سوال: ہم آج اپنی زندگی میں "امتِ وسط" یعنی متوازن کیسے بن سکتے ہیں؟ | جواب: ہر انتہا سے بچیں: نماز و عبادت کے ساتھ والدین اور گھر والوں کے حقوق ادا کریں، دین پر مضبوطی کے ساتھ گفتگو میں نرمی رکھیں، اور مال کمانے کے ساتھ صدقہ اور حلال کا خیال رکھیں۔]

---

# زندگی کا سبق
**دین انتہا پسندی کا نہیں، خوبصورت توازن کا نام ہے۔ اور اطمینان رکھو—تمہارا رب نہایت مہربان ہے، وہ تمہارے دل کے خلوص اور ایک بھی سجدے کو کبھی ضائع نہیں کرے گا۔**`,
    tafseerEn: `# Ayah 143 — A Balanced Nation and a Lord Who Never Wastes Your Faith

### وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا لِّتَكُونُوا شُهَدَاءَ عَلَى النَّاسِ وَيَكُونَ الرَّسُولُ عَلَيْكُمْ شَهِيدًا ۗ وَمَا جَعَلْنَا الْقِبْلَةَ الَّتِي كُنتَ عَلَيْهَا إِلَّا لِنَعْلَمَ مَن يَتَّبِعُ الرَّسُولَ مِمَّن يَنقَلِبُ عَلَىٰ عَقِبَيْهِ ۚ وَإِن كَانَتْ لَكَبِيرَةً إِلَّا عَلَى الَّذِينَ هَدَى اللَّهُ ۗ وَمَا كَانَ اللَّهُ لِيُضِيعَ إِيمَانَكُمْ ۚ إِنَّ اللَّهَ بِالنَّاسِ لَرَءُوفٌ رَّحِيمٌ

**Translation (meaning):**
And thus We have made you a balanced, just community so that you may be witnesses over humanity, and the Messenger will be a witness over you. We only appointed the Qiblah you used to face to reveal who truly follows the Messenger and who turns back on their heels. Indeed, it was a hard test except for those whom Allah guided. And Allah would never let your faith go to waste. Surely, Allah is Kind and Merciful to people.

![Balanced arches of a tranquil Islamic courtyard — reflecting harmony, justice, and moderation](/src/assets/images/islamic_courtyard_wisdom_1794589557218.jpg)

---

## "Ummatan Wasata" — The Beauty of Balance
Right in the very center of Surah Al-Baqarah (ayah 143 out of 286!), Allah places a breathtaking description of this community: **"Ummatan Wasata"**—*a justly balanced, upright nation.*

In Arabic, *wasat* doesn't mean lukewarm or half-hearted. It means **golden balance, fairness, and excellence**:
- **Balance in belief:** Neither rejecting and mistreating prophets, nor elevating any human being into God—pure devotion to One Creator and love for every prophet.
- **Balance in life:** Neither escaping the world into total isolation, nor drowning in greed and forgetting the Hereafter.
- **Balance in character:** Firm on truth, yet gentle in heart; principled, yet merciful.

That honour comes with a mission: to live with such honesty and justice that our lives become living witnesses to goodness—and on the Day of Judgement, the Prophet ﷺ testifies for us.

---

## Why the Change of Qiblah Tested Hearts
Allah explains that praying toward Jerusalem first wasn't accidental. It was a quiet test of loyalty: *who truly trusts the Messenger ﷺ and turns with him whenever Allah commands, and who clings to old bias and turns away?*

To an arrogant or doubtful heart, letting go of the familiar felt impossibly heavy. To a heart guided by Allah, it felt natural—because the real comfort was always in **obeying Him**.

---

## A Tender Worry Answered With Mercy
Right after the Qiblah changed, a deeply caring question echoed among the Companions: *"What about our brothers and sisters who passed away while praying toward Jerusalem—were their prayers lost?"*

Look at how lovingly Allah reassured them:

**"And Allah would never let your faith go to waste."**

He didn't even just call their past prayers "prayers"—He honoured them as **"Iman" (faith)**. And He ended the verse with two of His gentlest names: **Ra'oof (deeply Kind) and Raheem (Most Merciful)**.

[QUESTION: Does this mean Allah rewards sincere worship even when circumstances change later? | ANSWER: Yes! Allah never erases an honest prayer, an earnest effort, or a sincere intention. He sees the heart behind the action and preserves every single atom of goodness.]

[QUESTION: How can an individual live as part of "a balanced nation" today? | ANSWER: Avoid extremes in every corner of life—pair deep worship with warm family care, hold firmly to principles while keeping gentle manners, and work hard for honest living while remembering the Hereafter.]

---

# Life Lesson
**True faith is never extreme or harsh—it is gracefully balanced. And take comfort: Allah is deeply kind, and not one sincere prayer of yours will ever be forgotten.**`
  },

  144: {
    arabic: 'قَدْ نَرَىٰ تَقَلُّبَ وَجْهِكَ فِي السَّمَاءِ ۖ فَلَنُوَلِّيَنَّكَ قِبْلَةً تَرْضَاهَا ۚ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۚ وَحَيْثُ مَا كُنتُمْ فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ ۗ وَإِنَّ الَّذِينَ أُوتُوا الْكِتَابَ لَيَعْلَمُونَ أَنَّهُ الْحَقُّ مِن رَّبِّهِمْ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا يَعْمَلُونَ',
    translationUr: 'ہم بار بار آپ کے چہرے کا آسمان کی طرف اٹھنا دیکھ رہے ہیں، پس ہم ضرور آپ کو اس قبلہ کی طرف پھیر دیں گے جسے آپ پسند فرماتے ہیں، سو اب اپنا رخ مسجدِ حرام کی طرف پھیر لیجیے، اور (اے مسلمانو!) تم جہاں کہیں بھی ہو اپنے چہرے اسی کی طرف پھیرا کرو، اور یقیناً اہلِ کتاب خوب جانتے ہیں کہ یہ ان کے رب کی طرف سے برحق ہے، اور اللہ ان کے کرتوتوں سے بے خبر نہیں ہے۔',
    translationEn: 'We have certainly seen the turning of your face toward the heaven, and We will surely turn you to a Qiblah with which you will be pleased. So turn your face toward the Sacred Mosque. And wherever you are, turn your faces toward it [in prayer]. Indeed, those who were given the Scripture well know that it is the truth from their Lord. And Allah is not unaware of what they do.',
    words: [
      { arabic: 'قَدْ نَرَىٰ', transliteration: 'Qad nara', translationEn: 'We certainly see', translationUr: 'ہم بار بار دیکھ رہے ہیں' },
      { arabic: 'تَقَلُّبَ وَجْهِكَ', transliteration: 'taqalluba wajhika', translationEn: 'turning of your face', translationUr: 'آپ کے رخِ انور کا پلٹنا' },
      { arabic: 'فِي السَّمَاءِ', transliteration: 'fis-sama\'i', translationEn: 'toward heaven', translationUr: 'آسمان کی جانب' },
      { arabic: 'فَلَنُوَلِّيَنَّكَ', transliteration: 'falanuwalliyannaka', translationEn: 'so We will surely turn you', translationUr: 'سو ہم ضرور پھیر دیں گے آپ کو' },
      { arabic: 'قِبْلَةً تَرْضَاهَا', transliteration: 'qiblatan tardaha', translationEn: 'to a Qiblah you are pleased with', translationUr: 'اس قبلہ کی طرف جسے آپ پسند فرماتے ہیں' },
      { arabic: 'فَوَلِّ وَجْهَكَ', transliteration: 'fawalli wajhaka', translationEn: 'So turn your face', translationUr: 'پس آپ اپنا رخ پھیر لیجیے' },
      { arabic: 'شَطْرَ الْمَسْجِدِ الْحَرَامِ', transliteration: 'shatra al-masjidil-haram', translationEn: 'toward the Sacred Mosque', translationUr: 'مسجدِ حرام کی طرف' },
      { arabic: 'وَحَيْثُ مَا كُنتُمْ', transliteration: 'wa haythu ma kuntum', translationEn: 'and wherever you may be', translationUr: 'اور تم جہاں کہیں بھی ہو' },
      { arabic: 'فَوَلُّوا وُجُوهَكُمْ', transliteration: 'fawalloo wujoohakum', translationEn: 'turn your faces', translationUr: 'اپنے چہرے پھیر لو' },
      { arabic: 'شَطْرَهُ', transliteration: 'shatrahu', translationEn: 'toward it', translationUr: 'اسی کی طرف' }
    ],
    tafseerUr: `# آیت ۱۴۴ — جب رب نے اپنے حبیب ﷺ کی خاموش دعا کو بھی سن لیا

### قَدْ نَرَىٰ تَقَلُّبَ وَجْهِكَ فِي السَّمَاءِ ۖ فَلَنُوَلِّيَنَّكَ قِبْلَةً تَرْضَاهَا ۚ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۚ وَحَيْثُ مَا كُنتُمْ فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ ۗ وَإِنَّ الَّذِينَ أُوتُوا الْكِتَابَ لَيَعْلَمُونَ أَنَّهُ الْحَقُّ مِن رَّبِّهِمْ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا يَعْمَلُونَ

**ترجمہ (مفہوم):**
ہم بار بار آپ کے چہرے کا آسمان کی طرف اٹھنا دیکھ رہے ہیں، پس ہم ضرور آپ کو اس قبلے کی طرف پھیر دیں گے جسے آپ پسند کرتے ہیں۔ اب اپنا رخ مسجدِ حرام کی طرف پھیر لیجیے—اور تم جہاں کہیں بھی ہو، اپنے چہرے اسی کی طرف کرو۔ اور جن لوگوں کو کتاب دی گئی ہے وہ خوب جانتے ہیں کہ یہ ان کے رب کی طرف سے سچ ہے؛ اور اللہ ان کے کاموں سے بے خبر نہیں۔

![مکہ کی قدیم وادی اور سنہری افق — مسجدِ حرام کی طرف دل کی تڑپ کا حسین منظر](/src/assets/images/ancient_makkah_valley_1794589556130.jpg)

---

## بغیر لفظوں کے سنی جانے والی خواہش
قرآن کی یہ آیت دل کو پیار اور محبت سے بھر دیتی ہے!

مدینہ کے ۱۶-۱۷ ماہ کے دوران نبی کریم ﷺ بیت المقدس کی طرف رخ کر کے نماز پڑھتے رہے، مگر آپ ﷺ کے دل میں اپنے دادا **حضرت ابراہیم علیہ السلام کے بنائے ہوئے کعبہ** کی طرف رخ کرنے کی بڑی گہری اور میٹھی آرزو تھی۔

آپ ﷺ کا ادب دیکھیے: آپ نے زبان سے کبھی تقاضا نہیں کیا کہ *"قبلہ بدل دیا جائے۔"* بس خاموشی اور انتظار کے ساتھ بار بار اپنا چہرہِ انور آسمان کی طرف اٹھاتے رہتے تھے کہ شاید جبرائیلؑ کوئی خوشخبری لے کر اتر آئیں!

اور رب العالمین نے اپنے محبوب ﷺ کی اس خاموش خواہش کی کیسی قدر کی؟

**"فَلَنُوَلِّيَنَّكَ قِبْلَةً تَرْضَاهَا"**
*(ہم ضرور آپ کو اس قبلے کی طرف پھیر دیں گے جسے آپ پسند فرماتے ہیں!)*

سبحان اللہ! یہاں یہ تک نہیں فرمایا کہ *"جو تم نے مانگا"*—بلکہ فرمایا **"جس سے تم خوش ہو جاؤ!"** یہ اللہ کی اپنے نبی ﷺ سے بے پناہ محبت کا سب سے حسین اظہار ہے۔

---

## دل کی حالت بھی اللہ جانتا ہے
اس آیت میں ہمارے لیے بھی ایک بڑی پیاری تسلی چھپی ہے!

بعض اوقات زندگی میں کچھ خواہشیں اور دعائیں اتنی گہری ہوتی ہیں کہ ہم انہیں لفظوں میں بیان بھی نہیں کر پاتے—بس آنکھیں نم کر کے آسمان کی طرف دیکھ لیتے ہیں۔ یہ آیت یاد دلاتی ہے کہ **تمہارا رب تمہاری بے آواز آہ کو بھی دیکھ رہا ہے!**

---

## "شَطْرَ الْمَسْجِدِ الْحَرَامِ" — آسان اور واضح حکم
**"اب اپنا رخ مسجدِ حرام کی طرف پھیر لیجیے، اور تم جہاں کہیں بھی ہو اپنے چہرے اسی طرف کرو۔"**

عربی میں لفظ **"شَطْر"** کا مطلب **سمت اور رخ** ہے۔ فقہائے کرام بتاتے ہیں کہ:
- جو شخص خود کعبہ کے سامنے کھڑا ہو، وہ عین کعبہ کی طرف رخ کرے۔
- اور جو دنیا کے کسی دور دراز ملک میں ہو، اس کے لیے کعبہ کی **عمومی سمت** کی طرف رخ کرنا نماز کے درست ہونے کے لیے کافی ہے—دین میں کوئی بے جا تنگی نہیں!

اور ساتھ ہی اللہ نے فرمایا کہ اہلِ کتاب کے علماء خود اپنی کتابوں میں یہ نشانی جانتے تھے کہ آخری نبی ﷺ کا قبلہ کعبہ ہوگا—مگر ضد کی وجہ سے ماننے سے انکار کیا۔

[سوال: جب تحویلِ قبلہ کا حکم آیا تو صحابہؓ کا ردِعمل کیا تھا؟ | جواب: ان کا عشق اور اطاعت حیرت انگیز تھی! مسجدِ قبا اور بنی سلمہ میں لوگ نماز کے درمیان ہی رکوع کی حالت میں قبلے کی طرف گھوم گئے—جس کی یاد میں آج بھی مدینہ میں "مسجدِ قبلتین" (دو قبلوں والی مسجد) موجود ہے۔]

[سوال: اگر کسی سفر یا نئی جگہ پر قبلہ معلوم نہ ہو تو نماز کیسے پڑھیں؟ | جواب: پوری کوشش کر کے اندازے یا کمپاس سے قبلے کی سمت معلوم کریں، اور جس طرف دل مطمئن ہو اسی طرف نماز پڑھ لیں۔ اللہ نیت اور کوشش کو دیکھتا ہے۔]

---

# زندگی کا سبق
**جو رب اپنے نبی کی خاموش نگاہوں کی تڑپ دیکھ رہا تھا، وہ تمہارے دل کی ان دعاؤں کو بھی سن رہا ہے جنہیں تم الفاظ میں بیان نہیں کر پاتے—بس ادب اور صبر کے ساتھ آسمان کی طرف امید رکھو۔**`,
    tafseerEn: `# Ayah 144 — When Allah Answered a Silent Look Toward the Sky

### قَدْ نَرَىٰ تَقَلُّبَ وَجْهِكَ فِي السَّمَاءِ ۖ فَلَنُوَلِّيَنَّكَ قِبْلَةً تَرْضَاهَا ۚ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۚ وَحَيْثُ مَا كُنتُمْ فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ ۗ وَإِنَّ الَّذِينَ أُوتُوا الْكِتَابَ لَيَعْلَمُونَ أَنَّهُ الْحَقُّ مِن رَّبِّهِمْ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا يَعْمَلُونَ

**Translation (meaning):**
We have certainly seen the turning of your face toward the sky, and We will surely turn you to a Qiblah that pleases you. So turn your face toward the Sacred Mosque—and wherever you all may be, turn your faces toward it. Indeed, those given the Scripture surely know this is the truth from their Lord; and Allah is never unaware of what they do.

![Golden horizon over the ancient valley of Makkah — longing to face the Sacred House](/src/assets/images/ancient_makkah_valley_1794589556130.jpg)

---

## A Prayer Without Words
This is one of the tenderest verses in the entire Qur'an.

While praying toward Jerusalem for nearly a year and a half, Prophet Muhammad ﷺ carried a quiet ache in his heart—he deeply longed to face the **Ka'bah**, the ancient sanctuary raised by his forefather Ibrahim (AS).

Yet look at his extraordinary humility and respect: he never pushed, complained, or demanded a change. He simply kept glancing quietly upward toward the heavens, waiting in hopeful silence for whatever his Lord wished.

And listen to the warmth in Allah's reply:

**"We have surely seen the turning of your face toward the sky—so We will turn you to a Qiblah that *pleases* you."**

Allah didn't even say *"a Qiblah you asked for."* He said **"a Qiblah that makes you happy."** What breathtaking tenderness!

---

## Allah Understands Your Unspoken Hopes Too
There is deep comfort here for every human heart.

Sometimes life brings wishes or heartaches too heavy to put into sentences. You don't even know how to ask—you just look up quietly with tired eyes and hope Allah understands. This ayah gently reminds you: **He sees even the silent turning of your face.**

---

## "Shatr al-Masjid al-Haram" — A Universal, Gentle Command
**"Turn your face toward the Sacred Mosque—and wherever you are, turn your faces toward it."**

The Arabic word **"Shatr"** means *in the direction of*. Scholars draw an easy, merciful rule from it:
- Standing right in front of the Ka'bah, you align directly with the House itself.
- Living anywhere else across the globe, facing the **general direction** of Makkah fulfills the command with ease and beauty.

[QUESTION: How did the Companions respond the moment the Qiblah changed? | ANSWER: With unforgettable love and immediacy! In one famous gathering (remembered today at Masjid al-Qiblatayn in Medina), the congregation literally rotated mid-prayer—turning their bodies toward Makkah the instant they heard the new revelation.]

[QUESTION: What if I'm traveling somewhere unfamiliar and genuinely can't be 100% sure of the exact Qiblah? | ANSWER: Do your honest best using a compass, app, or local guidance, then pray with a peaceful heart facing the direction you believe is right. Allah values sincere effort over perfectionist stress.]

---

# Life Lesson
**The same Lord who noticed His Prophet's quiet gaze toward the sky notices every unspoken hope inside your heart too. Wait with grace, keep turning to Him, and trust His timing.**`
  },

  145: {
    arabic: 'وَلَئِنْ أَتَيْتَ الَّذِينَ أُوتُوا الْكِتَابَ بِكُلِّ آيَةٍ مَّا تَبِعُوا قِبْلَتَكَ ۚ وَمَا أَنتَ بِتَابِعٍ قِبْلَتَهُمْ ۚ وَمَا بَعْضُهُم بِتَابِعٍ قِبْلَةَ بَعْضٍ ۚ وَلَئِنِ اتَّبَعْتَ أَهْوَاءَهُم مِّن بَعْدِ مَا جَاءَكَ مِنَ الْعِلْمِ ۙ إِنَّكَ إِذًا لَّمِنَ الظَّالِمِينَ',
    translationUr: 'اور اگر آپ اہلِ کتاب کے پاس ہر قسم کی نشانی اور دلیل بھی لے آئیں تب بھی وہ آپ کے قبلہ کی پیروی نہیں کریں گے، اور نہ آپ ان کے قبلہ کی پیروی کرنے والے ہیں، اور نہ ان میں سے بعض دوسرے بعض کے قبلہ کے پیروکار ہیں، اور اگر آپ نے اس علم کے بعد جو آپ کے پاس آ چکا ہے ان کی خواہشات کی پیروی کی تو یقیناً آپ اس وقت ناانصافی کرنے والوں میں سے ہوں گے۔',
    translationEn: 'And if you should bring to those who were given the Scripture every sign, they would not follow your Qiblah. Nor will you be a follower of their Qiblah. Nor would they be followers of one another\'s Qiblah. And if you were to follow their desires after what has come to you of knowledge, indeed, you would then be among the wrongdoers.',
    words: [
      { arabic: 'وَلَئِنْ أَتَيْتَ', transliteration: 'Wa la\'in atayta', translationEn: 'And if you brought', translationUr: 'اور اگر آپ لے آئیں' },
      { arabic: 'الَّذِينَ أُوتُوا الْكِتَابَ', transliteration: 'allatheena ootoo al-kitaba', translationEn: 'those given the Scripture', translationUr: 'ان لوگوں کے پاس جنہیں کتاب دی گئی' },
      { arabic: 'بِكُلِّ آيَةٍ', transliteration: 'bikulli ayatin', translationEn: 'with every sign', translationUr: 'ہر قسم کی نشانی' },
      { arabic: 'مَّا تَبِعُوا', transliteration: 'ma tabi\'oo', translationEn: 'they would not follow', translationUr: 'وہ پیروی نہیں کریں گے' },
      { arabic: 'قِبْلَتَكَ', transliteration: 'qiblataka', translationEn: 'your Qiblah', translationUr: 'آپ کے قبلہ کی' },
      { arabic: 'وَمَا أَنتَ بِتَابِعٍ', transliteration: 'wa ma anta bitabi\'in', translationEn: 'nor will you follow', translationUr: 'اور نہ آپ پیروی کرنے والے ہیں' },
      { arabic: 'قِبْلَتَهُمْ', transliteration: 'qiblatahum', translationEn: 'their Qiblah', translationUr: 'ان کے قبلہ کی' },
      { arabic: 'مِّن بَعْدِ مَا جَاءَكَ', transliteration: 'min ba\'di ma ja\'aka', translationEn: 'after what came to you', translationUr: 'اس کے بعد جو آ چکا آپ کے پاس' },
      { arabic: 'مِنَ الْعِلْمِ', transliteration: 'mina al-\'ilm', translationEn: 'of knowledge', translationUr: 'علم میں سے' }
    ],
    tafseerUr: `# آیت ۱۴۵ — سچ جان کر بھی ضد پر اڑ جانا: حق پر استقامت کی دعوت

### وَلَئِنْ أَتَيْتَ الَّذِينَ أُوتُوا الْكِتَابَ بِكُلِّ آيَةٍ مَّا تَبِعُوا قِبْلَتَكَ ۚ وَمَا أَنتَ بِتَابِعٍ قِبْلَتَهُمْ ۚ وَمَا بَعْضُهُم بِتَابِعٍ قِبْلَةَ بَعْضٍ ۚ وَلَئِنِ اتَّبَعْتَ أَهْوَاءَهُم مِّن بَعْدِ مَا جَاءَكَ مِنَ الْعِلْمِ ۙ إِنَّكَ إِذًا لَّمِنَ الظَّالِمِينَ

**ترجمہ (مفہوم):**
اور اگر آپ اہلِ کتاب کے پاس ہر قسم کی نشانی بھی لے آئیں تو وہ آپ کے قبلے کی پیروی نہیں کریں گے، اور نہ آپ ان کے قبلے کی پیروی کرنے والے ہیں، اور نہ وہ ایک دوسرے کے قبلے کی پیروی کرتے ہیں۔ اور اگر آپ اس علم کے بعد جو آپ کے پاس آ چکا ہے ان کی خواہشات کے پیچھے چلیں، تو اس وقت آپ بھی یقیناً ظلم کرنے والوں میں سے ہوں گے۔

![قرآنِ مجید کا روشن علم — لوگوں کے دباؤ کے مقابلے میں حق پر استقامت](/src/assets/images/quran_recitation_light_1794589553927.jpg)

---

## جب مسئلہ دلیل کی کمی نہیں، ضد ہو
بعض اوقات ہم سوچتے ہیں: *"کاش میں اسے بس ایک اور اچھی دلیل دے دوں، ایک اور ثبوت دکھا دوں، تو شاید یہ مان جائے!"*

اللہ تعالیٰ نے نبی کریم ﷺ کو حقیقت سے باخبر کر کے دل ہلکا کر دیا:

**"اگر آپ ان کے پاس ہر نشانی بھی لے آئیں، تب بھی وہ آپ کے قبلے کی پیروی نہیں کریں گے!"**

کیوں؟ کیونکہ ان کا انکار معلومات کی کمی سے نہیں، **ضد، تعصب اور پرانی انا** سے تھا۔ خود ان کے درمیان بھی اتفاق نہ تھا—یہود ایک طرف منہ کرتے تھے اور عیسائی مشرق کی طرف—پھر بھی وہ مسلمانوں پر اعتراض کرتے رہتے تھے!

---

## "حق ملنے کے بعد خواہشات کی پیروی نہ کرو"
آیت کے آخری حصے میں ایک بہت اہم اور سنجیدہ سبق ہے:

**"وَلَئِنِ اتَّبَعْتَ أَهْوَاءَهُم مِّن بَعْدِ مَا جَاءَكَ مِنَ الْعِلْمِ..."**

گویا بات تو نبی کریم ﷺ کے ذریعے کی جا رہی ہے، لیکن دراصل یہ **قیامت تک آنے والی پوری امت کے لیے مضبوط انتباہ** ہے: جب اللہ کی طرف سے واضح حق اور علم تم تک پہنچ چکا ہو، تو پھر لوگوں کو خوش کرنے کے لیے، فیشن یا معاشرتی دباؤ کی وجہ سے، **اپنے دین اور اصولوں پر سمجھوتہ مت کرنا!**

کیونکہ جس شخص کے پاس حق کا علم ہو اور وہ پھر بھی لوگوں کی خواہشات کے پیچھے چل پڑے، قرآن کی نظر میں یہ اپنی روح پر بہت بڑا ظلم ہے۔

[سوال: کیا اس کا مطلب یہ ہے کہ ہمیں دوسروں کو حق کی دعوت دینا چھوڑ دینا چاہیے؟ | جواب: بالکل نہیں! دعوت، نرمی اور اچھے اخلاق سے سچ پہنچانا ہمارا فرض ہے۔ یہ آیت صرف اس مایوسی سے بچاتی ہے کہ ہر شخص ضرور مان ہی جائے—ہدایت دینا اللہ کے ہاتھ میں ہے، ہمارا کام بس خوبصورتی سے بات پہنچانا اور خود ثابت قدم رہنا ہے۔]

[سوال: آج کی زندگی میں ہم 'لوگوں کی خواہشات کے پیچھے چلنے' سے کیسے بچیں؟ | جواب: ہر بات میں *"لوگ کیا کہیں گے؟"* کے بجائے *"اللہ کیا پسند کرتا ہے؟"* پوچھنے کی عادت ڈالیں۔ اگر آپ نرمی اور وقار سے اپنے حلال و حرام پر قائم رہیں، تو اللہ دلوں میں آپ کی عزت بھی رکھتا ہے۔]

---

# زندگی کا سبق
**ہر کسی کو راضی کرنے کی دوڑ چھوڑ دو۔ جب اللہ کا سچ تمہارے سامنے واضح ہو، تو لوگوں کے دباؤ کی خاطر اپنے اصول کبھی مت بیچو۔**

---

## آیات ۱۴۱ تا ۱۴۵ کے ۵ سنہری اسباق
1. پچھلے بزرگ اپنی کمائی لے کر جا چکے—اب ہمارا امتحان صرف اپنے آج کے ایمان اور اعمال سے ہے۔
2. مشرق و مغرب سب اللہ کے ہیں؛ مومن سمتوں یا لوگوں کی باتوں کا نہیں، رب کے حکم کا پابند ہوتا ہے۔
3. اللہ نے ہمیں ایک متوازن امت (امتِ وسط) بنایا ہے—اور وہ ہمارا کوئی بھی خلوص بھرا سجدہ ضائع نہیں کرتا۔
4. اللہ ہمارے دل کی ان خاموش دعاؤں اور آرزوؤں کو بھی دیکھ رہا ہے جو ہم الفاظ میں نہیں کہہ پاتے۔
5. واضح حق اور علم آ جانے کے بعد لوگوں کی خوشنودی کی خاطر اپنے دین پر سمجھوتہ کرنا سخت ناانصافی ہے۔

---

## خوبصورت دعائیں جو دل میں بسائی جائیں
1. **رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا**
   *(اے ہمارے رب! ہمیں اپنے پاس سے رحمت عطا فرما اور ہمارے کام میں ہدایت و آسانی پیدا فرما۔)*
2. **اللَّهُمَّ أَرِنَا الْحَقَّ حَقًّا وَارْزُقْنَا اتِّبَاعَهُ، وَأَرِنَا الْبَاطِلَ بَاطِلًا وَارْزُقْنَا اجْتِنَابَهُ**
   *(اے اللہ! ہمیں حق کو حق دکھا اور اس پر چلنے کی توفیق دے، اور باطل کو باطل دکھا اور اس سے بچنے کی توفیق دے۔)*
3. **رَبَّنَا هَبْ لَنَا مِنَ الْقُرْآنِ نُورًا وَثَبِّتْنَا عَلَى الصِّرَاطِ الْمُسْتَقِيمِ**
   *(اے ہمارے رب! قرآن کو ہمارے لیے نور بنا دے اور ہمیں سیدھے راستے پر ثابت قدم رکھ۔)*

---

## خود سے پوچھنے کے لیے چند لمحے
- میں پچھلے وقت یا خاندان پر فخر کر رہا ہوں، یا اپنے آج کے اعمال سنوار رہا ہوں؟
- میری زندگی اور اخلاق میں اعتدال اور خوبصورت توازن نظر آتا ہے؟
- جب لوگ میرے کسی صحیح بدلاؤ پر تنقید کریں، تو کیا میں ڈگمگا جاتا ہوں یا اللہ کے ساتھ جڑا رہتا ہوں؟
- کیا میں کبھی لوگوں کی خواہشات کی خاطر وہ سچ چھوڑ دیتا ہوں جسے میرا دل اچھی طرح جانتا ہے؟

**اللہ تعالیٰ ہمیں سیدھے راستے پر توازن اور استقامت عطا فرمائے، ہماری خاموش دعاؤں کو قبول کرے، اور ہر حال میں حق پر قائم رکھے۔ آمین!**`,
    tafseerEn: `# Ayah 145 — When Proof Isn't Enough: Standing Firm Upon Truth

### وَلَئِنْ أَتَيْتَ الَّذِينَ أُوتُوا الْكِتَابَ بِكُلِّ آيَةٍ مَّا تَبِعُوا قِبْلَتَكَ ۚ وَمَا أَنتَ بِتَابِعٍ قِبْلَتَهُمْ ۚ وَمَا بَعْضُهُم بِتَابِعٍ قِبْلَةَ بَعْضٍ ۚ وَلَئِنِ اتَّبَعْتَ أَهْوَاءَهُم مِّن بَعْدِ مَا جَاءَكَ مِنَ الْعِلْمِ ۙ إِنَّكَ إِذًا لَّمِنَ الظَّالِمِينَ

**Translation (meaning):**
Even if you brought every sign to those given the Scripture, they would never follow your Qiblah. Nor will you follow their Qiblah, nor do they follow one another's Qiblah. And if you were to follow their desires after the knowledge that has come to you, you would surely be among the wrongdoers.

![Open Qur'an glowing with calm clarity — holding fast to revealed truth over pressure](/src/assets/images/quran_recitation_light_1794589553927.jpg)

---

## When Rejection Isn't About Lack of Evidence
Have you ever exhausted yourself thinking, *"If I just find one better argument, one clearer proof, surely they'll finally see it"*?

Allah releases His Prophet ﷺ from that exhausting illusion:

**"Even if you brought them every sign, they would never follow your Qiblah."**

Their refusal didn't come from missing information—it came from **deep-seated bias and stubbornness**. They didn't even agree with each other—different groups faced completely different directions—yet they united in opposing the truth simply because it didn't match their desires.

---

## Never Trade Clear Truth for Approval
The closing warning carries weight for every generation of believers:

**"If you were to follow their desires after the knowledge that has come to you, you would surely be among the wrongdoers."**

Spoken gently through the Prophet ﷺ to the entire Ummah, this rule is crystal clear: **once Allah gives you clear truth, never water it down just to keep crowds comfortable.** Bending your principles to chase applause, fitting in, or dodging criticism is a deep injustice to your own soul.

[QUESTION: If some people refuse to accept truth despite every sign, should we stop sharing goodness with them? | ANSWER: Not at all! We always share truth with patience, kindness, and good character. This ayah simply lifts the unfair burden off your shoulders: our job is sincere delivery and quiet consistency—opening hearts belongs to Allah alone.]

[QUESTION: What helps a believer resist modern pressure to compromise values? | ANSWER: Replace "What will people think?" with "What pleases Allah?" When you stand gently yet firmly by your principles, you earn deep inner peace—and often quiet respect even from those who disagree.]

---

# Life Lesson
**You don't have to convince everyone, and you cannot please every crowd. Once truth is clear in your heart, hold it gently—and never trade it away for temporary approval.**

---

## 5 Key Lessons From Ayahs 141–145
1. Earlier generations finished their test—our only real task is what we choose to build today.
2. East and west both belong to Allah; loyalty belongs to His command, not old habits or critic voices.
3. Allah made this a balanced, just community (*Ummatan Wasata*)—and He never lets a single sincere prayer go to waste.
4. The Lord who answered His Prophet's quiet glance toward the sky hears your unspoken prayers too.
5. Once clear knowledge reaches you, never bend Allah's truth just to please passing desires.

---

## Beautiful Duas to Carry in Your Heart
1. **رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا**
   *(Our Lord, grant us mercy from Yourself, and guide our affair toward what is right.)*
2. **اللَّهُمَّ أَرِنَا الْحَقَّ حَقًّا وَارْزُقْنَا اتِّبَاعَهُ، وَأَرِنَا الْبَاطِلَ بَاطِلًا وَارْزُقْنَا اجْتِنَابَهُ**
   *(O Allah, show us truth as truth and grant us strength to follow it, and show us falsehood as falsehood and grant us strength to avoid it.)*
3. **رَبَّنَا ثَبِّتْنَا عَلَى الصِّرَاطِ الْمُسْتَقِيمِ**
   *(Our Lord, keep us steadfast upon the straight path.)*

---

## Final Reflection: Ask Yourself
- Am I leaning on past history, or actively building good deeds right now?
- Does my life reflect quiet balance, fairness, and mercy?
- When critics mock a change for the better, do I hold my course toward Allah?
- Where in my life am I tempted to hide or soften clear truth just to fit in?

**May Allah grant us balanced hearts, unwavering courage upon truth, acceptance of our silent prayers, and the peace of putting His pleasure above every passing crowd. Ameen.**`
  },

  146: {
    arabic: 'الَّذِينَ آتَيْنَاهُمُ الْكِتَابَ يَعْرِفُونَهُ كَمَا يَعْرِفُونَ أَبْنَاءَهُمْ ۖ وَإِنَّ فَرِيقًا مِّنْهُمْ لَيَكْتُمُونَ الْحَقَّ وَهُمْ يَعْلَمُونَ',
    translationUr: 'جن لوگوں کو ہم نے کتاب دی ہے وہ اس (رسولِ کریم ﷺ اور قبلہ برحق) کو اس طرح پہچانتے ہیں جس طرح اپنے بیٹوں کو پہچانتے ہیں، اور بے شک ان میں سے ایک گروہ دیدہ دانستہ حق کو چھپاتا ہے۔',
    translationEn: 'Those to whom We gave the Scripture know him as they know their own sons. But indeed, a party of them conceal the truth while they know [it].',
    words: [
      { arabic: 'الَّذِينَ آتَيْنَاهُمُ', transliteration: 'Allatheena ataynahumu', translationEn: 'Those to whom We gave', translationUr: 'وہ لوگ جنہیں ہم نے عطا فرمائی' },
      { arabic: 'الْكِتَابَ', transliteration: 'al-kitaba', translationEn: 'the Scripture', translationUr: 'کتاب' },
      { arabic: 'يَعْرِفُونَهُ', transliteration: 'ya\'rifoonahu', translationEn: 'recognize him', translationUr: 'وہ پہچانتے ہیں اس کو' },
      { arabic: 'كَمَا يَعْرِفُونَ', transliteration: 'kama ya\'rifoona', translationEn: 'just as they recognize', translationUr: 'جس طرح وہ پہچانتے ہیں' },
      { arabic: 'أَبْنَاءَهُمْ', transliteration: 'abna\'ahum', translationEn: 'their sons', translationUr: 'اپنے بیٹوں کو' },
      { arabic: 'وَإِنَّ فَرِيقًا مِّنْهُمْ', transliteration: 'wa inna fareeqan minhum', translationEn: 'and indeed a group of them', translationUr: 'اور بے شک ایک گروہ ان میں سے' },
      { arabic: 'لَيَكْتُمُونَ الْحَقَّ', transliteration: 'layaktumoona al-haqqa', translationEn: 'surely conceal the truth', translationUr: 'ضرور چھپاتے ہیں حق کو' },
      { arabic: 'وَهُمْ يَعْلَمُونَ', transliteration: 'wa hum ya\'lamoon', translationEn: 'while they know', translationUr: 'حالانکہ وہ جانتے ہیں' }
    ],
    tafseerUr: `# آیت ۱۴۶ — جیسے اپنے بیٹے کو پہچانتے ہیں: سچ جان کر بھی چھپانا

### الَّذِينَ آتَيْنَاهُمُ الْكِتَابَ يَعْرِفُونَهُ كَمَا يَعْرِفُونَ أَبْنَاءَهُمْ ۖ وَإِنَّ فَرِيقًا مِّنْهُمْ لَيَكْتُمُونَ الْحَقَّ وَهُمْ يَعْلَمُونَ

**ترجمہ (مفہوم):**
جن لوگوں کو ہم نے کتاب دی ہے، وہ اسے (رسول ﷺ اور سچے قبلے کو) اس طرح پہچانتے ہیں جیسے اپنے بیٹوں کو پہچانتے ہیں؛ لیکن ان میں سے ایک گروہ جان بوجھ کر حق کو چھپاتا ہے، حالانکہ وہ اسے جانتا ہے۔

![اسلامی صحن میں کھلی کتاب کا پرسکون منظر — واضح علم اور سچی پہچان کی مثال](/src/assets/images/islamic_courtyard_wisdom_1794589557218.jpg)

---

## ایک ایسی مثال جو دل پر نقش ہو جائے
کیا دنیا میں کوئی باپ یا ماں ہزاروں بچوں کے ہجوم میں اپنے بیٹے کو پہچاننے میں غلطی کر سکتا ہے؟ کبھی نہیں!

اللہ تعالیٰ نے بالکل یہی خوبصورت مثال دے کر فرمایا کہ اہلِ کتاب کے علماء **نبی کریم ﷺ اور کعبہ کے حق ہونے کو اتنی ہی یقین کے ساتھ پہچانتے تھے جتنے یقین سے وہ اپنے بیٹوں کو پہچانتے تھے!**

جب امیر المومنین حضرت عمرؓ نے مدینہ کے سابق بڑے یہودی عالم **حضرت عبداللہ بن سلامؓ** (جو اسلام لے آئے تھے) سے اس آیت کے بارے میں پوچھا، تو انہوں نے کیا خوبصورت جواب دیا:

**"خدا کی قسم! میں رسول اللہ ﷺ کو اپنے بیٹے سے بھی زیادہ یقین کے ساتھ پہچانتا ہوں—کیونکہ مجھے آپ ﷺ کے سچا نبی ہونے میں ذرہ برابر شک نہیں!"**

---

## "فَرِيقًا مِّنْهُمْ" — قرآن کا انصاف دیکھیے!
ذرا قرآن کے عدل اور خوبصورتی پر غور کیجیے۔ اللہ نے یہ نہیں کہا کہ *"وہ سب حق چھپاتے ہیں۔"* بلکہ فرمایا **"ان میں سے ایک گروہ"** (*fareeqan minhum*)۔

کیونکہ ان میں عبداللہ بن سلامؓ جیسے سچے، نیک اور بہادر لوگ بھی تھے جنہوں نے حق کو پہچانتے ہی کھلے دل سے قبول کر لیا! صرف وہ لوگ پیچھے ہٹے جنہوں نے اپنی **چودھراہٹ، عہدے اور مالی مفاد** کو سچائی پر ترجیح دی۔

[سوال: اگر وہ اتنے یقین سے جانتے تھے تو انہوں نے پھر انکار کیوں کیا؟ | جواب: ان کا مسئلہ عقل یا علم کی کمی نہیں، بلکہ دل کا لالچ اور انا تھی۔ انہیں ڈر تھا کہ سچ مان لیا تو لوگوں پر ان کا رعب اور نذرانے ختم ہو جائیں گے۔]

---

## ہمارے دلوں کے لیے خاموش آئینہ
یہ آیت ہم سے بھی ایک اہم سوال کرتی ہے:

آج جب ہمیں کوئی بات 100 فیصد سچ معلوم ہو—چاہے کسی کا حق ہو، اپنی کوئی غلطی ہو، یا اللہ کا کوئی صاف حکم—تو کیا ہم فوراً اسے تسلیم کرتے ہیں؟ یا اپنی **عزت، فائدے اور انا** کے ڈر سے خاموش ہو جاتے ہیں؟

[سوال: سچ چھپانے والے انسان کو سب سے زیادہ نقصان کس چیز کا ہوتا ہے؟ | جواب: اس کے اپنے سکون اور آخرت کا! وقتی طور پر عہدہ یا پیسہ بچ جائے، مگر دل کی روشنی اور اللہ کی رضا ہاتھ سے نکل جاتی ہے۔]

---

# زندگی کا سبق
**سچائی کی سب سے بڑی آزمائش اسے جاننا نہیں، بلکہ جاننے کے بعد اسے تسلیم کرنا ہے۔ کبھی اپنی انا یا فائدے کے لیے اس روشنی کو مت چھپاؤ جسے تمہارا دل صاف دیکھ چکا ہو۔**`,
    tafseerEn: `# Ayah 146 — As Clearly as Their Own Sons: Knowing Truth and Hiding It

### الَّذِينَ آتَيْنَاهُمُ الْكِتَابَ يَعْرِفُونَهُ كَمَا يَعْرِفُونَ أَبْنَاءَهُمْ ۖ وَإِنَّ فَرِيقًا مِّنْهُمْ لَيَكْتُمُونَ الْحَقَّ وَهُمْ يَعْلَمُونَ

**Translation (meaning):**
Those to whom We gave the Scripture recognize him just as they recognize their own sons. Yet a group of them deliberately hides the truth, even though they know it.

![Quiet classical courtyard holding an open book — clear recognition of revealed truth](/src/assets/images/islamic_courtyard_wisdom_1794589557218.jpg)

---

## An Analogy No Parent Can Forget
Could a father or mother ever confuse their own child in a crowded room? Never—they recognize the voice, the walk, the eyes in half a second.

That is the exact comparison Allah uses here. Scholars of the earlier scriptures recognized Prophet Muhammad ﷺ—his character, his signs, his migration, and his Qiblah—**with the same instinctive certainty with which they recognized their own sons.**

When Umar (RA) asked **Abdullah ibn Salam (RA)**—a respected former Jewish scholar who embraced Islam—about this very ayah, he replied with unforgettable warmth:

**"By Allah, I recognized the Prophet ﷺ even more certainly than I recognize my own son—for I have zero doubt that Muhammad is the true Messenger of Allah!"**

---

## Notice the Fairness of the Qur'an
Look closely at one small phrase: Allah did not say *"all of them hide the truth."* He said **"a group of them"** (*fareeqan minhum*).

Even inside heated conflict, the Qur'an remains scrupulously fair. There were brave, honest souls like Abdullah ibn Salam (RA) who walked straight toward the truth the moment they recognized it. Only those who clung to **status, pride, and worldly income** chose to keep it hidden.

[QUESTION: If they recognized the Prophet ﷺ so clearly, why did some scholars still refuse to accept him? | ANSWER: Not from a lack of evidence, but from a love of comfort and authority. Accepting him meant stepping down from prestige, leadership, and financial privilege—a sacrifice their pride refused to make.]

---

## A Mirror for Ordinary Moments
This verse reaches far beyond ancient Medina. Think about everyday life:

- When you *know* you owe someone an apology, do you speak up or hide behind pride?
- When you *know* a rule from Allah is crystal clear, do you follow it or look for loopholes?
- When you *know* someone else is being treated unfairly, do you stand by truth or stay silent to protect your comfort?

[QUESTION: Who suffers most when someone deliberately hides a clear truth? | ANSWER: Their own heart. Protecting pride or position might feel safer for a moment, yet it quietly dims inner peace and steals closeness to Allah.]

---

# Life Lesson
**The hardest test of truth is rarely finding it—it is owning it once you see it. Never bury a truth your heart already knows as clearly as a familiar face.**`
  },

  147: {
    arabic: 'الْحَقُّ مِن رَّبِّكَ ۖ فَلَا تَكُونَنَّ مِنَ الْمُمْتَرِينَ',
    translationUr: 'یہ حق آپ کے رب کی طرف سے ہے، پس آپ ہرگز شک کرنے والوں میں سے نہ ہوں۔',
    translationEn: 'The truth is from your Lord, so never be among the doubters.',
    words: [
      { arabic: 'الْحَقُّ', transliteration: 'Al-haqqu', translationEn: 'The truth', translationUr: 'یہ حق ہے' },
      { arabic: 'مِن رَّبِّكَ', transliteration: 'min Rabbika', translationEn: 'from your Lord', translationUr: 'آپ کے رب کی طرف سے' },
      { arabic: 'فَلَا تَكُونَنَّ', transliteration: 'fala takoonanna', translationEn: 'so never be', translationUr: 'پس آپ ہرگز نہ ہوں' },
      { arabic: 'مِنَ الْمُمْتَرِينَ', transliteration: 'mina al-mumtareen', translationEn: 'among the doubters', translationUr: 'شک کرنے والوں میں سے' }
    ],
    tafseerUr: `# آیت ۱۴۷ — حق تمہارے رب کی طرف سے ہے، دل میں شک نہ آنے دو

### الْحَقُّ مِن رَّبِّكَ ۖ فَلَا تَكُونَنَّ مِنَ الْمُمْتَرِينَ

**ترجمہ (مفہوم):**
یہ حق تمہارے رب کی طرف سے ہے، پس تم ہرگز شک کرنے والوں میں سے نہ ہو۔

![سنہری دھوپ میں پھیلے ہوئے مستحکم پہاڑ — رب کی طرف سے آنے والے حق پر پختہ یقین](/src/assets/images/desert_blessings_sunset_1794589554842.jpg)

---

## ایک چھوٹی سی آیت، اور چٹان جیسا سہارا
بعض اوقات قرآن کی ایک چھوٹی سی آیت پورے طوفان کو خاموش کر دیتی ہے!

جب چاروں طرف سے اعتراضات، طعنے، افواہیں اور منفی باتیں آ رہی ہوں، تو انسانی دل کبھی کبھار تھک کر ڈگمگانے لگتا ہے۔ بالکل ایسے وقت میں اللہ نے یہ پرسکون اور مضبوط جملہ اتارا:

**"الْحَقُّ مِن رَّبِّكَ ۖ فَلَا تَكُونَنَّ مِنَ الْمُمْتَرِينَ"**
*(یہ حق تمہارے رب کی طرف سے ہے—پس کبھی شک کرنے والوں میں سے مت ہونا!)*

---

## جب شور زیادہ ہو، تو دل کو کس بات سے سنبھالیں؟
لفظ **"رَبِّكَ"** (*تمہارے رب کی طرف سے*) میں بے حد پیار اور اپنائیت ہے!

یہ نہیں فرمایا کہ *"یہ حکم کسی اجنبی بادشاہ کا ہے۔"* فرمایا: یہ اس **رب** کا فیصلہ ہے جو تمہیں سب سے زیادہ جانتا ہے، تمہاری خیر چاہتا ہے اور تمہاری حفاظت کرتا ہے۔

اگرچہ مخاطب نبی کریم ﷺ ہیں—جن کے پاک دل میں شک کا تصور بھی نہیں—مگر دراصل اللہ پاک اس انداز سے **ہر دور کے مسلمانوں** کو مضبوط کر رہا ہے کہ جب دنیا کی باتیں تمہیں الجھائیں، تو اپنا دل اللہ کے یقینی سچ پر جما لو۔

[سوال: اگر میرے دل میں کبھی کوئی علمی سوال یا وسوسہ آ جائے تو کیا یہ برا ہے؟ | جواب: سچے دل سے سیکھنے کے لیے سوال پوچھنا ہرگز برا نہیں—قرآن خود سوچنے کی دعوت دیتا ہے! البتہ یہاں جس 'شک' سے منع کیا گیا ہے وہ ضد اور مخالفوں کے پروپیگنڈے سے پیدا ہونے والا وہ تذبذب ہے جو انسان کو اللہ کے واضح حکم پر عمل کرنے سے روک دے۔]

---

## یقین کو زندہ رکھنے کی ۳ آسان عادتیں
1. **قرآن سے روزانہ رابطہ:** جس گھر اور دل میں قرآن زندہ ہو، وہاں شک کی دھند زیادہ دیر نہیں ٹھہر سکتی۔
2. **ہر افواہ کو دل میں نہ بٹھائیں:** سوشل میڈیا یا لوگوں کی ہر منفی بات پر پریشان ہونے کے بجائے مضبوط علم والے لوگوں سے رہنمائی لیں۔
3. **دعا اور عاجزی:** بار بار دل سے کہیں: *"یا اللہ! میرے دل کو اپنے حق پر مضبوط اور پرسکون رکھ۔"*

[سوال: ایمان کا یقین اور ضد میں کیا فرق ہے؟ | جواب: ضد سوالوں سے ڈرتی ہے اور غصہ کرتی ہے؛ جبکہ سچا یقین پرسکون، نرمی بھرا، عاجز اور دلائل کے ساتھ جڑا ہوتا ہے۔]

---

# زندگی کا سبق
**دنیا کا شور کتنا ہی اونچا کیوں نہ ہو، جب تمہارے ہاتھ میں اللہ کا واضح سچ ہو تو دل کو ڈگمگانے مت دو—جو بات تمہارے رب کی طرف سے ہے، وہی سب سے مضبوط سہارا ہے۔**`,
    tafseerEn: `# Ayah 147 — The Truth Is From Your Lord: Anchor Your Heart

### الْحَقُّ مِن رَّبِّكَ ۖ فَلَا تَكُونَنَّ مِنَ الْمُمْتَرِينَ

**Translation (meaning):**
The truth is from your Lord—so never be among those who doubt.

![Steady desert ridges bathed in warm golden light — resting firmly upon unshakeable truth](/src/assets/images/desert_blessings_sunset_1794589554842.jpg)

---

## One Short Verse That Quiets Every Storm
Sometimes the shortest verses in the Qur'an carry the heaviest peace.

When endless criticism, cynicism, and loud voices surround you from every direction, even a sincere heart can begin to feel worn down. Right in the middle of that noise, Allah drops an anchor of pure calm:

**"The truth is from your Lord—so never be among those who doubt."**

---

## Feel the Warmth Inside "Your Lord"
Notice Allah didn't say *"the truth is from a distant power."* He said **"from your Lord"** (*min Rabbika*)—the One who raised you, knows your fears, sees your sincerity, and wants only your good.

Of course, the Prophet Muhammad ﷺ never wavered in faith. By addressing him directly with such firmness, Allah was really speaking straight to **every believer who would ever feel shaken by critics**: when loud voices try to blur what is clearly right, stand steady on what came from your Lord.

[QUESTION: Is it wrong to have genuine questions while learning about Islam? | ANSWER: Not at all! Asking sincere questions to understand deeper is healthy—the Qur'an constantly invites us to think and reflect. The "doubt" warned against here is letting stubborn mockery or propaganda pull you away from clear, unmistakable truth.]

---

## Three Quiet Ways to Guard Certainty
1. **Stay close to the Qur'an:** A few honest verses a day keep your heart clearer than hours of endless scrolling.
2. **Don't feed every rumor:** When confused by loud online voices, seek calm, knowledgeable teachers instead of panic.
3. **Keep asking Allah for firmness:** Even the strongest heart stays steady only because Allah holds it gently in place.

[QUESTION: How is calm certainty different from stubbornness? | ANSWER: Stubbornness fears questions and turns angry; true certainty stays humble, patient, open to learning, and deeply peaceful inside.]

---

# Life Lesson
**No matter how loud the world becomes around you, let your peace rise from a quieter place: if it truly comes from your Lord, you have nothing to fear.**`
  },

  148: {
    arabic: 'وَلِكُلٍّ وِجْهَةٌ هُوَ مُوَلِّيهَا ۖ فَاسْتَبِقُوا الْخَيْرَاتِ ۚ أَيْنَ مَا تَكُونُوا يَأْتِ بِكُمُ اللَّهُ جَمِيعًا ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    translationUr: 'اور ہر ایک کے لیے ایک رخ (سمت) ہے جس کی طرف وہ رخ کرتا ہے، پس تم نیکیوں کی طرف سبقت لے جاؤ، تم جہاں کہیں بھی ہو گے اللہ تم سب کو جمع کر کے لے آئے گا، بے شک اللہ ہر چیز پر پوری قدرت رکھنے والا ہے۔',
    translationEn: 'For each [religious following] is a direction toward which it faces. So race to [all that is] good. Wherever you may be, Allah will bring you forth all together. Indeed, Allah is over all things competent.',
    words: [
      { arabic: 'وَلِكُلٍّ وِجْهَةٌ', transliteration: 'Wa likullin wijhatun', translationEn: 'And for each is a direction', translationUr: 'اور ہر ایک کے لیے ایک رخ ہے' },
      { arabic: 'هُوَ مُوَلِّيهَا', transliteration: 'huwa muwalleeha', translationEn: 'toward which he faces', translationUr: 'جس کی طرف وہ منہ پھیرتا ہے' },
      { arabic: 'فَاسْتَبِقُوا', transliteration: 'fastabiqoo', translationEn: 'so race / hasten', translationUr: 'پس تم سبقت لے جاؤ' },
      { arabic: 'الْخَيْرَاتِ', transliteration: 'al-khayrati', translationEn: 'to good deeds', translationUr: 'نیکیوں کی طرف' },
      { arabic: 'أَيْنَ مَا تَكُونُوا', transliteration: 'ayna ma takoonoo', translationEn: 'wherever you are', translationUr: 'تم جہاں کہیں بھی ہو گے' },
      { arabic: 'يَأْتِ بِكُمُ اللَّهُ', transliteration: 'ya\'ti bikumu Allahu', translationEn: 'Allah will bring you', translationUr: 'اللہ لے آئے گا تم کو' },
      { arabic: 'جَمِيعًا', transliteration: 'jamee\'an', translationEn: 'all together', translationUr: 'سب کو اکٹھا کر کے' },
      { arabic: 'إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ', transliteration: 'inna Allaha \'ala kulli shay\'in qadeer', translationEn: 'indeed Allah is competent over all things', translationUr: 'بے شک اللہ ہر چیز پر قادر ہے' }
    ],
    tafseerUr: `# آیت ۱۴۸ — فَاسْتَبِقُوا الْخَيْرَاتِ: بحثوں کے بجائے نیکیوں میں آگے بڑھو!

### وَلِكُلٍّ وِجْهَةٌ هُوَ مُوَلِّيهَا ۖ فَاسْتَبِقُوا الْخَيْرَاتِ ۚ أَيْنَ مَا تَكُونُوا يَأْتِ بِكُمُ اللَّهُ جَمِيعًا ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ

**ترجمہ (مفہوم):**
اور ہر ایک کے لیے ایک سمت ہے جس کی طرف وہ رخ کرتا ہے، پس تم نیکیوں کی طرف ایک دوسرے سے آگے بڑھو! تم جہاں کہیں بھی ہو گے، اللہ تم سب کو اکٹھا کر لائے گا—بے شک اللہ ہر چیز پر قادر ہے۔

![مکہ کی قدیم وادی کا وسیع منظر — نیکیوں کی خوبصورت دوڑ میں آگے بڑھنے کی دعوت](/src/assets/images/ancient_makkah_valley_1794589556130.jpg)

---

## یہ آیت زندگی کا رخ بدل دینے والا نعرہ ہے!
پچھلی آیات میں سمتوں اور قبلے پر لمبی بحثوں کا ذکر چل رہا تھا۔ پھر اللہ تعالیٰ نے ایک ایسا حسین اور توانائی بھرا جملہ فرمایا جس نے ساری بحث کا مقصد ہی بدل دیا:

**"فَاسْتَبِقُوا الْخَيْرَاتِ"**
*(پس تم نیکیوں کی طرف دوڑو اور ایک دوسرے سے سبقت لے جاؤ!)*

گویا اللہ پاک فرما رہے ہیں: ہر قوم کا ایک رخ ہوتا ہے، ایک طریقہ ہوتا ہے—**مگر تمہارا قیمتی وقت جھگڑوں میں ضائع ہونے کے لیے نہیں ہے!** اگر مقابلہ کرنا ہی ہے تو دولت، برانڈز، گاڑیوں اور شہرت میں نہیں—**رحمت، سچائی، نماز، صدقہ اور دوسروں کے کام آنے میں ایک دوسرے سے آگے بڑھو!**

---

## "تم جہاں کہیں بھی ہو گے، اللہ تمہیں جمع کر لے گا"
پھر دل کو جھنجھوڑنے والی یاددہانی ہے:

**"أَيْنَ مَا تَكُونُوا يَأْتِ بِكُمُ اللَّهُ جَمِيعًا"**
چاہے تم دنیا کے کسی ملک میں رہو، کسی شہر میں بکھرے ہو، یا مر کر مٹی میں مل جاؤ—اللہ کی قدرت کے سامنے کوئی فاصلہ نہیں! ایک دن وہ سب کو اپنے سامنے جمع فرمائے گا اور ہر شخص کے پاس صرف وہی نیکی ہوگی جس کے لیے اس نے دوڑ لگائی تھی۔

[سوال: میں عام مصروف انسان ہوں، میں "نیکیوں میں آگے بڑھنے" کی شروعات کیسے کروں؟ | جواب: بہت بڑے کام کا انتظار مت کیجیے! پہلے معافی مانگنا، پہلے مسکرا کر سلام کرنا، نماز کو وقت پر ادا کرنا، چپکے سے کسی ضرورت مند کی مدد کرنا، اور کسی کی غیبت روک دینا—یہی وہ چھوٹی مگر وزنی دوڑیں ہیں جو دل اور آخرت دونوں سنوار دیتی ہیں۔]

---

## دنیا کی دوڑ بمقابلہ نیکی کی دوڑ
دیکھیے دونوں میں کتنا فرق ہے:
- **دنیا کی دوڑ** میں ایک جیتتا ہے اور دوسرا ہارتا ہے—اور دل حسد اور تھکن سے بھر جاتا ہے۔
- **نیکی کی دوڑ** میں جتنا کوئی آگے بڑھتا ہے، دوسروں کا بھی فائدہ ہوتا ہے—اور آخر میں اللہ کی رضا سب کے حصے میں آتی ہے!

[سوال: کیا نیکیوں میں دوسروں سے آگے بڑھنے کا مطلب مقابلہ بازی اور تکبر ہے؟ | جواب: ہرگز نہیں! یہ دل کا وہ پیارا شوق ہے کہ "میرے اندر آج کل سے زیادہ بھلائی آ جائے"۔ اس میں دوسروں کے لیے حسد نہیں بلکہ دعا اور خوشی ہوتی ہے۔]

---

# زندگی کا سبق
**بحثوں میں توانائی مت کھوؤ اور دنیاوی دکھاوے کی دوڑ سے باہر آ جاؤ۔ اگر کسی چیز میں مقابلہ کرنا ہے، تو وہ ہے: کس کا دل زیادہ نرم، کون معاف کرنے میں پہلے، اور کون اللہ کی راہ میں زیادہ آگے ہے۔**`,
    tafseerEn: `# Ayah 148 — Fastabiqul Khayrat: Race Toward Every Kind of Good

### وَلِكُلٍّ وِجْهَةٌ هُوَ مُوَلِّيهَا ۖ فَاسْتَبِقُوا الْخَيْرَاتِ ۚ أَيْنَ مَا تَكُونُوا يَأْتِ بِكُمُ اللَّهُ جَمِيعًا ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ

**Translation (meaning):**
Everyone has a direction toward which they turn. So race to all that is good! Wherever you may be, Allah will bring you all together. Indeed, Allah is fully able to do all things.

![Wide sunlit valley of ancient Makkah — leaving endless arguments behind to race toward goodness](/src/assets/images/ancient_makkah_valley_1794589556130.jpg)

---

## The Verse That Changes What You Compete For
After pages of debates over directions and criticism, Allah drops one electric, uplifting command right into our laps:

**"Fastabiqul Khayrat"** — *Race to all that is good!*

It is as if Allah is gently lifting our eyes upward: yes, different communities keep their own directions and customs—**but don't burn your precious life arguing over them.** If you want to pour your energy into something worth winning, let it be **kindness, honesty, prayer, charity, mercy, and helping people when nobody is looking!**

---

## Wherever We Are Scattered, Allah Will Gather Us
**"Wherever you may be, Allah will bring you all together."**

Distance means nothing to the Creator. Whether we live in quiet villages or roaring cities, whether our dust settles on mountaintops or beneath oceans—one day, every soul will stand before Him together, carrying only the goodness we hurried to build.

[QUESTION: With a busy daily routine, how can I actually "race toward good" without burning out? | ANSWER: Start with small, bright moments: be the first to say salam, the first to apologize, the first to forgive, quick to pray on time, quiet in giving charity, and gentle with tired people around you. Small races win big hearts!]

---

## Two Very Different Kinds of Races
Compare the two competitions humans run every day:
- **Worldly races** leave people exhausted, jealous, and lonely—for one person to win, another has to lose.
- **Races of goodness** lift *everyone* up—the faster you run toward mercy and honesty, the brighter the world becomes around you!

[QUESTION: Does racing toward good mean feeling proud or looking down on others? | ANSWER: Never! It is a joyful inner eagerness to do more good today than yesterday—filled with humility, gratitude, and cheering others on too.]

---

# Life Lesson
**Stop wasting life arguing over who is right—spend your energy racing toward what is good. Be first to forgive, first to help, and first to bow before Allah.**`
  },

  149: {
    arabic: 'وَمِنْ حَيْثُ خَرَجْتَ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۖ وَإِنَّهُ لَلْحَقُّ مِن رَّبِّكَ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ',
    translationUr: 'اور آپ جہاں سے بھی نکلیں اپنا رخ مسجدِ حرام کی طرف پھیر لیں، اور بے شک یہ آپ کے رب کی طرف سے برحق ہے، اور اللہ تمہارے اعمال سے بے خبر نہیں ہے۔',
    translationEn: 'And from wherever you go out [for prayer], turn your face toward the Sacred Mosque. And indeed, it is the truth from your Lord. And Allah is not unaware of what you do.',
    words: [
      { arabic: 'وَمِنْ حَيْثُ خَرَجْتَ', transliteration: 'Wa min haythu kharajta', translationEn: 'And from wherever you go out', translationUr: 'اور جہاں سے بھی آپ نکلیں' },
      { arabic: 'فَوَلِّ وَجْهَكَ', transliteration: 'fawalli wajhaka', translationEn: 'turn your face', translationUr: 'پس اپنا چہرہ پھیر لیجیے' },
      { arabic: 'شَطْرَ الْمَسْجِدِ الْحَرَامِ', transliteration: 'shatra al-masjidil-haram', translationEn: 'toward the Sacred Mosque', translationUr: 'مسجدِ حرام کی طرف' },
      { arabic: 'وَإِنَّهُ لَلْحَقُّ', transliteration: 'wa innahu lal-haqqu', translationEn: 'and indeed it is the truth', translationUr: 'اور بے شک یہ بالکل برحق ہے' },
      { arabic: 'مِن رَّبِّكَ', transliteration: 'min Rabbika', translationEn: 'from your Lord', translationUr: 'آپ کے رب کی طرف سے' },
      { arabic: 'وَمَا اللَّهُ بِغَافِلٍ', transliteration: 'wa ma Allahu bighafilin', translationEn: 'and Allah is not unaware', translationUr: 'اور اللہ بے خبر نہیں ہے' },
      { arabic: 'عَمَّا تَعْمَلُونَ', transliteration: '\'amma ta\'maloon', translationEn: 'of what you do', translationUr: 'ان کاموں سے جو تم کرتے ہو' }
    ],
    tafseerUr: `# آیت ۱۴۹ — سفر ہو یا گھر، دل کا رخ ہمیشہ اللہ کے گھر کی طرف

### وَمِنْ حَيْثُ خَرَجْتَ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۖ وَإِنَّهُ لَلْحَقُّ مِن رَّبِّكَ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ

**ترجمہ (مفہوم):**
اور تم جہاں سے بھی نکلو، اپنا رخ مسجدِ حرام کی طرف پھیر لو؛ اور بے شک یہی تمہارے رب کی طرف سے سراسر حق ہے، اور اللہ ان کاموں سے بے خبر نہیں جو تم کرتے ہو۔

![قرآنِ مجید کا پر نور منظر — ہر سفر اور ہر حال میں اللہ کی سمت اور یاد](/src/assets/images/quran_recitation_light_1794589553927.jpg)

---

## قبلے کا حکم تین بار کیوں دہرایا گیا؟
آپ نے غور کیا ہوگا کہ مسجدِ حرام کی طرف رخ کرنے کا حکم چند آیات میں **تین بار** آیا ہے (آیت ۱۴۴، ۱۴۹ اور ۱۵۰)۔ قرآن میں ہر تکرار میں ایک نیا پہلو ہوتا ہے:

1. **آیت ۱۴۴:** جب آپ مدینہ میں مقیم ہوں (*حالتِ حضر*)۔
2. **آیت ۱۴۹ (یہ آیت):** جب آپ گھر سے نکلیں—چاہے **سفر، تجارت، ہجرت یا کسی مقصد** کے لیے (*حالتِ سفر*)!
3. **آیت ۱۵۰:** قیامت تک روئے زمین کے تمام مسلمانوں کے لیے ایک مستقل اور عالمگیر قانون!

---

## گھر سے باہر نکل کر ایمان نہیں چھوڑا جاتا
یہ آیت سفر اور کاروبار کے لیے ایک بڑا خوبصورت پیغام دیتی ہے۔

بہت سے لوگ گھر اور مسجد میں تو نماز، حلال اور ادب کا پورا خیال رکھتے ہیں، مگر جیسے ہی **شہر سے باہر، نئے ماحول، کام یا سفر** میں نکلتے ہیں تو کہتے ہیں: *"کوئی بات نہیں، آج چھٹی ہے!"*

اللہ تعالیٰ فرماتا ہے: **"وَمِنْ حَيْثُ خَرَجْتَ"** — تم جہاں سے بھی نکلو! چاہے صحرا میں ہو یا ہوائی جہاز میں، نئے شہر میں ہو یا مصروف دفتر میں—**اپنا قبلہ، اپنی نماز اور اپنا اللہ کے ساتھ رشتہ کبھی پیچھے مت چھوڑو!**

اور آخر میں پھر وہی ہلکی مگر مضبوط یاددہانی: **"وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ"** — اور اللہ تمہارے اعمال سے بے خبر نہیں۔ وہ گھر کے اندر بھی دیکھ رہا ہے، اور ہزاروں میل دور کسی انجانے شہر میں بھی تمہارے ساتھ ہے!

[سوال: سفر کے دوران نماز کو کیسے آسان بنایا گیا ہے؟ | جواب: اسلام سراپا آسانی ہے! طویل سفر میں چار رکعت والی فرض نمازیں دو رکعت (قصر) ہو جاتی ہیں، اور قبلہ معلوم کرنے کی پوری کوشش کر کے جس سمت غالب گمان ہو اسی طرف نماز ادا کی جا سکتی ہے۔]

[سوال: کیا اس آیت میں ہمارے لیے کوئی روحانی پیغام بھی ہے؟ | جواب: جی ہاں! جس طرح جسمانی طور پر دنیا کے ہر کونے سے ہمارا رخ کعبے کی طرف رہتا ہے، اسی طرح ہر نئے قدم اور نئے سفر پر ہمارے دل کا رخ بھی ہمیشہ اللہ کی رضا کی طرف رہنا چاہیے۔]

---

# زندگی کا سبق
**جگہیں بدلیں، شہر بدلیں، موسم بدلیں—مگر اپنے دل کی سمت کبھی مت بدلو۔ تم جہاں بھی ہو، اللہ کا گھر تمہارا قبلہ ہے اور اللہ کی نظر تمہارے ساتھ ہے۔**`,
    tafseerEn: `# Ayah 149 — Wherever You Step Out, Keep Your Face Turned Toward Allah

### وَمِنْ حَيْثُ خَرَجْتَ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۖ وَإِنَّهُ لَلْحَقُّ مِن رَّبِّكَ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ

**Translation (meaning):**
From wherever you go out, turn your face toward the Sacred Mosque. Surely, it is the very truth from your Lord—and Allah is never unaware of what you do.

![Open Qur'an glowing gently beside a warm lantern — keeping a steady direction on every journey](/src/assets/images/quran_recitation_light_1794589553927.jpg)

---

## Why Is the Qiblah Command Repeated Three Times?
Notice that within just seven verses, Allah commands turning toward the Sacred Mosque **three separate times** (Ayahs 144, 149, and 150). Each time widens the lens:

1. **Ayah 144:** At home, settled inside Medina.
2. **Ayah 149 (here):** Stepping out onto the road—traveling for work, migration, or life's journeys!
3. **Ayah 150:** For every believer across the entire earth until the end of time.

---

## Never Leave Your Faith Behind When You Leave Home
It is surprisingly easy to feel spiritually steady inside familiar walls—near family, your local mosque, and your usual routine. Yet the moment we step into an airport, a new city, a stressful workplace, or a holiday trip, whispers creep in: *"It's okay to skip today."*

Allah gently anchors us: **"From wherever you go out, turn your face toward the Sacred Mosque."** No matter how unfamiliar the skyline feels, your direction never gets lost.

And the closing sentence is both a warning and a warm hug: **"And Allah is never unaware of what you do."** He sees you at home, and He is just as close in a foreign hotel room thousands of miles away.

[QUESTION: Doesn't praying while traveling get complicated? | ANSWER: Islam actually makes travel remarkably gentle! Four-unit obligatory prayers shorten to two (*qasr*), and when finding the exact Qiblah is difficult, making your sincere best guess and praying with peace fulfills the command.]

[QUESTION: Is there a spiritual metaphor hidden inside this command too? | ANSWER: Absolutely! Just as your body aligns toward one physical sanctuary from every corner of the globe, let your intentions align toward Allah's pleasure in every new chapter, move, or decision you step into.]

---

# Life Lesson
**Cities change, routines shift, and roads twist—yet your inner compass stays steady. Wherever life takes you, keep your prayers alive and your heart facing Allah.**`
  },

  150: {
    arabic: 'وَمِنْ حَيْثُ خَرَجْتَ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۚ وَحَيْثُ مَا كُنتُمْ فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ لِئَلَّا يَكُونَ لِلنَّاسِ عَلَيْكُمْ حُجَّةٌ إِلَّا الَّذِينَ ظَلَمُوا مِنْهُمْ فَلَا تَخْشَوْهُمْ وَاخْشَوْنِي وَلِأُتِمَّ نِعْمَتِي عَلَيْكُمْ وَلَعَلَّكُمْ تَهْتَدُونَ',
    translationUr: 'اور آپ جہاں سے بھی نکلیں اپنا رخ مسجدِ حرام کی طرف پھیر لیں، اور (اے مسلمانو!) تم جہاں کہیں بھی ہو اپنے چہرے اسی کی طرف پھیرا کرو تاکہ لوگوں کے پاس تمہارے خلاف کوئی حجت باقی نہ رہے سوائے ان کے جو ان میں سے ظالم ہیں، پس تم ان سے مت ڈرو اور مجھ ہی سے ڈرو، اور تاکہ میں تم پر اپنی نعمت پوری کر دوں اور تاکہ تم ہدایت پا جاؤ۔',
    translationEn: 'And from wherever you go out [for prayer], turn your face toward the Sacred Mosque. And wherever you [believers] may be, turn your faces toward it in order that the people will not have any argument against you, except for those of them who commit injustice; so fear them not, but fear Me. And [it is] so I may complete My favor upon you and that you may be guided.',
    words: [
      { arabic: 'وَمِنْ حَيْثُ خَرَجْتَ', transliteration: 'Wa min haythu kharajta', translationEn: 'And from wherever you go out', translationUr: 'اور جہاں سے بھی آپ نکلیں' },
      { arabic: 'فَوَلِّ وَجْهَكَ', transliteration: 'fawalli wajhaka', translationEn: 'turn your face', translationUr: 'پس رخ پھیر لیں' },
      { arabic: 'شَطْرَ الْمَسْجِدِ الْحَرَامِ', transliteration: 'shatra al-masjidil-haram', translationEn: 'toward the Sacred Mosque', translationUr: 'مسجدِ حرام کی سمت' },
      { arabic: 'وَحَيْثُ مَا كُنتُمْ', transliteration: 'wa haythu ma kuntum', translationEn: 'and wherever you may be', translationUr: 'اور جہاں کہیں بھی تم ہو' },
      { arabic: 'فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ', transliteration: 'fawalloo wujoohakum shatrahu', translationEn: 'turn your faces toward it', translationUr: 'اپنے چہرے اسی کی طرف پھیر لو' },
      { arabic: 'لِئَلَّا يَكُونَ لِلنَّاسِ', transliteration: 'li\'alla yakoona lin-nasi', translationEn: 'so people will not have', translationUr: 'تاکہ نہ رہے لوگوں کے پاس' },
      { arabic: 'عَلَيْكُمْ حُجَّةٌ', transliteration: '\'alaykum hujjatun', translationEn: 'against you an argument', translationUr: 'تمہارے خلاف کوئی دلیل/اعتراض' },
      { arabic: 'فَلَا تَخْشَوْهُمْ', transliteration: 'fala takhshawhum', translationEn: 'so fear them not', translationUr: 'پس تم ان سے مت ڈرو' },
      { arabic: 'وَاخْشَوْنِي', transliteration: 'wakhshawnee', translationEn: 'but fear Me', translationUr: 'اور مجھ ہی سے ڈرو' },
      { arabic: 'وَلِأُتِمَّ نِعْمَتِي عَلَيْكُمْ', transliteration: 'wa li\'utimma ni\'matee \'alaykum', translationEn: 'and that I may complete My favor upon you', translationUr: 'اور تاکہ میں پوری کروں اپنی نعمت تم پر' },
      { arabic: 'وَلَعَلَّكُمْ تَهْتَدُونَ', transliteration: 'wa la\'allakum tahtadoon', translationEn: 'and that you may be guided', translationUr: 'اور تاکہ تم ہدایت پاؤ' }
    ],
    tafseerUr: `# آیت ۱۵۰ — اتمامِ نعمت: ان سے مت ڈرو، صرف مجھ سے ڈرو!

### وَمِنْ حَيْثُ خَرَجْتَ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۚ وَحَيْثُ مَا كُنتُمْ فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ لِئَلَّا يَكُونَ لِلنَّاسِ عَلَيْكُمْ حُجَّةٌ إِلَّا الَّذِينَ ظَلَمُوا مِنْهُمْ فَلَا تَخْشَوْهُمْ وَاخْشَوْنِي وَلِأُتِمَّ نِعْمَتِي عَلَيْكُمْ وَلَعَلَّكُمْ تَهْتَدُونَ

**ترجمہ (مفہوم):**
اور تم جہاں سے بھی نکلو، اپنا رخ مسجدِ حرام کی طرف پھیر لو؛ اور تم جہاں کہیں بھی ہو، اپنے چہرے اسی کی طرف کرو—تاکہ لوگوں کے پاس تمہارے خلاف کوئی دلیل باقی نہ رہے، سوائے ان کے جو ان میں سے ظالم ہیں! پس تم ان سے مت ڈرو اور مجھ ہی سے ڈرو؛ اور تاکہ میں تم پر اپنی نعمت پوری کر دوں اور تاکہ تم ہدایت پا جاؤ۔

![کعبہ شریف اور حرمِ مکہ کا نورانی منظر — اتحادِ امت اور اللہ کی کامل نعمت](/src/assets/images/kabah_sacred_sanctuary_1794589556284.jpg)

---

## اب کسی معترض کے پاس کوئی بہانہ باقی نہ رہا
اس آیت نے قبلے کے حکم کو قیامت تک کے لیے **مکمل اور دائمی** کر دیا—اور مخالفین کے سارے اعتراضات ہمیشہ کے لیے ختم کر دیے!

- **اہلِ کتاب** پہلے کہتے تھے: *"ان کی اپنی کتاب میں نبی آخر الزماں کا قبلہ کعبہ لکھا ہے، پھر یہ اس طرف رخ کیوں نہیں کرتے؟"* — اب ان کی یہ بات ختم ہو گئی!
- **مشرکینِ مکہ** کہتے تھے: *"یہ ابراہیمؑ کا نام لیتے ہیں مگر ابراہیمؑ کے کعبے کی طرف نماز نہیں پڑھتے!"* — اب ان کا یہ طعنہ بھی مٹ گیا!

ہاں، جو لوگ محض **ضد اور ظلم** پر اڑے ہوئے تھے وہ پھر بھی بہانے گھڑتے رہے۔ اور اللہ نے کتنا پیارا حوصلہ دیا:

**"فَلَا تَخْشَوْهُمْ وَاخْشَوْنِي"**
*(پس تم ان سے بالکل مت ڈرو—اور صرف مجھ ہی سے ڈرو!)*

---

## جب دل سے لوگوں کا خوف نکل جائے
انسان کی سب سے بڑی زنجیر **"لوگوں کا ڈر"** ہوتا ہے! کہیں کوئی ناراض نہ ہو جائے، کہیں کوئی مذاق نہ اڑائے، کہیں کوئی پیچھے نہ رہ جائے!

اس آیت میں اللہ تعالیٰ ہمیں وہ چابی دیتا ہے جو ہر زنجیر کھول دیتی ہے: **اپنے دل میں صرف ایک خالق کی عظمت اور خوف بساؤ۔** جب انسان صرف اللہ کی ناراضگی سے ڈرنے لگے، تو پھر دنیا کی بڑی سے بڑی طاقت اور طعنے اس کے سامنے چھوٹے ہو جاتے ہیں۔

---

## "تاکہ میں تم پر اپنی نعمت پوری کر دوں"
آخر میں اللہ نے کتنی پیاری خوشخبری دی: **"وَلِأُتِمَّ نِعْمَتِي عَلَيْكُمْ وَلَعَلَّكُمْ تَهْتَدُونَ"**۔

کعبہ کو قبلہ بنانا صرف ایک حکم نہ تھا—یہ آنے والی **فتحِ مکہ، کعبہ کی بتوں سے صفائی، اور ایک متحد امت کی نعمت** کا سنہری آغاز تھا!

[سوال: "لوگوں سے نہ ڈرو، مجھ سے ڈرو" کا کیا مطلب ہے—کیا ہم کسی کا ادب نہ کریں؟ | جواب: نہیں! ہم والدین، بڑوں اور تمام انسانوں کا دل سے ادب اور احترام کرتے ہیں۔ مراد یہ ہے کہ اللہ کے واضح حکم کو چھوڑ کر کسی انسان کے طعنے، دباؤ یا ناراضگی کے خوف سے غلط کام ہرگز نہ کرو۔]

[سوال: اس آیت سے ہمیں امتِ مسلمہ کے اتحاد کا کیا سبق ملتا ہے؟ | جواب: رنگ، زبان، ملک اور تہذیبیں مختلف ہیں، مگر کعبہ نے دنیا بھر کے مسلمانوں کو ایک ہی سمت اور ایک ہی دل میں جوڑ رکھا ہے۔]

---

# زندگی کا سبق
**انصاف پسند لوگ حق کو دیکھ کر خاموش ہو جاتے ہیں، اور ضد پر اڑے لوگ ہمیشہ نئے بہانے ڈھونڈتے ہیں۔ تم ان کے خوف کو دل سے نکال دو—صرف اپنے رب کو راضی رکھو، وہ تم پر اپنی نعمتیں پوری فرما دے گا۔**

---

## آیات ۱۴۶ تا ۱۵۰ کے ۵ سنہری اسباق
1. سچ کی اصل آزمائش اسے جاننا نہیں، بلکہ جان لینے کے بعد انا اور مفاد چھوڑ کر اسے تسلیم کرنا ہے۔
2. جب دنیا کی آوازیں الجھائیں، تو اپنا دل رب کے واضح حق پر جماؤ اور شک کی دھند سے باہر آؤ۔
3. بے فائدہ بحثوں میں وقت ضائع کرنے کے بجائے نیکیوں، رحمت اور بھلائی میں ایک دوسرے سے آگے بڑھو (*فاستبقوا الخیرات*)۔
4. گھر میں ہو یا سفر میں، شہر بدلیں یا حالات—اپنی نماز اور دل کا رخ ہمیشہ اللہ کے گھر کی طرف رکھو۔
5. لوگوں کے طعنوں سے مت ڈرو؛ صرف اللہ کی عظمت دل میں رکھو، وہی اپنی نعمتیں پوری فرماتا ہے۔

---

## خوبصورت دعائیں جو دل میں بسائی جائیں
1. **رَبَّنَا أَتْمِمْ لَنَا نُورَنَا وَاغْفِرْ لَنَا إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ**
   *(اے ہمارے رب! ہمارے لیے ہمارا نور پورا فرما دے اور ہمیں بخش دے، بے شک تو ہر چیز پر قادر ہے۔)*
2. **اللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ**
   *(اے اللہ! اپنے ذکر، شکر اور بہترین عبادت پر میری مدد فرما۔)*
3. **رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ**
   *(اے میرے رب! مجھے اور میری اولاد کو نماز قائم کرنے والا بنا، اے ہمارے رب اور میری دعا قبول فرما۔)*

---

## خود سے پوچھنے کے لیے چند لمحے
- کیا کوئی ایسا سچ ہے جسے میرا دل اچھی طرح جانتا ہے، مگر میں انا یا ڈر کی وجہ سے ٹال رہا ہوں؟
- میں اپنی توانائی بحثوں میں لگا رہا ہوں یا نیکیوں کی دوڑ میں؟
- کیا سفر، چھٹی یا مصروفیت میں بھی میری نماز اور اللہ کا تعلق محفوظ رہتا ہے؟
- آج کس بات میں مجھے *"لوگ کیا کہیں گے"* کا خوف نکال کر صرف اللہ کی خوشنودی چننی چاہیے؟

**اللہ تعالیٰ ہمارے دلوں کو یقین، نیکیوں کے شوق، استقامتِ نماز، اور اپنی خالص محبت و نعمتوں سے بھر دے۔ آمین!**`,
    tafseerEn: `# Ayah 150 — Completing His Favour: Fear Them Not, Fear Me

### وَمِنْ حَيْثُ خَرَجْتَ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۚ وَحَيْثُ مَا كُنتُمْ فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ لِئَلَّا يَكُونَ لِلنَّاسِ عَلَيْكُمْ حُجَّةٌ إِلَّا الَّذِينَ ظَلَمُوا مِنْهُمْ فَلَا تَخْشَوْهُمْ وَاخْشَوْنِي وَلِأُتِمَّ نِعْمَتِي عَلَيْكُمْ وَلَعَلَّكُمْ تَهْتَدُونَ

**Translation (meaning):**
From wherever you go out, turn your face toward the Sacred Mosque. And wherever you all may be, turn your faces toward it—so that people will have no argument left against you, except for those among them who commit injustice. So do not fear them; fear Me alone—and so that I may complete My favour upon you, and that you may be rightly guided.

![Illuminated Ka'bah at twilight — global unity and the completion of Allah's favour](/src/assets/images/kabah_sacred_sanctuary_1794589556284.jpg)

---

## Leaving Critics Without an Excuse
This verse seals the command of the Qiblah as a permanent, global gift—and gently clears away every argument opponents used to throw at the believers:

- Those who read earlier scriptures could no longer say: *"Your prophecies point to Ibrahim's sanctuary, so why don't you face it?"*
- The Meccans could no longer mock: *"You claim to follow Ibrahim, yet you turn away from his House!"*

Of course, the truly stubborn—*"those who commit injustice"*—will always invent a new excuse. And so Allah gives believers one of the most liberating sentences in the entire Qur'an:

**"So do not fear them; fear Me alone."**

---

## The Key That Breaks the Fear of People
One of the heaviest chains human beings wear is the fear of what people will say—being mocked, left out, judged, or misunderstood.

Here, Allah hands you the key that unlocks that cage: **fill your heart with healthy awe of One Creator.** The moment your deepest concern becomes pleasing Allah instead of chasing everyone else's approval, human intimidation quietly shrinks down to size.

---

## "So That I May Complete My Favour Upon You"
Notice the hopeful promise closing this chapter: turning toward the Ka'bah wasn't merely a rule—it was the radiant beginning of **completing Allah's favour**, foreshadowing the peaceful return to Makkah and the birth of a united global family bound to one humble House of prayer.

[QUESTION: Does "fear Me and not people" mean we shouldn't respect or care about others? | ANSWER: Not at all! Islam teaches deep kindness and respect for parents, neighbours, and all people. It simply means never letting someone else's mockery, pressure, or disapproval scare you away from obeying Allah.]

[QUESTION: What does this verse show about the unity of Muslims worldwide? | ANSWER: Across languages, races, and borders, billions of hearts align toward a single humble point on earth five times a day—a living reminder that no matter how far apart we stand, we belong to one family before One Lord.]

---

# Life Lesson
**Fair minds listen to truth; stubborn hearts always invent another excuse. Stop living in fear of critics—put Allah first, and watch Him complete His blessings upon your life.**

---

## 5 Key Lessons From Ayahs 146–150
1. The true test of truth isn't recognizing it—it's refusing to hide or deny it once your heart sees it clearly.
2. When noisy doubts surround you, anchor your heart firmly in what comes from your Lord.
3. Trade endless arguments for *Fastabiqul Khayrat*—competing joyfully in mercy, charity, and goodness.
4. Whether at home or on the road, never leave your prayers or spiritual compass behind.
5. Let go of the fear of people; put Allah first, and trust Him to complete His favour upon you.

---

## Beautiful Duas to Carry in Your Heart
1. **رَبَّنَا أَتْمِمْ لَنَا نُورَنَا وَاغْفِرْ لَنَا إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ**
   *(Our Lord, complete our light for us and forgive us; indeed, You are able to do all things.)*
2. **اللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ**
   *(O Allah, help me to remember You, thank You, and worship You beautifully.)*
3. **رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ**
   *(My Lord, make me and my children steadfast in prayer; our Lord, accept my supplication.)*

---

## Final Reflection: Ask Yourself
- Is there a clear truth I already recognize—yet keep postponing because of pride or comfort?
- Am I spending my best energy on arguments or on racing toward goodness?
- Do my prayers and integrity travel with me when I step outside my routine?
- Where today can I drop the fear of "what people will say" and simply choose Allah?

**May Allah fill our hearts with calm certainty, eagerness for good, steady prayers wherever we go, and freedom from every fear except Him. Ameen.**`
  },

  151: {
    arabic: 'كَمَا أَرْسَلْنَا فِيكُمْ رَسُولًا مِّنكُمْ يَتْلُو عَلَيْكُمْ آيَاتِنَا وَيُزَكِّيكُمْ وَيُعَلِّمُكُمُ الْكِتَابَ وَالْحِكْمَةَ وَيُعَلِّمُكُم مَّا لَمْ تَكُونُوا تَعْلَمُونَ',
    translationUr: 'جس طرح ہم نے تمہارے درمیان خود تم ہی میں سے ایک رسول بھیجا جو تمہارے سامنے ہماری آیتوں کی تلاوت فرماتے ہیں، اور تمہیں (برائیوں سے) پاک صاف کرتے ہیں، اور تمہیں کتاب اور دانائی (حکمت و سنت) کی تعلیم دیتے ہیں، اور تمہیں وہ باتیں سکھاتے ہیں جو تم کبھی نہ جانتے تھے۔',
    translationEn: 'Just as We have sent among you a messenger from yourselves reciting to you Our verses and purifying you and teaching you the Book and wisdom and teaching you that which you did not know.',
    words: [
      { arabic: 'كَمَا أَرْسَلْنَا', transliteration: 'Kama arsalna', translationEn: 'Just as We sent', translationUr: 'جس طرح ہم نے بھیجا' },
      { arabic: 'فِيكُمْ رَسُولًا', transliteration: 'feekum rasoolan', translationEn: 'among you a messenger', translationUr: 'تمہارے اندر ایک رسول' },
      { arabic: 'مِّنكُمْ', transliteration: 'minkum', translationEn: 'from yourselves', translationUr: 'خود تم ہی میں سے' },
      { arabic: 'يَتْلُو عَلَيْكُمْ', transliteration: 'yatloo \'alaykum', translationEn: 'reciting to you', translationUr: 'جو تلاوت فرماتے ہیں تم پر' },
      { arabic: 'آيَاتِنَا', transliteration: 'ayatina', translationEn: 'Our verses', translationUr: 'ہماری آیتوں کی' },
      { arabic: 'وَيُزَكِّيكُمْ', transliteration: 'wa yuzakkeekum', translationEn: 'and purifying you', translationUr: 'اور وہ تمہیں پاک کرتے ہیں' },
      { arabic: 'وَيُعَلِّمُكُمُ الْكِتَابَ', transliteration: 'wa yu\'allimukumu al-kitaba', translationEn: 'and teaching you the Book', translationUr: 'اور تمہیں سکھاتے ہیں کتاب' },
      { arabic: 'وَالْحِكْمَةَ', transliteration: 'wal-hikmata', translationEn: 'and wisdom', translationUr: 'اور حکمت و سنت' },
      { arabic: 'وَيُعَلِّمُكُم مَّا لَمْ تَكُونُوا تَعْلَمُونَ', transliteration: 'wa yu\'allimukum ma lam takoonoo ta\'lamoon', translationEn: 'and teaching you what you did not know', translationUr: 'اور وہ باتیں سکھاتے ہیں جو تم نہ جانتے تھے' }
    ],
    tafseerUr: `تفسیر معارف القرآن (مفتی محمد شفیع رحمہ اللہ):
سورۃ البقرہ آیت ۱۵۱ - بعثتِ نبوی کے چار بنیادی فرائضِ منصبی

۱. حضرت ابراہیم علیہ السلام کی دعا کی قبولیت:
پارہ ۱ کی آیت ۱۲۹ میں حضرت ابراہیم علیہ السلام نے کعبہ تعمیر کرتے وقت دعا فرمائی تھی: "رَبَّنَا وَابْعَثْ فِيهِمْ رَسُولًا مِّنْهُمْ یَتْلُو عَلَیْهِمْ آیَاتِکَ..."۔ اس آیت میں اللہ تعالیٰ نے مسلمانوں پر احسان جتاتے ہوئے واضح فرمایا کہ تمہارے قبلہ کا کعبہ ہونا اور حضور ﷺ کی بعثتِ مبارکہ اسی خلیل اللہ کی دعا کا کامل ظہور ہے۔

۲. رسول اللہ ﷺ کے چار عظیم مقاصدِ بعثت:
- تلاوتِ آیات: قرآن کے الفاظ کو صحت کے ساتھ سنانا اور اس کے متن کی حفاظت فرمانا۔
- تزکیۂ نفوس (وَيُزَكِّيكُمْ): باطنی اخلاق کو کفر، نفاق، کبر، حسد، ریاکاری اور دنیا پرستی کی آلائشوں سے پاک کر کے اخلاص اور حسنِ اخلاق سے مزین کرنا۔
- تعلیمِ کتاب: قرآن مجید کے معانی، احکام اور الٰہی منشاء کی تفصیل سمجھانا۔
- تعلیمِ حکمت (وَالْحِكْمَةَ): جمہور مفسرین کے نزدیک حکمت سے مراد حضور ﷺ کی مبارک سنت اور شریعت کی گہری بصیرت و فہم ہے۔ محض کتاب کافی نہیں ہوتی، جب تک صاحبِ کتاب کا عملی نمونہ سامنے نہ ہو۔`,
    tafseerEn: `Ma'ariful Qur'an Comprehensive Exegesis (Grand Mufti Muhammad Shafi r.a.):
Surah Al-Baqarah Ayah 151 - The Four Prophetic Offices and Fulfillment of Ibrahim's Supplication

1. Fulfillment of the Abrahamic Covenant:
In Ayah 129, Patriarch Ibrahim prayed while constructing the Ka'bah: "Our Lord, send among them a messenger from themselves who will recite to them Your verses..." Ayah 151 announces the fulfillment of that millennial prayer through the advent of Muhammad ﷺ.

2. The Fourfold Dimensions of Prophetic Mission:
- Tilawah (Recitation): Accurately conveying and preserving the precise Arabic verbatim text of the Qur'an.
- Tazkiyah (Spiritual Purification): Cleansing the soul from the maladies of polytheism, pride, hypocrisy, envy, and greed, and adorning it with spiritual purity.
- Ta'leem al-Kitab (Teaching the Book): Clarifying the meanings, legal statutes, and constitutional principles of the Scripture.
- Ta'leem al-Hikmah (Teaching Wisdom): According to consensus among classical exegetes, 'Hikmah' represents the Sunnah and Hadith—the practical wisdom and prophetic methodology essential for embodying divine guidance.`
  },

  152: {
    arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',
    translationUr: 'پس تم مجھے یاد رکھو، میں تمہیں یاد رکھوں گا، اور میرا شکر ادا کرو اور میری ناشکری مت کرو۔',
    translationEn: 'So remember Me; I will remember you. And be grateful to Me and do not deny Me.',
    words: [
      { arabic: 'فَاذْكُرُونِي', transliteration: 'Fathkuroonee', translationEn: 'So remember Me', translationUr: 'پس تم مجھے یاد رکھو' },
      { arabic: 'أَذْكُرْكُمْ', transliteration: 'athkurkum', translationEn: 'I will remember you', translationUr: 'میں تمہیں یاد رکھوں گا' },
      { arabic: 'وَاشْكُرُوا لِي', transliteration: 'washkuroo lee', translationEn: 'and be grateful to Me', translationUr: 'اور میرا شکر ادا کرو' },
      { arabic: 'وَلَا تَكْفُرُونِ', transliteration: 'wa la takfuroon', translationEn: 'and do not deny Me', translationUr: 'اور میری ناشکری مت کرو' }
    ],
    tafseerUr: `تفسیر معارف القرآن (مفتی محمد شفیع رحمہ اللہ):
سورۃ البقرہ آیت ۱۵۲ - ذکر اور شکر کی بے نظیر برکات

۱. "فَاذْكُرُونِي أَذْكُرْكُمْ" کا لاہوتی اعزاز:
پوری کائنات کا خالق و مالک جب ایک ادنیٰ اور عاجز انسان کو یہ پیشکش فرمائے کہ "تم مجھے یاد کرو، میں تمہیں یاد رکھوں گا"، تو اس سے بڑا کوئی اعزاز انسانی تصور میں نہیں آ سکتا۔
حدیثِ قدسی میں ہے: "میں اپنے بندے کے گمان کے ساتھ ہوں جب وہ مجھے یاد کرتا ہے۔ اگر وہ اپنے دل میں مجھے یاد کرے تو میں اسے اپنے دل میں یاد فرماتا ہوں، اور اگر وہ کسی مجلس میں میرا ذکر کرے تو میں اس سے بہتر مجلس (فرشتوں کی جماعت) میں اس کا ذکرِ خیر فرماتا ہوں۔"

۲. ذکر کے تین بنیادی درجات:
- لسانی ذکر: کلمہ طیبہ، تسبیح، استغفار اور تلاوتِ قرآن۔
- قلبی ذکر: دل میں اللہ کی عظمت، محبت اور نگرانی کا احساس بیدار رکھنا۔
- عملی ذکر: ہر کام میں اللہ کے حلال و حرام کے ضوابط کی پاسداری کرنا۔

۳. شکر گزاری کی حقیقت:
شکر کا مفہوم یہ ہے کہ اللہ کی دی ہوئی ہر نعمت (آنکھ، کان، زبان، مال، وقت) کو اسی کے بتائے ہوئے راستے میں خرچ کیا جائے، اور ان نعمتوں کے ذریعے اس کی نافرمانی سے قطعی اجتناب کیا جائے۔`,
    tafseerEn: `Ma'ariful Qur'an Comprehensive Exegesis (Grand Mufti Muhammad Shafi r.a.):
Surah Al-Baqarah Ayah 152 - The Unmatched Station of Dhikr and Shukr

1. The Incomparable Honor of "Remember Me; I will Remember You":
No spiritual elevation compares to the Creator promising a mortal creature His direct remembrance. In an authentic Hadith Qudsi, Allah proclaims: "I am as My servant expects Me to be. If he remembers Me within himself, I remember him within Myself; and if he remembers Me in a gathering, I remember him in a gathering far superior to his."

2. The Tripartite Reality of Dhikr:
- Vocal Remembrance: Uttering words of praise (Tasbih, Tahmid, Istighfar) and reciting the Qur'an.
- Contemplative Remembrance: Constantly nurturing awe, gratitude, and awareness of divine omnipresence.
- Practical Remembrance: Aligning daily business, speech, and moral conduct with divine commandments.

3. True Shukr (Gratitude):
True gratitude extends far beyond verbal thanks; it requires employing every divine blessing (intellect, wealth, physical vitality) strictly in pursuit of divine pleasure while refraining from utilizing divine gifts in transgressions.`
  },

  153: {
    arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    translationUr: 'اے ایمان والو! صبر اور نماز کے ذریعے (مجھ سے) مدد طلب کرو، بے شک اللہ صبر کرنے والوں کے ساتھ ہے۔',
    translationEn: 'O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient.',
    words: [
      { arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا', transliteration: 'Ya ayyuha allatheena amanoo', translationEn: 'O you who have believed', translationUr: 'اے ایمان والو!' },
      { arabic: 'اسْتَعِينُوا', transliteration: 'ista\'eenoo', translationEn: 'seek help', translationUr: 'مدد حاصل کرو' },
      { arabic: 'بِالصَّبْرِ', transliteration: 'bis-sabri', translationEn: 'through patience', translationUr: 'صبر کے ذریعے' },
      { arabic: 'وَالصَّلَاةِ', transliteration: 'was-salati', translationEn: 'and prayer', translationUr: 'اور نماز کے ذریعے' },
      { arabic: 'إِنَّ اللَّهَ', transliteration: 'inna Allaha', translationEn: 'indeed Allah', translationUr: 'بے شک اللہ' },
      { arabic: 'مَعَ الصَّابِرِينَ', transliteration: 'ma\'a as-sabireen', translationEn: 'is with the patient', translationUr: 'صبر کرنے والوں کے ساتھ ہے' }
    ],
    tafseerUr: `تفسیر معارف القرآن (مفتی محمد شفیع رحمہ اللہ):
سورۃ البقرہ آیت ۱۵۳ - صبر اور نماز — مؤمن کا ناقابلِ تسخیر قلعہ

۱. صبر کی جامع تعریف اور اس کی تین اقسام:
عربی میں صبر کے معنی 'روکنے اور باندھنے' کے ہیں۔ شریعت میں صبر کی تین عظیم شاخیں ہیں:
- صبر علی الطاعۃ: نفس کی سستی پر قابو پا کر پابندی سے عبادات و احکام بجا لانا۔
- صبر عن المعصیۃ: گناہ کی پرکشش خواہشات کے سامنے اپنے نفس کی باگیں کھینچ کر گناہ سے بچنا۔
- صبر علی المصائب: حوادث، بیماری، غربت اور اموات کے موقع پر چیخ و پکار اور شکوہ کیے بغیر تقدیرِ الٰہی پر راضی رہنا۔

۲. نماز کی روح اور استعانت:
نماز بندے کا معراج اور رب العالمین کے سامنے سجدہ ریز ہو کر استغاثہ ہے۔ سنن ابوداؤد میں ہے کہ رسول اللہ ﷺ کو جب بھی کوئی غم یا تشویشناک مرحلہ درپیش ہوتا تو آپ فوراً نماز کی طرف متوجہ ہو جاتے۔

۳. "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ":
اللہ تعالیٰ کی معیتِ خاصہ (خصوصی نصرت، غیبی حفاظت اور تسلی) صبر کرنے والوں کو نصیب ہوتی ہے۔ جس کے ساتھ خود مالکِ کائنات ہو جائے اسے کسی طاقت سے خوفزدہ ہونے کی ضرورت نہیں رہتی۔`,
    tafseerEn: `Ma'ariful Qur'an Comprehensive Exegesis (Grand Mufti Muhammad Shafi r.a.):
Surah Al-Baqarah Ayah 153 - Sabr and Salah: The Invincible Citadel of the Faithful

1. The Tripartite Anatomy of Sabr (Patience & Fortitude):
In Islamic theology, Sabr is far from passive resignation; it is active spiritual discipline divided into three branches:
- Sabr in Obedience: Overcoming lethargy to faithfully perform worship and duties.
- Sabr in Abstinence: Exercising internal restraint against sinful impulses and sensual temptations.
- Sabr in Calamity: Maintaining dignified composure when struck by bereavement, illness, or financial distress without lamentation against divine decree.

2. Salah as the Direct Conduit of Divine Aid:
Salah brings the human heart into immediate communion with the Almighty. As recorded in the Sunan of Abu Dawud, whenever severe anxiety or a crisis befell the Messenger of Allah ﷺ, he would hasten to prayer.

3. "Indeed, Allah is with the Patient":
This denotes the special divine presence (Ma'iyyah Khassah)—encompassing divine protection, guidance, and triumph. One who enjoys the alliance of the Sovereign of the Universe cannot be defeated.`
  },

  154: {
    arabic: 'وَلَا تَقُولُوا لِمَن يُقْتَلُ فِي سَبِيلِ اللَّهِ أَمْوَاتٌ ۚ بَلْ أَحْيَاءٌ وَلَٰكِن لَّا تَشْعُرُونَ',
    translationUr: 'اور جو لوگ اللہ کی راہ میں مارے جائیں انہیں مردہ مت کہو، بلکہ وہ زندہ ہیں لیکن تم (ان کی حیات کا) شعور نہیں رکھتے۔',
    translationEn: 'And do not say about those who are killed in the way of Allah, "They are dead." Rather, they are alive, but you perceive [it] not.',
    words: [
      { arabic: 'وَلَا تَقُولُوا', transliteration: 'Wa la taqooloo', translationEn: 'And do not say', translationUr: 'اور تم مت کہو' },
      { arabic: 'لِمَن يُقْتَلُ', transliteration: 'liman yuqtalu', translationEn: 'about those killed', translationUr: 'ان لوگوں کے بارے میں جو قتل کیے جائیں' },
      { arabic: 'فِي سَبِيلِ اللَّهِ', transliteration: 'fee sabeelil-lah', translationEn: 'in the way of Allah', translationUr: 'اللہ کی راہ میں' },
      { arabic: 'أَمْوَاتٌ', transliteration: 'amwatun', translationEn: '"They are dead"', translationUr: 'کہ وہ مردہ ہیں' },
      { arabic: 'بَلْ أَحْيَاءٌ', transliteration: 'bal ahya\'un', translationEn: 'Rather, they are alive', translationUr: 'بلکہ وہ زندہ ہیں' },
      { arabic: 'وَلَٰكِن', transliteration: 'wa lakin', translationEn: 'but', translationUr: 'لیکن' },
      { arabic: 'لَّا تَشْعُرُونَ', transliteration: 'la tash\'uroon', translationEn: 'you do not perceive', translationUr: 'تم شعور نہیں رکھتے' }
    ],
    tafseerUr: `تفسیر معارف القرآن (مفتی محمد شفیع رحمہ اللہ):
سورۃ البقرہ آیت ۱۵۴ - شہداء کی برزخی حیات اور ان کا عظیم مقام

۱. حیاتِ شہداء کی حقیقت:
اگرچہ دنیاوی اعتبار سے شہید کی روح اس کے جسم سے نکل جاتی ہے اور اس پر احکامِ شریعت کے مطابق تجہیز و تکفین کے بعد تدفین کی جاتی ہے، مگر عالمِ برزخ میں اللہ تعالیٰ شہید کو ایک ایسی شاندار، پرلطف اور حقیقی حیات عطا فرماتے ہیں جس کا تعلق جنت کی نعمتوں اور رزق سے ہوتا ہے۔

۲. احادیث میں شہید کی روح کی کیفیت:
صحیح مسلم شریف کی حدیث میں آتا ہے کہ شہداء کی ارواح سبز پرندوں کے قالب میں رکھی جاتی ہیں جو جنت کے باغات میں جہاں چاہیں پرواز کرتی ہیں، جنت کے پھل کھاتی ہیں اور عرشِ الٰہی کے سائے میں لٹکی ہوئی سنہری قندیلوں میں آرام کرتی ہیں۔

۳. "وَلَٰكِن لَّا تَشْعُرُونَ":
دنیا کے محدود مادی حواس اور آلاتِ ادراک اس برزخی حیات کی لطافت اور کیفیت کو دیکھنے یا محسوس کرنے سے قاصر ہیں۔ لہٰذا انہیں عام میتوں کی طرح "مردہ" کہنا ان کے عظیم روحانی مقام کی توہین ہے۔`,
    tafseerEn: `Ma'ariful Qur'an Comprehensive Exegesis (Grand Mufti Muhammad Shafi r.a.):
Surah Al-Baqarah Ayah 154 - The Celestial Life of Martyrs (Shuhada) in the Realm of Barzakh

1. The Reality of the Life of the Slain:
While on the earthly plane a martyr's physical body experiences death and is given funerary rites, in the Barzakh (interim realm) Allah endows them with an elevated, conscious, joyful existence directly connected with Paradise.

2. Prophetic Description in Sahih Muslim:
The Prophet ﷺ explained: "The souls of the martyrs reside in the bodies of green birds that roam freely in the gardens of Paradise, feeding on its celestial fruits and perching upon golden chandeliers suspended beneath the Divine Throne."

3. "You Perceive Not":
Earthly biological faculties cannot sense the metaphysics of the unseen. Calling them "dead" in the mundane sense diminishes the sublime status bestowed upon them by the Creator.`
  },

  155: {
    arabic: 'وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِّنَ الْأَمْوَالِ وَالْأَنفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ',
    translationUr: 'اور ہم ضرور تمہیں کچھ خوف اور بھوک سے، اور مالوں، جانوں اور پھلوں کے نقصان سے آزمائیں گے، اور (اے نبی!) آپ صبر کرنے والوں کو خوشخبری سنا دیجیے۔',
    translationEn: 'And We will surely test you with something of fear and hunger and a loss of wealth and lives and fruits, but give good tidings to the patient,',
    words: [
      { arabic: 'وَلَنَبْلُوَنَّكُم', transliteration: 'Wa lanabluwannakum', translationEn: 'And We will surely test you', translationUr: 'اور ہم ضرور بالضرور تمہیں آزمائیں گے' },
      { arabic: 'بِشَيْءٍ مِّنَ الْخَوْفِ', transliteration: 'bishay\'in mina al-khawf', translationEn: 'with something of fear', translationUr: 'کچھ خوف کے ساتھ' },
      { arabic: 'وَالْجُوعِ', transliteration: 'wal-joo\'i', translationEn: 'and hunger', translationUr: 'اور بھوک کے ساتھ' },
      { arabic: 'وَنَقْصٍ مِّنَ الْأَمْوَالِ', transliteration: 'wa naqsin mina al-amwal', translationEn: 'and a loss of wealth', translationUr: 'اور مالوں کی کمی سے' },
      { arabic: 'وَالْأَنفُسِ', transliteration: 'wal-anfusi', translationEn: 'and lives', translationUr: 'اور جانوں کے نقصان سے' },
      { arabic: 'وَالثَّمَرَاتِ', transliteration: 'wath-thamarati', translationEn: 'and fruits/produce', translationUr: 'اور پھلوں و پیداوار کے خسارے سے' },
      { arabic: 'وَبَشِّرِ الصَّابِرِينَ', transliteration: 'wa bashshiri as-sabireen', translationEn: 'and give good tidings to the patient', translationUr: 'اور آپ خوشخبری سنا دیجیے صبر کرنے والوں کو' }
    ],
    tafseerUr: `تفسیر معارف القرآن (مفتی محمد شفیع رحمہ اللہ):
سورۃ البقرہ آیت ۱۵۵ - امتحانات کا فلسفہ اور صابرین کی بشارت

۱. دنیا کا دار الامتحان ہونا:
اللہ تعالیٰ نے تاکید کے ساتھ واضح فرمایا کہ یہ دنیا دار الجزاء (عیش و آرام کی دائمی جگہ) نہیں بلکہ امتحان گاہ ہے۔ یہاں ہر انسان، خصوصاً اہل ایمان، آزمائشوں کے مراحل سے گزریں گے۔
لفظ 'بِشَیْءٍ' فرما کر رحم کا اظہار فرمایا کہ یہ آزمائشیں تھوڑی اور انسان کی وسعت کے مطابق ہوتی ہیں، اتنی شدید نہیں ہوتیں کہ انسان برداشت ہی نہ کر سکے۔

۲. آزمائشوں کی پانچ صورتیں:
- خوف: دشمن کا ڈر، جنگی حالات یا غیر یقینی کی صورتحال۔
- بھوک: فاقہ کشی، قحط یا اشیائے خورد و نوش کی تنگی۔
- اموال کی کمی: تجارت میں نقصان، چوری یا وسائل کا کم ہونا۔
- جانوں کا نقصان: بیماری، شہادت یا اپنے پیاروں اور رشتہ داروں کا بچھڑنا۔
- ثمرات کا خسارہ: فصلوں، باغات یا محنت کے ثمرات کا برباد ہو جانا۔

۳. گناہوں کی معافی اور بلندیٔ درجات:
ان تکالیف کا مقصد مومن کو عذاب دینا نہیں بلکہ اس کے گناہ جھاڑ کر اسے سونے کی طرح کندن بنانا اور جنت میں اس کے درجات کو بلند کرنا ہے۔ اس پر ثابت قدم رہنے والوں کے لیے دائمی کامیابی کی بشارت ہے۔`,
    tafseerEn: `Ma'ariful Qur'an Comprehensive Exegesis (Grand Mufti Muhammad Shafi r.a.):
Surah Al-Baqarah Ayah 155 - The Divine Pedagogy of Tribulation and Tidings for the Steadfast

1. The Terrestrial Arena of Divine Examination:
The Almighty emphasizes that this temporal world is structured as a testing ground rather than a place of permanent bliss. The term "bi-shay'in" (with something of) indicates divine compassion: the hardships sent are calculated within human endurance, never exceeding the capacity of the soul.

2. The Five Dimensions of Human Tribulation:
- Fear: Threats of persecution, physical danger, or anxiety.
- Hunger: Scarcity of sustenance or economic stringency.
- Depletion of Wealth: Commercial losses, poverty, or property destruction.
- Loss of Lives: Illness, martyrdom, and the demise of cherished family and friends.
- Ruin of Harvests: Agricultural failure, lost crops, and withered business ventures.

3. Spiritual Purification:
For the believer, suffering is not punitive vengeance but purifying alchemy, expiating shortcomings and raising spiritual stations to heights unattainable through voluntary worship alone.`
  },

  156: {
    arabic: 'الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ',
    translationUr: 'جن کا حال یہ ہے کہ جب انہیں کوئی مصیبت پہنچتی ہے تو وہ کہتے ہیں: "ہم تو خود اللہ ہی کی ملکیت ہیں اور ہم اسی کی طرف لوٹ کر جانے والے ہیں۔"',
    translationEn: 'Who, when disaster strikes them, say, "Indeed we belong to Allah, and indeed to Him we will return."',
    words: [
      { arabic: 'الَّذِينَ إِذَا', transliteration: 'Allatheena itha', translationEn: 'Those who when', translationUr: 'وہ لوگ کہ جب' },
      { arabic: 'أَصَابَتْهُم', transliteration: 'asabat-hum', translationEn: 'strikes them', translationUr: 'پہنچتی ہے ان کو' },
      { arabic: 'مُّصِيبَةٌ', transliteration: 'museebatun', translationEn: 'a disaster / calamity', translationUr: 'کوئی مصیبت یا تکلیف' },
      { arabic: 'قَالُوا', transliteration: 'qaloo', translationEn: 'they say', translationUr: 'تو وہ پکار اٹھتے ہیں' },
      { arabic: 'إِنَّا لِلَّهِ', transliteration: 'Inna lillahi', translationEn: '"Indeed we belong to Allah', translationUr: '"یقیناً ہم اللہ ہی کے ہیں' },
      { arabic: 'وَإِنَّا إِلَيْهِ', transliteration: 'wa inna ilayhi', translationEn: 'and indeed to Him', translationUr: 'اور بے شک ہم اسی کی طرف' },
      { arabic: 'رَاجِعُونَ', transliteration: 'raji\'oon', translationEn: 'we will return"', translationUr: 'لوٹ کر جانے والے ہیں"' }
    ],
    tafseerUr: `تفسیر معارف القرآن (مفتی محمد شفیع رحمہ اللہ):
سورۃ البقرہ آیت ۱۵۶ - کلمہ استرجاع اور غم و صدمے کا روحانی علاج

۱. کلمہ استرجاع کی حقیقت:
"إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ" وہ معجزاتی قرآنی کلمہ ہے جو دنیا کے بڑے سے بڑے غم کو پگھلا کر دل میں تسکین اتار دیتا ہے۔ اس کلمے میں دو ایسی اٹل حقیقتیں بیان کی گئی ہیں کہ اگر انسان ان پر غور کر لے تو ہر صدمہ آسان ہو جاتا ہے:
- پہلی حقیقت (إِنَّا لِلَّهِ): ہماری جان، ہمارا مال، اولاد اور جسم کے اعضاء غرض ہر چیز اللہ کی ملکیت ہے۔ جب مالک اپنی چیز میں کوئی تصرف فرمائے تو کرائے دار یا خادم کو شکایت کا کوئی حق نہیں پہنچتا۔
- دوسری حقیقت (وَإِنَّا إِلَيْهِ رَاجِعُونَ): ہم خود بھی مسافر ہیں اور عنقریب دنیا چھوڑ کر اسی کے پاس جانے والے ہیں جہاں اس صبر کے بدلے میں لامتناہی راحتیں اور دائمی وصال نصیب ہوگا۔

۲. حدیث میں استرجاع کی فضیلت:
صحیح مسلم میں ام المومنین حضرت ام سلمہ رضی اللہ عنہا سے مروی ہے کہ جب ان کے شوہر حضرت ابو سلمہ کا انتقال ہوا تو انہوں نے حضور ﷺ کی تعلیم کے مطابق یہ دعا پڑھی: "اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا" (اے اللہ! مجھے میری اس مصیبت پر اجر عطا فرما اور مجھے اس سے بہتر نعم البدل عطا فرما)۔ چنانچہ اللہ تعالیٰ نے انہیں حضرت ابو سلمہ سے بہتر شوہر یعنی خود رسول اللہ ﷺ کی رفاقت اور ام المومنین کا شرف عطا فرمایا۔`,
    tafseerEn: `Ma'ariful Qur'an Comprehensive Exegesis (Grand Mufti Muhammad Shafi r.a.):
Surah Al-Baqarah Ayah 156 - The Principle of Istirja': Psychological Healing and Metaphysical Anchor

1. The Dual Realities of Istirja':
The formula "Inna lillahi wa inna ilayhi raji'un" is Islam's sovereign remedy for grief. It anchors the broken soul in two indisputable realities:
- First, "Inna lillahi" (We belong to Allah): Our bodies, loved ones, wealth, and faculties belong unconditionally to the Creator. A custodian has no legitimate complaint when the Owner recalls His loan.
- Second, "Wa inna ilayhi raji'un" (To Him we shall return): We are temporary travelers on this earth. The separation from deceased loved ones or lost treasures is ephemeral; eternal reunion and boundless recompense await in the divine presence.

2. Prophetic Promise of Divine Compensation:
In Sahih Muslim, Umm Salamah (R.A.) narrates that upon the death of her beloved husband Abu Salamah, she recited Istirja' along with the prophetic supplication: "O Allah, reward me in my affliction and grant me better in exchange." Allah subsequently honored her with the hand of the Holy Prophet Muhammad ﷺ, making her a Mother of the Believers.`
  },

  157: {
    arabic: 'أُولَٰئِكَ عَلَيْهِمْ صَلَوَاتٌ مِّن رَّبِّهِمْ وَرَحْمَةٌ ۖ وَأُولَٰئِكَ هُمُ الْمُهْتَدُونَ',
    translationUr: 'یہ وہ لوگ ہیں جن پر ان کے رب کی طرف سے خصوصی عنایات اور رحمتیں ہیں، اور یہی لوگ صراطِ مستقیم پر ہدایت یافتہ ہیں۔',
    translationEn: 'Those are the ones upon whom are blessings from their Lord and mercy. And it is those who are the [rightly] guided.',
    words: [
      { arabic: 'أُولَٰئِكَ', transliteration: 'Oola\'ika', translationEn: 'Those', translationUr: 'یہی وہ لوگ ہیں' },
      { arabic: 'عَلَيْهِمْ', transliteration: '\'alayhim', translationEn: 'upon them', translationUr: 'جن پر ہیں' },
      { arabic: 'صَلَوَاتٌ', transliteration: 'salawatun', translationEn: 'blessings / praises', translationUr: 'خصوصی نوازشیں اور مغفرت' },
      { arabic: 'مِّن رَّبِّهِمْ', transliteration: 'min Rabbihim', translationEn: 'from their Lord', translationUr: 'ان کے رب کی طرف سے' },
      { arabic: 'وَرَحْمَةٌ', transliteration: 'wa rahmatun', translationEn: 'and mercy', translationUr: 'اور رحمتِ خاص' },
      { arabic: 'وَأُولَٰئِكَ', transliteration: 'wa oola\'ika', translationEn: 'and those', translationUr: 'اور وہی لوگ' },
      { arabic: 'هُمُ الْمُهْتَدُونَ', transliteration: 'humu al-muhtadoon', translationEn: 'are the guided ones', translationUr: 'صحیح راستے پر ہدایت پانے والے ہیں' }
    ],
    tafseerUr: `تفسیر معارف القرآن (مفتی محمد شفیع رحمہ اللہ):
سورۃ البقرہ آیت ۱۵۷ - صابرین کے لیے رب کریم کی تین عظیم نوازشیں

۱. تین گنا انعام:
اللہ تعالیٰ نے مصائب پر استقامت اختیار کرنے والوں کو تین زبردست اعزازات سے نوازا:
- صَلَوَاتٌ: یعنی اللہ کی طرف سے مغفرت، گناہوں کی بخشش، اور ملائکہ کے سامنے ان کی تعریف و توصیف۔
- رَحْمَةٌ: یعنی دنیا اور آخرت میں اس کی رحمتِ خاصہ جو غموں کے زخموں کو مندمل کرتی ہے اور جنت کا حقدار بناتی ہے۔
- هُمُ الْمُهْتَدُونَ: یعنی اللہ نے خود ان کی ہدایت یافتہ ہونے کی گواہی دی کہ یہی لوگ حقیقی زندگی کی صحیح راہ پر گامزن ہیں۔

۲. حضرت عمر فاروق رضی اللہ عنہ کا ارشاد:
حضرت عمر رضی اللہ عنہ نے اس آیت اور پچھلی آیت کو سن کر فرمایا: "نِعْمَ الْعِدْلَانِ وَنِعْمَتِ الْعِلَاوَةُ" (کتنے ہی شاندار دو بدلے ہیں اور کتنا ہی شاندار ان پر کا اضافی انعام ہے!)۔ دو بدلے 'صلوات' اور 'رحمت' ہیں اور ان پر اضافی انعام 'ھدایت یافتہ ہونے' کا پروانہ ہے۔`,
    tafseerEn: `Ma'ariful Qur'an Comprehensive Exegesis (Grand Mufti Muhammad Shafi r.a.):
Surah Al-Baqarah Ayah 157 - The Triple Crowns Bestowed Upon the Steadfast

1. The Triad of Celestial Honors:
The Almighty honors those who endure trials with Sabr through three distinct crowns:
- Salawat: Divine forgiveness, magnification in the celestial assembly, and elevation of status.
- Rahmah: Pervasive divine grace that heals existential wounds in this world and guarantees Paradise in the next.
- Al-Muhtadoon: Divine certification that they are the truly guided individuals who navigate life's stormy waters with supreme spiritual wisdom.

2. The Insight of Sayyiduna Umar (R.A.):
Reflecting upon these verses, Umar ibn al-Khattab remarked: "How excellent are the two equal rewards (Salawat and Rahmah), and how excellent is the added bounty atop the saddle (the certificate of Guidance)!"`
  },

  158: {
    arabic: '۞ إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ ۖ فَمَنْ حَجَّ الْبَيْتَ أَوِ اعْتَمَرَ فَلَا جُنَاحَ عَلَيْهِ أَن يَطَّوَّفَ بِهِمَا ۚ وَمَن تَطَوَّعَ خَيْرًا فَإِنَّ اللَّهَ شَاكِرٌ عَلِيمٌ',
    translationUr: 'بے شک صفا اور مروہ اللہ کی نشانیوں (شعائر) میں سے ہیں، پس جو شخص بیت اللہ کا حج کرے یا عمرہ کرے اس پر ان دونوں کا طواف (سعی) کرنے میں کوئی گناہ نہیں ہے، اور جو شخص خوشی اور اخلاص سے کوئی نیکی کرے تو بے شک اللہ قدر دان ہے، سب کچھ جاننے والا ہے۔',
    translationEn: 'Indeed, as-Safa and al-Marwah are among the symbols of Allah. So whoever makes Hajj to the House or performs \'Umrah - there is no blame upon him for walking between them. And whoever volunteers good - then indeed, Allah is appreciative and Knowing.',
    words: [
      { arabic: '۞ إِنَّ الصَّفَا', transliteration: 'Inna as-Safa', translationEn: 'Indeed Safa', translationUr: 'بے شک صفا' },
      { arabic: 'وَالْمَرْوَةَ', transliteration: 'wal-Marwata', translationEn: 'and Marwah', translationUr: 'اور مروہ' },
      { arabic: 'مِن شَعَائِرِ اللَّهِ', transliteration: 'min sha\'a\'irillahi', translationEn: 'are of the symbols of Allah', translationUr: 'اللہ کی نشانیوں میں سے ہیں' },
      { arabic: 'فَمَنْ حَجَّ الْبَيْتَ', transliteration: 'faman hajja al-bayta', translationEn: 'so whoever performs Hajj', translationUr: 'پس جس نے حج کیا بیت اللہ کا' },
      { arabic: 'أَوِ اعْتَمَرَ', transliteration: 'awi i\'tamara', translationEn: 'or performed Umrah', translationUr: 'یا عمرہ کیا' },
      { arabic: 'فَلَا جُنَاحَ عَلَيْهِ', transliteration: 'fala junaha \'alayhi', translationEn: 'there is no blame upon him', translationUr: 'تو کوئی گناہ نہیں اس پر' },
      { arabic: 'أَن يَطَّوَّفَ بِهِمَا', transliteration: 'an yattawwafa bihima', translationEn: 'that he walk between them', translationUr: 'کہ وہ چکر لگائے ان دونوں کے درمیان' },
      { arabic: 'وَمَن تَطَوَّعَ خَيْرًا', transliteration: 'wa man tatawwa\'a khayran', translationEn: 'and whoever volunteers good', translationUr: 'اور جو کوئی نیکی کرے خوشی سے' },
      { arabic: 'فَإِنَّ اللَّهَ شَاكِرٌ عَلِيمٌ', transliteration: 'fa-inna Allaha shakirun \'aleem', translationEn: 'then indeed Allah is Appreciative, Knowing', translationUr: 'تو بے شک اللہ قدر دان، خوب جاننے والا ہے' }
    ],
    tafseerUr: `تفسیر معارف القرآن (مفتی محمد شفیع رحمہ اللہ):
سورۃ البقرہ آیت ۱۵۸ - صفا و مروہ کی سعی اور شعائرِ اللہ کی تعظیم

۱. شعائرِ اللہ کا مفہوم اور تاریخی پس منظر:
'شعائر' جمع ہے 'شعیرہ' کی، جس کے معنی علامت اور نشانی کے ہیں۔ شعائر اللہ سے مراد وہ مقامات، اوقات یا افعال ہیں جو خاص طور پر اللہ تعالیٰ کی بندگی کی علامت بن جائیں۔
صفا اور مروہ مکہ مکرمہ کی دو پہاڑیاں ہیں جہاں حضرت ہاجرہ علیہا السلام اپنے ننھے شیر خوار بچے حضرت اسماعیل علیہ السلام کی پیاس بجھانے کے لیے پانی کی تلاش میں تڑپ کر دوڑی تھیں۔ اللہ تعالیٰ کو ایک بے بس اور توکل کرنے والی ماں کی یہ ادا اتنی پسند آئی کہ قیامت تک کے تمام حاجیوں اور معتمرین پر ان دونوں پہاڑیوں کے درمیان سعی (سات چکر) کو لازمی عبادت بنا دیا۔

۲. "فَلَا جُنَاحَ عَلَيْهِ" کا پس منظر (شانِ نزول):
زمانہ جاہلیت میں مشرکین نے صفا پہاڑی پر 'اساف' نامی اور مروہ پر 'نائلہ' نامی بت رکھ دیے تھے اور وہ ان بتوں کے چکر لگاتے تھے۔ جب اسلام آیا اور بت توڑ دیے گئے، تو صحابہ کرام کے دل میں کھٹک پیدا ہوئی کہ شاید ان پہاڑیوں کے درمیان دوڑنا جاہلیت کا کوئی فعل نہ ہو!
قرآن نے یہ جھجک دور فرمائی کہ یہ پہاڑیاں مشرکین کے بتوں کی وجہ سے نہیں بلکہ حضرت ہاجرہ و اسماعیل کے پاکیزہ عمل کی وجہ سے شعائرِ الٰہی ہیں، لہٰذا یہاں سعی کرنا قطعی پاکیزہ اور ثواب کا کام ہے۔

۳. فقہی مسئلہ:
ائمہ اربعہ کے نزدیک صفا و مروہ کے درمیان سعی حج اور عمرہ کا لازمی رکن یا واجب ہے۔`,
    tafseerEn: `Ma'ariful Qur'an Comprehensive Exegesis (Grand Mufti Muhammad Shafi r.a.):
Surah Al-Baqarah Ayah 158 - The Sacred Symbols of Safa and Marwah and the Sanctity of Sa'i

1. The Sacred History of the Two Hills:
'Sha'a'ir' (symbols) refers to consecrated rites and landmarks dedicated exclusively to the remembrance of Allah. Safa and Marwah are two historic mounds in Makkah between which Sayyidatuna Hajar ran seven times in desperation seeking water for her infant son Isma'il (A.S.). Allah so deeply cherished this desperate act of maternal devotion and unshakeable trust (Tawakkul) that He immortalized it as an obligatory rite for all pilgrims until the Day of Judgment.

2. Context of Revelation: "No Blame Upon Him":
During the pre-Islamic Jahiliyyah, pagans had erected two idols (Isaf on Safa and Na'ilah on Marwah) and would stroke them during circumambulation. After the liberation of Makkah, early Muslims hesitated to walk between the two hills, fearing they might emulate pagan customs.
This verse lifted their hesitation, affirming that these two mounts were consecrated long before the idols were set up, and that pagan contamination had been completely eradicated.

3. Jurisprudential Ruling:
According to the majority of jurists (including Imams Malik, Shafi'i, and Ahmad), performing Sa'i between Safa and Marwah is a fundamental pillar (Rukn) of Hajj and Umrah, while Imam Abu Hanifah considers it an obligatory requirement (Wajib).`
  },

  159: {
    arabic: 'إِنَّ الَّذِينَ يَكْتُمُونَ مَا أَنزَلْنَا مِنَ الْبَيِّنَاتِ وَالْهُدَىٰ مِن بَعْدِ مَا بَيَّنَّاهُ لِلنَّاسِ فِي الْكِتَابِ ۙ أُولَٰئِكَ يَلْعَنُهُمُ اللَّهُ وَيَلْعَنُهُمُ اللَّاعِنُونَ',
    translationUr: 'بے شک جو لوگ ہماری نازل کردہ روشن نشانیوں اور ہدایت کو چھپاتے ہیں اس کے بعد کہ ہم نے اسے کتاب میں لوگوں کے لیے کھول کر بیان کر دیا ہے، یہی وہ لوگ ہیں جن پر اللہ لعنت فرماتا ہے اور تمام لعنت کرنے والے بھی ان پر لعنت بھیجتے ہیں۔',
    translationEn: 'Indeed, those who conceal what We sent down of clear proofs and guidance after We made it clear for the people in the Scripture - those are cursed by Allah and cursed by the cursers,',
    words: [
      { arabic: 'إِنَّ الَّذِينَ يَكْتُمُونَ', transliteration: 'Inna allatheena yaktumoona', translationEn: 'Indeed those who conceal', translationUr: 'بے شک وہ لوگ جو چھپاتے ہیں' },
      { arabic: 'مَا أَنزَلْنَا', transliteration: 'ma anzalna', translationEn: 'what We sent down', translationUr: 'جو ہم نے نازل فرمایا' },
      { arabic: 'مِنَ الْبَيِّنَاتِ', transliteration: 'mina al-bayyinati', translationEn: 'of clear proofs', translationUr: 'روشن دلیلوں میں سے' },
      { arabic: 'وَالْهُدَىٰ', transliteration: 'wal-huda', translationEn: 'and guidance', translationUr: 'اور ہدایت میں سے' },
      { arabic: 'مِن بَعْدِ مَا بَيَّنَّاهُ', transliteration: 'min ba\'di ma bayyannahu', translationEn: 'after We made it clear', translationUr: 'اس کے بعد کہ ہم نے اسے واضح کر دیا' },
      { arabic: 'لِلنَّاسِ فِي الْكِتَابِ', transliteration: 'lin-nasi fil-kitabi', translationEn: 'for people in the Book', translationUr: 'لوگوں کے لیے کتاب میں' },
      { arabic: 'أُولَٰئِكَ يَلْعَنُهُمُ اللَّهُ', transliteration: 'oola\'ika yal\'anuhumu Allahu', translationEn: 'those will be cursed by Allah', translationUr: 'یہی لوگ ہیں جن پر اللہ لعنت فرماتا ہے' },
      { arabic: 'وَيَلْعَنُهُمُ اللَّاعِنُونَ', transliteration: 'wa yal\'anuhumu al-la\'inoon', translationEn: 'and cursed by the cursers', translationUr: 'اور لعنت کرتے ہیں ان پر تمام لعنت کرنے والے' }
    ],
    tafseerUr: `تفسیر معارف القرآن (مفتی محمد شفیع رحمہ اللہ):
سورۃ البقرہ آیت ۱۵۹ - کتمانِ علم اور حق چھپانے والوں پر ہمہ گیر لعنت

۱. کتمانِ حق کا سنگین جرم:
یہود کے علماء رسول اللہ ﷺ کے اوصاف، بعثت کی پیشین گوئیاں، رجم کے احکام اور قبلہ کے دلائل کو جانتے بوجھتے چھپاتے تھے تاکہ ان کی عوامی چودھراہٹ اور مذہبی نذرانے بند نہ ہو جائیں۔ اللہ تعالیٰ نے اس عمل کو کائنات کا بدترین روحانی جرم قرار دیا۔

۲. "يَلْعَنُهُمُ اللَّاعِنُونَ" کا ہولناک منظر:
'لعنت' کے معنی اللہ کی رحمت سے مکمل دوری اور محرومی کے ہیں۔
آیت میں فرمایا کہ حق چھپانے والے علماء پر صرف اللہ ہی لعنت نہیں بھیجتا، بلکہ تمام لعنت کرنے والے (فرشتے، مومن انسان اور حتیٰ کہ زمین کے جانور اور حشرات الارض بھی) ان پر لعنت کرتے ہیں، کیونکہ جب علماء علم چھپا کر گمراہی پھیلاتے ہیں تو زمین پر گناہوں کی وجہ سے قحط سالی اور مصائب آتے ہیں جس سے جانور بھی تکلیف اٹھاتے ہیں۔

۳. امتِ محمدیہ کے علماء کے لیے تنبیہ:
حدیث شریف میں رسول اللہ ﷺ نے فرمایا: "جس شخص سے دین کا کوئی ایسا علم پوچھا گیا جو وہ جانتا تھا اور اس نے اسے چھپا لیا، تو قیامت کے دن اسے آگ کی لگام پہنائی جائے گی۔" لہٰذا دنیاوی مفادات کے لیے قرآنی احکام پر پردہ ڈالنا ہلاکت خیز جرم ہے۔`,
    tafseerEn: `Ma'ariful Qur'an Comprehensive Exegesis (Grand Mufti Muhammad Shafi r.a.):
Surah Al-Baqarah Ayah 159 - The Heinous Crime of Concealing Sacred Knowledge and Universal Imprecation

1. Concealing Truth for Worldly Retainers:
The corrupt rabbinical leaders of Bani Israel suppressed biblical prophecies regarding the advent of Muhammad ﷺ, ethical laws, and monotheistic precepts to preserve their financial stipends and sectarian dominance. The Qur'an condemns this intellectual dishonesty in the strongest terms.

2. Cursed by Allah and the Universal Cursers:
Linguistically, 'La'nah' (Curse) denotes total expulsion from divine mercy.
The verse specifies that such corrupt scholars are cursed not only by Allah, but by "all who curse"—meaning the angels, righteous believers, and according to classical commentaries, even non-human creatures. When spiritual leaders conceal the truth, moral decay infects society, provoking droughts and environmental catastrophes that harm all creation.

3. Eternal Warning to Muslim Scholars:
The Prophet ﷺ sternly warned: "Whoever is asked about sacred knowledge that he possesses and conceals it, will be reined with a bridle of fire on the Day of Resurrection." Altering or silencing Islamic truths to appease regimes or public whims brings catastrophic divine retribution.`
  },

  160: {
    arabic: 'إِلَّا الَّذِينَ تَابُوا وَأَصْلَحُوا وَبَيَّنُوا فَأُولَٰئِكَ أَتُوبُ عَلَيْهِمْ ۚ وَأَنَا التَّوَّابُ الرَّحِيمُ',
    translationUr: 'سوائے ان لوگوں کے جنہوں نے توبہ کی اور (اپنے اعمال و عقائد کی) اصلاح کر لی اور (جو چھپایا تھا اسے صاف صاف) بیان کر دیا، تو یہی وہ لوگ ہیں جن کی توبہ میں قبول فرماتا ہوں، اور میں بڑا توبہ قبول فرمانے والا، نہایت رحم کرنے والا ہوں۔',
    translationEn: 'Except for those who repent and correct themselves and make clear [what they concealed]. Those - I will accept their repentance, and I am the Accepting of repentance, the Merciful.',
    words: [
      { arabic: 'إِلَّا الَّذِينَ تَابُوا', transliteration: 'Illa allatheena taboo', translationEn: 'Except those who repented', translationUr: 'مگر وہ جنہوں نے توبہ کی' },
      { arabic: 'وَأَصْلَحُوا', transliteration: 'wa aslahoo', translationEn: 'and corrected themselves', translationUr: 'اور اصلاح کر لی' },
      { arabic: 'وَبَيَّنُوا', transliteration: 'wa bayyanoo', translationEn: 'and made clear', translationUr: 'اور کھول کر بیان کر دیا' },
      { arabic: 'فَأُولَٰئِكَ', transliteration: 'fa-oola\'ika', translationEn: 'so those', translationUr: 'تو یہی وہ لوگ ہیں' },
      { arabic: 'أَتُوبُ عَلَيْهِمْ', transliteration: 'atoobu \'alayhim', translationEn: 'I will accept repentance from them', translationUr: 'میں قبول فرماتا ہوں ان کی توبہ' },
      { arabic: 'وَأَنَا التَّوَّابُ الرَّحِيمُ', transliteration: 'wa ana at-Tawwabu ar-Raheem', translationEn: 'and I am the Accepter of Repentance, Merciful', translationUr: 'اور میں ہی بڑا توبہ قبول فرمانے والا، نہایت رحم والا ہوں' }
    ],
    tafseerUr: `تفسیر معارف القرآن (مفتی محمد شفیع رحمہ اللہ):
سورۃ البقرہ آیت ۱۶۰ - سچی توبہ کی تین لازمی شرائط

۱. رحمت کے دروازے کی کشادگی:
پچھلی آیت میں لعنت کے سخت ترین اعلان کے فوراً بعد اللہ تعالیٰ نے اپنی صفتِ رحمت و مغفرت کا دروازہ کھول دیا۔ کتنا ہی بڑا گناہ گار اور کتمانِ حق کرنے والا کیوں نہ ہو، اگر وہ سچے دل سے رجوع کرے تو اللہ معاف فرما دیتے ہیں۔

۲. توبہ کی تین بنیادی شرائط:
- تَابُوا (توبہ کرنا): اپنے سابقہ گناہ پر دل سے شرمندہ ہونا اور آئندہ نہ کرنے کا پختہ عزم کرنا۔
- أَصْلَحُوا (اصلاح کرنا): اپنے عقائد، معاملات اور عملی زندگی کو شریعت کے مطابق سنوارنا۔
- بَيَّنُوا (کھول کر بیان کرنا): جس حق کو پہلے چھپایا تھا یا جس میں تحریف کی تھی، اب اسی کے برعکس سرِ عام حق کا اعلان کرنا تاکہ جو لوگ ان کے مغالطے سے گمراہ ہوئے تھے ان کی اصلاح ہو سکے۔

۳. "وَأَنَا التَّوَّابُ الرَّحِيمُ":
اللہ تعالیٰ صرف توبہ قبول ہی نہیں فرماتا بلکہ اپنے بندے پر دوبارہ اپنی رحمتوں کی بارش فرما دیتا ہے۔`,
    tafseerEn: `Ma'ariful Qur'an Comprehensive Exegesis (Grand Mufti Muhammad Shafi r.a.):
Surah Al-Baqarah Ayah 160 - The Three Golden Pillars of Authentic Repentance (Tawbah)

1. Unbounded Divine Mercy:
Immediately following the severe warning against concealing truth, divine compassion opens an expansive door of restoration. No transgression is too monstrous for divine mercy if met with sincere contrition.

2. The Three Conditions for True Rehabilitation:
- Taboo (Repented): Genuine remorse over past deception and abandoning the sin completely.
- Aslahoo (Corrected Themselves): Practical moral and spiritual reform aligning life with righteous conduct.
- Bayyanoo (Made Truth Plain): Publicly declaring the exact truths they formerly obscured, thereby rectifying the ideological harm inflicted on those they had misled.

3. "At-Tawwabu ar-Raheem":
The divine name 'At-Tawwab' signifies that Allah constantly turns towards His servants with forgiveness, turning their past sorrow into spiritual elevation.`
  },

  161: {
    arabic: 'إِنَّ الَّذِينَ كَفَرُوا وَمَاتُوا وَهُمْ كُفَّارٌ أُولَٰئِكَ عَلَيْهِمْ لَعْنَةُ اللَّهِ وَالْمَلَائِكَةِ وَالنَّاسِ أَجْمَعِينَ',
    translationUr: 'بے شک جن لوگوں نے کفر کیا اور کفر ہی کی حالت میں مر گئے، یہی وہ لوگ ہیں جن پر اللہ کی لعنت ہے، اور فرشتوں کی اور تمام انسانوں کی لعنت ہے۔',
    translationEn: 'Indeed, those who disbelieve and die while they are disbelievers - upon them will be the curse of Allah and of the angels and the people, all together,',
    words: [
      { arabic: 'إِنَّ الَّذِينَ كَفَرُوا', transliteration: 'Inna allatheena kafaroo', translationEn: 'Indeed those who disbelieved', translationUr: 'بے شک جن لوگوں نے کفر کیا' },
      { arabic: 'وَمَاتُوا', transliteration: 'wa matoo', translationEn: 'and died', translationUr: 'اور وہ مر گئے' },
      { arabic: 'وَهُمْ كُفَّارٌ', transliteration: 'wa hum kuffarun', translationEn: 'while they were disbelievers', translationUr: 'اس حال میں کہ وہ کافر ہی تھے' },
      { arabic: 'أُولَٰئِكَ عَلَيْهِمْ', transliteration: 'oola\'ika \'alayhim', translationEn: 'those upon them', translationUr: 'یہی لوگ ہیں جن پر' },
      { arabic: 'لَعْنَةُ اللَّهِ', transliteration: 'la\'natu Allahi', translationEn: 'is the curse of Allah', translationUr: 'اللہ کی لعنت ہے' },
      { arabic: 'وَالْمَلَائِكَةِ', transliteration: 'wal-mala\'ikati', translationEn: 'and the angels', translationUr: 'اور فرشتوں کی' },
      { arabic: 'وَالنَّاسِ أَجْمَعِينَ', transliteration: 'wan-nasi ajma\'een', translationEn: 'and of all people together', translationUr: 'اور تمام انسانوں کی' }
    ],
    tafseerUr: `تفسیر معارف القرآن (مفتی محمد شفیع رحمہ اللہ):
سورۃ البقرہ آیت ۱۶۱ - خاتمہ بالکفر کا بھیانک انجام اور لعنتِ عامہ

۱. اصل فیصلہ خاتمے پر ہے:
آیت میں واضح فرمایا کہ کفر پر دائمی لعنت اور جہنم کا فیصلہ اس وقت ہوتا ہے جب انسان کفر ہی کی حالت میں موت کی دہلیز پار کر جائے ("وَمَاتُوا وَهُمْ كُفَّارٌ")۔
اگر کسی شخص نے زندگی بھر کفر کیا مگر مرنے سے پہلے سچے دل سے توبہ کر کے اسلام قبول کر لیا تو اس کے تمام سابقہ گناہ معاف ہو جاتے ہیں۔ اصل اعتبار خاتمہ بالخیر کا ہے۔

۲. تمام کائنات کی لعنت:
کفر پر مرنے والے بدبختوں پر روزِ قیامت اللہ، مقرب فرشتے اور خود انسانوں کی اکثریت لعنت بھیجے گی، یہاں تک کہ خود کفار اور ان کے باطل پیشوا بھی جہنم میں ایک دوسرے پر لعنتیں برسائیں گے۔

۳. فقہی مسئلہ (کسی معین کافر پر لعنت کا حکم):
زندہ کافر کو نام لے کر لعنت کرنا جائز نہیں، کیونکہ ہو سکتا ہے کہ موت سے پہلے اسے ایمان نصیب ہو جائے۔ البتہ بالعموم کفار یا ظالمین پر لعنت کرنا، یا ان پر جن کے کفر پر مرنے کی خبر قرآن و حدیث نے دی ہے (جیسے ابو لہب، فرعون، نمرود) جائز ہے۔`,
    tafseerEn: `Ma'ariful Qur'an Comprehensive Exegesis (Grand Mufti Muhammad Shafi r.a.):
Surah Al-Baqarah Ayah 161 - The Catastrophic Fate of Dying in Unbelief and Universal Condemnation

1. The Decisive Factor of the Final End (Khatimah):
The divine decree of perpetual damnation attaches specifically to those who persist in denial and die in that state ("and died while they were disbelievers"). If an individual spent decades in idolatry but embraced sincere faith before death, their previous sins are extinguished. The ultimate criterion is the state of the soul at departure.

2. Universal Curse on the Day of Reckoning:
On the Day of Judgment, the divine curse is reinforced by the consensus of angels and the assembly of humanity. Even deniers in Hell will curse the false leaders who misled them.

3. Jurisprudential Note Regarding Cursing Individuals:
Jurists note that one should not curse a specific living non-Muslim by name, because their future outcome remains unknown; they might receive guidance and accept Islam. One may, however, curse injustice and disbelief generally, or specific historical tyrants whose demise in infidelity is scripturally confirmed (e.g., Pharaoh, Abu Lahab).`
  },

  162: {
    arabic: 'خَالِدِينَ فِيهَا ۖ لَا يُخَفَّفُ عَنْهُمُ الْعَذَابُ وَلَا هُمْ يُنظَرُونَ',
    translationUr: 'وہ ہمیشہ اسی (لعنت اور جہنم کے عذاب) میں رہیں گے، نہ ان سے عذاب ہلکا کیا جائے گا اور نہ انہیں مہلت دی جائے گی۔',
    translationEn: 'Abiding eternally therein. The punishment will not be lightened for them, nor will they be reprieved.',
    words: [
      { arabic: 'خَالِدِينَ فِيهَا', transliteration: 'Khalideena feeha', translationEn: 'Abiding eternally in it', translationUr: 'ہمیشہ رہیں گے اس میں' },
      { arabic: 'لَا يُخَفَّفُ', transliteration: 'la yukhaffafu', translationEn: 'will not be lightened', translationUr: 'نہیں ہلکا کیا جائے گا' },
      { arabic: 'عَنْهُمُ الْعَذَابُ', transliteration: '\'anhumu al-\'athabu', translationEn: 'from them the punishment', translationUr: 'ان سے عذاب' },
      { arabic: 'وَلَا هُمْ يُنظَرُونَ', transliteration: 'wa la hum yunzaron', translationEn: 'nor will they be reprieved', translationUr: 'اور نہ ہی انہیں کوئی مہلت دی جائے گی' }
    ],
    tafseerUr: `تفسیر معارف القرآن (مفتی محمد شفیع رحمہ اللہ):
سورۃ البقرہ آیت ۱۶۲ - عذابِ جہنم کی ابدیت اور مہلت کا خاتمہ

۱. جہنم کا دائمی عذاب:
اہلِ کفر کے لیے عذابِ جہنم کبھی ختم نہیں ہوگا ("خَالِدِينَ فِيهَا")۔ ان کی یہ تمنا کہ ایک دن کے لیے بھی عذاب ہلکا کر دیا جائے، سختی سے رد کر دی جائے گی، جیسا کہ سورۃ غافر میں فرمایا: "وَقَالَ الَّذِينَ فِي النَّارِ لِخَزَنَةِ جَهَنَّمَ ادْعُوا رَبَّكُمْ يُخَفِّفْ عَنَّا يَوْمًا مِّنَ الْعَذَابِ... فَمَا دُعَاءُ الْكَافِرِينَ إِلَّا فِي ضَلَالٍ"۔

۲. "وَلَا هُمْ يُنظَرُونَ" کی حقیقت:
دنیا مہلت اور توبہ کی جگہ تھی، موت کے بعد کوئی مہلت، معذرت یا تاخیر قبول نہیں کی جائے گی۔ انصاف کا ترازو قطعی طور پر قائم ہو چکا ہوگا۔`,
    tafseerEn: `Ma'ariful Qur'an Comprehensive Exegesis (Grand Mufti Muhammad Shafi r.a.):
Surah Al-Baqarah Ayah 162 - The Eternity of Retribution and Total Absence of Reprieve

1. Perpetual Remorse Without Mitigation:
For unrepentant rejectors of divine truth, the retribution of the Fire is eternal ("Khalideena feeha"). Their desperate pleas for even a single day of reduced agony will be decisively rejected, as Surah Ghafir affirms: "And those in the Fire will say to the keepers of Hell, 'Pray to your Lord to lighten for us a day from the punishment!' But the supplication of the disbelievers is only in futility."

2. No Postponement or Second Chance:
"Nor will they be reprieved": The earthly sphere was the arena of respite and moral trial. Once the veil of eternity lifts, probation ends, and absolute justice is irreversibly executed.`
  },

  163: {
    arabic: 'وَإِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ ۖ لَّا إِلَٰهَ إِلَّا هُوَ الرَّحْمَٰنُ الرَّحِيمُ',
    translationUr: 'اور تمہارا معبود صرف ایک ہی معبود ہے، اس کے سوا کوئی معبود (برحق) نہیں، وہ نہایت مہربان، بے حد رحم فرمانے والا ہے۔',
    translationEn: 'And your god is one God. There is no deity [worthy of worship] except Him, the Entirely Merciful, the Especially Merciful.',
    words: [
      { arabic: 'وَإِلَٰهُكُمْ', transliteration: 'Wa ilahukum', translationEn: 'And your God', translationUr: 'اور تمہارا معبود' },
      { arabic: 'إِلَٰهٌ وَاحِدٌ', transliteration: 'ilahun wahid', translationEn: 'is One God', translationUr: 'ایک ہی معبود ہے' },
      { arabic: 'لَّا إِلَٰهَ', transliteration: 'la ilaha', translationEn: 'there is no deity', translationUr: 'نہیں ہے کوئی معبود' },
      { arabic: 'إِلَّا هُوَ', transliteration: 'illa huwa', translationEn: 'except Him', translationUr: 'سوائے اس کے' },
      { arabic: 'الرَّحْمَٰنُ', transliteration: 'ar-Rahmanu', translationEn: 'the Entirely Merciful', translationUr: 'جو بہت بڑا مہربان' },
      { arabic: 'الرَّحِيمُ', transliteration: 'ar-Raheem', translationEn: 'the Especially Merciful', translationUr: 'نہایت رحم فرمانے والا ہے' }
    ],
    tafseerUr: `تفسیر معارف القرآن (مفتی محمد شفیع رحمہ اللہ):
سورۃ البقرہ آیت ۱۶۳ - کلمہ توحید، اسمِ اعظم، اور رحمٰن و رحیم کی صفات

۱. توحیدِ خالص کا اعلان:
کفر و شرک کی تمام تاریکیوں کی تردید کے بعد یہ آیت قرآن مجید کا مرکزی ترین پیغام سناتی ہے کہ کائنات کی ہر شے کا معبودِ برحق، خالق، مالک، رازق اور حاجت روا صرف اور صرف ایک ہی ذاتِ بابرکات ہے، جس کی ذات اور صفات میں کوئی شریک یا ہمسر نہیں۔

۲. اسمِ اعظم کی برکت:
سنن ابوداؤد اور ترمذی شریف کی صحیح حدیث میں حضرت اسماء بنت یزید رضی اللہ عنہا سے مروی ہے کہ نبی کریم ﷺ نے فرمایا: "اللہ کا اسمِ اعظم ان دو آیتوں میں ہے: ایک سورۃ البقرہ کی یہ آیت: 'وَإِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ لَّا إِلَٰهَ إِلَّا هُوَ الرَّحْمَٰنُ الرَّحِيمُ'، اور دوسری سورۃ آل عمران کی ابتدائی آیت: 'الم اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ'"۔ اس کلمے کے واسطے سے کی جانے والی دعا اللہ کے ہاں رد نہیں ہوتی۔

۳. رحمٰن اور رحیم کا امتزاج:
معبودِ برحق کو 'الرَّحْمَٰنُ الرَّحِيمُ' کے ساتھ متصف کر کے مخلوق کو تسلی دی گئی کہ وہ جبار و قہار ہی نہیں بلکہ اپنی مخلوق پر ماں سے بھی ہزاروں گنا زیادہ شفیق، رحیم اور مہربان ہے۔`,
    tafseerEn: `Ma'ariful Qur'an Comprehensive Exegesis (Grand Mufti Muhammad Shafi r.a.):
Surah Al-Baqarah Ayah 163 - The Cardinal Declaration of Tawhid and the Supreme Name (Ism al-A'zam)

1. The Foundational Keystone of Monotheism:
Displacing all polytheistic and idolatrous constructs, this verse declares pure unadulterated Tawhid: the Sole Deity deserving of adoration, worship, and absolute obedience is One, Unique, and without peer or partner in His essence, attributes, or actions.

2. Presence of the Supreme Name of Allah (Ism al-A'zam):
In an authentic Hadith recorded by Abu Dawud and al-Tirmidhi, the Prophet ﷺ stated: "The Greatest Name of Allah (Ism al-A'zam) is contained in these two verses: Ayah 163 of Surah Al-Baqarah ('And your God is one God; there is no deity except Him, the Entirely Merciful, the Especially Merciful') and the opening of Surah Ali 'Imran ('Alif-Lam-Meem. Allah, there is no deity except Him, the Ever-Living, the Sustainer of all existence')." Supplications invoked through this formula meet divine acceptance.

3. The Twin Ocean of Mercy (Ar-Rahman, Ar-Raheem):
Coupling absolute sovereignty with infinite benevolence assures humanity that the Almighty's dominant character toward His creation is boundless grace and tender compassion.`
  }
};
