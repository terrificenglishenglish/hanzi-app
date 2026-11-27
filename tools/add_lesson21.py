"""Add lesson 21 from the six lesson photos."""

import json
from pathlib import Path

from add_lesson20 import blank, make_tokens, read_const


ROOT = Path(__file__).resolve().parent.parent
LESSON = 21
TITLE = "Самочувствие, погода и предметы"

WORDS = [
    ("看起来", "kànqǐlái", "выглядеть; казаться", "你看起来有点儿累。", "Nǐ kànqǐlái yǒudiǎnr lèi.", "Ты выглядишь немного уставшей."),
    ("感冒", "gǎnmào", "простудиться; простуда", "你感冒了吗？", "Nǐ gǎnmào le ma?", "Ты простудилась?"),
    ("过敏", "guòmǐn", "аллергия; иметь аллергию", "我过敏了。", "Wǒ guòmǐn le.", "У меня аллергия."),
    ("舒服", "shūfu", "удобно; хорошо себя чувствовать", "我今天很舒服。", "Wǒ jīntiān hěn shūfu.", "Сегодня я хорошо себя чувствую."),
    ("不舒服", "bù shūfu", "плохо себя чувствовать; некомфортно", "我今天不舒服。", "Wǒ jīntiān bù shūfu.", "Сегодня я плохо себя чувствую."),
    ("零下", "língxià", "ниже нуля", "今天零下两度。", "Jīntiān língxià liǎng dù.", "Сегодня два градуса ниже нуля."),
    ("度", "dù", "градус", "莫斯科今天零下两度。", "Mòsīkē jīntiān língxià liǎng dù.", "Сегодня в Москве минус два градуса."),
    ("比", "bǐ", "чем; сравнивать", "莫斯科比北京冷。", "Mòsīkē bǐ Běijīng lěng.", "В Москве холоднее, чем в Пекине."),
    ("太阳", "tàiyáng", "солнце", "今天有太阳吗？", "Jīntiān yǒu tàiyáng ma?", "Сегодня есть солнце?"),
    ("电视", "diànshì", "телевизор; телевидение", "我晚上看电视。", "Wǒ wǎnshang kàn diànshì.", "Вечером я смотрю телевизор."),
    ("电脑", "diànnǎo", "компьютер", "桌子上有电脑。", "Zhuōzi shàng yǒu diànnǎo.", "На столе есть компьютер."),
    ("请", "qǐng", "пожалуйста; приглашать", "请坐这儿。", "Qǐng zuò zhèr.", "Пожалуйста, садись здесь."),
    ("只", "zhī", "счётное слово для животных", "椅子下面有一只小狗。", "Yǐzi xiàmiàn yǒu yì zhī xiǎogǒu.", "Под стулом есть маленькая собака."),
    ("小狗", "xiǎogǒu", "щенок; маленькая собака", "椅子下面有一只小狗。", "Yǐzi xiàmiàn yǒu yì zhī xiǎogǒu.", "Под стулом есть маленькая собака."),
]

TEXTS = [
    ("你感冒了吗？", "Ты простудилась?", [
        ("你看起来有点儿累。", "Nǐ kànqǐlái yǒudiǎnr lèi.", "Ты выглядишь немного уставшей."),
        ("你感冒了吗？", "Nǐ gǎnmào le ma?", "Ты простудилась?"),
        ("我没有感冒。", "Wǒ méiyǒu gǎnmào.", "Я не простудилась."),
        ("我过敏了，有点儿不舒服。", "Wǒ guòmǐn le, yǒudiǎnr bù shūfu.", "У меня аллергия, я немного плохо себя чувствую."),
        ("今天零下两度。", "Jīntiān língxià liǎng dù.", "Сегодня минус два градуса."),
        ("莫斯科比北京冷。", "Mòsīkē bǐ Běijīng lěng.", "В Москве холоднее, чем в Пекине."),
        ("我在家休息。", "Wǒ zài jiā xiūxi.", "Я отдыхаю дома."),
    ]),
    ("桌子上有什么？", "Что находится на столе?", [
        ("桌子上有电脑。", "Zhuōzi shàng yǒu diànnǎo.", "На столе есть компьютер."),
        ("椅子下面有一只小狗。", "Yǐzi xiàmiàn yǒu yì zhī xiǎogǒu.", "Под стулом есть маленькая собака."),
        ("学校里有一个商店。", "Xuéxiào lǐ yǒu yí ge shāngdiàn.", "В школе есть магазин."),
        ("这儿没有人。", "Zhèr méiyǒu rén.", "Здесь никого нет."),
        ("请坐这儿。", "Qǐng zuò zhèr.", "Пожалуйста, садись здесь."),
        ("我晚上看电视。", "Wǒ wǎnshang kàn diànshì.", "Вечером я смотрю телевизор."),
    ]),
]

CHARPY = {
    "起": "qǐ", "感": "gǎn", "冒": "mào", "过": "guò", "敏": "mǐn", "舒": "shū", "服": "fu",
    "零": "líng", "度": "dù", "比": "bǐ", "太": "tài", "阳": "yáng", "视": "shì", "脑": "nǎo",
    "请": "qǐng", "只": "zhī", "狗": "gǒu", "莫": "mò", "科": "kē",
}

CHARRU = {
    "起": "вставать; начинать", "感": "чувствовать", "冒": "выступать; часть слова 感冒",
    "敏": "чувствительный", "舒": "удобный; свободный", "服": "одежда; принимать",
    "零": "ноль", "度": "градус; мера", "比": "сравнивать; чем", "阳": "солнце; свет",
    "视": "смотреть; зрение", "脑": "мозг", "请": "пожалуйста; приглашать",
    "只": "счётное слово для животных", "狗": "собака",
}


def main():
    words_path = ROOT / "data/words.js"
    lessons, words = read_const(words_path, "LESSONS"), read_const(words_path, "WORDS")
    if any(row[0] == LESSON for row in lessons):
        raise RuntimeError("Lesson 21 already exists")
    lessons.append([LESSON, TITLE])
    for hanzi, pinyin, ru, sentence, sentence_py, sentence_ru in WORDS:
        if any(row[0] == hanzi for row in words):
            raise RuntimeError(f"Duplicate word: {hanzi}")
        words.append([hanzi, pinyin, ru, LESSON, sentence, blank(sentence, hanzi), sentence_py, sentence_ru])
    words_path.write_text(
        "const LESSONS=" + json.dumps(lessons, ensure_ascii=False) + ";\n" +
        "const WORDS=" + json.dumps(words, ensure_ascii=False) + ";\n", encoding="utf-8")

    chars_path = ROOT / "data/chars.js"
    charpy, charru = read_const(chars_path, "CHARPY"), read_const(chars_path, "CHARRU")
    charpy.update(CHARPY); charru.update(CHARRU)
    chars_path.write_text(
        "const CHARPY=" + json.dumps(dict(sorted(charpy.items())), ensure_ascii=False) + ";\n" +
        "const CHARRU=" + json.dumps(dict(sorted(charru.items())), ensure_ascii=False) + ";\n", encoding="utf-8")

    texts_path = ROOT / "data/texts.js"
    texts, gloss = read_const(texts_path, "TEXTS"), read_const(texts_path, "GLOSS")
    for title, ru, sentences in TEXTS:
        texts.append({"zh": title, "ru": ru, "lesson": LESSON, "s": [
            {"zh": zh, "py": py, "ru": sru, "t": make_tokens(zh, words, charpy)} for zh, py, sru in sentences]})
    texts_path.write_text(
        "const TEXTS=" + json.dumps(texts, ensure_ascii=False) + ";\n" +
        "const GLOSS=" + json.dumps(gloss, ensure_ascii=False) + ";\n", encoding="utf-8")

    with (ROOT / "source/lessons_extra.tsv").open("a", encoding="utf-8") as stream:
        stream.write(f"# {LESSON}\t{TITLE}\n")
        for hanzi, pinyin, ru, sentence, _py, sentence_ru in WORDS:
            stream.write("\t".join([str(LESSON), hanzi, pinyin, ru, sentence, sentence_ru]) + "\n")
    with (ROOT / "source/texts.txt").open("a", encoding="utf-8") as stream:
        for title, ru, sentences in TEXTS:
            stream.write(f"# {title} | {ru} | {LESSON}\n")
            for zh, _py, sru in sentences: stream.write(f"{zh}\t{sru}\n")
    print(f"Added lesson {LESSON}: {len(WORDS)} words, {len(TEXTS)} texts")


if __name__ == "__main__":
    main()
