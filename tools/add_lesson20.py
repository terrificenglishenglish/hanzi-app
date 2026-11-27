"""Add lesson 20 from Anastasia's lesson photos.

This script is idempotent: it refuses to append a second lesson 20.
It updates the generated web data and the human-readable source TSV/text files.
"""

import json
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
LESSON = 20
TITLE = "Электронные книги, место и больница"


WORDS = [
    ("时候", "shíhou", "время; когда", "我忙的时候，我很开心。", "Wǒ máng de shíhou, wǒ hěn kāixīn.", "Когда я занята, я очень рада."),
    ("开心", "kāixīn", "радостный; быть счастливым", "我忙的时候，我很开心。", "Wǒ máng de shíhou, wǒ hěn kāixīn.", "Когда я занята, я очень рада."),
    ("电子书", "diànzǐshū", "электронная книга", "我喜欢看电子书。", "Wǒ xǐhuan kàn diànzǐshū.", "Я люблю читать электронные книги."),
    ("方便", "fāngbiàn", "удобный; удобно", "电子书很方便。", "Diànzǐshū hěn fāngbiàn.", "Электронные книги очень удобные."),
    ("纸质书", "zhǐzhìshū", "бумажная книга", "我也喜欢看纸质书。", "Wǒ yě xǐhuan kàn zhǐzhìshū.", "Я также люблю читать бумажные книги."),
    ("以前", "yǐqián", "до; раньше; перед", "睡觉以前，我看电子书。", "Shuìjiào yǐqián, wǒ kàn diànzǐshū.", "Перед сном я читаю электронную книгу."),
    ("奇怪", "qíguài", "странный; удивительный", "这本书很奇怪。", "Zhè běn shū hěn qíguài.", "Эта книга очень странная."),
    ("鸡肉", "jīròu", "куриное мясо", "我想吃鸡肉。", "Wǒ xiǎng chī jīròu.", "Я хочу поесть курицу."),
    ("果汁", "guǒzhī", "сок", "我想喝果汁。", "Wǒ xiǎng hē guǒzhī.", "Я хочу выпить сок."),
    ("甜", "tián", "сладкий", "果汁很甜。", "Guǒzhī hěn tián.", "Сок очень сладкий."),
    ("便宜", "piányi", "дешёвый; недорогой", "电子书很便宜。", "Diànzǐshū hěn piányi.", "Электронные книги недорогие."),
    ("小学生", "xiǎoxuéshēng", "ученик начальной школы", "她是小学生。", "Tā shì xiǎoxuéshēng.", "Она ученица начальной школы."),
    ("小猫", "xiǎomāo", "котёнок; маленькая кошка", "我的小猫在哪儿呢？", "Wǒ de xiǎomāo zài nǎr ne?", "Где мой котёнок?"),
    ("把", "bǎ", "счётное слово для предметов с ручкой", "这是一把椅子。", "Zhè shì yì bǎ yǐzi.", "Это один стул."),
    ("下面", "xiàmiàn", "под; снизу", "小猫在椅子下面。", "Xiǎomāo zài yǐzi xiàmiàn.", "Котёнок находится под стулом."),
    ("为什么", "wèishénme", "почему", "爸爸为什么在医院？", "Bàba wèishénme zài yīyuàn?", "Почему папа в больнице?"),
    ("医院", "yīyuàn", "больница", "爸爸在医院。", "Bàba zài yīyuàn.", "Папа в больнице."),
    ("打电话", "dǎ diànhuà", "звонить по телефону", "我想打电话。", "Wǒ xiǎng dǎ diànhuà.", "Я хочу позвонить."),
    ("病了", "bìng le", "заболел; заболела", "爸爸病了。", "Bàba bìng le.", "Папа заболел."),
]


TEXTS = [
    (
        "电子书很方便",
        "Электронные книги очень удобные",
        [
            ("我喜欢看电子书。", "Wǒ xǐhuan kàn diànzǐshū.", "Я люблю читать электронные книги."),
            ("电子书很方便，也很便宜。", "Diànzǐshū hěn fāngbiàn, yě hěn piányi.", "Электронные книги удобные и недорогие."),
            ("我也喜欢看纸质书。", "Wǒ yě xǐhuan kàn zhǐzhìshū.", "Я также люблю читать бумажные книги."),
            ("睡觉以前，我常常看书。", "Shuìjiào yǐqián, wǒ chángcháng kàn shū.", "Перед сном я часто читаю."),
            ("今天我很忙，但是我很开心。", "Jīntiān wǒ hěn máng, dànshì wǒ hěn kāixīn.", "Сегодня я очень занята, но очень рада."),
            ("我想吃鸡肉，也想喝果汁。", "Wǒ xiǎng chī jīròu, yě xiǎng hē guǒzhī.", "Я хочу поесть курицу и выпить сок."),
            ("果汁很甜。", "Guǒzhī hěn tián.", "Сок очень сладкий."),
        ],
    ),
    (
        "爸爸为什么在医院？",
        "Почему папа в больнице?",
        [
            ("你爸爸在家吗？", "Nǐ bàba zài jiā ma?", "Твой папа дома?"),
            ("不在家。", "Bú zài jiā.", "Его нет дома."),
            ("他在哪儿呢？", "Tā zài nǎr ne?", "А где он?"),
            ("他在医院。", "Tā zài yīyuàn.", "Он в больнице."),
            ("爸爸为什么在医院？", "Bàba wèishénme zài yīyuàn?", "Почему папа в больнице?"),
            ("爸爸病了。", "Bàba bìng le.", "Папа заболел."),
            ("他现在怎么样？", "Tā xiànzài zěnmeyàng?", "Как он сейчас?"),
            ("还可以。", "Hái kěyǐ.", "Нормально."),
        ],
    ),
]


CHARPY = {
    "吗": "ma",
    "候": "hòu", "开": "kāi", "心": "xīn", "电": "diàn", "方": "fāng", "便": "biàn",
    "纸": "zhǐ", "质": "zhì", "奇": "qí", "怪": "guài", "鸡": "jī", "肉": "ròu",
    "果": "guǒ", "汁": "zhī", "甜": "tián", "宜": "yí", "猫": "māo", "把": "bǎ",
    "面": "miàn", "为": "wèi", "院": "yuàn", "话": "huà", "病": "bìng",
}


CHARRU = {
    "候": "ждать; часть слова 时候 (время)", "开": "открывать; начинать", "心": "сердце",
    "电": "электричество", "方": "сторона; способ", "便": "удобство",
    "纸": "бумага", "质": "качество; материал", "奇": "необычный", "怪": "странный",
    "鸡": "курица", "肉": "мясо", "果": "фрукт", "汁": "сок", "甜": "сладкий",
    "宜": "подходящий; часть слова 便宜", "猫": "кошка", "把": "брать; счётное слово",
    "面": "сторона; поверхность", "为": "для; в 为什么 - почему", "院": "учреждение; двор",
    "话": "речь; слова", "病": "болезнь; болеть",
}


def read_const(path, name):
    source = path.read_text(encoding="utf-8")
    match = re.search(rf"const {name}=(.*?);\n", source, re.S)
    if not match:
        raise RuntimeError(f"Cannot find {name} in {path}")
    return json.loads(match.group(1))


def blank(sentence, word):
    return sentence.replace(word, "＿＿", 1)


def write_words():
    path = ROOT / "data/words.js"
    lessons = read_const(path, "LESSONS")
    words = read_const(path, "WORDS")
    if any(row[0] == LESSON for row in lessons):
        raise RuntimeError("Lesson 20 already exists")
    lessons.append([LESSON, TITLE])
    for hanzi, pinyin, ru, sentence, sentence_py, sentence_ru in WORDS:
        if any(row[0] == hanzi for row in words):
            raise RuntimeError(f"Duplicate word: {hanzi}")
        words.append([hanzi, pinyin, ru, LESSON, sentence, blank(sentence, hanzi), sentence_py, sentence_ru])
    path.write_text(
        "const LESSONS=" + json.dumps(lessons, ensure_ascii=False) + ";\n" +
        "const WORDS=" + json.dumps(words, ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )
    return words


def make_tokens(sentence, words, charpy):
    candidates = sorted(
        [(row[0], index) for index, row in enumerate(words) if re.fullmatch(r"[一-鿿儿]+", row[0])],
        key=lambda item: len(item[0]), reverse=True,
    )
    punctuation = set("，。？！：、")
    result = []
    pos = 0
    while pos < len(sentence):
        char = sentence[pos]
        if char in punctuation:
            result.append([char, "", None]); pos += 1; continue
        match = next(((word, index) for word, index in candidates if sentence.startswith(word, pos)), None)
        if match:
            word, index = match
            result.append([word, "", index]); pos += len(word); continue
        result.append([char, charpy.get(char, ""), None]); pos += 1
    return result


def write_texts(words, charpy):
    path = ROOT / "data/texts.js"
    texts = read_const(path, "TEXTS")
    gloss = read_const(path, "GLOSS")
    for title, ru, sentences in TEXTS:
        texts.append({
            "zh": title, "ru": ru, "lesson": LESSON,
            "s": [
                {"zh": zh, "py": py, "ru": sru, "t": make_tokens(zh, words, charpy)}
                for zh, py, sru in sentences
            ],
        })
    path.write_text(
        "const TEXTS=" + json.dumps(texts, ensure_ascii=False) + ";\n" +
        "const GLOSS=" + json.dumps(gloss, ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )


def write_chars():
    path = ROOT / "data/chars.js"
    charpy = read_const(path, "CHARPY")
    charru = read_const(path, "CHARRU")
    charpy.update(CHARPY)
    charru.update(CHARRU)
    path.write_text(
        "const CHARPY=" + json.dumps(dict(sorted(charpy.items())), ensure_ascii=False) + ";\n" +
        "const CHARRU=" + json.dumps(dict(sorted(charru.items())), ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )
    return charpy


def append_sources():
    tsv = ROOT / "source/lessons_extra.tsv"
    with tsv.open("a", encoding="utf-8") as stream:
        stream.write(f"# {LESSON}\t{TITLE}\n")
        for hanzi, pinyin, ru, sentence, _sentence_py, sentence_ru in WORDS:
            stream.write("\t".join([str(LESSON), hanzi, pinyin, ru, sentence, sentence_ru]) + "\n")
    text_path = ROOT / "source/texts.txt"
    with text_path.open("a", encoding="utf-8") as stream:
        for title, ru, sentences in TEXTS:
            stream.write(f"# {title} | {ru} | {LESSON}\n")
            for zh, _py, sru in sentences:
                stream.write(f"{zh}\t{sru}\n")


def main():
    charpy = write_chars()
    words = write_words()
    write_texts(words, charpy)
    append_sources()
    print(f"Added lesson {LESSON}: {len(WORDS)} words, {len(TEXTS)} texts")


if __name__ == "__main__":
    main()
