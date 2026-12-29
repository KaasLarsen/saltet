#!/usr/bin/env python3
"""19 nye Pommes Anna-opskrifter. Den klassiske ligger allerede i ovn/pommes-anna."""

from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "content/recipes"
PUBLISHED = "2026-12-29"

CLASSIC = "[pommes Anna](/opskrifter/ovn/pommes-anna)"


def recipe(
    *,
    title,
    slug,
    category,
    description,
    prep,
    cook,
    total,
    servings,
    difficulty,
    tags,
    image_alt,
    ingredients,
    steps,
    faq,
    outro,
    body,
    tip,
):
    tag_lines = "\n".join(f'  - "{t}"' for t in tags)
    ing_lines = "\n".join(f'  - "{i}"' for i in ingredients)
    step_lines = "\n".join(f'  - "{s}"' for s in steps)
    faq_lines = "\n".join(
        f'  - question: "{q}"\n    answer: "{a}"' for q, a in faq
    )
    return f"""---
title: "{title}"
slug: {slug}
category: {category}
description: "{description}"
prepTime: "{prep}"
cookTime: "{cook}"
totalTime: "{total}"
servings: {servings}
difficulty: {difficulty}
tags:
{tag_lines}
image: /recipes/{category}/{slug}.jpg
imageAlt: "{image_alt}"
publishedAt: {PUBLISHED}
featured: false
ingredients:
{ing_lines}
steps:
{step_lines}
faq:
{faq_lines}
outro: |
{outro}
---

{body}

<Tip>
{tip}
</Tip>
"""


RECIPES = [
    recipe(
        title="Pommes Anna med hvidløg og timian",
        slug="pommes-anna-hvidloeg-timian",
        category="ovn",
        description="Pommes Anna med hvidløg og timian — tynde kartoffellag i smør, presset til en gylden kage. Hvidløgssmørret bærer urten, uden at kagen bliver en gratin.",
        prep="PT30M",
        cook="PT50M",
        total="PT1H20M",
        servings=6,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "hvidløg", "timian", "tilbehør", "nytår", "ovn"],
        image_alt="Pommes Anna med hvidløg og timian, skåret så lagene ses",
        ingredients=[
            "1,2 kg faste kartofler (fx Asterix), skrællede",
            "125 g smør",
            "3 fed hvidløg, fintrevet",
            "1 spsk frisk timian, plukket",
            "1½ tsk salt",
            "Friskkværnet peber",
        ],
        steps=[
            "Smelt smørret ved lav varme med hvidløg og timian i 3–4 minutter. Det må dufte, ikke brune. Si evt. hvidløget fra, hvis du vil have en helt glat pensling.",
            "Tænd ovnen på 190 °C. Pensl en 24 cm ovnfast pande eller form med hvidløgssmørret.",
            "Skær kartoflerne i 2 mm skiver på mandolin. Dup dem tørre.",
            "Læg skiverne i cirkler, let overlappende. Pensl hvert lag med hvidløgssmør, salt og peber. Gem et par timianblade til toppen.",
            "Pres med bagepapir og en ovnfast vægt. Bag 25 minutter. Fjern vægt og papir, bag 20–25 minutter mere, til toppen er dybt gylden.",
            "Hvil 5 minutter. Vend ud, så den stegte bund bliver top. Server til oksemørbrad eller lam.",
        ],
        faq=[
            ("Brænder hvidløget?", "Ja, hvis det ligger råt mellem lagene. Varm det i smørret, og si det fra, hvis du bager længe."),
            ("Tørret timian?", "½ tsk. Frisk er bedre, fordi den korte varme i smørret åbner den."),
            ("Forskel på den klassiske?", f"Samme pres og lag. Her er smørret trukket med hvidløg og timian. Klassikeren er {CLASSIC}."),
            ("Ost imellem?", "Nej. Så bliver det en gratin. Urten skal sidde i smørret."),
        ],
        outro="""  Hvidløg og timian hører i smørret, ikke som rå stykker mellem skiverne. Pres, bag, vend.

  Den rene version uden urter er [pommes Anna](/opskrifter/ovn/pommes-anna). Flere ovnretter: [ovn-opskrifter](/opskrifter/ovn).""",
        body="""Hvidløg og timian skal smage af smør, der har trukket. Ikke af rå fed, der brænder i kanten.

Varm smørret. Dup skiverne. Pres som den klassiske kage.

Kagen skal stadig kunne skæres. Urten er duft, ikke fyld.""",
        tip="Si hvidløget fra smørret, før du pensler. Smagen bliver siddende, og intet brænder fast i bunden.",
    ),
    recipe(
        title="Pommes Anna med rosmarin",
        slug="pommes-anna-rosmarin",
        category="ovn",
        description="Pommes Anna med rosmarin — kartoffellag i rosmarinolie og smør, presset og bagt gylden. Nåletræet skal være hakket fint, ellers bliver det sejt.",
        prep="PT30M",
        cook="PT50M",
        total="PT1H20M",
        servings=6,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "rosmarin", "tilbehør", "nytår", "ovn"],
        image_alt="Pommes Anna med finthakket rosmarin på den gyldne top",
        ingredients=[
            "1,2 kg faste kartofler, skrællede",
            "100 g smør, smeltet",
            "2 spsk olivenolie",
            "1½ tsk rosmarin, hakket meget fint",
            "1½ tsk salt",
            "Friskkværnet peber",
        ],
        steps=[
            "Hak rosmarin, til den næsten er et pulver. Grove nåle bliver seje og prikker i munden.",
            "Rør rosmarin i det smeltede smør og olien. Lad det stå 10 minutter.",
            "Tænd ovnen på 190 °C. Smør en 24 cm form.",
            "Skær kartoflerne i 2 mm skiver. Dup tørre. Læg i overlappende cirkler, og pensl hvert lag med rosmarinsmør, salt og peber.",
            "Pres 25 minutter ved 190 °C. Fjern vægten, og bag 20–25 minutter mere, til en kniv glider igennem.",
            "Hvil 5 minutter, vend ud, og drys en knivspids rosmarin over, hvis du vil se urten.",
        ],
        faq=[
            ("Hele kviste?", "Nej. De brænder og bliver træagtige. Kun finthakket rosmarin mellem lagene."),
            ("Kun olie?", "Smør giver den klassiske skorpe. Olien bærer rosmarin, uden at smørret brænder så let."),
            ("Til fisk?", "Ja, men brug mindre rosmarin. Til lam og oksemørbrad må den gerne være tydelig."),
            ("Klassisk uden urt?", f"Se {CLASSIC}."),
        ],
        outro="""  Rosmarin skal hakkes, til den forsvinder i smørret. Grove nåle ødelægger lagene.

  Uden rosmarin: [pommes Anna](/opskrifter/ovn/pommes-anna). Mere i ovnen: [ovn-opskrifter](/opskrifter/ovn).""",
        body="""Rosmarin på kartoffelkage virker kun, når nålene er hakket helt fine.

Smør og lidt olie. Pres. Brun top.

Du skal smage rosmarin i hvert stykke, ikke bide i en kvist.""",
        tip="Hak rosmarin med lidt af saltet. Saltet skærer nålene, og blandingen lægger sig jævnt.",
    ),
    recipe(
        title="Pommes Anna med brunet smør",
        slug="pommes-anna-brunet-smoer",
        category="ovn",
        description="Pommes Anna med brunet smør — nøddesmør mellem tynde kartoffellag, presset til en mørkere, dybere kage end den klassiske med almindeligt smør.",
        prep="PT30M",
        cook="PT50M",
        total="PT1H20M",
        servings=6,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "brunet smør", "tilbehør", "nytår", "ovn"],
        image_alt="Pommes Anna bagt med brunet smør og mørk gylden skorpe",
        ingredients=[
            "1,2 kg faste kartofler, skrællede",
            "150 g smør",
            "1½ tsk salt",
            "Friskkværnet peber",
        ],
        steps=[
            "Smelt smørret i en lys gryde. Lad det bruse, til mælkestoffet er nøddebrunt og dufter ristet. Tag gryden af varmen. Det færdige smør skal veje ca. 125 g.",
            "Tænd ovnen på 185 °C. Brunet smør brænder lettere end almindeligt smør, så ovnen skal være en anelse lavere.",
            "Skær kartoflerne i 2 mm skiver, og dup dem tørre.",
            "Smør en 24 cm form med det brunede smør. Læg lag, og pensl med det klare nøddesmør, salt og peber. Hæld ikke det mørke bundfald med, medmindre du vil have prikker.",
            "Pres 25 minutter. Fjern vægten, bag 20–25 minutter mere. Hold øje de sidste 10 minutter — toppen bliver mørk hurtigere.",
            "Hvil 5 minutter. Vend ud. Server straks, mens nøddesmagen er varm.",
        ],
        faq=[
            ("Hvorfor mere smør?", "Bruning damper vand af. 150 g råt smør giver ca. 125 g nøddesmør."),
            ("Sort bundfald?", "Det er brændt, ikke brunet. Start forfra. Smørret skal være ravfarvet og dufte af nødder."),
            ("Samme ovn som klassikeren?", "Nej. 185 °C, fordi det brunede smør allerede har farve."),
            ("Uden bruning?", f"Så er det den klassiske {CLASSIC}."),
        ],
        outro="""  Brun smørret, til det dufter af nødder. Pensl med det klare fedt, og bag lidt køligere end den klassiske kage.

  Almindeligt smør: [pommes Anna](/opskrifter/ovn/pommes-anna). Flere ovnopskrifter: [ovn](/opskrifter/ovn).""",
        body="""Brunet smør giver Pommes Anna en mørkere skorpe og en nøddetone, som almindeligt smør ikke har.

Stop ved rav. Pensl med det klare. Bag lidt køligere.

Kagen skal smage af ristet smør og kartoffel. Ikke af brændt mælk.""",
        tip="Hæld smørret over i en kold skål, så snart det er ravfarvet. Restvarmen i gryden kan tippe det til brændt.",
    ),
    recipe(
        title="Pommes Anna med andefedt",
        slug="pommes-anna-andefedt",
        category="ovn",
        description="Pommes Anna med andefedt — kartoffellag penslet med andefedt i stedet for smør, presset og bagt til en sprød, salt kage til and og oksemørbrad.",
        prep="PT25M",
        cook="PT50M",
        total="PT1H15M",
        servings=6,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "andefedt", "tilbehør", "nytår", "ovn"],
        image_alt="Pommes Anna bagt i andefedt med sprød gylden kant",
        ingredients=[
            "1,2 kg faste kartofler, skrællede",
            "120 g andefedt",
            "1½ tsk salt",
            "Friskkværnet peber",
            "Valgfrit: 1 kvist timian",
        ],
        steps=[
            "Smelt andefedtet ved lav varme. Det skal være flydende, ikke rygende.",
            "Tænd ovnen på 190 °C. Pensl en 24 cm form med andefedt.",
            "Skær kartoflerne i 2 mm skiver. Dup dem helt tørre — andefedt og våde skiver sprutter og damper.",
            "Læg lag som en klassisk Anna. Pensl hvert lag med andefedt, salt og peber. Timian kan ligge på det øverste lag.",
            "Pres 25 minutter. Fjern vægt og papir. Bag 20–25 minutter mere, til kanten er sprød og midten mør.",
            "Hvil 5 minutter. Hæld ikke overskydende fedt fra fadet over kagen ved servering. Vend ud.",
        ],
        faq=[
            ("Smør og andefedt?", "Halvt af hvert giver nøddeagtig andesmag med smørrets skorpe. Kun andefedt er tungere og mere salt i smagen."),
            ("Hvor finder jeg andefedt?", "Hos slagteren, eller gemt fra en andesteg. Det skal være rent fedt, ikke sky."),
            ("Til and?", "Ja. Det er den oplagte side, når anden allerede har afgivet fedtet."),
            ("Klassisk med smør?", f"Se {CLASSIC}."),
        ],
        outro="""  Andefedt skal smeltes blidt og pensles tyndt. Kagen bliver sprødere og mere salt i tonen end smør-udgaven.

  Smør-klassikeren er [pommes Anna](/opskrifter/ovn/pommes-anna). Mere fra ovnen: [ovn-opskrifter](/opskrifter/ovn).""",
        body="""Andefedt gør Pommes Anna sprødere og dybere end smør. Det er kagen til andesteg og mørbrad.

Tørre skiver. Tyndt fedt. Samme pres.

Fedtet skal sidde i lagene, ikke ligge som en pøl i fadet.""",
        tip="Dup skiverne to gange. Andefedt steger hårdt, og vand på overfladen bliver til damp i stedet for skorpe.",
    ),
    recipe(
        title="Pommes Anna med trøffel",
        slug="pommes-anna-troeffel",
        category="ovn",
        description="Pommes Anna med trøffel — kartoffellag i smør med få skiver sort trøffel. Trøflen skal kunne smages uden at dække kartoflen.",
        prep="PT30M",
        cook="PT50M",
        total="PT1H20M",
        servings=6,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "trøffel", "tilbehør", "nytår", "festmad", "ovn"],
        image_alt="Pommes Anna med tynde skiver sort trøffel mellem kartoffellagene",
        ingredients=[
            "1,2 kg faste kartofler, skrællede",
            "125 g smør, smeltet",
            "20–30 g sort trøffel, i papirtynde skiver — eller 1 tsk trøffelsmør rørt i smørret",
            "1½ tsk salt",
            "Friskkværnet peber",
        ],
        steps=[
            "Tænd ovnen på 190 °C. Smør en 24 cm form.",
            "Skær kartoflerne i 2 mm skiver. Dup tørre. Skær trøflen så tyndt, at den næsten er gennemsigtig.",
            "Læg kartoffellag, og pensl med smør, salt og peber. Læg trøffelskiver på hvert tredje lag, ikke på alle. For meget trøffel bliver parfume.",
            "Har du kun trøffelsmør: rør 1 tsk i det smeltede smør, og pensl som normalt. Læg ikke olie ovenpå til sidst.",
            "Pres 25 minutter. Fjern vægten, bag 20–25 minutter mere.",
            "Hvil 5 minutter. Vend ud. Læg evt. 2–3 friske trøffelskiver på den varme top lige før servering.",
        ],
        faq=[
            ("Trøffelolie?", "Nej. Den smager af kemi og overdøver smørret. Brug skiver eller en lille smule trøffelsmør."),
            ("Hvid trøffel?", "Ja, men kun rå på toppen efter bagning. Varmen slår den hvide trøffel ihjel."),
            ("Hvor meget?", "20–30 g sort trøffel til 6 personer er nok. Mere gør kagen ensrettet."),
            ("Uden trøffel?", f"Den klassiske er {CLASSIC}."),
        ],
        outro="""  Trøffel skal ligge tyndt og sjældent mellem lagene. Olie på flaske er ikke trøffel.

  Uden trøffel: [pommes Anna](/opskrifter/ovn/pommes-anna). Flere festlige ovnretter: [ovn-opskrifter](/opskrifter/ovn).""",
        body="""Trøffel på Pommes Anna er et par skiver, ikke et låg.

Smør bærer. Trøflen dukker op i bidder. Kartoflen skal stadig være hovedsmagen.

Gem et par skiver til den varme top. Varmen løfter duften uden at koge den væk.""",
        tip="Læg trøflen på de indre lag, ikke på bunden. Bunden steger hårdest, og trøflen bliver bitter.",
    ),
    recipe(
        title="Pommes Anna med salvie",
        slug="pommes-anna-salvie",
        category="ovn",
        description="Pommes Anna med salvie — hele salvieblade stegt sprøde i smør og lagt mellem kartoffellag. Kagen smager af brunet smør og salvie, ikke af tørret krydderi.",
        prep="PT30M",
        cook="PT50M",
        total="PT1H20M",
        servings=6,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "salvie", "tilbehør", "nytår", "ovn"],
        image_alt="Pommes Anna med sprøde salvieblade på den gyldne top",
        ingredients=[
            "1,2 kg faste kartofler, skrællede",
            "140 g smør",
            "16–20 friske salvieblade",
            "1½ tsk salt",
            "Friskkværnet peber",
        ],
        steps=[
            "Smelt smørret. Steg salviebladene 20–30 sekunder, til de er sprøde. Tag dem op. Gem smørret — det er nu salviesmør.",
            "Tænd ovnen på 190 °C. Pensl en 24 cm form med salviesmørret.",
            "Skær kartoflerne i 2 mm skiver. Dup tørre.",
            "Læg kartoffellag, pensl med salviesmør, salt og peber. Læg et sprødt salvieblad på hvert andet lag, så de ikke danner et tæt låg.",
            "Pres 25 minutter. Fjern vægten, bag 20–25 minutter mere.",
            "Hvil 5 minutter. Vend ud. Læg de sidste sprøde blade på toppen.",
        ],
        faq=[
            ("Tørret salvie?", "Nej. Den bliver støvet. Friske blade, kort stegt i smørret."),
            ("Bladene bliver bløde?", "De lå mellem våde skiver. Steg dem sprøde først, og læg dem på tørre lag."),
            ("Til svin og fjerkræ?", "Ja. Salvie og smør er klassisk til begge."),
            ("Uden salvie?", f"Se {CLASSIC}."),
        ],
        outro="""  Steg salvien sprød i smørret, før den rammer kartoflen. Rå blade damper og bliver seje.

  Den rene kage: [pommes Anna](/opskrifter/ovn/pommes-anna). Mere fra ovnen: [ovn-opskrifter](/opskrifter/ovn).""",
        body="""Salvie skal være sprød, før den kommer i Pommes Anna.

Steg bladene i smørret. Pensl med salviesmørret. Læg bladene med afstand.

Kagen skal knase lidt i lagene. Bløde blade er et tegn på, at salvien kom rå i.""",
        tip="Gem det sidste salviesmør, og pensl toppen, når vægten er taget af. Så dufter kagen af salvie, når den kommer på bordet.",
    ),
    recipe(
        title="Pommes Anna med estragon",
        slug="pommes-anna-estragon",
        category="ovn",
        description="Pommes Anna med estragon — kartoffellag i smør med finthakket estragon. Den lette anis passer til kylling, fisk og en klassisk bearnaise ved siden af.",
        prep="PT30M",
        cook="PT50M",
        total="PT1H20M",
        servings=6,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "estragon", "tilbehør", "nytår", "ovn"],
        image_alt="Pommes Anna med estragon, skåret i stykker ved siden af bearnaise",
        ingredients=[
            "1,2 kg faste kartofler, skrællede",
            "125 g smør, smeltet",
            "1½ spsk frisk estragon, finthakket",
            "1½ tsk salt",
            "Friskkværnet peber",
        ],
        steps=[
            "Hak estragon fint. Rør halvdelen i det smeltede smør. Gem resten til de øverste lag.",
            "Tænd ovnen på 190 °C. Smør en 24 cm form.",
            "Skær kartoflerne i 2 mm skiver. Dup tørre.",
            "Læg lag, pensl med estragonsmør, salt og peber. Drys den gemte estragon på de to øverste lag, så duften ikke bages helt væk.",
            "Pres 25 minutter. Fjern vægten, bag 20–25 minutter mere.",
            "Hvil 5 minutter. Vend ud. Server til kylling, torsk eller oksemørbrad med bearnaise.",
        ],
        faq=[
            ("Tørret estragon?", "Kun i nødstilfælde: 1 tsk. Frisk er lysere og mindre bitter."),
            ("Russisk estragon?", "Nej. Den mangler anis. Brug fransk estragon."),
            ("Hvorfor kun øverst?", "Estragon mister duft ved lang bagning. De øverste lag får kortere, hårdere varme til sidst."),
            ("Klassisk?", f"Se {CLASSIC}."),
        ],
        outro="""  Estragon skal hakkes fint og gemmes til de øverste lag. Lang ovntid slår den nederste urt ihjel.

  Uden estragon: [pommes Anna](/opskrifter/ovn/pommes-anna). Sauce ved siden af: [bearnaisesovs](/opskrifter/dips/bearnaisesovs).""",
        body="""Estragon giver Pommes Anna en lys anistone, der passer til bearnaise.

Hak fint. Gem halvdelen til toppen. Pres som altid.

Kagen skal dufte, når den vendes. Hvis den kun smager af smør, kom urten for tidligt i.""",
        tip="Hak estragon lige før den skal bruges. Skåret urt bliver mørk og flad på ti minutter.",
    ),
    recipe(
        title="Pommes Anna med purløg",
        slug="pommes-anna-purloeg",
        category="ovn",
        description="Pommes Anna med purløg — kartoffelkagen bages klassisk og får purløg på den varme top efter ovnen. Purløg tåler ikke en time i smør.",
        prep="PT25M",
        cook="PT50M",
        total="PT1H15M",
        servings=6,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "purløg", "tilbehør", "ovn"],
        image_alt="Pommes Anna med et tykt drys purløg på den gyldne top",
        ingredients=[
            "1,2 kg faste kartofler, skrællede",
            "125 g smør, smeltet",
            "1 bundt purløg, fintsnittet",
            "1½ tsk salt",
            "Friskkværnet peber",
            "Valgfrit: 2 spsk creme fraiche til bordet",
        ],
        steps=[
            "Tænd ovnen på 190 °C. Smør en 24 cm form.",
            "Skær kartoflerne i 2 mm skiver. Dup tørre.",
            "Læg lag, og pensl med smør, salt og peber. Kom ikke purløg mellem lagene — den bliver grå og løg-bitter.",
            "Pres 25 minutter. Fjern vægten, bag 20–25 minutter mere, til toppen er gylden.",
            "Hvil 5 minutter. Vend ud. Drys purløg over den varme top, så den lige falder sammen uden at koge.",
            "Server med creme fraiche ved siden af, hvis du vil have syre. Rør den ikke ind i kagen.",
        ],
        faq=[
            ("Purløg i lagene?", "Nej. Den mister farve og smag. Purløg er en finish."),
            ("Purløg og smør sammen?", "Ja, men først når kagen er ude. Vend purløg i en klat blødt smør, og læg den på toppen."),
            ("Til laks?", "Ja. Purløg og kartoffel er mildere end rosmarin."),
            ("Uden purløg?", f"Se {CLASSIC}."),
        ],
        outro="""  Bag kagen færdig. Purløg kommer på, når den er vendt ud. I ovnen bliver den grå.

  Den nøgne kage: [pommes Anna](/opskrifter/ovn/pommes-anna). Flere kartoffelretter under [ovn](/opskrifter/ovn).""",
        body="""Purløg hører til efter ovnen. Pommes Anna bages som den klassiske kage.

Smør, pres, brun. Vend ud. Drys.

Den grønne top skal være frisk. Grå purløg betyder, at den kom for tidligt i.""",
        tip="Snit purløg med en skarp kniv, ikke en saks der maser. Maset purløg bliver våd og mørk på den varme kage.",
    ),
    recipe(
        title="Pommes Anna med citron og timian",
        slug="pommes-anna-citron-timian",
        category="ovn",
        description="Pommes Anna med citron og timian — kartoffellag i smør med citronskal og timian. Skallen giver duft, saften holdes ude, så lagene ikke bliver våde.",
        prep="PT30M",
        cook="PT50M",
        total="PT1H20M",
        servings=6,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "citron", "timian", "tilbehør", "ovn"],
        image_alt="Pommes Anna med citronskal og timian på en gylden kartoffelkage",
        ingredients=[
            "1,2 kg faste kartofler, skrællede",
            "125 g smør, smeltet",
            "Skal af 1 økologisk citron, fintrevet",
            "1 tsk frisk timian",
            "1½ tsk salt",
            "Friskkværnet peber",
            "Valgfrit: et par dråber citron ved bordet",
        ],
        steps=[
            "Riv kun den gule skal. Det hvide bitter. Rør skal og timian i det smeltede smør.",
            "Tænd ovnen på 190 °C. Smør en 24 cm form med citronsmørret.",
            "Skær kartoflerne i 2 mm skiver. Dup tørre. Kom ikke citronsaft på skiverne — syren gør overfladen våd.",
            "Læg lag, pensl med citron-timiansmør, salt og peber.",
            "Pres 25 minutter. Fjern vægten, bag 20–25 minutter mere.",
            "Hvil 5 minutter. Vend ud. Et par dråber citron ved bordet er nok, hvis du vil have syre.",
        ],
        faq=[
            ("Citronsaft i fadet?", "Nej. Saften damper og løsner lagene. Skallen giver duften."),
            ("Til fisk?", "Ja. Citron og timian er mildere end rosmarin."),
            ("Voks på citronen?", "Så er skallen ikke værd at rive. Brug en økologisk citron, skyllet."),
            ("Uden citron?", f"Se {CLASSIC}."),
        ],
        outro="""  Kun skallen i smørret. Saften gør skiverne våde, og så damper kagen i stedet for at stege.

  Uden citron: [pommes Anna](/opskrifter/ovn/pommes-anna). Flere ovnretter: [ovn-opskrifter](/opskrifter/ovn).""",
        body="""Citron på Pommes Anna er skal, ikke saft.

Riv det gule. Rør det i smørret med timian. Hold skiverne tørre.

Kagen skal dufte af citron, når den skæres. Den skal ikke være våd i midten.""",
        tip="Riv skallen direkte ned i det varme smør. Varmen trækker olien ud af skallen med det samme.",
    ),
    recipe(
        title="Pommes Anna med røget salt",
        slug="pommes-anna-roeget-salt",
        category="ovn",
        description="Pommes Anna med røget salt — den klassiske kartoffelkage, hvor røget salt erstatter det meste af bordsaltet. Røgen skal ligge i saltet, ikke i flydende røg.",
        prep="PT25M",
        cook="PT50M",
        total="PT1H15M",
        servings=6,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "røget salt", "tilbehør", "nytår", "ovn"],
        image_alt="Pommes Anna drysset med flager af røget salt",
        ingredients=[
            "1,2 kg faste kartofler, skrællede",
            "125 g smør, smeltet",
            "1 tsk røget salt, plus flager til toppen",
            "½ tsk almindeligt salt",
            "Friskkværnet peber",
        ],
        steps=[
            "Tænd ovnen på 190 °C. Smør en 24 cm form.",
            "Bland røget salt og almindeligt salt. Røget salt alene kan blive tungt, hvis det er groft.",
            "Skær kartoflerne i 2 mm skiver. Dup tørre.",
            "Læg lag, pensl med smør, og drys saltblandingen tyndt på hvert lag. Gem en knivspids røget salt til toppen.",
            "Pres 25 minutter. Fjern vægten, bag 20–25 minutter mere.",
            "Hvil 5 minutter. Vend ud, og læg et par flager røget salt på den varme top.",
        ],
        faq=[
            ("Flydende røg?", "Nej. Den smager af askebæger i en lukket kage. Brug røget salt."),
            ("Hvorfor to slags salt?", "Røget salt varierer i styrke. Lidt almindeligt salt holder saltholdigheden stabil."),
            ("Til grillmad?", "Ja, men så er røgen dobbelt. Til ovnstegt mørbrad giver den røg, uden at kødet er røget."),
            ("Almindeligt salt?", f"Se {CLASSIC}."),
        ],
        outro="""  Røgen skal komme fra saltet. Drys tyndt på hvert lag, og gem flager til toppen.

  Uden røg: [pommes Anna](/opskrifter/ovn/pommes-anna). Mere fra ovnen: [ovn-opskrifter](/opskrifter/ovn).""",
        body="""Røget salt giver Pommes Anna en røgtone uden grill og uden flydende røg.

Tyndt på hvert lag. Flager til sidst.

Kagen skal smage af kartoffel og smør først. Røgen er eftersmag.""",
        tip="Smag et saltkorn, før du doserer. Nogle røgede salte er milde, andre er rene røgbomber.",
    ),
    recipe(
        title="Pommes Anna med kommen",
        slug="pommes-anna-kommen",
        category="ovn",
        description="Pommes Anna med kommen — kartoffellag i smør med let knuste kommenfrø. Kommen hører til kartoffel, og frøene skal knuses, så de ikke bliver hårde bidder.",
        prep="PT25M",
        cook="PT50M",
        total="PT1H15M",
        servings=6,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "kommen", "tilbehør", "ovn"],
        image_alt="Pommes Anna med kommenfrø i de gyldne kartoffellag",
        ingredients=[
            "1,2 kg faste kartofler, skrællede",
            "125 g smør, smeltet",
            "1½ tsk kommenfrø",
            "1½ tsk salt",
            "Friskkværnet peber",
        ],
        steps=[
            "Rist kommenfrøene tørre på en pande i 30–40 sekunder, til de dufter. Knus dem let i en morter. De skal åbne sig, ikke blive pulver.",
            "Tænd ovnen på 190 °C. Smør en 24 cm form.",
            "Skær kartoflerne i 2 mm skiver. Dup tørre.",
            "Læg lag, pensl med smør, salt og peber. Drys knust kommen tyndt på hvert andet lag.",
            "Pres 25 minutter. Fjern vægten, bag 20–25 minutter mere.",
            "Hvil 5 minutter. Vend ud. Server til svinekød, kål eller en enkel steg.",
        ],
        faq=[
            ("Hele frø?", "De bliver hårde mellem bløde lag. Knus dem let efter ristning."),
            ("Stødt kommen?", "Ja, men 1 tsk. Pulver bliver hurtigt for meget og smager støvet."),
            ("Kommen og kål?", "Ja. Kagen kan stå ved siden af surkål eller stegt kål."),
            ("Uden kommen?", f"Se {CLASSIC}."),
        ],
        outro="""  Rist kommen, knus den let, og drys tyndt. Hele frø bliver hårde i den bløde kage.

  Uden kommen: [pommes Anna](/opskrifter/ovn/pommes-anna). Mere fra ovnen: [ovn-opskrifter](/opskrifter/ovn).""",
        body="""Kommen og kartoffel er et gammelt par. På Pommes Anna skal frøene være ristet og let knust.

Tyndt drys. Samme pres som klassikeren.

Du skal ramme kommen i bidder, ikke tygge hele frø.""",
        tip="Rist kun til duften kommer. Mørk, bitter kommen ødelægger smørret.",
    ),
    recipe(
        title="Pommes Anna med peberrod",
        slug="pommes-anna-peberrod",
        category="ovn",
        description="Pommes Anna med peberrod — kartoffelkagen bages færdig og rives frisk peberrod over ved bordet. Peberrod i ovnen mister bid og bliver bitter.",
        prep="PT25M",
        cook="PT50M",
        total="PT1H15M",
        servings=6,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "peberrod", "tilbehør", "nytår", "ovn"],
        image_alt="Pommes Anna med friskrevet peberrod på toppen",
        ingredients=[
            "1,2 kg faste kartofler, skrællede",
            "125 g smør, smeltet",
            "1½ tsk salt",
            "Friskkværnet peber",
            "4–5 cm frisk peberrod, eller 2 spsk friskrevet peberrod",
            "Valgfrit: 1 spsk creme fraiche",
        ],
        steps=[
            "Tænd ovnen på 190 °C. Smør en 24 cm form.",
            "Skær kartoflerne i 2 mm skiver. Dup tørre.",
            "Læg lag, pensl med smør, salt og peber. Kom ikke peberrod i lagene.",
            "Pres 25 minutter. Fjern vægten, bag 20–25 minutter mere.",
            "Riv peberroden, mens kagen hviler. Bland den evt. med en skefuld creme fraiche, så den ikke tørrer ud.",
            "Vend kagen ud. Læg peberrod på i striber, eller server den ved siden af. Riv ikke peberrod på en kage, der skal stå — den bliver skarp og tør.",
        ],
        faq=[
            ("Peberrod i lagene?", "Nej. Varmen tager biddet og efterlader en bitter tone."),
            ("Glaspeberrod?", "Den er sødere og blødere. Frisk rod er skarpere og bedre til den fede kage."),
            ("Til torsk?", "Ja. Peberrod og kartoffel er klassisk til kogt og stegt fisk."),
            ("Uden peberrod?", f"Se {CLASSIC}."),
        ],
        outro="""  Bag kagen som den klassiske. Peberrod rives på til sidst, mens den stadig bider.

  Uden peberrod: [pommes Anna](/opskrifter/ovn/pommes-anna). Mere fra ovnen: [ovn-opskrifter](/opskrifter/ovn).""",
        body="""Peberrod på Pommes Anna hører til ved bordet. Ovnen tager det skarpe bid.

Bag, vend, riv.

Den fede kartoffelkage kan bære frisk peberrod. Det kan den ikke, hvis roden har bagt en time.""",
        tip="Riv peberrod på den fine side af rivejernet. Grove stykker bliver seje ved siden af de tynde kartoffellag.",
    ),
    recipe(
        title="Pommes Anna med porre",
        slug="pommes-anna-porre",
        category="ovn",
        description="Pommes Anna med porre — kartoffellag med et tyndt lag blødt smurt porre i midten. Porren skal være svedt mør, ellers damper den og skiller kagen.",
        prep="PT35M",
        cook="PT55M",
        total="PT1H30M",
        servings=6,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "porre", "tilbehør", "ovn"],
        image_alt="Pommes Anna med et tyndt lag porre mellem kartoffelskiverne",
        ingredients=[
            "1,2 kg faste kartofler, skrællede",
            "2 porrer, kun det hvide og lysegrønne",
            "140 g smør",
            "1½ tsk salt",
            "Friskkværnet peber",
        ],
        steps=[
            "Snit porrerne helt fint. Sved dem i 15 g smør ved lav varme i 10–12 minutter, til de er bløde og tørre. De må ikke tage farve. Køl dem af.",
            "Smelt resten af smørret. Tænd ovnen på 190 °C. Smør en 24 cm form.",
            "Skær kartoflerne i 2 mm skiver. Dup tørre.",
            "Læg kartoffellag til halv højde, og pensl med smør, salt og peber. Fordel den afkølede porre i et tyndt lag. Byg resten af kartoflerne ovenpå.",
            "Pres 25 minutter. Fjern vægten, bag 25–30 minutter mere, fordi porren holder på lidt fugt.",
            "Hvil 5 minutter. Vend ud. Porrelaget skal ligge som en mør stribe, ikke som våd fyld.",
        ],
        faq=[
            ("Rå porre?", "Nej. Rå porre damper, og kagen skiller, når du vender den."),
            ("Hele porren?", "Brug det lyse. Det mørkegrønne er sejt og farver lagene."),
            ("Er det stadig Pommes Anna?", "Ja, hvis porren er et tyndt, tørt lag. Et tykt fyld gør den til en tærte."),
            ("Uden porre?", f"Se {CLASSIC}."),
        ],
        outro="""  Sved porren tør, og læg den i ét tyndt lag. Rå porre damper kagen fra hinanden.

  Uden porre: [pommes Anna](/opskrifter/ovn/pommes-anna). Flere ovnretter: [ovn-opskrifter](/opskrifter/ovn).""",
        body="""Porre i Pommes Anna skal være svedt tør og lagt tyndt.

Ét lag i midten. Kartoflen skal stadig holde kagen sammen.

Hvis porren er våd, falder kagen fra hinanden, når den vendes.""",
        tip="Pres porren i en sigte efter svedningen. Det sidste vand er det, der skiller lagene.",
    ),
    recipe(
        title="Pommes Anna i støbejern",
        slug="pommes-anna-stobejern",
        category="stobejern",
        description="Pommes Anna i støbejern — kartoffellag startet på komfuret, så bunden steger, og bagt færdig i ovnen. Panden giver en mørkere skorpe end et tyndt ovnfad.",
        prep="PT25M",
        cook="PT50M",
        total="PT1H15M",
        servings=6,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "smør", "støbejern", "tilbehør", "nytår"],
        image_alt="Pommes Anna med mørk skorpe i en støbejernspande",
        ingredients=[
            "1,2 kg faste kartofler, skrællede",
            "125 g smør, smeltet",
            "1½ tsk salt",
            "Friskkværnet peber",
            "Valgfrit: 1 fed hvidløg til panden",
        ],
        steps=[
            "Tænd ovnen på 190 °C. Smør en 24–26 cm støbejernspande med smør. Gnid evt. med hvidløg.",
            "Skær kartoflerne i 2 mm skiver. Dup tørre. Læg lag i panden, og pensl med smør, salt og peber.",
            "Sæt panden på middel varme i 6–8 minutter, til bunden syder. Løft en kant med en palet: den skal være gylden, ikke sort.",
            "Pres med bagepapir og en mindre ovnfast pande. Sæt i ovnen 20 minutter. Fjern vægten, bag 20 minutter mere.",
            "Støbejern holder varmen. Tjek midten med en kniv, før du giver ekstra tid.",
            "Hvil 5 minutter i panden. Vend ud på et fad. Bunden er nu toppen.",
        ],
        faq=[
            ("Kun på komfuret?", "Nej. Bunden steger, men midten bliver rå. Ovnen skal med."),
            ("Panden klæber?", "For lidt smør i starten, eller du vendte for tidligt. Vent, til kagen slipper af sig selv."),
            ("Forskel på ovnfad?", "Støbejern giver dybere skorpe. Metoden i fad er den klassiske [pommes Anna](/opskrifter/ovn/pommes-anna)."),
            ("Induktion?", "Ja. Start lavere, for støbejern bliver hurtigt meget varmt på induktion."),
        ],
        outro="""  Start panden på komfuret, så bunden steger. Bag færdig i ovnen. Kun komfur giver rå midte.

  Samme kage i ovnfad: [pommes Anna](/opskrifter/ovn/pommes-anna). Mere jern: [støbejern-opskrifter](/opskrifter/stobejern).""",
        body="""Støbejern giver Pommes Anna en mørkere bund end et tyndt fad.

Byg lagene i panden. Sæt bunden på komfuret. Bag færdig under pres.

Vend først, når kagen slipper. For tidligt, og skorpen bliver siddende.""",
        tip="Hold et øje på komfuret de første minutter. Støbejern går fra gylden til sort hurtigere end et ovnfad.",
    ),
    recipe(
        title="Pommes Anna i airfryer",
        slug="pommes-anna-airfryer",
        category="airfryer",
        description="Pommes Anna i airfryer — en mindre kartoffelkage i en form, der passer i kurven, presset og bagt sprød. Samme lag som i ovnen, kortere tid og mindre portion.",
        prep="PT20M",
        cook="PT35M",
        total="PT55M",
        servings=3,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "smør", "airfryer", "tilbehør"],
        image_alt="Lille pommes Anna bagt gylden i en form til airfryer",
        ingredients=[
            "600 g faste kartofler, skrællede",
            "70 g smør, smeltet",
            "1 tsk salt",
            "Friskkværnet peber",
        ],
        steps=[
            "Find en metalform på 15–18 cm, der kan stå i kurven med luft omkring. Smør den.",
            "Skær kartoflerne i 2 mm skiver. Dup tørre. Læg lag, og pensl med smør, salt og peber. Kagen skal være lavere end i ovnen, ca. 3–4 cm.",
            "Pres med et lille stykke bagepapir og en ovnfast vægt, der kan være i formen. Sæt airfryeren på 170 °C, og bag 20 minutter.",
            "Fjern vægt og papir. Bag 12–15 minutter mere ved 180 °C, til toppen er gylden og en kniv glider igennem.",
            "Hvis toppen bliver mørk, før midten er mør: læg et løst stykke folie over, og bag videre.",
            "Hvil 5 minutter. Løsn kanten med en kniv, og vend ud.",
        ],
        faq=[
            ("Uden form?", "Nej. Skiverne skal ligge i lag og presses. Løse skiver i kurven bliver chips."),
            ("Samme mængde som ovnen?", "Nej. 1,2 kg bliver for høj og rå i midten. Hold dig til ca. 600 g."),
            ("Hvorfor 170 °C først?", "Airfryeren bruner hurtigt. Lavere start giver midten tid."),
            ("Ovnudgaven?", f"Se {CLASSIC}."),
        ],
        outro="""  Brug en lille form, lavere kage og lavere startvarme. Løse skiver i kurven er ikke Pommes Anna.

  Den store kage i ovn: [pommes Anna](/opskrifter/ovn/pommes-anna). Mere i kurven: [airfryer-opskrifter](/opskrifter/airfryer).""",
        body="""Airfryer kan bage en lille Pommes Anna, hvis skiverne ligger i en form og bliver presset.

Halv mængde. Lavere kage. Først 170 °C, så 180 °C.

Toppen må ikke være færdig, mens midten stadig er rå kartoffel.""",
        tip="Mål formen mod kurven, før du skræller. En form der klemmer, stopper luften, og kagen damper.",
    ),
    recipe(
        title="Pommes Anna på grill",
        slug="pommes-anna-grill",
        category="grill",
        description="Pommes Anna på grill — kartoffelkagen bages i støbejern under låg ved indirekte varme. Gløderne skal ligge i siden, så bunden ikke brænder.",
        prep="PT25M",
        cook="PT55M",
        total="PT1H20M",
        servings=6,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "smør", "grill", "tilbehør", "nytår"],
        image_alt="Pommes Anna i støbejernspande på grill med gylden top",
        ingredients=[
            "1,2 kg faste kartofler, skrællede",
            "125 g smør, smeltet",
            "1½ tsk salt",
            "Friskkværnet peber",
        ],
        steps=[
            "Tænd grillen til indirekte varme, ca. 190 °C under låg. Kul i den ene side, eller sluk den ene brænder.",
            "Smør en 24 cm støbejernspande. Skær kartoflerne i 2 mm skiver, og dup dem tørre.",
            "Læg lag i panden, pensl med smør, salt og peber. Pres med bagepapir og en ovnfast vægt.",
            "Sæt panden på den kolde side. Luk låget. Bag 30 minutter.",
            "Fjern vægt og papir. Bag 20–25 minutter mere under låg, til toppen er gylden og midten mør.",
            "Hvil 5 minutter. Vend ud. Hvis bunden er bleg, kan panden stå 2–3 minutter tættere på gløderne uden låg — bliv ved panden.",
        ],
        faq=[
            ("Direkte over kullene?", "Nej. Sukkeret i kartoflen og smørret brænder, før midten er mør."),
            ("Gasgrill?", "Ja. Indirekte varme, låg nede, samme tider. Hold øje med termometeret i låget."),
            ("Røg?", "Lidt, fra kullene. Læg ikke træklodser tæt på panden — smørret tager bitter røg."),
            ("I ovnen?", f"Se {CLASSIC}."),
        ],
        outro="""  Indirekte varme og låg. Direkte gløder brænder bunden, mens midten stadig er rå.

  Ovnen: [pommes Anna](/opskrifter/ovn/pommes-anna). Mere på risten: [grill-opskrifter](/opskrifter/grill).""",
        body="""På grillen skal Pommes Anna stå ved siden af varmen, ikke over den.

Støbejern. Låg. Pres.

Åbn kun for at tage vægten af. Hvert kig slipper den varme ud, som kagen skal bruge.""",
        tip="Sæt et ovntermometer ved panden, ikke kun i låget. Låget viser toppen af grillen, panden viser den varme, kagen faktisk får.",
    ),
    recipe(
        title="Pommes Anna på plancha",
        slug="pommes-anna-plancha",
        category="plancha",
        description="Pommes Anna på plancha — en lavere kartoffelkage i en ring, stegt under vægt og låg. Planchaen giver skorpe, låget giver mør midte.",
        prep="PT25M",
        cook="PT30M",
        total="PT55M",
        servings=4,
        difficulty="mellem",
        tags=["pommes anna", "kartofler", "smør", "plancha", "tilbehør"],
        image_alt="Lav pommes Anna stegt i ring på en plancha",
        ingredients=[
            "800 g faste kartofler, skrællede",
            "80 g smør, smeltet",
            "1 tsk salt",
            "Friskkværnet peber",
            "Smør eller olie til planchaen",
        ],
        steps=[
            "Varm planchaen til middel-høj, ca. 190–200 °C. Den skal stege, ikke ryge.",
            "Skær kartoflerne i 2 mm skiver. Dup tørre.",
            "Sæt en stålring eller en lav form uden bund på 18–20 cm på pladen. Smør indersiden. Læg kartoffellag op til ca. 2,5 cm, og pensl med smør, salt og peber.",
            "Pres med bagepapir og en vægt. Læg et låg eller en omvendt skål over. Steg 15 minutter.",
            "Fjern vægt og papir. Steg 10–12 minutter mere under låg, til en kniv glider igennem. Løft ringen, og giv evt. kanten 1 minut uden låg.",
            "Hvil 3 minutter. Vend kagen, så den stegte side kommer op.",
        ],
        faq=[
            ("Uden ring?", "Så glider skiverne ud, og du får stegte kartoffelskiver, ikke en kage."),
            ("Samme højde som ovnen?", "Nej. Planchaen steger nedefra. En høj kage bliver rå i toppen."),
            ("Låg nødvendigt?", "Ja. Uden låg tørrer toppen, før varmen når midten."),
            ("Ovnudgaven?", f"Se {CLASSIC}."),
        ],
        outro="""  Lav kage, stålring, vægt og låg. Planchaen steger bunden. Låget gør midten mør.

  Den høje kage i ovn: [pommes Anna](/opskrifter/ovn/pommes-anna). Mere på pladen: [plancha-opskrifter](/opskrifter/plancha).""",
        body="""På plancha skal Pommes Anna være lavere end i ovnen.

Ring. Pres. Låg.

Skorpen kommer nedefra. Uden låg bliver toppen tør, før midten giver efter.""",
        tip="Smør ringen, før første skive rammer. Ellers river kanten lagene i stykker, når du løfter den.",
    ),
    recipe(
        title="Pommes Anna i pizzaovn",
        slug="pommes-anna-pizzaovn",
        category="pizzaovn",
        description="Pommes Anna i pizzaovn — kartoffelkagen bages i støbejern ved jævn, moderat ovnvarme. For tæt på ilden brænder smørret, før kartoflen er mør.",
        prep="PT25M",
        cook="PT35M",
        total="PT1H",
        servings=6,
        difficulty="svær",
        tags=["pommes anna", "kartofler", "smør", "pizzaovn", "tilbehør", "nytår"],
        image_alt="Pommes Anna bagt i støbejernspande i en pizzaovn",
        ingredients=[
            "1,2 kg faste kartofler, skrællede",
            "125 g smør, smeltet",
            "1½ tsk salt",
            "Friskkværnet peber",
        ],
        steps=[
            "Varm pizzaovnen, og lad den falde til ca. 220–240 °C ved mundingen. Pommes Anna skal ikke stå ved 400 °C.",
            "Smør en 24 cm støbejernspande. Skær kartoflerne i 2 mm skiver, og dup dem tørre.",
            "Læg lag, pensl med smør, salt og peber. Pres med bagepapir og en ovnfast vægt.",
            "Sæt panden ind, væk fra flammen. Bag 18–20 minutter. Drej panden halvvejs.",
            "Fjern vægt og papir. Bag 12–15 minutter mere, til toppen er gylden. Læg folie løst over, hvis toppen løber fra midten.",
            "Tag ud. Hvil 5 minutter. Vend ud. Pizzaovnen giver en mørkere top end køkkenovnen.",
        ],
        faq=[
            ("Hvorfor ikke fuld pizza-varme?", "Smør og tynde skiver brænder på få minutter ved pizzatemperatur. Kartoflen når ikke at blive mør."),
            ("Sten i stedet for pande?", "Nej. Kagen skal ligge i en form, ellers glider lagene."),
            ("Træfyret?", "Ja, når flammen er faldet, og du kan holde ca. 230 °C. Drej panden ofte."),
            ("Almindelig ovn?", f"Se {CLASSIC}."),
        ],
        outro="""  Lad pizzaovnen falde til ca. 230 °C. Fuld pizzavarme brænder smørret, før kartoflen er mør.

  Køkkenovnen: [pommes Anna](/opskrifter/ovn/pommes-anna). Mere i pizzaovnen: [pizzaovn-opskrifter](/opskrifter/pizzaovn).""",
        body="""Pizzaovnen kan bage Pommes Anna, når varmen er faldet.

Støbejern. Væk fra flammen. Drej panden.

Det er en kartoffelkage, ikke en pizza. Den skal have tid, ikke chok.""",
        tip="Sæt panden ind på en bageplade eller et bræt, du kan dreje. Så skal du ikke række ind over den varme bund med hænderne.",
    ),
    recipe(
        title="Pommes Anna på bål",
        slug="pommes-anna-baal",
        category="baalmad",
        description="Pommes Anna på bål — kartoffelkagen bages i en Dutch oven med gløder under og på låget. Gløderne skal være jævne, ellers brænder bunden.",
        prep="PT25M",
        cook="PT50M",
        total="PT1H15M",
        servings=6,
        difficulty="svær",
        tags=["pommes anna", "kartofler", "smør", "bål", "dutch oven", "tilbehør"],
        image_alt="Pommes Anna bagt i Dutch oven over gløder",
        ingredients=[
            "1,2 kg faste kartofler, skrællede",
            "125 g smør, smeltet",
            "1½ tsk salt",
            "Friskkværnet peber",
        ],
        steps=[
            "Lav et jævnt leje af gløder. Du skal bruge gløder under gryden og på låget, ikke flammer.",
            "Smør en Dutch oven på ca. 25 cm. Skær kartoflerne i 2 mm skiver, og dup dem tørre.",
            "Læg lag, pensl med smør, salt og peber. Pres med bagepapir og en mindre gryde eller et låg, der kan ligge indeni.",
            "Sæt gryden over et tyndt lag gløder. Læg flere gløder på låget end under bunden, så toppen får varme. Bag 25 minutter.",
            "Fjern den indre vægt og papiret. Bag 20–25 minutter mere. Løft låget væk fra dig, og tjek farven.",
            "Hvil 5 minutter. Vend ud. Hvis bunden er mørk og midten rå, var der for mange gløder under og for få på låget næste gang.",
        ],
        faq=[
            ("Over åben ild?", "Nej. Flammer giver ujævn, hård varme. Kun gløder."),
            ("Uden gløder på låget?", "Så steger kun bunden. Låget skal have gløder, ellers bliver toppen bleg og midten langsom."),
            ("Støbejernspande i stedet?", "Ja, med et låg der kan bære gløder. En tynd pande uden låg virker ikke."),
            ("Hjemme i ovnen?", f"Se {CLASSIC}."),
        ],
        outro="""  Gløder under og på låget. Flammer brænder bunden. Flere gløder på låget end under gryden.

  Samme kage i køkkenovn: [pommes Anna](/opskrifter/ovn/pommes-anna). Mere ved bålet: [bålmad-opskrifter](/opskrifter/baalmad).""",
        body="""På bål er Dutch oven ovnen. Pommes Anna skal have gløder, ikke flammer.

Pres i gryden. Gløder på låget. Tjek med en kniv.

Bunden fortæller, om varmen var jævn. Sort bund og rå midte er for mange gløder under.""",
        tip="Brug en handske, der tåler gløder, og løft låget væk fra ansigtet. Dampen fra kartoflerne er varmere end låget ser ud.",
    ),
]


def main():
    written = []
    for text in RECIPES:
        # slug and category from frontmatter
        slug = None
        category = None
        for line in text.splitlines():
            if line.startswith("slug: "):
                slug = line.split(": ", 1)[1].strip()
            elif line.startswith("category: "):
                category = line.split(": ", 1)[1].strip()
        if not slug or not category:
            raise SystemExit("missing slug/category")
        path = ROOT / category / f"{slug}.mdx"
        if path.exists():
            raise SystemExit(f"already exists: {path}")
        path.write_text(text, encoding="utf-8")
        written.append(str(path.relative_to(ROOT.parent.parent)))
    print(f"wrote {len(written)} recipes")
    for item in written:
        print(item)


if __name__ == "__main__":
    main()
