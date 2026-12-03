#!/usr/bin/env python3
"""Batch 1 — Jul + SEO gaps (dec 2026)."""
from __future__ import annotations

import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "content/recipes"
PUBLIC = Path(__file__).resolve().parent.parent / "public/recipes"
PUBLISHED = "2026-12-03"

# Temporary covers from visually close existing recipes; replaced with unique AI later.
IMG_MAP = {
    "hvid-gloegg": PUBLIC / "gryde" / "gloegg.jpg",
    "juleboller-safran": PUBLIC / "ovn" / "lussekatter.jpg",
    "pressylte": PUBLIC / "palaeg" / "leverpostej.jpg",
    "italiensk-salat": PUBLIC / "palaeg" / "hvidkaalssalat.jpg",
    "hoensekodssalat": PUBLIC / "palaeg" / "makrelsalat.jpg",
    "juleribs-sticky-glaze": PUBLIC / "ovn" / "ribbensteg-ovn.jpg",
    "roedkaal-airfryer": PUBLIC / "gryde" / "roedkaal.jpg"
    if (PUBLIC / "gryde" / "roedkaal.jpg").exists()
    else PUBLIC / "palaeg" / "hvidkaalssalat.jpg",
    "julesalat-spidskaal-granataeble": PUBLIC / "palaeg" / "spidskaal-aeble-salat.jpg"
    if (PUBLIC / "palaeg" / "spidskaal-aeble-salat.jpg").exists()
    else PUBLIC / "palaeg" / "hvidkaalssalat.jpg",
    "peberkager": PUBLIC / "ovn" / "brunkager.jpg",
    "julefocaccia-rosmarin": PUBLIC / "ovn" / "hvidloegs-focaccia.jpg"
    if (PUBLIC / "ovn" / "hvidloegs-focaccia.jpg").exists()
    else PUBLIC / "baalmad" / "hvidloegs-focaccia-i-gryde.jpg",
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
        "title": "Hvid gløgg",
        "slug": "hvid-gloegg",
        "category": "gryde",
        "description": "Hvid gløgg — hvidvin med æble, vanilje og lyse krydderier. Mildere end klassisk rød gløgg til advent og julefrokost.",
        "prepTime": "PT10M",
        "cookTime": "PT25M",
        "totalTime": "PT35M",
        "servings": 8,
        "difficulty": "nem",
        "tags": [
            "hvid gløgg",
            "gløgg",
            "jul",
            "drikke",
            "festmad",
            "hvidvin",
            "advent",
            "gryde",
        ],
        "imageAlt": "Dampende hvid gløgg i glas med æbleskiver og kanel",
        "featured": True,
        "ingredients": [
            "1 flaske tør hvidvin (75 cl)",
            "2 dl æblejuice",
            "1 dl æblecider eller ekstra juice",
            "80 g sukker (eller efter smag)",
            "2 kanelstænger",
            "4 hele nelliker",
            "1 vaniljestang, flækket (eller 1 tsk vaniljesukker)",
            "Skal af ½ citron + ½ appelsin",
            "1 stykke frisk ingefær (2 cm), skåret",
            "½ dl snaps eller vodka (valgfrit)",
            "Æbleskiver eller rosiner til servering (valgfrit)",
        ],
        "steps": [
            "Kom hvidvin, æblejuice, cider, sukker, kanel, nelliker, vanilje, skaller og ingefær i en tung gryde.",
            "Varm langsomt op under låg — må ikke koge. Simre meget lavt 20–25 minutter, så krydderierne trækker.",
            "Smag til med sukker. Si krydderierne fra. Tilsæt snaps lige før servering, hvis du bruger den.",
            "Hold varm uden at koge. Server i varme glas med et æbleskive eller lidt rosiner i bunden.",
        ],
        "faq": [
            {
                "q": "Må hvid gløgg koge?",
                "a": "Nej. Samme regel som rød: under kogepunktet, gerne under 80 °C. Koger den, flader aromaen.",
            },
            {
                "q": "Hvilken vin?",
                "a": "Tør eller halvtor hvidvin — Riesling, Pinot Grigio eller en billig Bordeaux blanc. Undgå sød dessertvin; du styrer sukkeret selv.",
            },
            {
                "q": "Alkoholfri?",
                "a": "Erstat vinen med æblejuice + lidt hvid druesaft. Skip snaps. Krydderierne er de samme.",
            },
            {
                "q": "Forskel på rød gløgg?",
                "a": "Hvid er lysere, mere æble og vanilje. Rød er dybere med portvin og safran — se [gløgg](/opskrifter/gryde/gloegg).",
            },
        ],
        "body": """Hvid gløgg er den lyse søster til den røde: samme varme, anden farve.

Æble, vanilje, citron. Ingen portvin. Den skal duftes, ikke koges.

Lav en kande. Den forsvinder, når gæsterne tror, de «kun lige smager».""",
        "tip": "Brug en tung gryde og laveste blus. Mikrobølgeovn slår aromaen ihjel — hold den varm på kanten af komfuret.",
        "outro": """Hvid gløgg lukker advent uden den tunge røde profil: æblejuice, vanilje og stilhed under 80 °C.

Klar på mere? [Flere gryde-opskrifter](/opskrifter/gryde) — eller klassisk [rød gløgg](/opskrifter/gryde/gloegg), hvis gæsterne forventer den mørke version.""",
    },
    {
        "title": "Juleboller med safran",
        "slug": "juleboller-safran",
        "category": "ovn",
        "description": "Juleboller med safran — bløde, gyldne gærdejsboller med smør og safran. Adventsboller til kaffe og julefrokost.",
        "prepTime": "PT30M",
        "cookTime": "PT15M",
        "totalTime": "PT2H30M",
        "servings": 16,
        "difficulty": "mellem",
        "tags": [
            "juleboller",
            "safranboller",
            "safran",
            "jul",
            "brød",
            "gærdej",
            "advent",
            "ovn",
            "festmad",
        ],
        "imageAlt": "Gyldne juleboller med safran på bageplade",
        "featured": True,
        "ingredients": [
            "25 g gær",
            "2½ dl lun sødmælk",
            "½ g safran (1 brev) udrørt i 1 spsk varm mælk",
            "75 g smør, smeltet og afkølet",
            "75 g sukker",
            "1 tsk salt",
            "1 æg + 1 æg til pensling",
            "ca. 500 g hvedemel",
            "Perlesukker eller groft sukker til drys (valgfrit)",
        ],
        "steps": [
            "Opløs gæren i den lune mælk. Rør safranblanding, smør, sukker, salt og æg i.",
            "Tilsæt mel lidt ad gangen, og ælt 8–10 minutter til en blød, smidig dej. Den skal slippe skålen.",
            "Hæv tildækket 45–60 minutter, til den er fordoblet.",
            "Del i 16 stykker. Form runde boller. Læg på bagepapir med plads. Hæv 30–40 minutter mere.",
            "Pensl med sammenpisket æg. Drys perlesukker. Bag ved 200 °C varmluft 12–15 minutter, til de er dybt gyldne.",
            "Køl kort på rist. Spis lune med smør — eller dagen efter ristede.",
        ],
        "faq": [
            {
                "q": "Er det det samme som lussekatter?",
                "a": "Samme safran-gærdej-familie. Lussekatter formes som S — juleboller er runde adventsboller. Se også [lussekatter](/opskrifter/ovn/lussekatter).",
            },
            {
                "q": "Safranen er svag?",
                "a": "Udblød den i varm mælk 10 minutter før den går i dejen. Kold safran giver gul uden duft.",
            },
            {
                "q": "Kan dejen stå overnight?",
                "a": "Ja — første hævning i køleskab. Tag ud, form, og giv anden hævning i rumvarme.",
            },
            {
                "q": "Frysning?",
                "a": "Bag færdige, køl, frys. Optø og varm 5 minutter ved 160 °C.",
            },
        ],
        "body": """Juleboller med safran er advent i brødform: gul dej, smør, sukkerdrys.

Dejen skal være blød. Safranen skal have tid i varm mælk. Ovnen skal være varm.

De er bedst samme dag — men en ristet julebolle dagen efter er stadig lovlig jul.""",
        "tip": "Vej melet. For meget mel giver tørre boller. Stop, når dejen er blød og lidt klistret, ikke stiv.",
        "outro": """Juleboller med safran er den gyldne adventsbund: safran i varm mælk, blød gærdej, æggepensling.

Browse [flere ovn-opskrifter](/opskrifter/ovn), eller gå videre til [lussekatter](/opskrifter/ovn/lussekatter), hvis du vil have S-formen.""",
    },
    {
        "title": "Pressylte",
        "slug": "pressylte",
        "category": "sylte",
        "description": "Pressylte — klassisk dansk julesylte af svinekød, sky og krydderier presset i form. Kold pålæg til julefrokost.",
        "prepTime": "PT40M",
        "cookTime": "PT2H30M",
        "totalTime": "PT14H",
        "servings": 12,
        "difficulty": "svær",
        "tags": [
            "pressylte",
            "sylte",
            "hodesylte",
            "jul",
            "julefrokost",
            "pålæg",
            "svinekød",
            "dansk-klassiker",
        ],
        "imageAlt": "Skiver af pressylte på skærebræt med sennep",
        "featured": True,
        "ingredients": [
            "1,5 kg svinekæber, skankekød eller blandet kogekød (gerne med lidt skind/bindevæv)",
            "1 svinefod eller 2 gelatineblade ekstra (hvis kødet er magert)",
            "2 løg, kvart",
            "2 gulerødder",
            "1 porre, skylles",
            "10 sorte peberkorn",
            "4 hele nelliker",
            "2 laurbærblade",
            "1 tsk allehånde",
            "2 spsk groft salt (+ mere til smag)",
            "2 spsk eddike (5 %)",
            "Friskkværnet peber",
            "Evt. 4 gelatineblade, udblødte (backup)",
        ],
        "steps": [
            "Læg kød (og svinefod) i koldt vand. Bring i kog, skum godt. Tilsæt grøntsager, krydderier og salt.",
            "Simre lavt 2–2½ time, til kødet er ultramørt og slipper ben/bindevæv.",
            "Tag kødet op. Si skyen. Skum fedtet af. Kog skyen ind til ca. 6–7 dl. Smag til med salt, peber og eddike — den skal være syrlig og salt, for kødet er mildt koldt.",
            "Pluk kødet i grove strimler/tern. Bland med lidt af den varme sky. Smag igen.",
            "Læg i en brødform eller sylteform beklædt med film. Hæld sky over, så det lige dækker. Bank formen let, så luftbobler stiger.",
            "Dæk med film. Læg et bræt og vægt (konservesdåser) ovenpå. Køl mindst 8–12 timer, gerne overnight.",
            "Skær i skiver med skarp kniv. Server kold med grov sennep, syltede rødbeder og rugbrød.",
        ],
        "faq": [
            {
                "q": "Forskel på pressylte og hodesylte?",
                "a": "Samme idé: kogt svinekød i gelé. Hodesylte bruger traditionelt hoved. Pressylte er den pressede form med kæber/skank — samme teknik, mindre slagterarbejde.",
            },
            {
                "q": "Sylten sætter sig ikke?",
                "a": "For tynd sky, eller for magert kød. Kog skyen mere ind, eller tilsæt udblødte gelatineblade i den varme sky.",
            },
            {
                "q": "For salt / for flad?",
                "a": "Smag skyen varm og lidt for skarp — koldt kød dæmper smagen. Eddike er ikke til pynt.",
            },
            {
                "q": "Holdbarhed?",
                "a": "3–4 dage i køleskab, tæt pakket. Frys skiver med bagepapir imellem.",
            },
        ],
        "body": """Pressylte er julefrokostens kolde kød: sky, salt, peber, vægt.

Kog mørt. Smag skyen skarpt. Press overnight.

Det er ikke leverpostej. Det er gelé og kød i skiver.""",
        "tip": "Fedtet på toppen kan skrabes af før servering, hvis du vil have renere skiver — eller lad det sidde som en naturlig «låg».",
        "outro": """Pressylte er julefrokost uden gætteri: mør kød, indkogt sky, vægt overnight.

Videre blandt [flere sylte-opskrifter](/opskrifter/sylte) — eller [hjemmelavet leverpostej](/opskrifter/palaeg/leverpostej) til den varme ende af bordet.""",
    },
    {
        "title": "Italiensk salat",
        "slug": "italiensk-salat",
        "category": "palaeg",
        "description": "Italiensk salat — klassisk dansk pålægssalat med gulerødder, ærter, asparges og mayonnaise. Klar til julefrokost og smørrebrød.",
        "prepTime": "PT25M",
        "cookTime": "PT10M",
        "totalTime": "PT2H35M",
        "servings": 8,
        "difficulty": "nem",
        "tags": [
            "italiensk salat",
            "pålægssalat",
            "jul",
            "julefrokost",
            "smørrebrød",
            "mayonnaise",
            "tilbehør",
            "pålæg",
        ],
        "imageAlt": "Italiensk salat i skål med ærter, gulerødder og mayonnaise",
        "featured": True,
        "ingredients": [
            "3 store gulerødder, i små tern",
            "200 g frosne ærter",
            "1 dåse asparges (ca. 200 g afdryppet), skåret i stykker — eller 150 g friske, blancherede",
            "1 lille æble, i fine tern (valgfrit men klassisk)",
            "2 dl mayonnaise (gerne hjemmelavet eller neutral)",
            "2 spsk creme fraiche 18 %",
            "1 tsk dijonsennep",
            "1 tsk citronsaft",
            "½ tsk sukker",
            "Salt og hvid peber",
            "Evt. 1 spsk hakket persille",
        ],
        "steps": [
            "Kog gulerodstern i let saltet vand 4–5 minutter, til de er møre men stadig har bid. Hæld i si, og køl under koldt vand.",
            "Kom ærterne i det samme kogende vand 1 minut. Køl. Afdryp asparges godt.",
            "Bland mayonnaise, creme fraiche, sennep, citron, sukker, salt og peber til en cremet dressing.",
            "Vend gulerødder, ærter, asparges og æble i dressingen. Smag til — den skal være mild, lidt sød, lidt syrlig.",
            "Køl mindst 2 timer, gerne overnight. Rør op, og drys persille før servering.",
        ],
        "faq": [
            {
                "q": "Hvorfor hedder den italiensk?",
                "a": "Dansk frokostnavn — ikke italiensk cuisine. Det er pålægssalat med mayo, ærter og gulerod. Accepter det, og lav den godt.",
            },
            {
                "q": "For våd salat?",
                "a": "Afdryp grøntsagerne hårdt. Aspargesvand og ærtevand fortynder mayoen.",
            },
            {
                "q": "Kan den laves dagen før?",
                "a": "Ja — den bliver bedre. Rør op før servering, og justér salt/syre.",
            },
            {
                "q": "Til hvad?",
                "a": "Julefrokost, rugbrød med [leverpostej](/opskrifter/palaeg/leverpostej), eller som koldt tilbehør til kylling.",
            },
        ],
        "body": """Italiensk salat er dansk frokostkultur: mayo, ærter, gulerødder, asparges.

Den skal være cremet, ikke vandig. Køl den. Smag den kold.

Navnet er forvirrende. Smagen er det ikke.""",
        "tip": "Brug en neutral mayo. Kraftig aioli eller røget mayo stjæler den klassiske profil.",
        "outro": """Italiensk salat er julefrokostens milde pålægssalat: tern, mayo, tålmodighed i køleskabet.

Flere i samme spor: [pålægs-opskrifter](/opskrifter/palaeg) — og [hønsekødssalat](/opskrifter/palaeg/hoensekodssalat), når bordet skal have mere kød.""",
    },
    {
        "title": "Hønsekødssalat",
        "slug": "hoensekodssalat",
        "category": "palaeg",
        "description": "Hønsekødssalat — cremet pålægssalat med kogt hønsekød, asparagus og mayonnaise. Klassiker til julefrokost og smørrebrød.",
        "prepTime": "PT20M",
        "cookTime": "PT0M",
        "totalTime": "PT2H20M",
        "servings": 6,
        "difficulty": "nem",
        "tags": [
            "hønsekødssalat",
            "hønsekød",
            "pålægssalat",
            "jul",
            "julefrokost",
            "smørrebrød",
            "kylling",
            "pålæg",
        ],
        "imageAlt": "Hønsekødssalat med asparges på rugbrød",
        "featured": True,
        "ingredients": [
            "400 g kogt hønsekød eller kyllingekød, afkølet og i små tern (gerne fra [hønsekødssuppe](/opskrifter/gryde/klassisk-hoensekoedssuppe-fra-bunden))",
            "1 dåse asparges (ca. 200 g afdryppet), skåret i skiver",
            "2 dl mayonnaise",
            "2 spsk creme fraiche",
            "1 tsk dijonsennep",
            "1 tsk citronsaft",
            "½ tsk karry (valgfrit, klassisk twist)",
            "Salt og hvid peber",
            "Evt. 2 spsk finthakket purløg eller persille",
        ],
        "steps": [
            "Dup asparges tørre. Skær i skiver. Tern kødet ensartet.",
            "Rør mayonnaise, creme fraiche, sennep, citron, evt. karry, salt og peber.",
            "Vend kød og asparges i dressingen. Smag til — den skal bære salt, for rugbrødet er mildt.",
            "Køl mindst 2 timer. Rør op, drys urter, og server på smørret rugbrød.",
        ],
        "faq": [
            {
                "q": "Kylling i stedet for høne?",
                "a": "Ja. Brug kogt kyllingebryst eller lår uden skind. Høne giver dybere smag, hvis du har kogt suppe.",
            },
            {
                "q": "For tør?",
                "a": "Mere mayo eller en skvæt af kogevand/fond. Kødet skal være blankt, ikke smuldret tørt.",
            },
            {
                "q": "Karry eller ej?",
                "a": "Begge er lovlige. Uden karry er den renere; med karry er den «gammeldags frokost».",
            },
            {
                "q": "Holdbarhed?",
                "a": "2 døgn i køleskab. Lav ikke for langt frem — mayo og kød vil ikke ligge en uge.",
            },
        ],
        "body": """Hønsekødssalat er restemad, der blev klassiker: kogt kød, asparges, mayo.

Ternene skal være små. Dressingen skal binde. Køl den.

På rugbrød med agurk — eller lige ud af skålen med ske, hvis ingen ser det.""",
        "tip": "Brug kødet fra en rigtig [hønsekødssuppe](/opskrifter/gryde/hoensekoedssuppe). Det smager af mere end tørt grillbryst.",
        "outro": """Hønsekødssalat er julefrokost uden ovn: kogt kød, asparges, cremet dressing.

Se også [italiensk salat](/opskrifter/palaeg/italiensk-salat) og resten af [pålægs-opskrifterne](/opskrifter/palaeg).""",
    },
    {
        "title": "Juleribs med sticky glaze",
        "slug": "juleribs-sticky-glaze",
        "category": "ovn",
        "description": "Juleribs med sticky glaze — møre spareribs med juleagtig glasur af honning, soya, nellike og appelsin. Festmad til advent.",
        "prepTime": "PT20M",
        "cookTime": "PT2H30M",
        "totalTime": "PT3H",
        "servings": 4,
        "difficulty": "mellem",
        "tags": [
            "juleribs",
            "ribs",
            "spareribs",
            "jul",
            "glaze",
            "festmad",
            "svinekød",
            "ovn",
            "sticky",
        ],
        "imageAlt": "Møre juleribs med blank sticky glaze på fad",
        "featured": True,
        "ingredients": [
            "1,5–1,8 kg svineribs (baby back eller spare), membran fjernet",
            "2 tsk salt",
            "1 tsk peber",
            "1 tsk røget paprika",
            "1 tsk stødt kanel",
            "Glaze: 1 dl honning, ½ dl soya, 2 spsk ketchup eller tomatsauce, 2 spsk æblecidereddike, 1 spsk dijonsennep, 1 tsk stødt nellike, saft + skal af 1 appelsin, 2 fed hvidløg pressede",
        ],
        "steps": [
            "Forvarm ovnen til 150 °C. Dup ribs tørre. Gnid med salt, peber, paprika og kanel.",
            "Læg på rist over bradepande (eller i foliepakke). Bag 2 timer, til kødet næsten slipper benet.",
            "Rør glazen sammen. Pensl ribs tykt. Bag uden folie ved 200 °C 15–20 minutter, pensl én gang mere undervejs, til glazen er blank og klæbrig.",
            "Hvile 5 minutter. Skær mellem benene. Server med ekstra glaze fra panden.",
        ],
        "faq": [
            {
                "q": "Membranen under ribs?",
                "a": "Fjern den. Den bliver sej. Løft med knivspids, og træk af med køkkenrulle.",
            },
            {
                "q": "Airfryer?",
                "a": "Ja til mindre stykker: 150 °C 35–45 min, så glaze ved 190 °C 8–10 min. Hold øje — sukker brænder.",
            },
            {
                "q": "For søde?",
                "a": "Mere eddike og soya. Honning skal balancere, ikke dominere.",
            },
            {
                "q": "Tilbehør?",
                "a": "Slaw, bagte kartofler, eller [rødkål](/opskrifter/airfryer/roedkaal-airfryer). Det er fest — ikke fine china.",
            },
        ],
        "body": """Juleribs er sticky, søde, krydrede spareribs med nellike og appelsin.

Lav varme først. Glaze til sidst. Sukker brænder, hvis du har travlt.

Du spiser dem med hænderne. Servietter er ikke valgfrie.""",
        "tip": "Læg et stykke bagepapir under rist, hvis dryp brænder fast i bradepanden — ellers får du røg i stedet for julehygge.",
        "outro": """Juleribs med sticky glaze: honning, soya, nellike, appelsin — og tålmodighed ved 150 °C.

Flere feststykker under [ovn-opskrifter](/opskrifter/ovn).""",
    },
    {
        "title": "Rødkål i airfryer",
        "slug": "roedkaal-airfryer",
        "category": "airfryer",
        "description": "Rødkål i airfryer — hurtig, sød-syrlig julerødkål med æble og eddike uden lang grydesimmering.",
        "prepTime": "PT15M",
        "cookTime": "PT25M",
        "totalTime": "PT40M",
        "servings": 6,
        "difficulty": "nem",
        "tags": [
            "rødkål",
            "rødkål airfryer",
            "jul",
            "tilbehør",
            "airfryer",
            "æble",
            "julemad",
        ],
        "imageAlt": "Sød-syrlig rødkål fra airfryeren med æbletern",
        "featured": True,
        "ingredients": [
            "600 g rødkål, fint snittet",
            "1 æble, i tern",
            "1 lille løg, fint hakket",
            "2 spsk smør eller andefedt",
            "2 spsk rødvinseddike eller æblecidereddike",
            "1 spsk rødvin eller ribssaft (valgfrit)",
            "1 spsk sukker eller ribsgelé",
            "1 tsk salt",
            "½ tsk peber",
            "2 hele nelliker eller 1 knivspids stødt",
            "1 kanelstang (valgfrit)",
        ],
        "steps": [
            "Vend rødkål, æble, løg, fedt, eddike, vin/saft, sukker, salt, peber og nellike i en skål.",
            "Hæld i en ildfast form eller airfryer-liner der passer i kurven. Læg kanelstangen i.",
            "Airfry 160 °C i 15 minutter. Rør godt. 8–12 minutter mere, til kålen er mør men ikke grød.",
            "Smag til med eddike, sukker og salt. Fjern kanel. Server lun til flæskesteg, and eller ribs.",
        ],
        "faq": [
            {
                "q": "Samme som klassisk gryderødkål?",
                "a": "Samme smagsretning, kortere tid. Gryden giver dybere simmer — airfryer er hverdags- og småhold-versionen.",
            },
            {
                "q": "For tør?",
                "a": "Mere fedt eller en skvæt vand/saft midtvejs. Kurven blæser fugt væk.",
            },
            {
                "q": "Kan den laves dagen før?",
                "a": "Ja. Varm 3–4 minutter ved 150 °C, eller i gryde. Smagen bliver ofte bedre.",
            },
            {
                "q": "Ribsgelé?",
                "a": "Klassisk dansk sødme. Honning virker også — men gele giver mere «jul».",
            },
        ],
        "body": """Rødkål i airfryer er jul uden to timers gryde: snit, syre, sødme, varme.

Rør midtvejs. Smag til til sidst. Nellike er ikke valgfri, hvis du vil have juleduft.

Den skal være blank og sød-syrlig — ikke grå kogekål.""",
        "tip": "Snit kålen fint. Store stykker bliver hårde i midten og brændte i kanten.",
        "outro": """Rødkål i airfryer lukker juletilbehøret på under 40 minutter: æble, eddike, nellike.

Find mere under [airfryer-opskrifter](/opskrifter/airfryer) — eller [juleribs](/opskrifter/ovn/juleribs-sticky-glaze) til hovedrollen.""",
    },
    {
        "title": "Julesalat med spidskål, granatæble og valnød",
        "slug": "julesalat-spidskaal-granataeble",
        "category": "palaeg",
        "description": "Julesalat med spidskål, granatæble og valnød — sprød, syrlig vintersalat til julebord, and og flæskesteg.",
        "prepTime": "PT20M",
        "cookTime": "PT0M",
        "totalTime": "PT20M",
        "servings": 6,
        "difficulty": "nem",
        "tags": [
            "julesalat",
            "spidskål",
            "granatæble",
            "valnød",
            "jul",
            "salat",
            "tilbehør",
            "vegetar",
        ],
        "imageAlt": "Julesalat med spidskål, granatæblekerner og ristede valnødder",
        "featured": True,
        "ingredients": [
            "½ spidskål (ca. 400 g), meget fint snittet",
            "Kerner af 1 granatæble",
            "75 g valnødder, groft hakkede og let ristede",
            "1 lille æble, i tynde både (valgfrit)",
            "Dressing: 3 spsk olivenolie, 1 spsk æblecidereddike, 1 tsk dijonsennep, 1 tsk honning, salt og peber",
            "Evt. 50 g blåskimmel eller feta i smuler",
        ],
        "steps": [
            "Snit spidskålen fint. Rist valnødderne tørt på pande 2–3 minutter.",
            "Pisk dressingen. Vend kålen godt — massage 30 sekunder, så den falder lidt sammen.",
            "Vend granatæble, valnødder og æble i. Smag til med salt og syre.",
            "Drys ost over lige før servering, hvis du bruger den. Server med det samme for maksimal knas.",
        ],
        "faq": [
            {
                "q": "Spidskål eller hvidkål?",
                "a": "Spidskål er mildere og sødere — bedre til rå julesalat. Hvidkål virker, men skal snittes endnu finere.",
            },
            {
                "q": "Kan den stå?",
                "a": "Kål og dressing ja i et par timer. Granatæble og nødder lige før — ellers bløder farven, og nødderne bliver bløde.",
            },
            {
                "q": "Til hvad?",
                "a": "And, flæskesteg, [juleribs](/opskrifter/ovn/juleribs-sticky-glaze), eller som frisk afbrek på julefrokostbordet.",
            },
            {
                "q": "Nøddeallergi?",
                "a": "Skip valnødder, eller brug ristede græskarkerner.",
            },
        ],
        "body": """Julesalat med spidskål er det friske på bordet: knas, syre, sødme fra granatæble.

Fin snit. God dressing. Nødder til sidst.

Den redder et tungt julemåltid uden at smage «sundhedsprædiken».""",
        "tip": "Fjern den hårde stok midt i spidskålet. Den er bitter og sej i en rå salat.",
        "outro": """Julesalat med spidskål, granatæble og valnød: sprød kål, syre, fest uden mayo.

Mere kål: [spidskål-æble-salat](/opskrifter/palaeg/spidskaal-aeble-salat) og [pålægs-opskrifter](/opskrifter/palaeg).""",
    },
    {
        "title": "Peberkager",
        "slug": "peberkager",
        "category": "ovn",
        "description": "Peberkager — tynde, krydrede julesmåkager med peber, kanel og ingefær. Sprøde pepperkager til dåsen og adventskaffen.",
        "prepTime": "PT25M",
        "cookTime": "PT10M",
        "totalTime": "PT3H",
        "servings": 60,
        "difficulty": "nem",
        "tags": [
            "peberkager",
            "pepperkager",
            "småkager",
            "jul",
            "dessert",
            "peber",
            "ovn",
            "festmad",
        ],
        "imageAlt": "Stablede peberkager med groft sukker på toppen",
        "featured": True,
        "ingredients": [
            "250 g hvedemel",
            "125 g smør, blødt",
            "100 g farin",
            "50 g lys sirup",
            "1 æg",
            "1 tsk stødt kanel",
            "1 tsk stødt ingefær",
            "½ tsk friskkværnet sort peber",
            "½ tsk stødt nellike",
            "½ tsk bagepulver",
            "1 knivspids salt",
            "Evt. groft sukker til drys",
        ],
        "steps": [
            "Rør smør, farin og sirup luftigt. Rør æg i.",
            "Bland mel, krydderier, bagepulver og salt. Ælt til en ensartet dej.",
            "Form en eller to pølser. Pak i film. Køl mindst 2 timer.",
            "Skær tynde skiver (ca. 3 mm), eller rul ud og stik ud. Læg på bagepapir. Drys evt. groft sukker.",
            "Bag ved 175 °C varmluft 8–10 minutter, til kantene er mørke gyldne. Køl på rist — de sprøder op.",
        ],
        "faq": [
            {
                "q": "Peberkager vs pebernødder?",
                "a": "Pebernødder er små, runde og knasende. Peberkager er flade småkager med tydelig peber. Begge er jul — se også [pebernødder](/opskrifter/ovn/pebernoedder).",
            },
            {
                "q": "For milde?",
                "a": "Mere friskkværnet peber og ingefær. Stødt peber fra posen er for høfligt.",
            },
            {
                "q": "Dejen er sej at rulle?",
                "a": "For varm. Køl igen. Eller skær skiver af en kold pølse — hurtigere og mere ensartet.",
            },
            {
                "q": "Holdbarhed?",
                "a": "2–3 uger i tæt dåse. Smagen bliver mere peberagtig efter et par dage.",
            },
        ],
        "body": """Peberkager er den peber-skarpe julesmåkage: tynd, gylden, med bid.

Sirup, farin, sort peber. Kold dej. Tynde skiver.

De skal knække. Bløde peberkager er bare mislykkede cookies.""",
        "tip": "Kværn peberen frisk. Færdigstødt peber smager støvet — frisk peber smager jul.",
        "outro": """Peberkager fylder dåsen med kanel, ingefær og rigtig peber.

Flere småkager: [brunkager](/opskrifter/ovn/brunkager) og [ovn-opskrifter](/opskrifter/ovn).""",
    },
    {
        "title": "Julefocaccia med rosmarin og flagesalt",
        "slug": "julefocaccia-rosmarin",
        "category": "ovn",
        "description": "Julefocaccia med rosmarin og flagesalt — luftig focaccia med olivenolie, rosmarin og festligt drys. Brød til julebord og gløgg.",
        "prepTime": "PT25M",
        "cookTime": "PT25M",
        "totalTime": "PT3H",
        "servings": 8,
        "difficulty": "nem",
        "tags": [
            "julefocaccia",
            "focaccia",
            "jul",
            "brød",
            "rosmarin",
            "ovn",
            "festmad",
            "vegetar",
        ],
        "imageAlt": "Gylden julefocaccia med rosmarin og flagesalt",
        "featured": True,
        "ingredients": [
            "500 g hvedemel",
            "7 g tørgær (eller 25 g gær)",
            "3½ dl lunkent vand",
            "2 tsk salt",
            "1 tsk sukker",
            "4 spsk olivenolie + ekstra til formen og toppen",
            "3–4 kviste frisk rosmarin",
            "Flagesalt",
            "Evt. 1 spsk honning til pensling (valgfrit juleglans)",
        ],
        "steps": [
            "Rør gær ud i det lunkne vand med sukker. Tilsæt mel, salt og 2 spsk olie. Ælt 5–8 minutter til en blød, klistret dej.",
            "Hæv i oliet skål 60–90 minutter, til den er boblende og fordoblet.",
            "Hæld 2 spsk olie i et bradepande (ca. 25×35 cm). Tip dejen i. Stræk den forsigtigt ud med oliede fingre. Hæv 30–45 minutter mere.",
            "Tryk dybe huller med fingrene. Dryp olie i hullerne. Stik rosmarin ned. Drys flagesalt. Evt. pensl let med honning blandet med olie.",
            "Bag ved 220 °C 22–25 minutter, til den er dybt gylden og sprød i bunden. Køl kort på rist. Skær i firkanter.",
        ],
        "faq": [
            {
                "q": "Hvorfor «jule»-focaccia?",
                "a": "Samme dej — men rosmarin, flagesalt og evt. honning til adventsbordet. Server med [hvid gløgg](/opskrifter/gryde/hvid-gloegg) eller rød.",
            },
            {
                "q": "Dejen er for våd?",
                "a": "Focaccia skal være klistret. Olie på hænderne, ikke ekstra mel i mængder.",
            },
            {
                "q": "Kan den fryses?",
                "a": "Ja. Skær i stykker, frys, og varm 5–8 minutter ved 180 °C.",
            },
            {
                "q": "Topping-idéer?",
                "a": "Karamelliserede rødløg, feta, eller tynde æbleskiver med rosmarin til en sødere jul.",
            },
        ],
        "body": """Julefocaccia er festbrød uden formsans: olie, huller, rosmarin, flagesalt.

Dejen skal boble. Ovnen skal være hot. Bundens knas er pointen.

Skær store firkanter. Lad folk rive dem midt over.""",
        "tip": "Olie formen generøst. Det er det, der giver den stegte, sprøde bund — ikke bare mere mel.",
        "outro": """Julefocaccia med rosmarin og flagesalt: boblende dej, dybe huller, hot ovn.

Mere brød under [ovn-opskrifter](/opskrifter/ovn).""",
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
