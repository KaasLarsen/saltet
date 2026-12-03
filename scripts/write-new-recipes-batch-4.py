#!/usr/bin/env python3
"""Batch 4 — rucola, purløg, ærter + sandwich/pizza/pålæg (dec 2026)."""
from __future__ import annotations

import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "content/recipes"
PUBLIC = Path(__file__).resolve().parent.parent / "public/recipes"
PUBLISHED = "2026-12-03"

# Temporary covers from visually close existing recipes; replaced with unique AI later.
IMG_MAP = {
    "kartoffelpizza-mozzarella-rucola": PUBLIC / "pizzaovn" / "hvid-pizza-parmaskinke-rucola-pizzaovn.jpg"
    if (PUBLIC / "pizzaovn" / "hvid-pizza-parmaskinke-rucola-pizzaovn.jpg").exists()
    else PUBLIC / "pizzaovn" / "kartoffelpizza-pizzaovn.jpg",
    "frittata-rucola-kartoffel-gedeost": PUBLIC / "pande" / "frittata.jpg"
    if (PUBLIC / "pande" / "frittata.jpg").exists()
    else PUBLIC / "pande" / "groentsagsfrittata-pande.jpg",
    "rugbroedssandwich-parma-rucola": PUBLIC / "palaeg" / "flaeskesteg-smorrebroed.jpg"
    if (PUBLIC / "palaeg" / "flaeskesteg-smorrebroed.jpg").exists()
    else PUBLIC / "pizzaovn" / "hvid-pizza-parmaskinke-rucola-pizzaovn.jpg",
    "grillet-sandwich-cheddar-aeble-rucola": PUBLIC
    / "plancha"
    / "ultimate-grilled-cheese-bacon-plancha.jpg"
    if (PUBLIC / "plancha" / "ultimate-grilled-cheese-bacon-plancha.jpg").exists()
    else PUBLIC / "airfryer" / "gourmet-croque-monsieur.jpg",
    "aeggesalat-purloeg-skyr": PUBLIC / "palaeg" / "aeggesalat.jpg"
    if (PUBLIC / "palaeg" / "aeggesalat.jpg").exists()
    else PUBLIC / "pande" / "klassisk-aeggesalat.jpg",
    "kartoffelsalat-purloeg-radiser": PUBLIC / "grill" / "kartoffelsalat-radiser.jpg"
    if (PUBLIC / "grill" / "kartoffelsalat-radiser.jpg").exists()
    else PUBLIC / "palaeg" / "kartoffelsalat.jpg",
    "smoerrebroed-aeggestand-purloeg": PUBLIC / "pande" / "aeggekage-bacon-purloeg.jpg"
    if (PUBLIC / "pande" / "aeggekage-bacon-purloeg.jpg").exists()
    else PUBLIC / "palaeg" / "flaeskesteg-smorrebroed.jpg",
    "risotto-aerter-asparges": PUBLIC / "gryde" / "graeskar-risotto-parmesan.jpg"
    if (PUBLIC / "gryde" / "graeskar-risotto-parmesan.jpg").exists()
    else PUBLIC / "stobejern" / "svampe-risotto.jpg",
    "aertesuppe-spraed-bacon": PUBLIC / "gryde" / "aertepure-mynte.jpg"
    if (PUBLIC / "gryde" / "aertepure-mynte.jpg").exists()
    else PUBLIC / "gryde" / "cremet-graeskarsuppe-bacon.jpg",
    "pasta-aerter-bacon-floede": PUBLIC / "pande" / "cremet-pasta-kylling-soltoerrede-tomater.jpg"
    if (PUBLIC / "pande" / "cremet-pasta-kylling-soltoerrede-tomater.jpg").exists()
    else PUBLIC / "gryde" / "one-pot-ostesovs-pasta-bacon.jpg",
}


def yaml_str(s: str) -> str:
    return '"' + s.replace('\\', '\\\\').replace('"', '\\"') + '"'


def yaml_list(items: list[str], indent: int = 2) -> str:
    pad = " " * indent
    return "\n".join(f"{pad}- {yaml_str(i)}" for i in items)


def yaml_faq(faqs: list[dict[str, str]]) -> str:
    blocks = []
    for f in faqs:
        blocks.append(
            f"  - question: {yaml_str(f['q'])}\n    answer: {yaml_str(f['a'])}"
        )
    return "\n".join(blocks)


RECIPES: list[dict] = [
    {
        "title": "Kartoffelpizza med mozzarella og rucola",
        "slug": "kartoffelpizza-mozzarella-rucola",
        "category": "pizzaovn",
        "description": "Kartoffelpizza med mozzarella og rucola — tynde kartoffelskiver, boblende mozzarella og frisk rucola efter bagning. Hvid pizzaovnspizza uden rosmarin-show.",
        "prepTime": "PT25M",
        "cookTime": "PT3M",
        "totalTime": "PT30M",
        "servings": 4,
        "difficulty": "mellem",
        "tags": [
            "kartoffelpizza",
            "mozzarella",
            "rucola",
            "kartoffel",
            "hvid pizza",
            "pizza",
            "pizzaovn",
            "vegetar",
        ],
        "imageAlt": "Kartoffelpizza med smeltet mozzarella og frisk rucola",
        "featured": True,
        "ingredients": [
            "4 pizzaboller à 250 g",
            "4–5 faste kartofler, meget tyndt skåret (mandolin)",
            "250 g mozzarella (fjord mozzarella eller low-moisture), revet eller i skiver",
            "3 spsk olivenolie + ekstra til finish",
            "1 fed hvidløg, presset (valgfrit)",
            "Flagesalt og friskkværnet peber",
            "2 store håndfulde frisk rucola",
            "30 g parmesan, reven (valgfrit)",
            "Evt. 2 spsk creme fraiche under kartoflerne",
        ],
        "steps": [
            "Skær kartoflerne papirtynde. Skyl stivelse af, tør grundigt. Vend med olie, evt. hvidløg, salt og peber.",
            "Varm pizzaovnen til 400–430 °C.",
            "Stræk dejen. Smør et tyndt lag olie eller creme fraiche. Overlap kartoffelskiverne som tagsten. Fordel mozzarella jævnt.",
            "Bag 90–120 sekunder, til kanten er leopard-spættet, kartoflen mør og osten bobler.",
            "Læg rucola på med det samme — varmen blødgør den uden at koge den. Parmesan, flagesalt, peber og et stænk olie. Skær og server.",
        ],
        "faq": [
            {
                "q": "Forskel på kartoffelpizza med rosmarin?",
                "a": "Den rosmarin-fokuserede [kartoffelpizza](/opskrifter/pizzaovn/kartoffelpizza-pizzaovn) er olie, salt og urt. Her er mozzarella hero, og frisk rucola går på efter bagning.",
            },
            {
                "q": "Rucola før eller efter ovn?",
                "a": "Efter. I 400 °C bliver den bitter aske. Varmen fra pizzaen er nok.",
            },
            {
                "q": "Hvilken mozzarella?",
                "a": "Low-moisture eller godt afdryppet fior di latte. Våd kugle-mozzarella gør midten våd.",
            },
            {
                "q": "Skal kartoflerne forkoges?",
                "a": "Nej, hvis de er papirtynde. Tykkere skiver: blancher 1 minut, tør hårdt.",
            },
        ],
        "body": """Kartoffelpizza med mozzarella og rucola er hvid pizza med bid: tynde skiver, smeltet ost, peppery greens.

Ingen rosmarin-show. Osten er hero. Rucola går på til sidst.

Den skal spises, mens osten stadig trækker tråde.""",
        "tip": "Tør både kartofler og mozzarella. Vand er fjenden — det damper dejen i stedet for at svede den.",
        "outro": """Kartoffelpizza med mozzarella og rucola: tynde skiver, boblende ost, frisk rucola efter bagning.

Flere under [pizzaovn-opskrifter](/opskrifter/pizzaovn) — eller den rosmarin-rene [kartoffelpizza](/opskrifter/pizzaovn/kartoffelpizza-pizzaovn), hvis du vil have den uden ost-hero.""",
    },
    {
        "title": "Frittata med rucola, kartoffel og gedeost",
        "slug": "frittata-rucola-kartoffel-gedeost",
        "category": "pande",
        "description": "Frittata med rucola, kartoffel og gedeost — tyk æggekage på pande med farvede kartoffeltern, cremet gedeost og peppery rucola. Brunch.",
        "prepTime": "PT15M",
        "cookTime": "PT25M",
        "totalTime": "PT40M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "frittata",
            "rucola",
            "kartoffel",
            "gedeost",
            "æggekage",
            "pande",
            "brunch",
            "vegetar",
        ],
        "imageAlt": "Frittata med kartoffel, gedeost og frisk rucola på pande",
        "featured": True,
        "ingredients": [
            "8 æg",
            "1 dl mælk eller fløde",
            "400 g kogte kartofler (gerne kolde rester), i tern",
            "100 g gedeost (frisk eller mild), i klatter",
            "2 store håndfulde rucola + ekstra til servering",
            "1 lille løg eller 2 skalotteløg, finthakket",
            "2 spsk olivenolie eller smør",
            "Salt og peber",
            "Evt. 2 spsk reven parmesan",
        ],
        "steps": [
            "Svits løg i olie i en ovnfast pande (ca. 24–26 cm). Kartoffeltern i — steg 5–7 minutter, til de får farve.",
            "Vend halvdelen af rucolaen i, til den falder sammen. Fordel gedeostklatter over.",
            "Pisk æg med mælk, salt, peber og evt. parmesan. Hæld over panden. Rør forsigtigt én gang.",
            "Steg på middel-lav varme 6–8 minutter, til kanterne er sat. Sæt panden i ovn ved 180 °C i 10–12 minutter, til midten er fast.",
            "Hvile 5 minutter. Top med frisk rucola. Skær i pizza-stykker — varm eller lun.",
        ],
        "faq": [
            {
                "q": "Forskel på den generiske frittata?",
                "a": "[Frittata på pande](/opskrifter/pande/frittata) er åben grøntsagsversion. Her er kartoffel + gedeost + rucola det faste hold — mere jord, mere saltost.",
            },
            {
                "q": "Uden ovn?",
                "a": "Dæk med låg, og steg på lav varme, til midten er sat. Vend ikke — gedeosten skal smelte ovenpå.",
            },
            {
                "q": "Rå kartofler?",
                "a": "Kun hvis de er meget små tern og får 10+ minutter før æggene. Ellers bruger du kogte rester — hurtigere og mere jævnt.",
            },
            {
                "q": "Anden ost?",
                "a": "Feta eller ricotta salata. Gedeost giver den syrlige kant, der matcher rucola.",
            },
        ],
        "body": """Frittata med rucola, kartoffel og gedeost er brunch uden toast-cirkus: æg, restkartofler, saltost.

Kartoffeltern skal have farve. Gedeosten skal smelte i klatter. Rucola både i og på.

Den er lige så god kold dagen efter.""",
        "tip": "Brug en pande, der må i ovnen. Plastikhåndtag er en dårlig punchline midt i bagningen.",
        "outro": """Frittata med rucola, kartoffel og gedeost: farvede tern, smeltet ost, peppery finish.

Browse [pande-opskrifter](/opskrifter/pande) — eller den åbne [frittata](/opskrifter/pande/frittata), hvis fyldet skal være fri leg.""",
    },
    {
        "title": "Rugbrødssandwich med parmaskinke, mozzarella og rucola",
        "slug": "rugbroedssandwich-parma-rucola",
        "category": "palaeg",
        "description": "Rugbrødssandwich med parmaskinke, mozzarella og rucola — salt skinke, cremet ost og pebergrøn rucola mellem to skiver godt rugbrød. Frokost.",
        "prepTime": "PT10M",
        "cookTime": "PT0M",
        "totalTime": "PT10M",
        "servings": 2,
        "difficulty": "nem",
        "tags": [
            "rugbrødssandwich",
            "parmaskinke",
            "mozzarella",
            "rucola",
            "rugbrød",
            "sandwich",
            "pålæg",
            "frokost",
        ],
        "imageAlt": "Rugbrødssandwich med parmaskinke, mozzarella og rucola",
        "featured": True,
        "ingredients": [
            "4 skiver godt rugbrød",
            "6–8 skiver parmaskinke (ca. 80 g)",
            "125 g mozzarella, i skiver, godt afdryppet",
            "2 store håndfulde rucola",
            "1–2 spsk olivenolie eller smør til brødet",
            "Evt. 1 tsk dijonsennep eller pesto",
            "Friskkværnet peber",
            "Evt. tynde tomatskiver eller agurk",
        ],
        "steps": [
            "Smør rugbrødet tyndt med olie, smør eller sennep/pesto.",
            "Læg mozzarella på to skiver. Fordel parmaskinke i løse lag — ikke presset fladt.",
            "Top med rucola, peber og evt. tomat/agurk. Læg låg på. Pres let.",
            "Skær diagonalt. Spis med det samme, eller pak tæt til madpakke med rucola øverst, så den ikke bliver våd.",
        ],
        "faq": [
            {
                "q": "Varm sandwich?",
                "a": "Du kan grille den kort i panini-press eller pande — men rucola går i efter varmen, ellers bliver den bitter.",
            },
            {
                "q": "Hvilken mozzarella?",
                "a": "Afdryppet fior di latte eller low-moisture. Våd kugle gør rugbrødet til grød.",
            },
            {
                "q": "Parma eller serrano?",
                "a": "Begge virker. Parma er mildere og sødere — matcher mozzarella bedre.",
            },
            {
                "q": "Madpakke?",
                "a": "Ja. Pak rucola separat, eller læg den mellem ost og skinke, så brødet ikke suger saft.",
            },
        ],
        "body": """Rugbrødssandwich med parma, mozzarella og rucola er frokost uden ovn: salt skinke, mild ost, pebergrønt.

Smør brødet. Lag løst. Pres ikke livet ud af det.

Det er smørrebrød i sandwich-format — bare spiseligt med én hånd.""",
        "tip": "Salt parmaskinken er allerede salt — go easy på ekstra salt. Peber og olie er nok.",
        "outro": """Rugbrødssandwich med parmaskinke, mozzarella og rucola: tre lag, nul drama.

Mere frokost under [pålægs-opskrifter](/opskrifter/palaeg).""",
    },
    {
        "title": "Grillet sandwich med cheddar, æble og rucola",
        "slug": "grillet-sandwich-cheddar-aeble-rucola",
        "category": "pande",
        "description": "Grillet sandwich med cheddar, æble og rucola — sprød pande-toast med smeltet cheddar, syrlige æbleskiver og frisk rucola. Hurtig frokost.",
        "prepTime": "PT10M",
        "cookTime": "PT10M",
        "totalTime": "PT20M",
        "servings": 2,
        "difficulty": "nem",
        "tags": [
            "grillet sandwich",
            "cheddar",
            "æble",
            "rucola",
            "toast",
            "grilled cheese",
            "pande",
            "frokost",
        ],
        "imageAlt": "Grillet sandwich med cheddar, æbleskiver og rucola",
        "featured": True,
        "ingredients": [
            "4 skiver godt toastbrød eller surdejsbrød",
            "120 g cheddar, groft reven eller i skiver",
            "½ syrligt æble (Granny Smith eller Ingrid Marie), meget tyndt skåret",
            "1 stor håndfuld rucola",
            "30 g smør, blødt",
            "Evt. 1 tsk dijonsennep",
            "Friskkværnet peber",
        ],
        "steps": [
            "Smør ydersiden af alle brødskiver. Inderside: tyndt sennepsstrøg, hvis du bruger det.",
            "Læg cheddar på to skiver. Fordel æbleskiver. Peber. Låg på.",
            "Steg på middel-lav varme i tør pande 3–4 minutter per side med let vægt (anden pande eller låg), til brødet er dybt gyldent og osten smeltet.",
            "Åbn kort. Læg rucola i. Luk. Skær og server med det samme — æblet skal stadig have bid.",
        ],
        "faq": [
            {
                "q": "Hvorfor æble i grilled cheese?",
                "a": "Syrlig sødme skærer igennem fed cheddar. Uden æble er det bare ostetoast — fint, men fladt.",
            },
            {
                "q": "Rucola i panden?",
                "a": "Nej. Ind til sidst. Ellers bliver den våd og bitter.",
            },
            {
                "q": "Anden ost?",
                "a": "Vesterhavsost eller Gruyère. Undgå mozzarella alene — den mangler bid til æblet.",
            },
            {
                "q": "Airfryer?",
                "a": "Ja: 180 °C 6–8 minutter, vend midtvejs. Rucola efter. Se også [gourmet croque](/opskrifter/airfryer/gourmet-croque-monsieur).",
            },
        ],
        "body": """Grillet sandwich med cheddar, æble og rucola er pande-toast med kant: fed ost, syrligt æble, pebergrønt.

Lav varme. Tålmodighed. Rucola til sidst.

Den skal knase udenpå og trække tråde indeni.""",
        "tip": "Reven cheddar smelter mere jævnt end tykke skiver. Press let — ikke smash-burger-stilen.",
        "outro": """Grillet sandwich med cheddar, æble og rucola: smør, middel-lav varme, frisk finish.

Flere hurtige under [pande-opskrifter](/opskrifter/pande).""",
    },
    {
        "title": "Æggesalat med purløg, skyr og sennep",
        "slug": "aeggesalat-purloeg-skyr",
        "category": "palaeg",
        "description": "Æggesalat med purløg, skyr og sennep — lettere æggesalat uden mayo-tæppe. Skyr, dijon og masser af frisk purløg som hero til smørrebrød.",
        "prepTime": "PT15M",
        "cookTime": "PT12M",
        "totalTime": "PT40M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "æggesalat",
            "purløg",
            "skyr",
            "sennep",
            "æg",
            "pålæg",
            "smørrebrød",
            "frokost",
        ],
        "imageAlt": "Æggesalat med skyr, sennep og finthakket purløg",
        "featured": True,
        "ingredients": [
            "8 æg",
            "1½ dl skyr (naturel, gerne 0,2–2 %)",
            "2 spsk mayonnaise (binder — ikke hero)",
            "2 tsk dijonsennep",
            "1 tsk citronsaft",
            "1 stort bundt purløg, finthakket",
            "Salt og friskkværnet peber",
            "Evt. ½ skalotteløg, finthakket",
        ],
        "steps": [
            "Kog æggene 9–10 minutter. Køl i iskoldt vand. Skræl, og hak groft — synlige stykker, ikke mos.",
            "Rør skyr, mayonnaise, sennep, citron, salt og peber til en cremet dressing.",
            "Vend æg, det meste af purløget og evt. skalotteløg i. Smag til — den skal være syrlig og peberfyldt.",
            "Køl mindst 20 minutter. Drys resten af purløget over. Server på rugbrød eller som side til sild.",
        ],
        "faq": [
            {
                "q": "Forskel på klassisk æggesalat?",
                "a": "[Cremet æggesalat](/opskrifter/palaeg/aeggesalat) og [klassisk æggesalat](/opskrifter/pande/klassisk-aeggesalat) er mayo/karry-spor. Her er skyr + purløg hero — lettere, grønnere, mere sennep.",
            },
            {
                "q": "Kun skyr — ingen mayo?",
                "a": "Ja, men salaten bliver tørrere. En skefuld mayo eller creme fraiche binder bedre til rugbrødet.",
            },
            {
                "q": "Kan den laves dagen før?",
                "a": "Ja. Gem lidt purløg til servering, så farven ikke falder.",
            },
            {
                "q": "Hårdkogte æg i airfryer?",
                "a": "[Hårdkogt æg i airfryer](/opskrifter/airfryer/haardkogt-aeg) virker. Afkøl grundigt før hakning.",
            },
        ],
        "body": """Æggesalat med purløg, skyr og sennep er den lette søster: mindre mayo, mere syre, grøn top.

Hak groft. Smag peber. Køl.

Purløg er ikke pynt — det er halve opskriften.""",
        "tip": "Vælg en tyk skyr. Tynd drikke-skyr gør salaten vandig på rugbrødet.",
        "outro": """Æggesalat med purløg, skyr og sennep: syre, peber, grøn finish — uden mayo-tæppe.

Mere pålæg under [pålægs-opskrifter](/opskrifter/palaeg).""",
    },
    {
        "title": "Kartoffelsalat med purløg, radiser og creme fraiche",
        "slug": "kartoffelsalat-purloeg-radiser",
        "category": "palaeg",
        "description": "Kartoffelsalat med purløg, radiser og creme fraiche — frokostsalat hvor purløg er hero, radiser giver knas, og creme fraiche binder det hele.",
        "prepTime": "PT20M",
        "cookTime": "PT20M",
        "totalTime": "PT50M",
        "servings": 6,
        "difficulty": "nem",
        "tags": [
            "kartoffelsalat",
            "purløg",
            "radiser",
            "creme fraiche",
            "kartofler",
            "pålæg",
            "tilbehør",
            "frokost",
        ],
        "imageAlt": "Kartoffelsalat med purløg, radiser og creme fraiche i skål",
        "featured": True,
        "ingredients": [
            "1 kg fastkogende kartofler",
            "1 stort bundt purløg, finthakket (ca. 1 dl pakket)",
            "1 bundt radiser, i tynde skiver eller grove hak",
            "2½ dl creme fraiche 18 %",
            "1 spsk dijonsennep",
            "1 spsk æblecidereddike eller citronsaft",
            "1 tsk sukker",
            "Salt og peber",
            "Evt. ½ rødløg, finthakket",
        ],
        "steps": [
            "Kog kartoflerne i letsaltet vand, til de er møre. Køl 10 minutter. Skræl efter smag. Skær i grove tern eller skiver.",
            "Rør creme fraiche, sennep, eddike, sukker, salt og peber. Smag — dressingen skal være skarp, for kartoflen er mild.",
            "Vend stadig lune kartofler i dressingen. Rør det meste af purløget, radiserne og evt. rødløg i.",
            "Køl mindst 20 minutter. Smag til. Drys resten af purløget over før servering — det er hero-drysset.",
        ],
        "faq": [
            {
                "q": "Forskel på grill-kartoffelsalat med radiser?",
                "a": "[Grovhakket kartoffelsalat med radiser](/opskrifter/grill/kartoffelsalat-radiser) er grilltilbehør. Her er purløg hero i pålægssporet — mere urt, samme knas.",
            },
            {
                "q": "Mayonnaise i stedet?",
                "a": "[Hjemmelavet kartoffelsalat](/opskrifter/palaeg/kartoffelsalat) kører mayo-spor. Her er det creme fraiche + purløg.",
            },
            {
                "q": "Blød salat?",
                "a": "For kogte eller for fint hakkede kartofler. Fastkogende sorter, grove stykker.",
            },
            {
                "q": "Dagen før?",
                "a": "Ja. Gem en håndfuld purløg og radiser til servering, så knas og farve overlever.",
            },
        ],
        "body": """Kartoffelsalat med purløg, radiser og creme fraiche er frokostens grønne side: urt først, knas bagefter.

Lune kartofler. Skarp dressing. Purløg i lag.

Den skal smage sommer — også i december.""",
        "tip": "Klip purløget med saks lige før brug. Forhakket dagen før bliver det kedeligt og vådt.",
        "outro": """Kartoffelsalat med purløg, radiser og creme fraiche: urt som hero, radiser som knas.

Flere under [pålægs-opskrifter](/opskrifter/palaeg) — eller [grill-versionen med radiser](/opskrifter/grill/kartoffelsalat-radiser).""",
    },
    {
        "title": "Smørrebrød med æggestand og purløg",
        "slug": "smoerrebroed-aeggestand-purloeg",
        "category": "palaeg",
        "description": "Smørrebrød med æggestand og purløg — blød, bagt æggecreme i vandbad på smørret rugbrød med masser af frisk purløg. Klassisk frokost.",
        "prepTime": "PT15M",
        "cookTime": "PT25M",
        "totalTime": "PT45M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "smørrebrød",
            "æggestand",
            "purløg",
            "æg",
            "rugbrød",
            "pålæg",
            "frokost",
            "dansk-klassiker",
        ],
        "imageAlt": "Smørrebrød med skive æggestand og purløg på rugbrød",
        "featured": True,
        "ingredients": [
            "6 æg",
            "2 dl sødmælk eller fløde 9–13 %",
            "½ tsk salt",
            "Friskkværnet peber",
            "1 bundt purløg, finthakket",
            "4 skiver rugbrød",
            "Smør til brødet",
            "Evt. 2 spsk reven ost i æggestanden",
            "Evt. rejer, laks eller tomat til pynt",
        ],
        "steps": [
            "Forvarm ovnen til 160 °C. Smør en lille form (ca. 1 liter) eller 4 ramekins.",
            "Pisk æg, mælk, salt, peber og halvdelen af purløget. Hæld i formen.",
            "Bag i vandbad 20–25 minutter, til midten netop er sat — den skal bæve let, ikke være tør omelet.",
            "Køl 10 minutter. Skær i skiver (eller tip ramekins ud).",
            "Smør rugbrød. Læg æggestand på. Drys generøst med resten af purløget. Peber. Server med det samme.",
        ],
        "faq": [
            {
                "q": "Æggestand vs æggekage?",
                "a": "Æggestand er blød, bagt creme — mere custard end pandestegt æggekage. Den skæres i skiver til smørrebrød.",
            },
            {
                "q": "Uden vandbad?",
                "a": "Muligt ved 150 °C, men kanterne bliver let gummiagtige. Vandbad giver den silkede midte.",
            },
            {
                "q": "Varm eller kold?",
                "a": "Lun er bedst. Kold dagen efter er stadig lovlig frokost — purløg friskt over.",
            },
            {
                "q": "Topping?",
                "a": "Rejer, koldrøget laks eller bare smør og peber. Purløg er ikke valgfri.",
            },
        ],
        "body": """Smørrebrød med æggestand og purløg er blød æggecreme på smørret rugbrød.

Lav ovn. Vandbad. Purløg i og på.

Det er ikke omelet på brød. Det er silke.""",
        "tip": "Tag standen ud, når midten stadig bæver. Eftervarme sætter den færdig — overbagt æggestand er skuffelse på skærebrættet.",
        "outro": """Smørrebrød med æggestand og purløg: blød creme, smør, grønt drys.

Mere under [pålægs-opskrifter](/opskrifter/palaeg).""",
    },
    {
        "title": "Risotto med ærter, asparges og parmesan",
        "slug": "risotto-aerter-asparges",
        "category": "gryde",
        "description": "Risotto med ærter, asparges og parmesan — cremet forårsrisotto i gryde med grønne ærter, sprøde asparges og masser af reven parmesan.",
        "prepTime": "PT15M",
        "cookTime": "PT30M",
        "totalTime": "PT45M",
        "servings": 4,
        "difficulty": "mellem",
        "tags": [
            "risotto",
            "ærter",
            "asparges",
            "parmesan",
            "forår",
            "gryde",
            "vegetar",
            "italiensk",
        ],
        "imageAlt": "Cremet risotto med ærter, asparges og parmesan",
        "featured": True,
        "ingredients": [
            "300 g arborio- eller carnaroli-ris",
            "200 g grønne asparges, snit i 2–3 cm (hård ende væk)",
            "200 g frosne eller friske ærter",
            "1 skalotteløg, finthakket",
            "1 dl tør hvidvin",
            "1–1,2 l varm grøntsags- eller hønsebouillon",
            "40 g smør",
            "50 g parmesan, reven + ekstra til servering",
            "2 spsk olivenolie",
            "Flagesalt, peber",
            "Evt. skal af ½ citron",
        ],
        "steps": [
            "Svits skalotteløg i olie og halvdelen af smørret. Ris i — rør 1 minut til de glinser. Vin i, lad dampe af.",
            "Tilsæt varm bouillon én øse ad gangen under omrøring, ca. 15 minutter.",
            "Asparges i. Fortsæt med bouillon 5–7 minutter. Ærter i de sidste 3–4 minutter.",
            "Tag af varmen, når risen er al dente og cremet. Smør, parmesan, peber, evt. citronskal. Hvile 2 minutter.",
            "Server med ekstra parmesan. Den skal flyde langsomt på tallerkenen — ikke stå som grød.",
        ],
        "faq": [
            {
                "q": "Forskel på græskar-risotto?",
                "a": "[Græskar-risotto](/opskrifter/gryde/graeskar-risotto-parmesan) er efterår og sødme. Her er det grønt: ærter, asparges, frisk finish.",
            },
            {
                "q": "Uden vin?",
                "a": "Skip — brug ekstra bouillon og en skvæt citron til sidst.",
            },
            {
                "q": "Frosne asparges?",
                "a": "Friske er bedre til bid. Frosne: i de sidste 3 minutter, ellers bliver de grød.",
            },
            {
                "q": "For tyk?",
                "a": "Mere varm bouillon. Risotto skal bevæge sig, når du vipper tallerkenen.",
            },
        ],
        "body": """Risotto med ærter, asparges og parmesan er grøn grydemad: rør, øs, ost.

Ærter til sidst. Asparges med bid. Parmesan af varmen.

Det er forårsret — også når det er december i køleskabet.""",
        "tip": "Bouillonen skal være varm. Kold væske stopper stivelsesspillet, og du ender med klistrende ris uden creme.",
        "outro": """Risotto med ærter, asparges og parmesan: øse for øse, grønt til sidst, ost af varmen.

Flere under [gryde-opskrifter](/opskrifter/gryde).""",
    },
    {
        "title": "Ærtesuppe med sprød bacon og cremefraiche",
        "slug": "aertesuppe-spraed-bacon",
        "category": "gryde",
        "description": "Ærtesuppe med sprød bacon og cremefraiche — cremet grøn ærtesuppe i gryde, toppet med baconknas og en klat cremefraiche. Hurtig hverdag.",
        "prepTime": "PT15M",
        "cookTime": "PT25M",
        "totalTime": "PT40M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "ærtesuppe",
            "ærter",
            "bacon",
            "creme fraiche",
            "suppe",
            "gryde",
            "hverdagsmad",
            "grøn",
        ],
        "imageAlt": "Grøn ærtesuppe med sprød bacon og cremefraiche",
        "featured": True,
        "ingredients": [
            "500 g frosne grønne ærter",
            "1 lille løg eller 2 skalotteløg, hakket",
            "1 fed hvidløg",
            "1 lille kartoffel, i tern (binder uden fløde)",
            "1 l grøntsags- eller hønsebouillon",
            "100 g bacon, i tern",
            "1½ dl creme fraiche 18 % (til suppe + topping)",
            "1 spsk smør eller olie",
            "Saft af ½ citron",
            "Salt, peber",
            "Evt. frisk mynte eller purløg til drys",
        ],
        "steps": [
            "Steg bacon sprødt i gryden. Tag op på køkkenrulle. Hæld det meste af fedtet fra — spar 1 spsk.",
            "Svits løg og hvidløg i baconfedt/smør 3–4 minutter. Kartoffeltern i. Bouillon på. Simre 10 minutter.",
            "Ærter i. Kog 3–4 minutter, til de er møre men stadig grønne.",
            "Blend glat. Rør 1 dl creme fraiche i. Smag til med citron, salt og peber — den skal være frisk, ikke grå.",
            "Server med baconknas, en klat cremefraiche og evt. urter.",
        ],
        "faq": [
            {
                "q": "Forskel på kold ærte-myntesuppe?",
                "a": "[Kold ærte-myntesuppe](/opskrifter/gryde/kold-aerte-myntesuppe-rygeost) er sommer og rygeost. Her er det varm, bacon og cremefraiche — hverdagsgryde.",
            },
            {
                "q": "Gule ærter?",
                "a": "Nej — det er en anden ret ([gule ærter](/opskrifter/gryde/gule-aerter)). Her er det grønne ærter, blendet.",
            },
            {
                "q": "Uden bacon?",
                "a": "Ja. Brug olie, og top med ristede græskarkerner eller croutoner.",
            },
            {
                "q": "For tynd / for tyk?",
                "a": "Tynd: kog 5 minutter mere uden låg, eller tilsæt lidt ekstra kartoffel næste gang. Tyk: mere bouillon.",
            },
        ],
        "body": """Ærtesuppe med sprød bacon og cremefraiche er grøn hverdag: blend, syre, knas.

Bacon først. Ærter kort. Cremefraiche til sidst.

Den skal være blank grøn — ikke kogt til hæroffice-beige.""",
        "tip": "Blend kun til den er glat, og smag citron til med det samme. Uden syre smager ærtesuppe kedeligt sødt.",
        "outro": """Ærtesuppe med sprød bacon og cremefraiche: kort kog, blend, knas på toppen.

Flere supper under [gryde-opskrifter](/opskrifter/gryde).""",
    },
    {
        "title": "Pasta med ærter, bacon, fløde og parmesan",
        "slug": "pasta-aerter-bacon-floede",
        "category": "pande",
        "description": "Pasta med ærter, bacon, fløde og parmesan — cremet pandepasta på 30 minutter med sprødt bacon, søde grønne ærter og masser af parmesan.",
        "prepTime": "PT10M",
        "cookTime": "PT20M",
        "totalTime": "PT30M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "pasta",
            "ærter",
            "bacon",
            "fløde",
            "parmesan",
            "pande",
            "hverdagsmad",
            "cremet pasta",
        ],
        "imageAlt": "Cremet pasta med ærter, bacon og parmesan",
        "featured": True,
        "ingredients": [
            "400 g pasta (penne, rigatoni eller tagliatelle)",
            "150 g bacon eller pancetta, i tern",
            "250 g frosne ærter",
            "2 dl piskefløde",
            "50 g parmesan, reven + ekstra til servering",
            "1 lille skalotteløg eller ½ løg, finthakket",
            "1 fed hvidløg, finthakket",
            "Friskkværnet peber",
            "Salt til pasta-vandet",
            "Evt. saft af ½ citron",
        ],
        "steps": [
            "Kog pastaen i godt saltet vand til al dente. Gem 1 dl pastavand. Afdryp.",
            "Steg bacon sprødt i en bred pande. Tag noget op til topping. Skalotteløg og hvidløg i det resterende fedt — 1–2 minutter.",
            "Ærter i. Svits 2 minutter. Fløde i. Simre 2–3 minutter. Peber.",
            "Pasta i panden. Parmesan og lidt pastavand — rør til saucen binder og blanker. Smag til med salt, peber og evt. citron.",
            "Server med baconknas og ekstra parmesan.",
        ],
        "faq": [
            {
                "q": "Carbonara eller flødepasta?",
                "a": "Flødepasta. Æggeblommer hører til carbonara — her er det fløde, ærter og bacon. Hurtigere, mildere, grønnere.",
            },
            {
                "q": "Uden fløde?",
                "a": "Mere pastavand + ekstra parmesan. Eller 1 dl creme fraiche i stedet — syrligere resultat.",
            },
            {
                "q": "Frosne ærter direkte i?",
                "a": "Ja. Ingen optøning. De skal bare varmes igennem, ikke koges ihjel.",
            },
            {
                "q": "One-pot?",
                "a": "Du kan koge pastaen i panden med ekstra vand, men separat kog giver bedre bid. Se også [one-pot ostesovs-pasta](/opskrifter/gryde/one-pot-ostesovs-pasta-bacon).",
            },
        ],
        "body": """Pasta med ærter, bacon, fløde og parmesan er hverdag på 30 minutter: sprød bacon, søde ærter, blank sauce.

Pastavand binder. Parmesan af varmen. Ærter til sidst.

Ingen fine techniques. Bare pande og sult.""",
        "tip": "Tag panden af blusset, før al parmesanen går i — for høj varme klumper osten til elastik.",
        "outro": """Pasta med ærter, bacon, fløde og parmesan: baconknas, grønne ærter, blank flødesauce.

Flere under [pande-opskrifter](/opskrifter/pande).""",
    },
]


def find_img(slug: str, category: str) -> Path:
    mapped = IMG_MAP.get(slug)
    if mapped and mapped.exists():
        return mapped
    # fallback: any jpg in category
    cat_dir = PUBLIC / category
    jpgs = sorted(cat_dir.glob("*.jpg"))
    if not jpgs:
        jpgs = sorted(PUBLIC.rglob("*.jpg"))
    return jpgs[0]


def write_recipe(r: dict) -> Path:
    cat = r["category"]
    slug = r["slug"]
    out_dir = ROOT / cat
    out_dir.mkdir(parents=True, exist_ok=True)
    pub_dir = PUBLIC / cat
    pub_dir.mkdir(parents=True, exist_ok=True)

    src = find_img(slug, cat)
    dest = pub_dir / f"{slug}.jpg"
    if not dest.exists():
        shutil.copy2(src, dest)

    featured = "\nfeatured: true" if r.get("featured") else ""
    body = r["body"].strip()
    tip = r["tip"].strip()
    outro = r["outro"].strip()

    content = f"""---
title: {yaml_str(r['title'])}
slug: {slug}
category: {cat}
description: {yaml_str(r['description'])}
prepTime: {yaml_str(r['prepTime'])}
cookTime: {yaml_str(r['cookTime'])}
totalTime: {yaml_str(r['totalTime'])}
servings: {r['servings']}
difficulty: {r['difficulty']}
tags:
{yaml_list(r['tags'])}
image: /recipes/{cat}/{slug}.jpg
imageAlt: {yaml_str(r['imageAlt'])}
publishedAt: {PUBLISHED}{featured}
ingredients:
{yaml_list(r['ingredients'])}
steps:
{yaml_list(r['steps'])}
faq:
{yaml_faq(r['faq'])}
outro: |
  {outro.replace(chr(10), chr(10) + '  ')}
---

{body}

<Tip>
{tip}
</Tip>
"""
    path = out_dir / f"{slug}.mdx"
    path.write_text(content, encoding="utf-8")
    return path


def main() -> None:
    # resolve dynamic image fallbacks that may not exist
    for slug, path in list(IMG_MAP.items()):
        if not path.exists():
            # search by stem-ish
            hits = list(PUBLIC.rglob(f"*{path.stem.split('-')[0]}*.jpg"))
            if hits:
                IMG_MAP[slug] = hits[0]

    written = []
    for r in RECIPES:
        p = write_recipe(r)
        written.append(p)
        print(f"wrote {p.relative_to(ROOT.parent.parent)}")
    print(f"done: {len(written)} recipes")


if __name__ == "__main__":
    main()
