#!/usr/bin/env python3
"""Batch 5 — Thai/Vietnamese SEO gaps (dec 2026)."""
from __future__ import annotations

import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "content/recipes"
PUBLIC = Path(__file__).resolve().parent.parent / "public/recipes"
PUBLISHED = "2026-12-03"

# Temporary covers from visually close existing recipes; replaced with unique AI later.
IMG_MAP = {
    "pad-thai": PUBLIC / "plancha" / "lynstegte-ris-og-nudler.jpg"
    if (PUBLIC / "plancha" / "lynstegte-ris-og-nudler.jpg").exists()
    else PUBLIC / "pande" / "groentsags-wok-cashew.jpg",
    "tom-yum-suppe": PUBLIC / "gryde" / "kyllingesuppe-ingefaer-chili.jpg"
    if (PUBLIC / "gryde" / "kyllingesuppe-ingefaer-chili.jpg").exists()
    else PUBLIC / "gryde" / "oksekoedssuppe.jpg",
    "pho-bo": PUBLIC / "gryde" / "one-pot-asiatisk-oksekoed-nudler.jpg"
    if (PUBLIC / "gryde" / "one-pot-asiatisk-oksekoed-nudler.jpg").exists()
    else PUBLIC / "gryde" / "oksekoedssuppe.jpg",
    "banh-mi": PUBLIC / "airfryer" / "glaseret-svinebryst-sandwich-airfryer.jpg"
    if (PUBLIC / "airfryer" / "glaseret-svinebryst-sandwich-airfryer.jpg").exists()
    else PUBLIC / "airfryer" / "flaeskestegssandwich.jpg",
    "bun-cha": PUBLIC / "airfryer" / "asiatiske-kyllingefrikadeller.jpg"
    if (PUBLIC / "airfryer" / "asiatiske-kyllingefrikadeller.jpg").exists()
    else PUBLIC / "plancha" / "yakitori-kyllingespyd.jpg",
    "sommeruller": PUBLIC / "airfryer" / "hjemmelavede-foraarsruller-airfryer.jpg"
    if (PUBLIC / "airfryer" / "hjemmelavede-foraarsruller-airfryer.jpg").exists()
    else PUBLIC / "airfryer" / "crispy-sushi-rolls-rispapir.jpg",
    "mango-sticky-rice": PUBLIC / "gryde" / "groen-kokos-matchagroed-mango.jpg"
    if (PUBLIC / "gryde" / "groen-kokos-matchagroed-mango.jpg").exists()
    else PUBLIC / "gryde" / "kokosrisengrod.jpg",
    "groen-thai-karry-kylling": PUBLIC / "gryde" / "one-pot-kokoskarry-kylling.jpg"
    if (PUBLIC / "gryde" / "one-pot-kokoskarry-kylling.jpg").exists()
    else PUBLIC / "gryde" / "hokkaidokarry-kikaerter-spinat.jpg",
    "pad-krapow-kylling": PUBLIC / "pande" / "ande-wok.jpg"
    if (PUBLIC / "pande" / "ande-wok.jpg").exists()
    else PUBLIC / "pande" / "hakket-oksekoed-spidskaal-karry.jpg",
    "som-tam-papaya-salat": PUBLIC / "plancha" / "groen-asiatisk-wok-salat.jpg"
    if (PUBLIC / "plancha" / "groen-asiatisk-wok-salat.jpg").exists()
    else PUBLIC / "palaeg" / "sursoed-roedloegsalat.jpg",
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
        "title": "Pad Thai",
        "slug": "pad-thai",
        "category": "pande",
        "description": "Pad Thai opskrift — risnudler med rejer eller tofu, tamarind, fiskesauce, æg og peanuts. Autentisk thailandsk pad thai lynstegt hjemme på panden i aften.",
        "prepTime": "PT25M",
        "cookTime": "PT15M",
        "totalTime": "PT40M",
        "servings": 4,
        "difficulty": "mellem",
        "tags": [
            "pad thai",
            "pad thai opskrift",
            "thai",
            "asiatisk",
            "risnudler",
            "rejer",
            "wok",
            "pande",
            "hverdagsmad",
        ],
        "imageAlt": "Pad Thai med risnudler, rejer, peanuts og lime",
        "featured": True,
        "ingredients": [
            "250 g flade risnudler (pad thai-nudler)",
            "300 g rejer uden skal (eller 300 g fast tofu i tern)",
            "3 æg",
            "2 skalotteløg eller 1 lille rødløg, fint snittet",
            "3 fed hvidløg, hakket",
            "100 g bønnespirer",
            "4 forårsløg, i skrå skiver",
            "50 g ristede peanuts, groft hakkede",
            "2 spsk neutral olie + mere efter behov",
            "Sauce: 3 spsk fiskesauce, 2 spsk tamarindpasta (eller 1½ spsk limsaft + 1 spsk brunt sukker), 2 spsk brunt sukker, 1 spsk sojasauce, 1–2 tsk chili sauce eller sriracha",
            "Limebåde og ekstra bønnespirer til servering",
            "Evt. 1 spsk tørrede rejer (valgfrit, men autentisk)",
        ],
        "steps": [
            "Udblød risnudlerne i lunkent vand 20–30 minutter, til de er bøjelige men stadig har bid. Afdryp godt — de må ikke være våde.",
            "Rør saucen sammen, til sukkeret er opløst. Smag: sød, salt, syrlig. Justér med lime, fiskesauce eller sukker.",
            "Het wok eller stor pande. Olie ind. Svits skalotteløg og hvidløg 30 sekunder. Rejer (eller tofu) i — 1–2 minutter, til de lige er færdige. Skub til siden.",
            "Slå æggene ud i panden. Rør til bløde skramlede æg. Vend rejer/tofu ind.",
            "Nudler og sauce i. Vend hurtigt 1–2 minutter, til nudlerne suger saucen og bliver blanke. Tilsæt lidt olie, hvis det klistrer.",
            "Bønnespirer og forårsløg i sidste 20 sekunder. Tag af varmen. Drys peanuts. Server med lime — og mere spirer på siden.",
        ],
        "faq": [
            {
                "q": "Ingen tamarind?",
                "a": "Brug limsaft + brunt sukker + en skvæt riseddike. Det er ikke 1:1, men det lander tæt nok til hjemmekøkkenet.",
            },
            {
                "q": "Nudlerne klistrer sammen?",
                "a": "For våde eller for bløde før panden. Afdryp hårdt. Het pande. Arbejd hurtigt — pad thai er lynstegning, ikke stuvning.",
            },
            {
                "q": "Rejer eller kylling?",
                "a": "Begge er lovlige. Rejer er klassisk street food. Kyllingestrimler eller tofu virker på samme teknik.",
            },
            {
                "q": "Hvor køber man risnudler?",
                "a": "Asiatisk afdeling i de fleste supermarkeder, eller specialbutik. Vælg flade «pad thai»-nudler — ikke tynde vermicelli.",
            },
        ],
        "body": """Pad Thai er street food på panden: risnudler, sauce, æg, crunch.

Sauce først. Het pande. Nudlerne skal suge — ikke svømme.

Lime og peanuts til sidst. Uden dem er det bare søde nudler.""",
        "tip": "Lav saucen klar i et glas, før du tænder blusset. Når panden er hot, er der ikke tid til at lede efter fiskesauce.",
        "outro": """Pad Thai er thailandsk hverdag uden takeaway: tamarind, fiskesauce, risnudler, peanuts.

Flere lynstegte retter under [pande-opskrifter](/opskrifter/pande) — eller [pad krapow](/opskrifter/pande/pad-krapow-kylling), hvis du vil have mere chili og basilikum.""",
    },
    {
        "title": "Tom yum-suppe",
        "slug": "tom-yum-suppe",
        "category": "gryde",
        "description": "Tom yum-suppe opskrift — syrlig thailandsk rejesuppe med citrongræs, galangarod, chili og lime. Klar, skarp tom yum til hverdags- og weekendbordet.",
        "prepTime": "PT15M",
        "cookTime": "PT25M",
        "totalTime": "PT40M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "tom yum",
            "tom yum-suppe",
            "tom yum opskrift",
            "thai",
            "asiatisk",
            "suppe",
            "rejer",
            "gryde",
            "chili",
        ],
        "imageAlt": "Dampende tom yum-suppe med rejer, chili og lime",
        "featured": True,
        "ingredients": [
            "1,2 liter kyllingefond eller grøntsagsfond (gerne let)",
            "300 g rejer uden skal",
            "100 g champignon eller østershatte, i skiver",
            "2 stilke citrongræs, banket og skåret i 5 cm stykker",
            "4 skiver frisk galangarod (eller 2 cm frisk ingefær, hvis du ikke har galangarod)",
            "3–4 kaffirlimeblade (eller skal af ½ lime)",
            "2–3 thailandske chilier, knust (eller 1 rød chili)",
            "2 spsk fiskesauce",
            "1 spsk nam prik pao / chili-pasta i olie (valgfrit, giver dybde)",
            "Saft af 2 lime",
            "1 tsk sukker",
            "2 tomater, i både (valgfrit)",
            "Frisk koriander og forårsløg til servering",
        ],
        "steps": [
            "Bring fond i kog. Tilsæt citrongræs, galangarod/ingefær, limeblade og chili. Simre 10 minutter — aromaen skal ud i væsken.",
            "Champignon (og tomat) i. Simre 3–4 minutter.",
            "Rejer i. Kog kun 2–3 minutter, til de er lyserøde. Tag af varmen.",
            "Rør fiskesauce, sukker, evt. chili-pasta og limsaft i. Smag: den skal være skarp, syrlig og salt — ikke mild.",
            "Fjern de største stykker citrongræs, hvis du vil. Server med koriander og forårsløg. Spis hot.",
        ],
        "faq": [
            {
                "q": "Tom yum vs tom kha?",
                "a": "Tom yum er klar og syrlig. Tom kha er cremet med kokosmælk. Samme aromater — anden krop.",
            },
            {
                "q": "Ingen galangarod?",
                "a": "Frisk ingefær er det bedste DK-substitut. Smagen er mildere, men du får stadig varme og citrus.",
            },
            {
                "q": "For stærk?",
                "a": "Fjern chilifrøene, eller brug én chili. Syren fra lime skal stadig være der — det er ikke en mild hønsekødssuppe.",
            },
            {
                "q": "Kan den laves med kylling?",
                "a": "Ja. Tynde kyllingestrimler i stedet for rejer — simre 5–6 minutter, til de er gennemstegte.",
            },
        ],
        "body": """Tom yum er den sure, skarpe thailandske suppe: citrongræs, chili, lime, rejer.

Fond først. Aromater trækker. Limsaft til sidst — aldrig i starten.

Den skal prikke. Hvis den smager «hyggelig», mangler der syre.""",
        "tip": "Bank citrongræsset fladt med knivsryggen, før det går i gryden. Ellers får du kun en svag duft og ingen smag.",
        "outro": """Tom yum-suppe er thailandsk syre i en skål: citrongræs, chili, fiskesauce, lime.

Mere under [gryde-opskrifter](/opskrifter/gryde) — prøv også [grøn thai-karry](/opskrifter/gryde/groen-thai-karry-kylling), når du vil have kokosmælk i stedet for klar bouillon.""",
    },
    {
        "title": "Pho bo",
        "slug": "pho-bo",
        "category": "gryde",
        "description": "Pho bo opskrift — vietnamesisk oksekødssuppe med risnudler, stjerneanis, ristet løg og friske urter. Klassisk hjemmelavet pho bo til weekenden.",
        "prepTime": "PT30M",
        "cookTime": "PT3H",
        "totalTime": "PT3H30M",
        "servings": 6,
        "difficulty": "mellem",
        "tags": [
            "pho",
            "pho bo",
            "pho opskrift",
            "vietnamesisk",
            "asiatisk",
            "oksekødssuppe",
            "risnudler",
            "gryde",
            "suppe",
        ],
        "imageAlt": "Pho bo med risnudler, tynde oksekødsskiver og friske urter",
        "featured": True,
        "ingredients": [
            "1,5 kg okseknogler (marvben/skank) + 500 g oksebryst eller tykkam til simring",
            "300 g oksefilet eller tyndbov til servering (rå, tyndt skåret)",
            "2 store løg, halveret",
            "Et stykke frisk ingefær (8 cm), halveret på langs",
            "4 stjerneanis, 1 kanelstang, 4 hele nelliker, 1 spsk korianderfrø",
            "3 spsk fiskesauce",
            "1–2 spsk sukker (eller 1 lille stykke rock sugar)",
            "Salt",
            "400 g flade risnudler (bánh phở)",
            "Tilbehør: bønnespirer, thai-basilikum eller almindelig basilikum, koriander, forårsløg, lime, frisk chili, hoisinsauce og sriracha",
        ],
        "steps": [
            "Skold knogler og simrekød i kogende vand 5 minutter. Skyl. Det fjerner skum og giver en klarere bouillon.",
            "Rist løg og ingefær på tør pande eller under grill, til de er sorte i kanten. Rist krydderierne let, til de dufter.",
            "Kom knogler, simrekød, løg, ingefær og krydderier i en stor gryde. Dæk med koldt vand (ca. 4–5 liter). Bring i kog, skum godt. Simre lavt 2½–3 timer.",
            "Tag simrekødet op efter ca. 2 timer, når det er mørt. Si bouillonen. Smag til med fiskesauce, sukker og salt — den skal være dyb og lidt sød.",
            "Skær simrekødet i skiver. Frys fileten 20 minutter, og skær den papirtyndt på tværs.",
            "Kog eller udblød risnudlerne efter pakken. Læg i skåle med kød. Hæld kogende bouillon over (den «koger» den rå filet). Top med urter, spirer, lime og chili.",
        ],
        "faq": [
            {
                "q": "Kan pho laves hurtigere?",
                "a": "Ja — god købt oksefond + ristede krydderier 45 minutter. Det er ikke weekend-pho, men det slår pulverterninger.",
            },
            {
                "q": "Ingen thai-basilikum?",
                "a": "Almindelig basilikum + ekstra koriander. Mynte virker også i den friske topping.",
            },
            {
                "q": "Bouillonen er grumset?",
                "a": "Du kogte for hårdt, eller skippede skoldning. Simre lavt. Si gennem et rent viskestykke, hvis du vil have restaurantklar.",
            },
            {
                "q": "Hvilke nudler?",
                "a": "Flade risnudler til pho — ikke æggenudler. Friske, hvis du kan; tørre udblødt er fint.",
            },
        ],
        "body": """Pho bo er Vietnams klassiske oksekødssuppe: klar bouillon, anis, tynde kødskiver, urter.

Rist løg og ingefær. Simre lavt. Hæld kogende bouillon over rå filet.

Det er weekendprojekt. Tirsdag er til [tom yum](/opskrifter/gryde/tom-yum-suppe).""",
        "tip": "Frys fileten kort, før du skærer. Papirtynde skiver er pointen — tykke stykker bliver seje i skålen.",
        "outro": """Pho bo er den lange vietnamesiske bouillon: stjerneanis, ristet løg, risnudler, friske urter.

Browse [gryde-opskrifter](/opskrifter/gryde) — eller [bun cha](/opskrifter/pande/bun-cha), når du vil have grillet svinekød og nudler i stedet for suppe.""",
    },
    {
        "title": "Banh mi",
        "slug": "banh-mi",
        "category": "palaeg",
        "description": "Banh mi opskrift — vietnamesisk sandwich med syltede grøntsager, koriander, chili og marineret svinekød i sprød flûte. Banh mi fra bunden hjemme.",
        "prepTime": "PT30M",
        "cookTime": "PT20M",
        "totalTime": "PT1H50M",
        "servings": 4,
        "difficulty": "mellem",
        "tags": [
            "banh mi",
            "banh mi opskrift",
            "vietnamesisk",
            "asiatisk",
            "sandwich",
            "pålæg",
            "svinekød",
            "syltede grøntsager",
        ],
        "imageAlt": "Banh mi med syltede gulerødder, koriander og svinekød i flûte",
        "featured": True,
        "ingredients": [
            "4 flûtes eller små baguetter (gerne sprøde, ikke bløde sandwichbrød)",
            "400 g svinekam eller kyllingebryst, i tynde skiver",
            "Marinade: 2 spsk fiskesauce, 1 spsk sojasauce, 1 spsk brunt sukker, 2 fed hvidløg, 1 spsk olie, peber",
            "Sylt: 2 gulerødder i tynde strimler, ½ daikon eller 10 cm agurk i strimler, 1 dl riseddike, 1 dl vand, 2 spsk sukker, 1 tsk salt",
            "Mayonnaise (gerne blandet med 1 tsk sriracha)",
            "½ agurk i lange skiver",
            "Frisk koriander",
            "1–2 friske chilier i skiver",
            "Evt. leverpostej eller paté i tyndt lag (klassisk)",
            "Evt. 1 spsk maggi-sauce eller soya til finish",
        ],
        "steps": [
            "Rør syltelagen. Vend gulerod og daikon/agurk i. Køl mindst 1 time — gerne overnight.",
            "Marinér kødet 20–30 minutter. Steg på het pande 2–3 minutter pr. side, til det har farve og er gennemstegt. Skær i strimler.",
            "Flut brødet. Smør mayo (og evt. paté) i bunden. Fyld med kød, syltede grøntsager, agurk, koriander og chili.",
            "Dryp evt. soya/maggi. Pres sammen. Spis med det samme, mens brødet stadig knaser.",
        ],
        "faq": [
            {
                "q": "Hvilket brød?",
                "a": "Sprød flûte eller baguette med let midte. Blødt toastbrød bliver banh mi uden knas — og knas er halvdelen af pointen.",
            },
            {
                "q": "Vegetarisk banh mi?",
                "a": "Stegt tofu i samme marinade, eller stegte champignon. Sylt, mayo, koriander og chili bliver.",
            },
            {
                "q": "Ingen daikon?",
                "a": "Kun gulerod + ekstra agurk. Daikon er klassisk, men gulerodssylt alene redder sandwichen.",
            },
            {
                "q": "Kan kødet grilles?",
                "a": "Ja — plancha eller grill giver mere røg. Samme marinade, høj varme, tynde skiver.",
            },
        ],
        "body": """Banh mi er den vietnamesiske sandwich: sprødt brød, sylt, chili, koriander, salt kød.

Sylten skal være skarp. Brødet skal knække. Mayo binder.

Det er frokost med kant — ikke en blød burger.""",
        "tip": "Sylt grøntsagerne dagen før. Koldt, syrligt crunch er det, der løfter kødet over «bare en sandwich».",
        "outro": """Banh mi er vietnamesisk street food i flûte: fiskesauce-marinade, syltede gulerødder, koriander, chili.

Mere frokost under [pålægs-opskrifter](/opskrifter/palaeg) — eller [sommeruller](/opskrifter/palaeg/sommeruller), når du vil have det samme smagsunivers uden brød.""",
    },
    {
        "title": "Bun cha",
        "slug": "bun-cha",
        "category": "pande",
        "description": "Bun cha opskrift — vietnamesiske svinekødboller med risnudler, friske urter og syrlig nước chấm-dip. Hanoi-inspireret bun cha på panden i aften.",
        "prepTime": "PT25M",
        "cookTime": "PT20M",
        "totalTime": "PT45M",
        "servings": 4,
        "difficulty": "mellem",
        "tags": [
            "bun cha",
            "bun cha opskrift",
            "vietnamesisk",
            "asiatisk",
            "svinekød",
            "risnudler",
            "pande",
            "hverdagsmad",
        ],
        "imageAlt": "Bun cha med grillede svinekødboller, risnudler og urter",
        "featured": True,
        "ingredients": [
            "500 g hakket svinekød (gerne 10–15 % fedt)",
            "2 skalotteløg, fint hakkede",
            "3 fed hvidløg, pressede",
            "2 spsk fiskesauce",
            "1 spsk sojasauce",
            "1 spsk brunt sukker",
            "1 tsk peber",
            "1 spsk olie til panden",
            "250 g tynde risnudler (bún)",
            "Dip (nước chấm): 4 spsk fiskesauce, 4 spsk vand, 2 spsk limsaft, 2 spsk sukker, 1 fed hvidløg, 1 chili",
            "Tilbehør: salatblade, mynte, koriander, thai-basilikum eller almindelig basilikum, agurk i skiver, evt. syltede gulerødder",
        ],
        "steps": [
            "Bland hakket svinekød med skalotteløg, hvidløg, fiskesauce, soya, sukker og peber. Form små flade boller eller tynde skiver. Køl 10 minutter.",
            "Rør dippen, til sukkeret er opløst. Smag — salt, sød, syrlig, chili.",
            "Het pande eller grillpande. Olie. Steg bollerne 3–4 minutter pr. side, til de er mørke gyldne og gennemstegte.",
            "Kog eller udblød risnudlerne. Skyl i koldt vand. Afdryp.",
            "Anret nudler, urter, salat og agurk. Læg bollerne i dippen (klassisk) eller ved siden af. Dyp og spis.",
        ],
        "faq": [
            {
                "q": "Bun cha vs nem nuong?",
                "a": "Samme familie: marineret svinekød, nudler, urter, dip. Bun cha er ofte boller i dyppelse — nem nuong mere spyd.",
            },
            {
                "q": "For tørre boller?",
                "a": "For magert kød. Brug hakket med fedt, eller tilsæt 1 spsk olie i farsen. Steg hot og kort.",
            },
            {
                "q": "Ingen mynte?",
                "a": "Koriander + basilikum redder det. Mynte er klassisk Hanoi — men friske urter er non-negotiable.",
            },
            {
                "q": "Airfryer?",
                "a": "Ja: 180 °C 10–12 minutter, vend midtvejs. Du mister lidt grillsmag, men får stadig brun skorpe.",
            },
        ],
        "body": """Bun cha er Hanoi på tallerkenen: grillede svineboller, kolde risnudler, syrlig dip, hænder fulde af urter.

Farsen skal have fedt. Dippen skal være skarp. Nudlerne kolde.

Du spiser det med spisepinde og en skål til at dyppe i — ikke med kniv og gaffel.""",
        "tip": "Læg bollerne i den varme dip et minut før servering. De suger saucen — det er bun cha, ikke bare frikadeller med nudler.",
        "outro": """Bun cha er vietnamesisk grill uden grill: hakket svinekød, fiskesauce, risnudler, urter.

Flere panderetter under [pande-opskrifter](/opskrifter/pande). Til sandwich-sporet: [banh mi](/opskrifter/palaeg/banh-mi).""",
    },
    {
        "title": "Sommeruller (gỏi cuốn)",
        "slug": "sommeruller",
        "category": "palaeg",
        "description": "Sommeruller opskrift — friske vietnamesiske gỏi cuốn med rejer, risnudler, mynte og peanødtdip i rispapir. Friske sommeruller klar på 45 minutter.",
        "prepTime": "PT35M",
        "cookTime": "PT10M",
        "totalTime": "PT45M",
        "servings": 4,
        "difficulty": "mellem",
        "tags": [
            "sommeruller",
            "gỏi cuốn",
            "sommeruller opskrift",
            "vietnamesisk",
            "asiatisk",
            "rispapir",
            "rejer",
            "pålæg",
            "forret",
        ],
        "imageAlt": "Friske sommeruller med rejer, urter og peanødtdip",
        "featured": True,
        "ingredients": [
            "12 ark rispapir",
            "200 g rejer, kogte og flækkede på langs",
            "100 g tynde risnudler, kogt og afkølet",
            "1 hoved salat (butterhead eller iceberg), blade revet",
            "1 gulerod i tynde strimler",
            "½ agurk i strimler",
            "Frisk mynte, koriander og evt. thai-basilikum",
            "Evt. 50 g stegt tofu i strimler (vegetar-option)",
            "Peanødtdip: 3 spsk peanutbutter, 1 spsk hoisin, 1 spsk sojasauce, 1 tsk sukker, 2–3 spsk varmt vand, lime, chili",
            "Alternativ dip: nước chấm (fiskesauce, lime, sukker, vand, chili)",
        ],
        "steps": [
            "Kog risnudlerne. Skyl koldt. Afdryp. Rør peanødtdippen glat med varmt vand.",
            "Fyld en tallerken med lunkent vand. Dyp ét rispapir 5–8 sekunder, til det er blødt men stadig håndterbart. Læg på et fugtigt viskestykke.",
            "Læg salat, nudler, gulerod, agurk og urter i den nederste tredjedel. Rejer øverst, så de syner gennem papiret.",
            "Fold bund op over fyldet. Fold siderne ind. Rul stramt fremad. Gentag.",
            "Server med det samme med peanødtdip eller nước chấm. Skær på skrå, hvis du vil vise fyldet.",
        ],
        "faq": [
            {
                "q": "Rispapiret rives?",
                "a": "For længe i vand, eller for tørt arbejdsbord. Dyp kort. Arbejd på fugtigt klæde. Hold fyldet kompakt.",
            },
            {
                "q": "Kan de laves i forvejen?",
                "a": "Op til 2 timer under fugtig klud i køleskab. Længere bliver de seje. Dip først ved servering.",
            },
            {
                "q": "Forskel på sommeruller og forårsruller?",
                "a": "Sommeruller er friske (gỏi cuốn). Forårsruller er dybstegte. Samme rispapir-familie — anden temperatur.",
            },
            {
                "q": "Uden rejer?",
                "a": "Tofu, kyllingestrimler eller kun grønt. Urterne er stadig hero.",
            },
        ],
        "body": """Sommeruller er frisk vietnamesisk snacking: rispapir, rejer, urter, dip.

Dyp kort. Rul stramt. Spis med det samme.

De er ikke forårsruller. De er kolde, grønne og peanøddeglade.""",
        "tip": "Læg rejerne synligt under papiret, før du ruller færdig — det er det, der får dem til at ligne takeaway, ikke «grøntsagsruller».",
        "outro": """Sommeruller (gỏi cuốn) er den friske vietnamesiske rulle: rispapir, rejer, mynte, peanødtdip.

Flere under [pålægs-opskrifter](/opskrifter/palaeg) — eller [som tam](/opskrifter/palaeg/som-tam-papaya-salat), hvis du vil have mere syre og chili uden rulle-teknik.""",
    },
    {
        "title": "Mango sticky rice",
        "slug": "mango-sticky-rice",
        "category": "gryde",
        "description": "Mango sticky rice opskrift — thailandsk dessert med klistrende sticky rice, salt kokosmælk og moden mango. Sød mango sticky rice derhjemme i gryden.",
        "prepTime": "PT15M",
        "cookTime": "PT30M",
        "totalTime": "PT1H45M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "mango sticky rice",
            "sticky rice",
            "mango sticky rice opskrift",
            "thai",
            "asiatisk",
            "dessert",
            "kokosmælk",
            "mango",
            "gryde",
        ],
        "imageAlt": "Mango sticky rice med kokosmælk og sesamfrø",
        "featured": True,
        "ingredients": [
            "250 g sticky rice / glutinous rice (klistrende ris — ikke jasminris)",
            "4 dl kokosmælk (fuldfed)",
            "80 g sukker",
            "½ tsk salt",
            "2 modne mangoer, i skiver",
            "1 spsk ristede sesamfrø eller mungbønner (valgfrit)",
            "Evt. 1 pandanblad i kogningen (hvis du har)",
        ],
        "steps": [
            "Skyl sticky rice, til vandet er klart. Udblød i koldt vand mindst 1 time, gerne 4 timer eller overnight. Afdryp.",
            "Damp risen 20–25 minutter i si over kogende vand (eller riskoger på sticky-program), til den er gennemskinnelig og klistrende. Rør én gang midtvejs.",
            "Varm 3 dl kokosmælk med sukker og salt (og pandan), til sukkeret er opløst — må ikke koge hårdt. Tag af varmen.",
            "Vend den varme ris i ¾ af kokosblandingen. Låg på. Træk 15–20 minutter, så risen suger.",
            "Kog den sidste 1 dl kokosmælk ind 2–3 minutter til en tykkere sauce (evt. ½ tsk majsstivelse udrørt i koldt vand).",
            "Anret ris med mango. Hæld kokossauce over. Drys sesam. Spis lunkent.",
        ],
        "faq": [
            {
                "q": "Kan jeg bruge almindelig ris?",
                "a": "Nej — sticky rice er en anden sort. Jasminris bliver ikke klistrende på samme måde. Find «glutinous rice» i asiatisk afdeling.",
            },
            {
                "q": "Uden damptilbehør?",
                "a": "Si over gryde med låg virker. Eller riskoger. Undgå at koge sticky rice som grød — den bliver våd.",
            },
            {
                "q": "Mangoen er hård?",
                "a": "Vent. Umoden mango ødelægger desserten. Brug moden, duftende mango — gerne Alphonso, Kent eller Tommy.",
            },
            {
                "q": "For sød / for flad?",
                "a": "Saltet i kokosmælken er vigtigt. Uden salt smager det kun sukker. Justér sukker efter mangoens sødme.",
            },
        ],
        "body": """Mango sticky rice er thailandsk dessert uden ovn: klistrende ris, salt kokosmælk, moden mango.

Udblød risen. Damp den. Lad kokos suge.

Den skal være lun, sød og en anelse salt — ikke køleskabsgrød.""",
        "tip": "Salt i kokosmælken er ikke valgfrit. Det er det, der får mangoen til at smage sødere, end den er.",
        "outro": """Mango sticky rice er den thailandske dessert-klassiker: sticky rice, kokosmælk, mango.

Mere under [gryde-opskrifter](/opskrifter/gryde) — eller [grøn thai-karry](/opskrifter/gryde/groen-thai-karry-kylling), hvis du stadig er i kokos-sporet til aftensmad.""",
    },
    {
        "title": "Grøn thai-karry med kylling",
        "slug": "groen-thai-karry-kylling",
        "category": "gryde",
        "description": "Grøn thai-karry opskrift — kylling i grøn karrypasta, kokosmælk, limeblade og basilikum. Cremet thai green curry-opskrift på under 40 minutter.",
        "prepTime": "PT15M",
        "cookTime": "PT25M",
        "totalTime": "PT40M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "grøn thai-karry",
            "green curry",
            "thai-karry opskrift",
            "thai",
            "asiatisk",
            "kylling",
            "kokosmælk",
            "gryde",
            "karry",
        ],
        "imageAlt": "Grøn thai-karry med kylling, kokosmælk og frisk basilikum",
        "featured": True,
        "ingredients": [
            "500 g kyllingelår uden ben, i strimler (eller bryst)",
            "1 dåse (400 ml) fuldfed kokosmælk",
            "2–3 spsk grøn thai-karrypasta",
            "1 spsk neutral olie eller kokosolie",
            "1 rød peberfrugt i strimler",
            "100 g sukkerærter eller bønner",
            "1 aubergine i tern eller 1 dåse babasmajs (valgfrit)",
            "4 kaffirlimeblade, revet i strimler (eller skal af ½ lime)",
            "1–2 spsk fiskesauce",
            "1 tsk sukker",
            "Saft af ½–1 lime",
            "Håndfuld thai-basilikum eller almindelig basilikum",
            "Jasminris til servering",
            "Evt. 1–2 thailandske chilier",
        ],
        "steps": [
            "Hæld det tykke kokosfløde-lag fra toppen af dåsen i gryden med olie. Svits karrypastaen 1–2 minutter, til den dufter og olien skilles lidt.",
            "Kylling i. Vend i pastaen 2–3 minutter.",
            "Resten af kokosmælken i. Bring i let simre. Grøntsager og limeblade i. Simre 12–15 minutter, til kyllingen er mør.",
            "Smag til med fiskesauce, sukker og limsaft. Tag af varmen. Vend basilikum i.",
            "Server med jasminris. Den skal være cremet, grøn og skarp — ikke brun og mild.",
        ],
        "faq": [
            {
                "q": "Hvilken karrypasta?",
                "a": "Grøn thai-karrypasta fra glas (Mae Ploy, Aroy-D el.lign.). Start med 2 spsk — pastaer varierer i styrke.",
            },
            {
                "q": "Forskel på grøn og rød?",
                "a": "Grøn er ofte skarpere og mere urteagtig. Rød er dybere og lidt sødere. Teknikken er den samme.",
            },
            {
                "q": "Splittet sauce?",
                "a": "Fuldfed kokosmælk, og svits pastaen i fløden først. Undgå rullende kog til sidst.",
            },
            {
                "q": "Ingen thai-basilikum?",
                "a": "Almindelig basilikum lige før servering. Smagen er mildere — tilsæt evt. ekstra lime.",
            },
        ],
        "body": """Grøn thai-karry er den skarpe, grønne gryde: karrypasta, kokosmælk, kylling, basilikum.

Svits pastaen i kokosfløde. Lime til sidst. Ris ved siden af.

Det er ikke «karry» med pulver. Det er pasta og fed kokos.""",
        "tip": "Åbn kokosmælken uden at ryste. Brug det tykke lag øverst til at «stege» pastaen — det er det trick, der giver restaurant-duft.",
        "outro": """Grøn thai-karry med kylling er den cremede thailandske hverdagsgryde: grøn pasta, kokosmælk, limeblade.

Flere under [gryde-opskrifter](/opskrifter/gryde). Vil du have klar syre i stedet: [tom yum-suppe](/opskrifter/gryde/tom-yum-suppe).""",
    },
    {
        "title": "Pad krapow (kylling med thai-basilikum)",
        "slug": "pad-krapow-kylling",
        "category": "pande",
        "description": "Pad krapow opskrift — lynstegt hakket kylling med thai-basilikum, chili, hvidløg og fiskesauce. Thai basil chicken (pad krapow) på 20 minutter.",
        "prepTime": "PT10M",
        "cookTime": "PT12M",
        "totalTime": "PT22M",
        "servings": 3,
        "difficulty": "nem",
        "tags": [
            "pad krapow",
            "pad krapow opskrift",
            "thai basil chicken",
            "thai",
            "asiatisk",
            "kylling",
            "basilikum",
            "pande",
            "wok",
            "hverdagsmad",
        ],
        "imageAlt": "Pad krapow med hakket kylling, chili og thai-basilikum",
        "featured": True,
        "ingredients": [
            "400 g hakket kylling (eller svinekød)",
            "4 fed hvidløg, groft hakket",
            "3–6 thailandske chilier (eller 1–2 røde chilier), hakket",
            "1 stor håndfuld thai-basilikum (holy basil) — eller almindelig basilikum i nød",
            "2 spsk fiskesauce",
            "1 spsk sojasauce",
            "1 tsk mørk sojasauce eller ½ tsk sukker (farve/sødme)",
            "1 spsk oyster sauce (østerssauce)",
            "2 spsk vand eller fond",
            "2 spsk neutral olie",
            "Jasminris og evt. spejlæg til servering",
            "Evt. ½ løg i tynde både",
        ],
        "steps": [
            "Rør fiskesauce, soya, østerssauce, sukker/mørk soya og vand sammen i et glas.",
            "Het wok eller pande. Olie ind. Svits hvidløg og chili 20–30 sekunder — de skal dufte, ikke brænde.",
            "Hakket kylling i. Steg på høj varme under omrøring 4–5 minutter, til den er gennemstegt og lidt brunet. Evt. løg med.",
            "Sauce i. Vend 30–60 sekunder, til alt er blankt og lidt klæbrigt.",
            "Tag af varmen. Vend basilikum i — den skal bare falde sammen i varmen, ikke koge.",
            "Server over ris med spejlæg på toppen. Det er street food: ris, kød, æg, sved.",
        ],
        "faq": [
            {
                "q": "Thai-basilikum eller almindelig?",
                "a": "Holy basil (krapow) er pointen. Find den i asiatiske butikker. Almindelig basilikum virker — men tilsæt den helt til sidst, og brug mere chili.",
            },
            {
                "q": "For stærk?",
                "a": "Færre chilier, fjern frøene. Retten skal stadig have peber — pad krapow uden varme er bare hakket kylling i soya.",
            },
            {
                "q": "Svinekød i stedet?",
                "a": "Klassisk. Samme mængde, samme sauce. Hakket oksekød virker også.",
            },
            {
                "q": "Hvorfor spejlæg?",
                "a": "Fordi det er sådan, det serveres på gaden i Thailand. Blomme over ris og krapow — ikke valgfri pynt.",
            },
        ],
        "body": """Pad krapow er den hurtige thailandske chili-basilikum-pande: hakket kylling, hvidløg, hede.

Høj varme. Basilikum til sidst. Spejlæg på ris.

20 minutter. Maksimum duft. Minimum opvask.""",
        "tip": "Hak chilien og hvidløget sammen groft — ikke til pasta. Du vil have bidder, der knaser og brænder lidt på tungen.",
        "outro": """Pad krapow med kylling er thai street food på panden: chili, fiskesauce, basilikum, spejlæg.

Flere under [pande-opskrifter](/opskrifter/pande) — eller [pad thai](/opskrifter/pande/pad-thai), når nudlerne skal have tur.""",
    },
    {
        "title": "Som tam (grøn papaya-salat)",
        "slug": "som-tam-papaya-salat",
        "category": "palaeg",
        "description": "Som tam opskrift — thailandsk grøn papaya-salat med lime, fiskesauce, chili, bønner og peanuts. Syrlig som tam til grill, karry og sticky rice.",
        "prepTime": "PT25M",
        "cookTime": "PT0M",
        "totalTime": "PT25M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "som tam",
            "som tam opskrift",
            "papaya-salat",
            "grøn papaya",
            "thai",
            "asiatisk",
            "salat",
            "pålæg",
            "chili",
        ],
        "imageAlt": "Som tam — grøn papaya-salat med chili, lime og peanuts",
        "featured": True,
        "ingredients": [
            "1 grøn (umoden) papaya (ca. 600–700 g), skrællet og i fine strimler",
            "10 cherrytomater, halverede",
            "100 g grønne bønner, i 3 cm stykker (blancheret 1 minut, hvis de er tykke)",
            "2–4 thailandske chilier (eller 1 rød chili)",
            "2 fed hvidløg",
            "2 spsk fiskesauce",
            "1½–2 spsk limsaft",
            "1–1½ spsk palmesukker eller brunt sukker",
            "2 spsk ristede peanuts, groft hakkede",
            "Evt. 1 spsk tørrede rejer",
            "Evt. ½ gulerod i strimler (hvis papayaen er svær at finde — eller som ekstra crunch)",
            "Limebåde til servering",
        ],
        "steps": [
            "Skræl papayaen. Snit eller julienne i lange, tynde strimler. Undgå den hule midte med frø.",
            "I en stor mortel (eller stor skål + ske): knus chili og hvidløg groft med sukker. Tilsæt fiskesauce og limsaft. Rør til sukkeret er opløst.",
            "Tilsæt bønner. Bank let, så de knækker lidt. Tomater i — knus dem forsigtigt, så saften blander sig.",
            "Vend papaya-strimlerne i dressingen. Bank/vend, til alt er coatet — salaten skal være våd og skarp, ikke tør.",
            "Drys peanuts (og evt. tørrede rejer). Smag: mere lime, fiskesauce eller sukker efter behov. Server med det samme.",
        ],
        "faq": [
            {
                "q": "Hvor køber man grøn papaya?",
                "a": "Asiatiske grønthandlere og nogle større supermarkeder. Den skal være hård og grøn — gul, moden papaya er for sød og blød.",
            },
            {
                "q": "Ingen papaya?",
                "a": "Grove gulerodstrimler + kålstrimler i nød. Det er ikke ægte som tam, men samme dressing redder en hverdagssalat.",
            },
            {
                "q": "For stærk / for salt?",
                "a": "Færre chilier. Mere lime og en knivspids sukker. Fiskesauce justeres sidst — den er intens.",
            },
            {
                "q": "Til hvad?",
                "a": "Grillet kød, sticky rice, [pad krapow](/opskrifter/pande/pad-krapow-kylling) eller [grøn thai-karry](/opskrifter/gryde/groen-thai-karry-kylling). Den skærer igennem fedt.",
            },
        ],
        "body": """Som tam er den thailandske papaya-salat: syre, chili, fiskesauce, crunch.

Bank chili og hvidløg. Vend strimler. Peanuts til sidst.

Den skal prikke i næsen. Mild som tam er bare coleslaw med løgne.""",
        "tip": "Ingen mortel? Brug en stor skål og enden af en kagerulle. Pointen er at knuse — ikke at blendere til grød.",
        "outro": """Som tam (grøn papaya-salat) er thailandsk syre og chili uden komfur: papaya, lime, fiskesauce, peanuts.

Flere under [pålægs-opskrifter](/opskrifter/palaeg) — og [pad thai](/opskrifter/pande/pad-thai), når middagen skal være mere fyldig.""",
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
