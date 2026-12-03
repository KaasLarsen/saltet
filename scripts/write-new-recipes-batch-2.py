#!/usr/bin/env python3
"""Batch 2 — Spidskål, rucola, ærter + urteolie (dec 2026)."""
from __future__ import annotations

import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "content/recipes"
PUBLIC = Path(__file__).resolve().parent.parent / "public/recipes"
PUBLISHED = "2026-12-03"

# Temporary covers from visually close existing recipes; replaced with unique AI later.
IMG_MAP = {
    "lynstegt-spidskaal-wok-kylling": PUBLIC / "pande" / "wok-kylling-groentsager.jpg"
    if (PUBLIC / "pande" / "wok-kylling-groentsager.jpg").exists()
    else PUBLIC / "pande" / "lynstegt-spidskaal-chili-hvidloeg.jpg",
    "bagte-spidskaalsbaade-tahin": PUBLIC / "airfryer" / "karamelliseret-spidskaal-parmesan.jpg"
    if (PUBLIC / "airfryer" / "karamelliseret-spidskaal-parmesan.jpg").exists()
    else PUBLIC / "dips" / "tahin-dressing.jpg",
    "simreret-spidskaal-poelser-sennep": PUBLIC / "gryde" / "one-pot-kartoffel-poelse-sennep.jpg"
    if (PUBLIC / "gryde" / "one-pot-kartoffel-poelse-sennep.jpg").exists()
    else PUBLIC / "pande" / "sennepsdeller-stuvet-spidskaal.jpg",
    "spidskaalstacos-stegt-fisk": PUBLIC / "airfryer" / "spidskaals-tacoskaller.jpg"
    if (PUBLIC / "airfryer" / "spidskaals-tacoskaller.jpg").exists()
    else PUBLIC / "plancha" / "baja-fish-tacos-plancha.jpg",
    "rucolasmor": PUBLIC / "dips" / "rucolapesto.jpg"
    if (PUBLIC / "dips" / "rucolapesto.jpg").exists()
    else PUBLIC / "dips" / "persillesmoer.jpg",
    "pastasalat-rucola-feta": PUBLIC / "gryde" / "one-pot-orzo-feta-spinat.jpg"
    if (PUBLIC / "gryde" / "one-pot-orzo-feta-spinat.jpg").exists()
    else PUBLIC / "pande" / "cremet-pasta-kylling-soltoerrede-tomater.jpg",
    "rucola-kartoffelsuppe": PUBLIC / "gryde" / "kartoffel-porresuppe.jpg"
    if (PUBLIC / "gryde" / "kartoffel-porresuppe.jpg").exists()
    else PUBLIC / "dips" / "rucolapesto.jpg",
    "purloegsolie": PUBLIC / "dips" / "persilleolie.jpg"
    if (PUBLIC / "dips" / "persilleolie.jpg").exists()
    else PUBLIC / "dips" / "dildolie.jpg",
    "aertepure-mynte": PUBLIC / "gryde" / "selleripure.jpg"
    if (PUBLIC / "gryde" / "selleripure.jpg").exists()
    else PUBLIC / "dips" / "edamame-hummus.jpg",
    "aertehummus": PUBLIC / "dips" / "edamame-hummus.jpg"
    if (PUBLIC / "dips" / "edamame-hummus.jpg").exists()
    else PUBLIC / "dips" / "hummus.jpg",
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
        "title": "Lynstegt spidskål i wok med kylling, ingefær og soja",
        "slug": "lynstegt-spidskaal-wok-kylling",
        "category": "pande",
        "description": "Lynstegt spidskål i wok med kylling, ingefær og soja — sprød kål, saftig kylling og skarp asiatisk finish på under 25 minutter.",
        "prepTime": "PT15M",
        "cookTime": "PT12M",
        "totalTime": "PT27M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "spidskål",
            "kylling",
            "wok",
            "ingefær",
            "soja",
            "pande",
            "asiatisk",
            "hurtig mad",
            "aftensmad",
        ],
        "imageAlt": "Lynstegt spidskål i wok med kyllingestrimler, ingefær og soja",
        "featured": True,
        "ingredients": [
            "400 g kyllingebryst eller -lår, i tynde strimler",
            "½ spidskål (ca. 400 g), i grove strimler",
            "1 bundt forårsløg, skåret i skrå stykker",
            "2 spsk frisk ingefær, finthakket",
            "3 fed hvidløg, finthakket",
            "2 spsk neutrale olie + 1 tsk sesamolie",
            "3 spsk soja",
            "1 spsk riseddike eller lime",
            "1 tsk honning eller sukker",
            "Evt. 1 frisk chili, tyndt skåret",
            "Sesamfrø og koriander til servering",
            "Ris eller nudler tilbehør",
        ],
        "steps": [
            "Dup kyllingen tør. Vend med 1 spsk soja og lidt peber. Varm wok eller bred pande rygende hot med olie.",
            "Steg kyllingen i 1–2 lag 3–4 minutter, til den er gylden og næsten gennemstegt. Tag op på tallerken.",
            "Kom mere olie i. Lynsteg spidskålen 2–3 minutter under omrøring — kanterne skal have farve, midten bid.",
            "Skub kålen til siden. Svits ingefær, hvidløg, chili og forårsløg 20–30 sekunder.",
            "Vend kyllingen tilbage. Tilsæt resten af soja, eddike/lime, honning og sesamolie. Ryst 30–60 sekunder.",
            "Drys sesam og koriander over. Server straks over ris eller nudler.",
        ],
        "faq": [
            {
                "q": "Wok eller pande?",
                "a": "Begge virker. Wok giver mere varme i midten; en bred støbejernspande giver mere stegeskorpe. Det vigtige er høj varme og plads.",
            },
            {
                "q": "Kålen bliver våd?",
                "a": "For kold pande eller for meget i ét lag. Steg i portioner, og undgå at dække med låg.",
            },
            {
                "q": "Kan jeg bruge andet kød?",
                "a": "Ja — svinekød, rejer eller tofu. Samme timing: protein først, kål efter, aroma til sidst.",
            },
            {
                "q": "Mere sauce?",
                "a": "Bland 2 spsk soja + 1 spsk vand + ½ tsk majsstivelse, og tilsæt i sidste minut. Den skal glaze — ikke svømme.",
            },
        ],
        "body": """Lynstegt spidskål i wok er hverdagsasiatisk uden takeaway: hot pande, tynde strimler, kort tid.

Kylling først. Kål bagefter. Ingefær og hvidløg til sidst — ellers brænder de.

Server over ris. Spis med det samme, mens kålen stadig knaser.""",
        "tip": "Skær kyllingen på tværs af fibrene i tynde strimler. Tykt kød steger færdigt, før kålen når farve.",
        "outro": """Lynstegt spidskål i wok med kylling, ingefær og soja: høj varme, soja, sesam — og kål med bid.

Mere under [pande-opskrifter](/opskrifter/pande) — eller [lynstegt spidskål med chili](/opskrifter/pande/lynstegt-spidskaal-chili-hvidloeg), hvis kødet skal ud.""",
    },
    {
        "title": "Bagte spidskålsbåde med tahindressing og sesam",
        "slug": "bagte-spidskaalsbaade-tahin",
        "category": "ovn",
        "description": "Bagte spidskålsbåde med tahindressing og sesam — karamelliserede kålkvart med nøddeagtig dressing. Vegetarisk ovnret på 35 minutter.",
        "prepTime": "PT10M",
        "cookTime": "PT25M",
        "totalTime": "PT35M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "spidskål",
            "tahin",
            "sesam",
            "ovn",
            "vegetar",
            "tilbehør",
            "bagt spidskål",
            "aftensmad",
        ],
        "imageAlt": "Bagte spidskålsbåde med tahindressing og ristet sesam",
        "featured": True,
        "ingredients": [
            "1 spidskål, skåret i 6–8 både gennem stokken",
            "3 spsk olivenolie",
            "1 tsk salt",
            "½ tsk peber",
            "½ tsk spidskommen (valgfrit)",
            "Dressing: 3 spsk tahin, saft af 1 citron, 1 fed hvidløg presset, 2–4 spsk koldt vand, ½ tsk salt, 1 tsk honning",
            "2 spsk sesamfrø, let ristede",
            "Evt. chili-flager og frisk persille",
        ],
        "steps": [
            "Forvarm ovnen til 220 °C. Læg kålbådene på bagepapir. Pensl med olie. Krydr med salt, peber og evt. spidskommen.",
            "Bag 20–25 minutter, til kanterne er mørke gyldne og midten er mør men ikke grød. Vend evt. midtvejs, hvis de bruner ujævnt.",
            "Pisk tahin, citron, hvidløg, honning og salt. Tilsæt vand lidt ad gangen, til dressingen er cremet og hældbar.",
            "Læg bådene på fad. Dryp tahindressing over. Drys sesam, chili og persille. Server lune.",
        ],
        "faq": [
            {
                "q": "Skal stokken blive siddende?",
                "a": "Ja — den holder bådene sammen. Skær gennem stokken, så hver båd har en kerne.",
            },
            {
                "q": "Tahinen bliver stiv?",
                "a": "Normal. Citron og koldt vand løsner den. Rør grundigt — den bliver først tykkere, så cremet.",
            },
            {
                "q": "Airfryer?",
                "a": "Ja i mindre portioner: 190 °C 12–15 minutter. Hold øje med kanterne.",
            },
            {
                "q": "Til hvad?",
                "a": "Som vegetarisk hovedret med quinoa, eller tilbehør til fisk, kylling og lam. Se også [tahin-dressing](/opskrifter/dips/tahin-dressing).",
            },
        ],
        "body": """Bagte spidskålsbåde er ovnens enkle trick: høj varme, olie, salt — og tahin der binder det hele.

Kanterne skal brune. Midten skal give efter. Dressingen skal være syrlig.

Det er vegetarisk mad, der lugter af restaurant uden at kræve teknik.""",
        "tip": "Læg bådene med snitfladen ned i starten, hvis du vil have mere stegeskorpe — vend dem midtvejs for jævn farve.",
        "outro": """Bagte spidskålsbåde med tahindressing og sesam: karamel i ovnen, nøddeagtig finish.

Browse [ovn-opskrifter](/opskrifter/ovn) — eller [spidskål-æble-salat](/opskrifter/palaeg/spidskaal-aeble-salat), hvis du vil have den rå version.""",
    },
    {
        "title": "Simreret spidskål med pølser og sennep",
        "slug": "simreret-spidskaal-poelser-sennep",
        "category": "gryde",
        "description": "Simreret spidskål med pølser og sennep — blød kål, brune pølser og skarp sennep i én gryde. Dansk hverdagsgryde på ca. 40 minutter.",
        "prepTime": "PT15M",
        "cookTime": "PT30M",
        "totalTime": "PT45M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "spidskål",
            "pølser",
            "sennep",
            "gryde",
            "one-pot",
            "aftensmad",
            "dansk",
            "simreret",
        ],
        "imageAlt": "Simreret spidskål i gryde med brune pølser og sennep",
        "featured": True,
        "ingredients": [
            "1 spidskål (ca. 800 g), i grove strimler",
            "6–8 gode pølser (medister, wiener eller grillpølser)",
            "1 stort løg, i både",
            "2 fed hvidløg, hakket",
            "2 spsk smør eller olie",
            "2 dl bouillon eller vand",
            "2 spsk dijonsennep + 1 spsk grov sennep",
            "1 spsk æblecidereddike",
            "1 tsk sukker eller honning",
            "1 tsk salt + peber",
            "Evt. 1 tsk kommen eller karry",
            "Frisk persille til servering",
        ],
        "steps": [
            "Brun pølserne i smør i en bred gryde 4–5 minutter, til de har farve. Tag op.",
            "Svits løg i fedtet 3–4 minutter. Tilsæt hvidløg 30 sekunder.",
            "Kom spidskålen i. Vend godt. Tilsæt bouillon, sennep, eddike, sukker, salt og peber.",
            "Læg pølserne ovenpå. Låg på. Simre lavt 20–25 minutter, til kålen er blød men ikke grød.",
            "Smag til — mere sennep og eddike, hvis den er flad. Drys persille. Server med kogte kartofler eller rugbrød.",
        ],
        "faq": [
            {
                "q": "Hvilke pølser?",
                "a": "Medister til klassisk dansk, wiener til mildere, chorizo til mere kant. Undgå de billigste vandpølser — de bløder for meget ud.",
            },
            {
                "q": "For våd gryde?",
                "a": "Tag låget af de sidste 5 minutter, eller kog ind uden låg. Kålen afgiver væske.",
            },
            {
                "q": "Kan den laves dagen før?",
                "a": "Ja. Smagen bliver dybere. Varm forsigtigt, og frisk op med sennep.",
            },
            {
                "q": "Vegetarisk?",
                "a": "Skip pølser, tilsæt hvide bønner eller røget tofu, og brug vegetarbouillon. Sennep og eddike bærer stadig retten.",
            },
        ],
        "body": """Simreret spidskål med pølser er grydemad uden drama: brun, simre, smag til med sennep.

Kålen skal falde sammen. Pølserne skal have skorpe først.

Det er hverdag, der smager af søndag — især med kartofler ved siden af.""",
        "tip": "Smag sennepen til til sidst. Kogt sennep mister skarphed — en ekstra ske dijon lige før servering redder retten.",
        "outro": """Simreret spidskål med pølser og sennep: én gryde, brunede pølser, skarp finish.

Flere i samme spor under [gryde-opskrifter](/opskrifter/gryde) — fx [one-pot kartoffel-pølse-sennep](/opskrifter/gryde/one-pot-kartoffel-poelse-sennep).""",
    },
    {
        "title": "Spidskålstacos med stegt fisk, lime og koriander",
        "slug": "spidskaalstacos-stegt-fisk",
        "category": "pande",
        "description": "Spidskålstacos med stegt fisk, lime og koriander — sprøde kålskaller, paneret fisk og frisk topping. Let tacoaften uden tortilla.",
        "prepTime": "PT20M",
        "cookTime": "PT15M",
        "totalTime": "PT35M",
        "servings": 4,
        "difficulty": "mellem",
        "tags": [
            "spidskål",
            "tacos",
            "fisk",
            "lime",
            "koriander",
            "pande",
            "lavkulhydrat",
            "aftensmad",
        ],
        "imageAlt": "Spidskålstacos fyldt med stegt fisk, lime og frisk koriander",
        "featured": True,
        "ingredients": [
            "1 spidskål — yderste store blade til «skaller» (8–12 blade)",
            "500 g hvid fisk (torsk, sej, kulmule), i portioner",
            "1 dl mel eller majsmel",
            "1 tsk salt, 1 tsk røget paprika, ½ tsk peber",
            "Olie til stegning",
            "Dressing: 1½ dl creme fraiche eller yoghurt, saft + skal af 1 lime, ½ tsk salt",
            "1 avocado i skiver (valgfrit)",
            "1 lille rødløg, fint snittet",
            "1 dl frisk koriander",
            "Evt. chili og ekstra limebåde",
        ],
        "steps": [
            "Træk store, hele blade af spidskålet. Skyl, og dup tørre. Skær den tykkeste ribbe ned, så bladene bøjer som taco-skaller.",
            "Bland mel, salt, paprika og peber. Vend fisken i blandingen.",
            "Steg fisken i hot olie 2–3 minutter på hver side, til den er gylden og flager. Tag op på køkkenrulle.",
            "Rør lime-dressing. Bræk fisken i store stykker.",
            "Fyld kålbladene med fisk, dressing, avocado, rødløg og koriander. Sprøjt lime over. Spis med det samme.",
        ],
        "faq": [
            {
                "q": "Bladene knækker?",
                "a": "Brug de yderste, større blade. Blanchér 10 sekunder i kogende vand, hvis de er for stive — køl i isvand, og dup tørre.",
            },
            {
                "q": "Kan jeg bage skallerne?",
                "a": "Ja — se også [spidskåls-tacoskaller](/opskrifter/airfryer/spidskaals-tacoskaller) i airfryer for mere knas.",
            },
            {
                "q": "Anden fisk?",
                "a": "Laks virker. Rejer også — steg dem 1–2 minutter. Undgå meget fed, våd fisk uden panering.",
            },
            {
                "q": "Uden koriander?",
                "a": "Brug persille og lidt mynte. Lime er ikke valgfri — den skærer fedmet.",
            },
        ],
        "body": """Spidskålstacos er tacoaften uden tortilla: sprøde blade, stegt fisk, lime.

Panér fisken let. Steg hot. Fyld lige før bordet.

Det drypper. Det er meningen. Servietter frem.""",
        "tip": "Salt fisken 10 minutter før panering, og dup tør igen. Mindre stænk, mere skorpe.",
        "outro": """Spidskålstacos med stegt fisk, lime og koriander: kål som skal, fisk med skorpe, syre på toppen.

Mere under [pande-opskrifter](/opskrifter/pande) — eller [skindstegt torsk](/opskrifter/pande/skindstegt-torsk-sennepssovs-roedbeder), hvis du vil have klassisk fiskepande.""",
    },
    {
        "title": "Rucolasmør med citron og hvidløg",
        "slug": "rucolasmor",
        "category": "dips",
        "description": "Rucolasmør med citron og hvidløg — peberagtigt urtesmør til steak, toast og grillede grøntsager. Klar på 10 minutter.",
        "prepTime": "PT10M",
        "cookTime": "PT0M",
        "totalTime": "PT10M",
        "servings": 8,
        "difficulty": "nem",
        "tags": [
            "rucola",
            "rucolasmør",
            "smør",
            "citron",
            "hvidløg",
            "dips",
            "tilbehør",
            "grill",
        ],
        "imageAlt": "Grønt rucolasmør med citronskal på smørbræt",
        "featured": True,
        "ingredients": [
            "150 g smør, blødt (rumtemperatur)",
            "40 g rucola, groft hakket",
            "1 fed hvidløg, presset eller meget fint hakket",
            "Skal af 1 citron + 1 tsk citronsaft",
            "½ tsk flagesalt",
            "Friskkværnet peber",
            "Evt. 1 spsk revet parmesan",
        ],
        "steps": [
            "Hak rucola fint — jo finere, jo grønnere smør.",
            "Rør smør luftigt med en ske eller gaffel. Vend rucola, hvidløg, citronskal, saft, salt og peber i.",
            "Smag til. Mere citron mildner bitterheden; mere salt løfter det hele.",
            "Form en pølse i film, eller kom i skål. Køl 20 minutter, hvis det skal skæres i skiver — eller brug blødt med det samme.",
        ],
        "faq": [
            {
                "q": "Forskel på rucolapesto?",
                "a": "Pesto er olie + ost + nødder. Rucolasmør er smør først — bedre til steak, majs og varmt brød. Se [rucolapesto](/opskrifter/dips/rucolapesto).",
            },
            {
                "q": "For bittert?",
                "a": "Mere citronsaft og en knivspids sukker — eller bland 50/50 med persille.",
            },
            {
                "q": "Holdbarhed?",
                "a": "5–7 dage i køleskab. Frys pølsen i skiver med bagepapir imellem.",
            },
            {
                "q": "Til hvad?",
                "a": "Stegt bøf, bagte kartofler, toast, grillmajs, fisk og omelet.",
            },
        ],
        "body": """Rucolasmør er den pebergrønne klat: smør, rucola, citron, hvidløg.

Smørret skal være blødt. Rucolaen skal hakkes fin. Salt er ikke valgfrit.

Læg en skive på hot kød. Den smelter. Retten er færdig.""",
        "tip": "Tør rucolaen godt efter skyl. Vandige blade gør smørret gråt og løst.",
        "outro": """Rucolasmør med citron og hvidløg: peberagtig finish til steak og toast.

Flere dips og smør under [dips-opskrifter](/opskrifter/dips) — fx [hvidløgssmør](/opskrifter/dips/hvidloegssmoer) og [persillesmør](/opskrifter/dips/persillesmoer).""",
    },
    {
        "title": "Pastasalat med rucola, soltørrede tomater og feta",
        "slug": "pastasalat-rucola-feta",
        "category": "palaeg",
        "description": "Pastasalat med rucola, soltørrede tomater og feta — sprød, syrlig og mættende salat til madpakke, buffet og grillbord.",
        "prepTime": "PT15M",
        "cookTime": "PT12M",
        "totalTime": "PT30M",
        "servings": 6,
        "difficulty": "nem",
        "tags": [
            "pastasalat",
            "rucola",
            "feta",
            "soltørrede tomater",
            "pålæg",
            "madpakke",
            "salat",
            "vegetar",
        ],
        "imageAlt": "Pastasalat med rucola, soltørrede tomater og smuldret feta",
        "featured": True,
        "ingredients": [
            "300 g kort pasta (penne, fusilli eller orzo)",
            "80 g rucola",
            "100 g soltørrede tomater i olie, afdryppet og snittet",
            "150 g feta, smuldret",
            "½ rødløg, meget fint snittet",
            "Dressing: 4 spsk olivenolie (gerne fra tomatglasset), 2 spsk rødvinseddike eller citron, 1 tsk dijonsennep, 1 fed hvidløg presset, salt og peber",
            "Evt. 2 spsk pinjekerner, ristede",
            "Evt. frisk basilikum",
        ],
        "steps": [
            "Kog pastaen al dente i saltet vand. Hæld fra, og skyl kort under koldt vand. Dup/afdryp godt.",
            "Pisk dressingen. Vend den i den lune pasta, så den suger smag.",
            "Vend soltørrede tomater, rødløg og halvdelen af fetaen i. Køl 10–15 minutter.",
            "Lige før servering: vend rucola og resten af fetaen i. Drys pinjekerner og basilikum. Smag til med salt og syre.",
        ],
        "faq": [
            {
                "q": "Kan den stå overnight?",
                "a": "Pasta og dressing ja. Rucola først lige før — ellers bliver den slatten og bitter.",
            },
            {
                "q": "Hvilken pasta?",
                "a": "Korte former med riller holder dressingen bedst. Undgå meget tynd spaghetti.",
            },
            {
                "q": "Uden feta?",
                "a": "Mozzarella, ricotta salata eller kikærter. Behold syren — salaten skal skære.",
            },
            {
                "q": "Til hvad?",
                "a": "Madpakke, grillbuffet, kold frokost, eller tilbehør til kylling og pølser.",
            },
        ],
        "body": """Pastasalat med rucola er den salat, der mætter: pasta, fed feta, søde tomater, bitter grøn.

Dress pastaen lun. Rucola til sidst. Smag til kold.

Den er bedre efter en times køleskab — minus bladene.""",
        "tip": "Brug olien fra de soltørrede tomater i dressingen. Den er gratis smag.",
        "outro": """Pastasalat med rucola, soltørrede tomater og feta: syre, salt, knas — klar til madpakke og buffet.

Mere under [pålægs-opskrifter](/opskrifter/palaeg).""",
    },
    {
        "title": "Rucola- og kartoffelsuppe",
        "slug": "rucola-kartoffelsuppe",
        "category": "gryde",
        "description": "Rucola- og kartoffelsuppe — cremet, pebergrøn kartoffelsuppe med rucola blendet i til sidst. Nem hverdagssuppe på 35 minutter.",
        "prepTime": "PT10M",
        "cookTime": "PT25M",
        "totalTime": "PT35M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "rucola",
            "kartoffelsuppe",
            "suppe",
            "gryde",
            "vegetar",
            "cremet",
            "hverdagsmad",
        ],
        "imageAlt": "Skål med grøn rucola- og kartoffelsuppe med olivenolie",
        "featured": True,
        "ingredients": [
            "600 g kartofler, skrællet og i tern",
            "1 løg, hakket",
            "2 fed hvidløg, hakket",
            "2 spsk smør eller olie",
            "1 liter grøntsags- eller kyllingebouillon",
            "100 g rucola",
            "1 dl fløde eller creme fraiche (valgfrit)",
            "Saft af ½ citron",
            "Salt og peber",
            "Evt. parmesan og olivenolie til servering",
        ],
        "steps": [
            "Svits løg i smør 4–5 minutter uden farve. Tilsæt hvidløg 30 sekunder.",
            "Kom kartofler og bouillon i. Kog op, og simre 15–20 minutter, til kartoflerne er meget møre.",
            "Tag gryden af varmen. Tilsæt rucola. Blend glat — eller rustikt, hvis du foretrækker tekstur.",
            "Rør fløde i, hvis du bruger den. Smag til med salt, peber og citron. Varm op uden at koge hårdt.",
            "Server med olie, parmesan og frisk peber.",
        ],
        "faq": [
            {
                "q": "Hvorfor rucola til sidst?",
                "a": "Kogt rucola bliver mudret og bitter. Blend den i den varme suppe af varmen — farven bliver klarere.",
            },
            {
                "q": "For bitter?",
                "a": "Mere fløde, mere citron, eller bland rucola med spinat 50/50.",
            },
            {
                "q": "Kan den fryses?",
                "a": "Ja uden fløde. Tilsæt fløde efter optøning. Rør godt op.",
            },
            {
                "q": "Protein?",
                "a": "Top med pocheret æg, hvide bønner eller ristet bacon. Eller server med [rucolasmør](/opskrifter/dips/rucolasmor) på toast ved siden af.",
            },
        ],
        "body": """Rucola- og kartoffelsuppe er den grønne hverdagssuppe: kartoffelbase, rucola i blenderen, citron til sidst.

Kartoflerne skal være ultramøre. Rucolaen skal ikke koge.

En skvæt olie ovenpå gør den til frokost, ikke hospital.""",
        "tip": "Gem en håndfuld frisk rucola til topping. Den giver knas og peber, som den blendede base mangler.",
        "outro": """Rucola- og kartoffelsuppe: cremet base, pebergrøn finish, citron der løfter.

Flere gryder under [gryde-opskrifter](/opskrifter/gryde) — fx [kartoffel-porresuppe](/opskrifter/gryde/kartoffel-porresuppe).""",
    },
    {
        "title": "Purløgsolie",
        "slug": "purloegsolie",
        "category": "dips",
        "description": "Purløgsolie — klar grøn urteolie med mild løgsødme til fisk, kartofler, æg og supper. Blanchér, blend, si.",
        "prepTime": "PT10M",
        "cookTime": "PT5M",
        "totalTime": "PT15M",
        "servings": 10,
        "difficulty": "nem",
        "tags": [
            "purløg",
            "purløgsolie",
            "urtesolie",
            "olie",
            "dips",
            "fisk",
            "finish",
            "smagsolie",
        ],
        "imageAlt": "Grøn purløgsolie i flaske med frisk purløg ved siden af",
        "featured": True,
        "ingredients": [
            "2 dl neutral olie (grapeseed, solsikke eller mild rapsolie)",
            "2 store bundter purløg (ca. 80–100 g)",
            "½ tsk salt",
            "Evt. ½ fed hvidløg",
            "Evt. 1 tsk citronsaft",
        ],
        "steps": [
            "Bring en gryde vand i kog. Blanchér purløg 10–15 sekunder. Løft over i isvand med det samme.",
            "Dup knastør — vand fortynder olien og spoiler farven.",
            "Blend purløg, olie, salt og evt. hvidløg/citron til en grøn smoothie.",
            "Si gennem fin si eller stof. Tryk forsigtigt. Flask. Køl. Ryst før brug.",
        ],
        "faq": [
            {
                "q": "Hvorfor blanchere?",
                "a": "Farven bliver klar grøn, og den skarpe rå smag bløder. Uden blanchering bliver olien mere græsagtig.",
            },
            {
                "q": "Olivenolie?",
                "a": "Mild ekstra jomfru kan bruges, men neutral olie giver renere purløgssmag og lysere farve.",
            },
            {
                "q": "Holdbarhed?",
                "a": "5–7 dage i køleskab. Frys i isterningbakke til portioner.",
            },
            {
                "q": "Til hvad?",
                "a": "Finish på kartoffelsuppe, stegt fisk, blødkogte æg, smørrebrød og grillede asparges. Se også [persilleolie](/opskrifter/dips/persilleolie).",
            },
        ],
        "body": """Purløgsolie er den milde grønne ring: blanchér, blend, si.

Den smager af forårsløg uden at fylde tallerkenen. Dryp, ikke drukne.

Én flaske løfter æg, fisk og supper en uge frem.""",
        "tip": "Dup purløgen virkelig tør efter isvand. Våde urter giver grumset olie, der skiller.",
        "outro": """Purløgsolie: grøn finish uden pesto-tyngde.

Flere smagsolier under [dips-opskrifter](/opskrifter/dips) — fx [dildolie](/opskrifter/dips/dildolie) og [citronolie](/opskrifter/dips/citronolie).""",
    },
    {
        "title": "Ærtepure med mynte, citron og olivenolie",
        "slug": "aertepure-mynte",
        "category": "gryde",
        "description": "Ærtepure med mynte, citron og olivenolie — silkeblød, grøn puré på 20 minutter. Tilbehør til lam, fisk og forårsmad.",
        "prepTime": "PT5M",
        "cookTime": "PT15M",
        "totalTime": "PT20M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "ærter",
            "ærtepure",
            "mynte",
            "citron",
            "gryde",
            "tilbehør",
            "vegetar",
            "forår",
        ],
        "imageAlt": "Skål med grøn ærtepure dryppet med olivenolie og frisk mynte",
        "featured": True,
        "ingredients": [
            "500 g frosne ærter (eller friske, blancherede)",
            "1 lille skalotteløg eller ½ løg, finthakket",
            "1 fed hvidløg, hakket",
            "1 spsk smør eller olie",
            "½–1 dl bouillon eller vand",
            "2 spsk olivenolie + ekstra til servering",
            "Saft + skal af ½ citron",
            "1 lille håndfuld frisk mynte",
            "Salt og peber",
            "Evt. 1 spsk creme fraiche eller smør ekstra",
        ],
        "steps": [
            "Svits skalotteløg i smør 2–3 minutter. Tilsæt hvidløg 20 sekunder.",
            "Kom ærter og bouillon i. Kog op, og simre 4–6 minutter, til ærterne er varme og møre.",
            "Hæld det meste væske fra (gem en slev). Blend med olivenolie, citron, mynte, salt og peber til silke.",
            "Fortynd med gemt væske efter behov. Smag til — den skal være sød, syrlig og grøn.",
            "Server lun med ekstra olie og myntesnit.",
        ],
        "faq": [
            {
                "q": "Frosne eller friske?",
                "a": "Frosne er ofte sødere og mere stabile året rundt. Friske skal blancheres kort først.",
            },
            {
                "q": "For melet?",
                "a": "For lang kogning. Hold ærterne korte i gryden, og blend hurtigt.",
            },
            {
                "q": "Uden mynte?",
                "a": "Brug basilikum eller dild. Citronen skal blive — ellers bliver puréen flad-sød.",
            },
            {
                "q": "Til hvad?",
                "a": "Lam, stegt fisk, kylling, forårsruller som dip, eller under pocheret æg. Se også [selleripuré](/opskrifter/gryde/selleripure).",
            },
        ],
        "body": """Ærtepure er den grønne genvej: frosne ærter, mynte, citron, olie.

Kort kog. Lang blend. Syre til sidst.

Den skal være blank og sød — ikke babymad-grå.""",
        "tip": "Blend mynte i til sidst, ikke under kogningen. Varme dræber den friske smag.",
        "outro": """Ærtepure med mynte, citron og olivenolie: 20 minutter, én blender, forår på tallerkenen.

Mere under [gryde-opskrifter](/opskrifter/gryde).""",
    },
    {
        "title": "Ærtehummus med tahin og spidskommen",
        "slug": "aertehummus",
        "category": "dips",
        "description": "Ærtehummus med tahin og spidskommen — grøn, cremet dip på ærter i stedet for kikærter. Hurtig snack og meze på 15 minutter.",
        "prepTime": "PT10M",
        "cookTime": "PT5M",
        "totalTime": "PT15M",
        "servings": 6,
        "difficulty": "nem",
        "tags": [
            "ærtehummus",
            "ærter",
            "hummus",
            "tahin",
            "spidskommen",
            "dips",
            "vegetar",
            "meze",
        ],
        "imageAlt": "Skål med grøn ærtehummus dryppet med olivenolie og spidskommen",
        "featured": True,
        "ingredients": [
            "400 g frosne ærter, tøet eller kort blancherede",
            "3 spsk tahin",
            "Saft af 1 citron",
            "1–2 fed hvidløg",
            "½ tsk spidskommen",
            "½ tsk salt",
            "2–3 spsk olivenolie",
            "2–4 spsk koldt vand eller ærtevand",
            "Evt. ½ avocado for ekstra creme (valgfrit)",
            "Spidskommen, chili og olie til pynt",
        ],
        "steps": [
            "Blanchér frosne ærter 2 minutter i kogende vand. Hæld fra, og køl kort under koldt vand. Afdryp godt.",
            "Kom ærter, tahin, citron, hvidløg, spidskommen, salt og olie i blender.",
            "Blend til cremet masse. Tilsæt vand lidt ad gangen, til den er silkeblød.",
            "Smag til med mere citron, salt eller tahin. Server med olie, et drys spidskommen og chili.",
        ],
        "faq": [
            {
                "q": "Forskel på klassisk hummus?",
                "a": "Samme teknik — ærter i stedet for kikærter. Lysere, sødere, grønnere. Se [hummus](/opskrifter/dips/hummus) for kikærte-versionen.",
            },
            {
                "q": "Skal tahin med?",
                "a": "Ja, hvis du vil have hummus-karakter. Uden tahin er det mere en ærtepure — også godt, men anden ret. Se [ærtepure](/opskrifter/gryde/aertepure-mynte).",
            },
            {
                "q": "Holdbarhed?",
                "a": "3–4 dage i køleskab. Dryp overfladen med olie før låget går på.",
            },
            {
                "q": "Til hvad?",
                "a": "Grøntsagsstænger, pitabrød, toast, bowl, eller som base under stegt fisk og lammekoteletter.",
            },
        ],
        "body": """Ærtehummus er den grønne meze: ærter, tahin, citron, spidskommen.

Blend længe. Smag skarpt. Pynt med olie.

Den er snack, forret og madpakke-dip i samme skål.""",
        "tip": "Isvand i stedet for almindeligt vand giver luftigere hummus — samme trick som med kikærter.",
        "outro": """Ærtehummus med tahin og spidskommen: grøn, cremet, klar på et kvarter.

Flere dips under [dips-opskrifter](/opskrifter/dips) — fx [edamame-hummus](/opskrifter/dips/edamame-hummus) og klassisk [hummus](/opskrifter/dips/hummus).""",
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
