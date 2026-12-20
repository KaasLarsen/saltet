#!/usr/bin/env python3
"""Skriv alle 100 manglende opskrifter, med datoer på skift mellem grej."""

from __future__ import annotations

import importlib.util
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))

from recipe_batch_lib import CAT_ORDER, assign_dates, write_category

MODULES = [
    "write-gaps-dehydrator",
    "write-gaps-baalmad",
    "write-gaps-roeg",
    "write-gaps-trykkoger",
    "write-gaps-fermentering",
    "write-gaps-palaeg",
    "write-gaps-sous-vide",
    "write-gaps-plancha",
    "write-gaps-pizzaovn",
    "write-gaps-grill",
    "write-gaps-stobejern",
    "write-gaps-airfryer",
]


def load(name: str):
    path = ROOT / f"{name}.py"
    spec = importlib.util.spec_from_file_location(name.replace("-", "_"), path)
    if spec is None or spec.loader is None:
        raise SystemExit(f"kan ikke loade {path}")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def main() -> None:
    recipes = []
    for name in MODULES:
        recipes.extend(load(name).RECIPES)
    assert len(recipes) == 100, len(recipes)
    slugs = [r["slug"] for r in recipes]
    assert len(slugs) == len(set(slugs)), "duplicate slugs"
    assign_dates(recipes)
    written = []
    for cat in CAT_ORDER:
        written.extend(write_category(cat, recipes))
    assert len(written) == 100, len(written)
    print(f"done: {len(written)} recipes")


if __name__ == "__main__":
    main()
