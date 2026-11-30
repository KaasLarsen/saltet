#!/usr/bin/env python3
"""Generér unik `outro`-brødtekst til opskrifter (SEO + soft CTA).

Tonen matcher Saltets korte, konkrete danske stil — ikke generisk AI-fluff.
Hver outro væver titel, kategori, tags, ingredienser, trin og FAQ ind, og
strukturen vælges via hash af slug, så to retter ikke får samme skelet.

Brug:
  python3 scripts/generate-recipe-outros.py --dry-run --limit 5
  python3 scripts/generate-recipe-outros.py --category grill
  python3 scripts/generate-recipe-outros.py              # alle
  python3 scripts/generate-recipe-outros.py --force      # overskriv eksisterende
"""

from __future__ import annotations

import argparse
import hashlib
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RECIPES_DIR = ROOT / "content" / "recipes"

CATEGORY_NAMES = {
    "airfryer": "airfryer",
    "grill": "grill",
    "baalmad": "bålmad",
    "roeg": "røg",
    "plancha": "plancha",
    "gryde": "gryde",
    "pande": "pande",
    "ovn": "ovn",
    "sylte": "sylte",
    "dips": "dips",
    "sous-vide": "sous vide",
    "trykkoger": "trykkoger",
    "dehydrator": "dehydrator",
    "roeremaskine": "røremaskine",
    "pizzaovn": "pizzaovn",
    "stobejern": "støbejern",
    "fermentering": "fermentering",
    "palaeg": "pålæg",
    "antipasti": "antipasti",
}

CATEGORY_CTA = {
    "airfryer": "flere airfryer-opskrifter",
    "grill": "flere grill-opskrifter",
    "baalmad": "flere bålmad-opskrifter",
    "roeg": "flere røg-opskrifter",
    "plancha": "flere plancha-opskrifter",
    "gryde": "flere gryde-opskrifter",
    "pande": "flere pande-opskrifter",
    "ovn": "flere ovn-opskrifter",
    "sylte": "flere sylte-opskrifter",
    "dips": "flere dips og saucer",
    "sous-vide": "flere sous vide-opskrifter",
    "trykkoger": "flere trykkoger-opskrifter",
    "dehydrator": "flere dehydrator-opskrifter",
    "roeremaskine": "flere røremaskine-opskrifter",
    "pizzaovn": "flere pizzaovn-opskrifter",
    "stobejern": "flere støbejerns-opskrifter",
    "fermentering": "flere fermenterings-opskrifter",
    "palaeg": "flere pålægs-opskrifter",
    "antipasti": "flere antipasti-opskrifter",
}

OCCASION_TAGS = {
    "hverdag": "hverdagsmad der ikke føles som kompromis",
    "festmad": "festmad uden unødig støj",
    "søndagsmad": "søndagsmad med ro nok til at gøre det rigtigt",
    "morgenmad": "morgenmad der er klar før kaffen bliver kold",
    "brunch": "brunchbordet uden stress",
    "frokost": "frokost der smager af mere end madpakke",
    "aftensmad": "aftensmad med tydelig smag",
    "madpakke": "madpakke der stadig smager klokken tolv",
    "tilbehør": "tilbehør der stjæler lidt af opmærksomheden",
    "snack": "snack der holder til flere runder",
    "dessert": "dessert uden unødvendig sukkersnak",
    "kage": "kage med knas, duft og nogen til at skære",
    "jul": "julebordet uden gætteri",
    "nytår": "nytår uden panik i køkkenet",
    "påske": "påskebordet med noget, folk husker",
    "grill": "grillaften hvor kødet får lov at fylde",
    "meal prep": "meal prep der stadig smager på dag tre",
    "keto": "keto uden at maden smager af erstatning",
    "low carb": "low carb med rigtig mad-energi",
    "vegetar": "vegetarisk uden at det føles som reserveplan",
    "vinter": "vintermad der varmer indefra",
    "efterår": "efterårsret der lugter af sæson",
    "sommer": "sommermad der tåler haven og selskabet",
}

DIFF_LINE = {
    "nem": "Det er en nem opskrift — fokus på teknik, ikke på lange lister.",
    "mellem": "Sværhedsgraden er mellem: lidt timing, stor belønning.",
    "svær": "Det er en lidt mere krævende ret — men trinnene er konkrete.",
}


def hpick(key: str, options: list[str], salt: str = "") -> str:
    digest = hashlib.sha256(f"{key}|{salt}".encode()).hexdigest()
    return options[int(digest[:8], 16) % len(options)]


def hindex(key: str, n: int, salt: str = "") -> int:
    digest = hashlib.sha256(f"{key}|{salt}".encode()).hexdigest()
    return int(digest[:8], 16) % n


def yaml_escape_literal(text: str) -> str:
    """Format som YAML literal block (|)."""
    lines = text.strip().split("\n")
    return "outro: |\n" + "\n".join(f"  {line}" if line else "" for line in lines) + "\n"


SKIP_INGREDIENT_NAMES = {
    "salt",
    "peber",
    "olie",
    "smør",
    "vand",
    "sukker",
    "flagesalt",
    "friskkværnet peber",
    "sort peber",
    "olivenolie",
    "neutral olie",
}


def strip_quantity(ingredient: str) -> str:
    s = ingredient.strip()
    # Markdown links → label only (with or without URL)
    s = re.sub(r"\[([^\]]+)\](?:\([^)]*\))?", r"\1", s)
    # Drop optional prefixes / glaze notes
    s = re.sub(r"^(valgfrit|evt\.?|optional)\s*[:—–-]?\s*", "", s, flags=re.I)
    s = re.sub(r"^(glaze|glasur|marinade)\s*[:—–-]?\s*", "", s, flags=re.I)
    # Repeated quantity stripping (handles "2 spsk X + 1 spsk Y")
    for _ in range(3):
        s2 = re.sub(
            r"^(ca\.\s*)?[\d½¼¾⅓⅔\/,\.\–\-]+\s*(g|kg|ml|cl|dl|l|tsk|spsk|stk\.?|fed|bundt|dåse|pakke|skiver?|kviste?)?\s*",
            "",
            s,
            flags=re.I,
        )
        if s2 == s:
            break
        s = s2
    s = re.sub(r"\s*\(.*?\)\s*", " ", s)
    # Keep primary item before "eller" / "+" clutter when long
    if " + " in s and len(s) > 40:
        s = s.split(" + ", 1)[0]
    # "psyllium eller 2 spsk havregryn" → first option
    s = re.sub(
        r"\s+eller\s+[\d½¼¾⅓⅔\/,\.\–\-].*$",
        "",
        s,
        flags=re.I,
    )
    # "dej: 2 dl lunken mælk" → drop trailing quantity clause after colon
    if ":" in s:
        left, right = s.split(":", 1)
        if re.search(r"\d", right):
            s = left.strip()
    # "ost — kun hvis du vil…" → keep head noun
    s = re.split(r"\s+[—–-]\s+", s, maxsplit=1)[0]
    s = re.sub(r",.*$", "", s)
    s = re.sub(r"\s+", " ", s).strip(" .")
    if len(s) < 3 or s.lower() in SKIP_INGREDIENT_NAMES:
        return ""
    if "kun hvis" in s.lower() or len(s) > 48:
        # Too explanatory for prose noun-phrase
        s = s.split()[0] if " " not in s[:20] else " ".join(s.split()[:3])
        if len(s) < 3:
            return ""
    return s[0].lower() + s[1:] if s and s[0].isupper() and not s.isupper() else s


def parse_list_block(fm: str, key: str) -> list[str]:
    m = re.search(rf"^{key}:\s*\n((?:[ \t]*-[ \t].+\n?)+)", fm, re.M)
    if not m:
        # inline [a, b]
        m2 = re.search(rf"^{key}:\s*\[([^\]]*)\]", fm, re.M)
        if not m2:
            return []
        return [x.strip().strip("\"'") for x in m2.group(1).split(",") if x.strip()]
    items = []
    for line in m.group(1).splitlines():
        line = line.strip()
        if line.startswith("-"):
            items.append(line[1:].strip().strip("\"'"))
    return items


def parse_faq(fm: str) -> list[tuple[str, str]]:
    m = re.search(r"^faq:\s*\n((?:[ \t]+.+\n?)+)", fm, re.M)
    if not m:
        return []
    block = m.group(1)
    pairs = []
    questions = re.findall(r"question:\s*[\"']?(.*?)[\"']?\s*$", block, re.M)
    answers = re.findall(r"answer:\s*[\"']?(.*?)[\"']?\s*$", block, re.M)
    for q, a in zip(questions, answers):
        pairs.append((q.strip().strip("\"'"), a.strip().strip("\"'")))
    return pairs


def parse_frontmatter(raw: str) -> tuple[str, str, str] | None:
    if not raw.startswith("---"):
        return None
    parts = raw.split("---", 2)
    if len(parts) < 3:
        return None
    # parts[0] == '' or preamble, parts[1] = fm, parts[2] = body
    return parts[0], parts[1], parts[2]


def get_field(fm: str, key: str) -> str:
    m = re.search(rf"^{key}:\s*[\"']?(.*?)[\"']?\s*$", fm, re.M)
    return m.group(1).strip() if m else ""


def has_outro(fm: str) -> bool:
    return bool(re.search(r"^outro:\s*\|", fm, re.M))


def remove_outro(fm: str) -> str:
    # Remove outro: | block (indented lines after)
    return re.sub(
        r"\noutro:\s*\|\n(?:[ \t]+.*\n|[ \t]*\n)*",
        "\n",
        fm,
        count=1,
    )


def extract_tip(body: str) -> str:
    m = re.search(r"<Tip>\s*(.*?)\s*</Tip>", body, re.S | re.I)
    if not m:
        return ""
    tip = re.sub(r"\s+", " ", m.group(1)).strip()
    return tip


def clean_title(title: str) -> str:
    # Drop trailing method suffixes for natural prose when needed
    t = title.strip().strip("\"'")
    return t


def short_dish(title: str, category: str) -> str:
    t = clean_title(title)
    # Prefer keeping full title — Saltet titles are already punchy
    return t


def ingredient_weight(name: str) -> int:
    """Prefer main foods over toppings/garnish."""
    low = name.lower()
    bonus = len(name)
    for needle in (
        "kød",
        "okse",
        "svin",
        "kylling",
        "laks",
        "torsk",
        "reje",
        "bacon",
        "and",
        "lam",
        "hytteost",
        "ost",
        "dej",
        "kartoffel",
        "pasta",
        "ris",
        "bønne",
        "linser",
    ):
        if needle in low:
            bonus += 40
    for needle in (
        "persille",
        "purløg",
        "citron",
        "salat",
        "bolle",
        "dressing",
        "mayonnaise",
        "ketchup",
        "flormelis",
        "chili",
        "timian",
        "rosmarin",
    ):
        if needle in low:
            bonus -= 25
    return bonus


def pick_ingredients(ingredients: list[str], slug: str, n: int = 2) -> list[str]:
    cleaned = []
    for ing in ingredients:
        name = strip_quantity(ing)
        if not name:
            continue
        if name not in cleaned:
            cleaned.append(name)
    if not cleaned:
        return []
    ranked = sorted(cleaned, key=ingredient_weight, reverse=True)
    # Stable tie-break via slug so similar lists still diverge
    if len(ranked) > n:
        rotate = hindex(slug, min(3, len(ranked) - n + 1), "ing-rot")
        head = ranked[: n + rotate]
        ranked = head[-n:] if rotate else ranked[:n]
        return ranked
    return ranked[:n]


def technique_hook(steps: list[str], slug: str) -> str:
    if not steps:
        return "Følg trinnene i rækkefølge — rækkefølgen er smagen."
    # Prefer a middle step (often the real technique), not plating
    idx = hindex(slug, len(steps), "step")
    if len(steps) >= 3 and idx == len(steps) - 1:
        idx = len(steps) // 2
    step = re.sub(r"\s+", " ", steps[idx]).strip()
    # First sentence-ish clause; avoid tiny fragments
    clause = re.split(r"[.!]", step)[0].strip()
    clause = re.sub(r"^[—–-]\s*", "", clause)
    if len(clause) < 18 and len(step) > len(clause):
        clause = step[:110].rsplit(" ", 1)[0]
    if len(clause) > 100:
        clause = clause[:97].rsplit(" ", 1)[0] + "…"
    low = clause[0].lower() + clause[1:] if clause else clause
    starters = [
        f"Det afgørende trin: {low}.",
        f"Hold fokus her: {low}.",
        f"Teknikken er konkret — {low}.",
        f"Gætteri væk: {low}.",
        f"Det der gør forskellen: {low}.",
    ]
    return hpick(slug, starters, "tech")


def occasion_line(tags: list[str], slug: str) -> str | None:
    hits = []
    for t in tags:
        key = t.strip()
        if key in OCCASION_TAGS:
            hits.append(OCCASION_TAGS[key])
        else:
            low = key.lower()
            if low in OCCASION_TAGS:
                hits.append(OCCASION_TAGS[low])
    if not hits:
        return None
    return hpick(slug, hits, "occ")


def faq_hook(faq: list[tuple[str, str]], slug: str) -> str | None:
    if not faq:
        return None

    def usable(qa: tuple[str, str]) -> bool:
        a = re.sub(r"\s+", " ", qa[1]).strip()
        if len(a) < 28 or len(a) > 180:
            return False
        # Fragment answers that need the question UI context
        if re.match(
            r"^(gerne|ellers|brug|se |kun |helst |evt\.?|ikke nødvendigvis)\b",
            a,
            re.I,
        ):
            return False
        return True

    candidates = [qa for qa in faq if usable(qa)]
    if not candidates:
        return None
    ranked = sorted(candidates, key=lambda qa: len(qa[1]))
    q, a = ranked[hindex(slug, min(3, len(ranked)), "faq")]
    a_short = re.sub(r"\s+", " ", a).strip()
    if len(a_short) > 100:
        a_short = a_short[:97].rsplit(" ", 1)[0].rstrip(".,;") + "."
    q_short = q if len(q) <= 60 else q[:57].rsplit(" ", 1)[0] + "…"
    starts_yn = bool(re.match(r"^(ja|nej)\b", a_short, re.I))
    if starts_yn:
        patterns = [
            f"Folk spørger tit «{q_short}» — {a_short[0].lower() + a_short[1:]}",
            f"Kort om «{q_short}»: {a_short}",
        ]
    else:
        patterns = [
            f"Folk spørger tit «{q_short}» — {a_short[0].lower() + a_short[1:]}",
            f"Kort om «{q_short}»: {a_short}",
            f"Værd at huske: {a_short}",
        ]
    return hpick(slug, patterns, "faqline")


def time_line(total: str, servings: str, slug: str) -> str | None:
    bits = []
    # PT25M / PT1H10M — skip absurd marinade+cook totals (>6h) for prose
    if total.startswith("PT"):
        hours = re.search(r"(\d+)H", total)
        mins = re.search(r"(\d+)M", total)
        h = int(hours.group(1)) if hours else 0
        m = int(mins.group(1)) if mins else 0
        total_m = h * 60 + m
        if 0 < total_m <= 360:
            if h and m:
                bits.append(f"ca. {h} t {m} min")
            elif h:
                bits.append(f"ca. {h} time" if h == 1 else f"ca. {h} timer")
            elif m:
                bits.append(f"ca. {m} minutter")
        elif total_m > 360:
            bits.append("tid til salt, hvile eller lang varme — ikke en lynret")
    try:
        s = int(servings)
        if s == 1:
            bits.append("én portion")
        elif s > 1:
            bits.append(f"{s} portioner")
    except ValueError:
        pass
    if not bits:
        return None
    joined = " · ".join(bits)
    options = [
        f"Tidsramme: {joined}.",
        f"Regn med {joined}.",
        f"Det lander på {joined}.",
        f"Planlæg efter {joined}.",
    ]
    return hpick(slug, options, "time")


def cta_line(category: str, slug: str, dish: str) -> str:
    cat_label = CATEGORY_CTA.get(category, f"flere {category}-opskrifter")
    cat_link = f"[{cat_label}](/opskrifter/{category})"
    grej = "[grej-guiderne](/grej)"
    fejl = "[fejlfinding](/fejlfinding)"
    short = dish if len(dish) <= 42 else dish[:40].rsplit(" ", 1)[0]
    options = [
        f"Klar på mere i samme spor? {cat_link}.",
        f"Browse {cat_link}, når {short.lower()} skal have selskab på ugesedlen.",
        f"Næste skridt: {cat_link} — eller {grej}, hvis grejet er flaskehalsen.",
        f"Flere i samme kategori: {cat_link}.",
        f"Når teknikken driller, er {fejl} hurtigere end gætteri. Ellers: {cat_link}.",
        f"Gem den her, og kig videre blandt {cat_link}.",
        f"Vil du opgradere sættet omkring retten, så start i {grej}. Ellers er der mere under {cat_link}.",
        f"Samme metode, ny ret: {cat_link}.",
    ]
    return hpick(slug, options, "cta")


def opening_line(
    dish: str,
    category: str,
    ingredients: list[str],
    slug: str,
    occasion: str | None,
) -> str:
    cat = CATEGORY_NAMES.get(category, category)
    ing_phrase = ""
    if len(ingredients) >= 2:
        ing_phrase = f"{ingredients[0]} og {ingredients[1]}"
    elif ingredients:
        ing_phrase = ingredients[0]

    options: list[str] = []
    if occasion and ing_phrase:
        options.extend(
            [
                f"{dish} er {occasion} — med {ing_phrase} i centrum og {cat} som metode.",
                f"{dish} hører til {occasion}. Smagen bæres af {ing_phrase}.",
                f"{occasion.capitalize()} med {dish}: {ing_phrase}, styret varme i {cat}.",
            ]
        )
    elif occasion:
        options.extend(
            [
                f"{dish} er {occasion}, lavet i {cat}.",
                f"{dish} passer til {occasion} — {cat} gør jobbet uden ekstra cirkus.",
            ]
        )
    if ing_phrase:
        options.extend(
            [
                f"{dish} handler om {ing_phrase} — tilberedt i {cat} uden unødvendige omveje.",
                f"{dish} bygger på {ing_phrase}. {cat.capitalize()} klarer varmen; du klarer timing.",
                f"{dish}: {ing_phrase}, tydelig teknik, og en finish du kan smage.",
                f"Det der skal fylde i {dish}, er {ing_phrase} — {cat} er bare motoren.",
                f"{dish} starter med {ing_phrase}. Resten er varme, timing og ro i {cat}.",
                f"Drop støjen: {dish} er {ing_phrase} gennem {cat}, punktum.",
            ]
        )

    # Generiske fallbacks — kun hvis vi mangler konkrete facts
    if not options:
        options = [
            f"{dish} er lavet til at smage af noget — ikke af ti toppings i vejen.",
            f"{dish} er kort formel: få greb, høj præcision, {cat} som motor.",
            f"Når {dish} rammer bordet, skal folk huske smagen — ikke en lang undskyldning.",
            f"{dish} er ikke «lidt af det hele». Det er én ret, lavet rigtigt i {cat}.",
        ]
    return hpick(slug, options, "open")


def middle_line(
    slug: str,
    tech: str,
    tip: str,
    faq: str | None,
    difficulty: str,
    time: str | None,
) -> str:
    pool = [tech]
    if tip:
        tip_short = tip if len(tip) <= 140 else tip[:137].rsplit(" ", 1)[0] + "…"
        pool.append(f"Ekstra: {tip_short[0].lower() + tip_short[1:] if tip_short else tip_short}")
    if faq:
        pool.append(faq)
    if difficulty in DIFF_LINE:
        pool.append(DIFF_LINE[difficulty])
    if time:
        pool.append(time)

    # pick two distinct lines when possible
    if len(pool) == 1:
        return pool[0]
    i1 = hindex(slug, len(pool), "mid1")
    i2 = hindex(slug, len(pool), "mid2")
    if i2 == i1:
        i2 = (i1 + 1) % len(pool)
    # Sometimes one sentence, sometimes two glued
    if hindex(slug, 2, "midjoin") == 0:
        return pool[i1]
    return f"{pool[i1]} {pool[i2]}"


def generate_outro(meta: dict) -> str:
    slug = meta["slug"]
    dish = short_dish(meta["title"], meta["category"])
    ingredients = pick_ingredients(meta["ingredients"], slug, 2)
    tech = technique_hook(meta["steps"], slug)
    tip = meta.get("tip") or ""
    faq = faq_hook(meta["faq"], slug)
    occasion = occasion_line(meta["tags"], slug)
    time = time_line(meta.get("totalTime", ""), meta.get("servings", ""), slug)

    open_ = opening_line(dish, meta["category"], ingredients, slug, occasion)
    mid = middle_line(slug, tech, tip, faq, meta.get("difficulty", ""), time)
    cta = cta_line(meta["category"], slug, dish)

    # Structure variants: 2 paragraphs always (SEO length + scannability)
    variant = hindex(slug, 4, "struct")
    if variant == 0:
        p1 = f"{open_} {mid}"
        p2 = cta
    elif variant == 1:
        p1 = open_
        p2 = f"{mid} {cta}"
    elif variant == 2:
        p1 = f"{open_} {time or mid}"
        p2 = f"{tech if time else mid} {cta}" if time else cta
        if time:
            # avoid duplicating mid awkwardly
            p2 = f"{tech} {cta}"
    else:
        p1 = f"{open_} {tech}"
        extra = faq or (f"Ekstra: {tip[0].lower() + tip[1:]}" if tip else time or DIFF_LINE.get(meta.get("difficulty", ""), ""))
        p2 = f"{extra} {cta}".strip() if extra else cta

    # Normalize whitespace
    def norm(p: str) -> str:
        p = re.sub(r"\s+", " ", p).strip()
        p = re.sub(r"\s+([.,!?])", r"\1", p)
        # Fix double periods
        p = re.sub(r"\.\.+", ".", p)
        return p

    p1, p2 = norm(p1), norm(p2)
    # Ensure dish name appears (SEO + uniqueness)
    if dish.lower() not in p1.lower() and dish.lower() not in p2.lower():
        p1 = f"{dish}. {p1}"

    return f"{p1}\n\n{p2}"


def load_recipe(path: Path) -> dict | None:
    raw = path.read_text(encoding="utf-8")
    parsed = parse_frontmatter(raw)
    if not parsed:
        return None
    _, fm, body = parsed
    category = get_field(fm, "category") or path.parent.name
    return {
        "path": path,
        "raw": raw,
        "fm": fm,
        "body": body,
        "title": get_field(fm, "title"),
        "slug": get_field(fm, "slug") or path.stem,
        "category": category,
        "description": get_field(fm, "description"),
        "difficulty": get_field(fm, "difficulty"),
        "totalTime": get_field(fm, "totalTime"),
        "servings": get_field(fm, "servings"),
        "tags": parse_list_block(fm, "tags"),
        "ingredients": parse_list_block(fm, "ingredients"),
        "steps": parse_list_block(fm, "steps"),
        "faq": parse_faq(fm),
        "tip": extract_tip(body),
        "has_outro": has_outro(fm),
    }


def write_outro(meta: dict, outro: str, force: bool) -> bool:
    fm = meta["fm"]
    if has_outro(fm):
        if not force:
            return False
        fm = remove_outro(fm)

    fm_body = fm.strip("\n") + "\n" + yaml_escape_literal(outro)
    body = meta["body"]
    if not body.startswith("\n"):
        body = "\n" + body
    new_raw = f"---\n{fm_body}---{body}"
    meta["path"].write_text(new_raw, encoding="utf-8")
    return True


def trigrams(text: str) -> set[str]:
    t = re.sub(r"\s+", " ", text.lower())
    t = re.sub(r"[^a-zæøå0-9 ]", "", t)
    if len(t) < 3:
        return {t}
    return {t[i : i + 3] for i in range(len(t) - 2)}


def jaccard(a: set[str], b: set[str]) -> float:
    if not a or not b:
        return 0.0
    inter = len(a & b)
    union = len(a | b)
    return inter / union if union else 0.0


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--force", action="store_true", help="Overskriv eksisterende outro")
    parser.add_argument("--category", type=str, default="")
    parser.add_argument("--limit", type=int, default=0)
    parser.add_argument("--slug", type=str, default="")
    parser.add_argument(
        "--dedupe-threshold",
        type=float,
        default=0.72,
        help="Max Jaccard-trigram-lighed mellem outros (advarsel)",
    )
    args = parser.parse_args()

    paths = sorted(RECIPES_DIR.rglob("*.mdx"))
    if args.category:
        paths = [p for p in paths if p.parent.name == args.category]
    if args.slug:
        paths = [p for p in paths if p.stem == args.slug]

    written = 0
    skipped = 0
    samples: list[tuple[str, str]] = []
    all_outros: list[tuple[str, str]] = []

    for path in paths:
        meta = load_recipe(path)
        if not meta or not meta["title"]:
            print(f"SKIP (parse): {path}", file=sys.stderr)
            skipped += 1
            continue
        if meta["has_outro"] and not args.force:
            skipped += 1
            continue

        outro = generate_outro(meta)
        all_outros.append((f"{meta['category']}/{meta['slug']}", outro))

        if args.dry_run:
            if len(samples) < 8:
                samples.append((f"{meta['category']}/{meta['slug']}", outro))
            written += 1
        else:
            if write_outro(meta, outro, force=args.force):
                written += 1
            else:
                skipped += 1

        if args.limit and written >= args.limit:
            break

    # Uniqueness report
    near = []
    sets = [(k, trigrams(v)) for k, v in all_outros]
    # Sample pairwise within same category prefix to keep O(n^2) sane-ish;
    # full compare if <= 400, else compare each to 30 hash-neighbors.
    if len(sets) <= 400:
        for i in range(len(sets)):
            for j in range(i + 1, len(sets)):
                score = jaccard(sets[i][1], sets[j][1])
                if score >= args.dedupe_threshold:
                    near.append((score, sets[i][0], sets[j][0]))
    else:
        for i, (k, s) in enumerate(sets):
            for j in range(i + 1, min(i + 40, len(sets))):
                score = jaccard(s, sets[j][1])
                if score >= args.dedupe_threshold:
                    near.append((score, k, sets[j][0]))

    near.sort(reverse=True)

    print(f"generated={written} skipped={skipped} total_candidates={len(paths)}")
    print(f"near_duplicates(>={args.dedupe_threshold})={len(near)}")
    for score, a, b in near[:15]:
        print(f"  {score:.2f}  {a}  ≈  {b}")

    if args.dry_run:
        print("\n--- samples ---")
        for key, text in samples:
            print(f"\n## {key}\n{text}")

    # Exact duplicate check
    counts = Counter(t for _, t in all_outros)
    exact = [(c, t[:80]) for t, c in counts.items() if c > 1]
    print(f"exact_duplicate_texts={len(exact)}")
    for c, preview in exact[:10]:
        print(f"  x{c}: {preview}…")

    return 1 if exact else 0


if __name__ == "__main__":
    raise SystemExit(main())
