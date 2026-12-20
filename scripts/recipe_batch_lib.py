#!/usr/bin/env python3
"""Fælles MDX-writer til grej-batches. Kør via scripts/write-gaps-*.py."""

from __future__ import annotations

from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "content/recipes"
PUBLIC = Path(__file__).resolve().parent.parent / "public/recipes"

# Tynde hylder først. De fire første har 9 opskrifter, resten 8.
CAT_ORDER = [
    "dehydrator",
    "baalmad",
    "roeg",
    "trykkoger",
    "fermentering",
    "palaeg",
    "sous-vide",
    "plancha",
    "pizzaovn",
    "grill",
    "stobejern",
    "airfryer",
]

GREJ = {
    "dehydrator": (
        "vaelg-dehydrator",
        "Dehydrator",
        "Tid og temperatur er hele retten. Se hvilken dehydrator der holder kurset.",
    ),
    "baalmad": (
        "baalgrej-til-baghaven",
        "Bålgrej",
        "Spid, rist eller trefod — uden grej står du og vender med en gaffel.",
    ),
    "roeg": (
        "vaelg-koldroegning",
        "Røg",
        "Kold røg og varm røg er to forskellige redskaber. Vælg før du salter.",
    ),
    "trykkoger": (
        "vaelg-trykkoger",
        "Trykkoger",
        "Trykket gør arbejdet. Gryden skal kunne holde det, uden at du gætter.",
    ),
    "fermentering": (
        "vaelg-fermentering",
        "Fermentering",
        "Saltprocent og et rent glas. Resten er tid.",
    ),
    "palaeg": (
        "vaelg-palaegsmaskine",
        "Pålæg",
        "Tynde skiver kræver et blad, der er skarpt hele vejen.",
    ),
    "sous-vide": (
        "vaelg-sous-vide",
        "Sous vide",
        "Badet skal holde temperaturen. Staven er ikke pynt.",
    ),
    "plancha": (
        "vaelg-plancha",
        "Plancha",
        "Stålpladen skal være hed, før maden rammer den.",
    ),
    "pizzaovn": (
        "vaelg-pizzaovn",
        "Pizzaovn",
        "Sten eller stål, og en ovn der kan holde varmen når lågen går.",
    ),
    "grill": (
        "vaelg-kulgrill",
        "Grill",
        "Gløder, ikke flammer. Kulgrillen er redskabet til de her tider.",
    ),
    "stobejern": (
        "vaelg-stoebjernspande",
        "Støbejern",
        "En tung pande holder varmen. Det er hele pointen.",
    ),
    "airfryer": (
        "vaelg-airfryer",
        "Airfryer",
        "Kurven skal have luft. Overfyld, og du damper i stedet for at stege.",
    ),
}

START = date(2026, 12, 20)


def yaml_str(s: str) -> str:
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"'


def yaml_list(items: list[str]) -> str:
    return "\n".join(f"  - {yaml_str(x)}" for x in items)


def yaml_faq(items: list[dict]) -> str:
    return "\n".join(
        f"  - question: {yaml_str(f['question'])}\n    answer: {yaml_str(f['answer'])}"
        for f in items
    )


def assign_dates(recipes: list[dict]) -> None:
    """Én opskrift per grej per dag, tynde hylder får dagen efter de otte."""
    buckets: dict[str, list[dict]] = {c: [] for c in CAT_ORDER}
    for r in recipes:
        buckets[r["category"]].append(r)
    day_index = 0
    while any(buckets[c] for c in CAT_ORDER):
        published = (START + timedelta(days=day_index)).isoformat()
        for cat in CAT_ORDER:
            if buckets[cat]:
                buckets[cat].pop(0)["publishedAt"] = published
        day_index += 1


def to_mdx(d: dict) -> str:
    grej_slug, grej_label, grej_text = GREJ[d["category"]]
    if d.get("relatedGrej"):
        grej_slug = d["relatedGrej"][0]
    grej_block = "relatedGrej:\n" + yaml_list(d["relatedGrej"]) + "\n"
    outro = d["outro"].strip().replace("\n", "\n  ")
    promo = d.get("grej_text", grej_text)
    return f"""---
title: {yaml_str(d["title"])}
slug: {d["slug"]}
category: {d["category"]}
description: {yaml_str(d["description"])}
prepTime: "{d["prepTime"]}"
cookTime: "{d["cookTime"]}"
totalTime: "{d["totalTime"]}"
servings: {d["servings"]}
difficulty: {d["difficulty"]}
tags:
{yaml_list(d["tags"])}
{grej_block}image: /recipes/{d["category"]}/{d["slug"]}.jpg
imageAlt: {yaml_str(d["imageAlt"])}
publishedAt: {d["publishedAt"]}
ingredients:
{yaml_list(d["ingredients"])}
steps:
{yaml_list(d["steps"])}
faq:
{yaml_faq(d["faq"])}
outro: |
  {outro}
---

{d["body"].strip()}

<Tip>
{d["tip"].strip()}
</Tip>

<GrejPromo href="/grej/{grej_slug}" label="{grej_label}">
{promo}
</GrejPromo>
"""


def validate(d: dict) -> None:
    slug = d["slug"]
    assert d["category"] in GREJ, slug
    assert len(d["description"]) <= 160, f"{slug} description {len(d['description'])}"
    assert len(d["faq"]) >= 4, slug
    assert len(d["ingredients"]) >= 4, slug
    assert len(d["steps"]) >= 4, slug
    assert d.get("tip"), slug
    assert d.get("outro") and "](" in d["outro"], slug
    assert d.get("relatedGrej"), slug
    assert " " not in slug and slug == slug.lower(), slug


def ensure_dates(recipes: list[dict]) -> None:
    """Fallback hvis et enkelt grej køres alene. Samlet kørsel sætter datoer først."""
    for i, d in enumerate(recipes):
        if not d.get("publishedAt"):
            d["publishedAt"] = (START + timedelta(days=i)).isoformat()


def write_category(cat: str, recipes: list[dict]) -> list[str]:
    written = []
    out = ROOT / cat
    out.mkdir(parents=True, exist_ok=True)
    (PUBLIC / cat).mkdir(parents=True, exist_ok=True)
    mine = [d for d in recipes if d["category"] == cat]
    ensure_dates(mine)
    for d in mine:
        validate(d)
        path = out / f"{d['slug']}.mdx"
        if path.exists():
            raise SystemExit(f"slug collision: {path}")
        path.write_text(to_mdx(d), encoding="utf-8")
        written.append(d["slug"])
        print("wrote", f"{cat}/{path.name}")
    return written
