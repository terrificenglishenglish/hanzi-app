"""Append the vocabulary and dialogue from the lesson photos."""

import json

from add_lesson20 import ROOT, blank, make_tokens, read_const


LESSON = 22
TITLE = "Путешествие и время"
VOCABULARY = [
    ("旅行", "lǚxíng", "путешествовать; путешествие", "我想去北京旅行。", "Wǒ xiǎng qù Běijīng lǚxíng.", "Я хочу поехать в Пекин путешествовать."),
    ("住", "zhù", "жить; останавливаться", "我在北京住三天。", "Wǒ zài Běijīng zhù sān tiān.", "Я пробуду в Пекине три дня."),
    ("几天", "jǐ tiān", "сколько дней; несколько дней", "你想在北京住几天？", "Nǐ xiǎng zài Běijīng zhù jǐ tiān?", "На сколько дней ты хочешь остановиться в Пекине?"),
    ("四天三晚", "sì tiān sān wǎn", "четыре дня и три ночи", "我在那儿住了四天三晚。", "Wǒ zài nàr zhù le sì tiān sān wǎn.", "Я провела там четыре дня и три ночи."),
    ("回", "huí", "возвращаться", "我星期五回北京。", "Wǒ xīngqīwǔ huí Běijīng.", "В пятницу я возвращаюсь в Пекин."),
    ("回家", "huí jiā", "возвращаться домой", "我下午回家。", "Wǒ xiàwǔ huí jiā.", "Я вернусь домой после обеда."),
    ("回学校", "huí xuéxiào", "возвращаться в школу", "吃午饭以后，我回学校。", "Chī wǔfàn yǐhòu, wǒ huí xuéxiào.", "После обеда я возвращаюсь в школу."),
    ("能", "néng", "мочь; иметь возможность", "星期五前能回家吗？", "Xīngqīwǔ qián néng huí jiā ma?", "Сможешь вернуться домой до пятницы?"),
    ("星期五前", "xīngqīwǔ qián", "до пятницы", "我星期五前回家。", "Wǒ xīngqīwǔ qián huí jiā.", "Я вернусь домой до пятницы."),
    ("两点", "liǎng diǎn", "два часа (на часах)", "我们下午两点吃饭。", "Wǒmen xiàwǔ liǎng diǎn chīfàn.", "Мы едим в два часа дня."),
    ("刻", "kè", "четверть часа", "现在两点一刻。", "Xiànzài liǎng diǎn yí kè.", "Сейчас два часа пятнадцать минут."),
    ("她们", "tāmen", "они (о женщинах или девочках)", "她们下午看电影。", "Tāmen xiàwǔ kàn diànyǐng.", "Они смотрят фильм после обеда."),
    ("电话", "diànhuà", "телефон; телефонный звонок", "我在等你的电话。", "Wǒ zài děng nǐ de diànhuà.", "Я жду твоего звонка."),
    ("再见", "zàijiàn", "до свидания", "老师，再见！", "Lǎoshī, zàijiàn!", "До свидания, учитель!"),
    ("院", "yuàn", "двор; часть слова 医院 «больница»", "她在医院工作。", "Tā zài yīyuàn gōngzuò.", "Она работает в больнице."),
]

DIALOGUE = [
    ("我星期一去北京。", "Wǒ xīngqīyī qù Běijīng.", "В понедельник я еду в Пекин."),
    VOCABULARY[2][3:],
    ("住三天。", "Zhù sān tiān.", "Останусь на три дня."),
    VOCABULARY[7][3:],
    ("能。", "Néng.", "Смогу."),
]


def write_constants(path, **constants):
    source = "".join(
        f"const {name}={json.dumps(value, ensure_ascii=False)};\n"
        for name, value in constants.items()
    )
    path.write_text(source, encoding="utf-8")


def main():
    words_path = ROOT / "data/words.js"
    lessons = read_const(words_path, "LESSONS")
    words = read_const(words_path, "WORDS")
    if any(row[0] == LESSON for row in lessons):
        raise ValueError(f"Lesson {LESSON} already exists")
    existing = {row[0] for row in words}
    new_words = []
    for hanzi, pinyin, ru, sentence, sentence_py, sentence_ru in VOCABULARY:
        if hanzi in existing:
            raise ValueError(f"Duplicate word: {hanzi}")
        existing.add(hanzi)
        new_words.append([hanzi, pinyin, ru, LESSON, sentence, blank(sentence, hanzi), sentence_py, sentence_ru])

    charpy = read_const(ROOT / "data/chars.js", "CHARPY")
    dialogue = {
        "zh": "在北京住几天？",
        "ru": "На сколько дней в Пекин?",
        "lesson": LESSON,
        "s": [
            {"zh": zh, "py": py, "ru": ru, "t": make_tokens(zh, words + new_words, charpy)}
            for zh, py, ru in DIALOGUE
        ],
    }

    texts_path = ROOT / "data/texts.js"
    texts = read_const(texts_path, "TEXTS")
    gloss = read_const(texts_path, "GLOSS")
    write_constants(words_path, LESSONS=lessons + [[LESSON, TITLE]], WORDS=words + new_words)
    write_constants(texts_path, TEXTS=texts + [dialogue], GLOSS=gloss)

    with (ROOT / "source/lessons_extra.tsv").open("a", encoding="utf-8") as stream:
        stream.write(f"# {LESSON}\t{TITLE}\n")
        for hanzi, pinyin, ru, sentence, _, sentence_ru in VOCABULARY:
            stream.write("\t".join([str(LESSON), hanzi, pinyin, ru, sentence, sentence_ru]) + "\n")
    with (ROOT / "source/texts.txt").open("a", encoding="utf-8") as stream:
        stream.write(f"# {dialogue['zh']} | {dialogue['ru']} | {LESSON}\n")
        for zh, _, ru in DIALOGUE:
            stream.write(f"{zh}\t{ru}\n")


if __name__ == "__main__":
    main()
