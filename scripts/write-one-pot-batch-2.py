#!/usr/bin/env python3
"""One Pot batch 2 — 10 opskrifter + stand-in billeder (nov 2026)."""
from __future__ import annotations

import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "content/recipes"
PUBLIC = Path(__file__).resolve().parent.parent / "public/recipes"
PUBLISHED = "2026-11-29"

IMG_MAP = {
    "one-pot-svampe-risotto": PUBLIC / "stobejern" / "svampe-risotto.jpg",
    "one-pot-linsegryde-chorizo": PUBLIC / "gryde" / "linsesuppe-chorizo.jpg",
    "one-pot-kokoskarry-kylling": PUBLIC / "gryde" / "kylling-i-karry.jpg",
    "one-pot-orzo-feta-spinat": PUBLIC
    / "stobejern"
    / "hakket-kyllingeboef-feta-spinat.jpg",
    "one-pot-gnocchi-tomat-mozzarella": PUBLIC
    / "pande"
    / "gnocchi-tomatsauce-mozzarella.jpg",
    "one-pot-quinoa-kylling-tomat": PUBLIC / "ovn" / "one-pot-kylling-tomatris.jpg",
    "one-pot-fiskefrikadeller-dildsauce": PUBLIC
    / "gryde"
    / "one-pot-dild-hvidloegskylling.jpg",
    "one-pot-svinemoerbrad-aeble-sennep": PUBLIC
    / "gryde"
    / "svinekamsgryde-aeble-sennep.jpg",
    "one-pot-couscous-grontsager-harissa": PUBLIC
    / "trykkoger"
    / "one-pot-marokkansk-lammebov.jpg",
    "one-pot-kartoffel-poelse-sennep": PUBLIC / "gryde" / "one-pot-poelseret.jpg",
}

RECIPES = r'''
=====
title: One pot cremet svamperisotto i støbejern
slug: one-pot-svampe-risotto
category: stobejern
description: One pot cremet svamperisotto i støbejern — risotto, champignon og parmesan i samme gryde uden at stå og røre i en time.
prepTime: PT10M
cookTime: PT30M
totalTime: PT40M
servings: 4
difficulty: mellem
tags:
  - one pot
  - risotto
  - svampe
  - champignon
  - støbejern
  - vegetar
  - hverdagsmad
imageAlt: Cremet svamperisotto i støbejernsgryde
ingredients:
  - 300 g arborio-ris
  - 400 g blandede svampe (champignon, portobello), skivede
  - 1 løg, finthakket
  - 2 fed hvidløg, pressede
  - 1 dl hvidvin
  - 1 l varm grøntsagsbouillon
  - 50 g parmesan, revet
  - 2 spsk smør
  - 1 spsk olie
  - Salt, peber, persille
steps:
  - Brun svampene i olie og 1 spsk smør i støbejernet, til væsken er væk og de har skorpe. Tag halvdelen op til topping.
  - Svits løg 3 minutter. Ris i, rør 1 minut. Hvidløg 20 sekunder.
  - Vin i, kog ind. Tilsæt bouillon en øse ad gangen under omrøring, til risen er cremet (18–22 minutter).
  - Tag af varmen. Rør resten af smørret og parmesanen i. Smag til.
  - Server i gryden med svampe-topping og persille.
faq:
  - question: Skal man røre konstant?
    answer: Nej — rør ofte, men ikke hvert sekund. Støbejernet holder varmen jævnt, så risen koges mere stabilt end i en tynd gryde.
  - question: Kan man bruge andre ris?
    answer: Arborio eller carnaroli. Almindelige langkornsris bliver ikke cremede nok.
  - question: Uden vin?
    answer: Ekstra bouillon og en skive citron til sidst giver syre i stedet.
  - question: For tyk risotto?
    answer: Rør en skefuld varm bouillon i lige før servering — risotto skal være løs, ikke lim.
body: |
  One pot svamperisotto i støbejern er den cremede midtugeret: svampe brunet hårdt, ris der suger bouillon, parmesan til sidst.

  Brun svampene først. Lad risen tage vinen. Smør og ost uden for varmen.

  Risotto er teknik, ikke snobberi — men skorpen på svampene er ikke til forhandling.
tip: Hold bouillonen varm i en anden gryde. Kold væske stopper kogningen og gør risen grynede.
=====
title: One pot linsegryde med chorizo og tomat
slug: one-pot-linsegryde-chorizo
category: gryde
description: One pot linsegryde med chorizo og tomat — røde linser, røget pølse og tomat i samme gryde på ca. 35 minutter.
prepTime: PT10M
cookTime: PT25M
totalTime: PT35M
servings: 4
difficulty: nem
tags:
  - one pot
  - linser
  - chorizo
  - tomat
  - gryde
  - hverdagsmad
imageAlt: Linsegryde med chorizo og tomat i gryde
ingredients:
  - 200 g røde linser, skyllede
  - 150 g chorizo i skiver
  - 1 løg, 2 fed hvidløg
  - 1 gulerod i tern
  - 1 dåse (400 g) hakkede tomater
  - 7 dl grøntsags- eller kyllingebouillon
  - 1 tsk røget paprika
  - 1 spsk olie
  - Salt, peber, frisk koriander eller persille
steps:
  - Brun chorizo i olien, til fedtet smelter ud. Tag halvdelen op til topping.
  - Svits løg og gulerod 4 minutter i fedtet. Hvidløg og paprika 30 sekunder.
  - Linser, tomater og bouillon i. Bring i kog. Simre 18–20 minutter under låg, til linserne er møre.
  - Smag til med salt og peber. Chorizo-topping og urter over.
  - Server i gryden med brød eller ris.
faq:
  - question: Røde eller grønne linser?
    answer: Røde bliver bløde og jævner gryden. Grønne holder formen — giv dem 10 minutter ekstra og mere væske.
  - question: For stærkt?
    answer: Brug mild chorizo, eller skær paprika ned. En klat yoghurt mildner ved bordet.
  - question: Kan den fryses?
    answer: Ja. Den bliver tykkere efter køl — løsn med bouillon ved genopvarmning.
  - question: Vegetarisk?
    answer: Drop chorizo, brug ekstra olie og røget paprika, og top med ristede kikærter.
body: |
  One pot linsegryde med chorizo er hverdagens bælgfrugt-gryde: røg fra pølsen, sødme fra tomat, linser der gør saucen tyk.

  Brun chorizo først. Lad linserne suge. Topping til knas.

  Det er chili-energi uden timer på blusset.
tip: Skyl røde linser godt — overfladestivelsen kan ellers gøre gryden klisset i stedet for cremet.
=====
title: One pot kokoskarry med kylling og spinat
slug: one-pot-kokoskarry-kylling
category: gryde
description: One pot kokoskarry med kylling og spinat — cremet karry i én gryde på under 40 minutter.
prepTime: PT10M
cookTime: PT25M
totalTime: PT35M
servings: 4
difficulty: nem
tags:
  - one pot
  - karry
  - kokos
  - kylling
  - spinat
  - gryde
  - hverdagsmad
imageAlt: Kokoskarry med kylling og spinat i gryde
ingredients:
  - 500 g kyllingebryst i tern
  - 1 dåse (400 ml) kokosmælk
  - 1 løg, 3 fed hvidløg, 1 spsk frisk ingefær
  - 2 spsk rød karrypasta
  - 1 rød peberfrugt i strimler
  - 150 g frisk spinat
  - 1 spsk fiskesauce eller sojasauce
  - 1 spsk olie
  - Saft af ½ lime, koriander, flagesalt
steps:
  - Brun kylling i olie 4–5 minutter. Tag op.
  - Svits løg 3 minutter. Hvidløg, ingefær og karrypasta 1 minut.
  - Peberfrugt og kokosmælk i. Bring i let kog. Kylling tilbage. Simre 12–15 minutter.
  - Spinat og fiskesauce i. Rør til spinaten falder sammen. Lime og flagesalt til sidst.
  - Server med ris eller naan — stadig one pot, hvis risen er tilberedt separat.
faq:
  - question: Hvilken karrypasta?
    answer: Rød giver varme og farve. Gul er mildere. Smag pastaen før du hælder hele glasset i.
  - question: Splittet kokosmælk?
    answer: Brug fuldfed, og undgå hård kogning. Rør forsigtigt — det meste samler sig igen.
  - question: Uden kylling?
    answer: Kikærter eller tofu. Brun dem først, så de får skorpe.
  - question: For tynd sauce?
    answer: Simre uden låg 5 minutter ekstra, eller rør 1 tsk majsstivelse ud i kold vand i til sidst.
body: |
  One pot kokoskarry er den cremede midtuge: kylling, karrypasta og kokosmælk i samme gryde, spinat til sidst.

  Brun kødet. Svits pastaen. Lime til finish.

  Karry er ikke kun pulver — pastaen bærer aromaterne.
tip: Flagesalt til sidst, ikke midt i. Fiskesauce og kokosmælk ændrer saltbalancen, mens det reducerer.
=====
title: One pot orzo med feta, spinat og citron
slug: one-pot-orzo-feta-spinat
category: gryde
description: One pot orzo med feta, spinat og citron — pastaris kogt i bouillon med ost og grønt i samme gryde.
prepTime: PT10M
cookTime: PT20M
totalTime: PT30M
servings: 4
difficulty: nem
tags:
  - one pot
  - orzo
  - pasta
  - feta
  - spinat
  - citron
  - gryde
  - vegetar
  - hverdagsmad
imageAlt: Orzo med feta, spinat og citron i gryde
ingredients:
  - 300 g orzo (risoni)
  - 1 løg, 2 fed hvidløg
  - 8 dl grøntsagsbouillon
  - 100 g feta, smuldret
  - 150 g frisk spinat
  - Saft og skal af 1 citron
  - 2 spsk olivenolie
  - Salt, peber, dild eller persille
steps:
  - Svits løg i olien 3 minutter. Hvidløg 30 sekunder. Orzo i, rør 1 minut.
  - Bouillon i. Bring i kog. Kog 10–12 minutter under omrøring, til orzo er al dente og væsken er cremet.
  - Tag af varmen. Rør spinat, citronsaft og det meste af fetaen i.
  - Smag til. Resten af feta, citronskal og urter over.
  - Server i gryden — den holder varmen.
faq:
  - question: Hvad er orzo?
    answer: Pastaris — små pastastykker formet som riskorn. De suger sauce som risotto, men er pasta.
  - question: Bliver det klistrende?
    answer: Rør undervejs, især de første minutter. Brug bred gryde.
  - question: Kan man bruge anden ost?
    answer: Ja — ricotta eller blød gedeost. Feta giver salt og syre, så skær ned på saltet i bouillonen.
  - question: Til meal prep?
    answer: Den tykner i køleskabet. Løsn med bouillon eller vand ved genopvarmning.
body: |
  One pot orzo med feta er den lyse pastagryde: orzo kogt i bouillon, spinat og citron til sidst, feta der smelter ind.

  Svits kornet. Kog til cremet. Ost uden for varmen.

  Det er risotto-følelse uden arborio-stress.
tip: Smag bouillonen før du salter. Feta er allerede salt — flagesalt er finish, ikke base.
=====
title: One pot gnocchi i tomat med mozzarella
slug: one-pot-gnocchi-tomat-mozzarella
category: pande
description: One pot gnocchi i tomat med mozzarella — færdiggnocchi, tomat og ost i samme pande på ca. 25 minutter.
prepTime: PT5M
cookTime: PT20M
totalTime: PT25M
servings: 4
difficulty: nem
tags:
  - one pot
  - gnocchi
  - tomat
  - mozzarella
  - pande
  - vegetar
  - hurtig mad
  - hverdagsmad
imageAlt: Gnocchi i tomatsauce med mozzarella på pande
ingredients:
  - 500 g færdiggnocchi (køl)
  - 1 dåse (400 g) hakkede tomater
  - 1 løg, 2 fed hvidløg
  - 125 g mozzarella i tern
  - 2 spsk olivenolie
  - 1 tsk oregano eller italiensk krydderi
  - Salt, peber, basilikum, parmesan
steps:
  - Svits løg i olien 3 minutter. Hvidløg og oregano 30 sekunder.
  - Tomater i. Simre 5 minutter. Smag til.
  - Gnocchi direkte i saucen. Rør, dæk, kog 6–8 minutter, til de er møre.
  - Mozzarella over. Låg på 2 minutter, til osten smelter.
  - Basilikum og parmesan over. Server fra panden.
faq:
  - question: Skal gnocchi koges først?
    answer: Nej — i one pot går de direkte i saucen. De suger tomat og bliver møre uden ekstra gryde.
  - question: Frosne gnocchi?
    answer: Ja. Giv dem et par minutter ekstra, og rør forsigtigt så de ikke knuses.
  - question: For vandig sauce?
    answer: Simre tomaterne 5 minutter længere før gnocchi, eller brug passata i stedet for hakkede.
  - question: Med kød?
    answer: Brun hakket kød eller chorizo først, tag op, og kom tilbage med mozzarellen.
body: |
  One pot gnocchi med mozzarella er pandens hurtigste comfort: tomat, gnocchi og ost — én pande, én ske.

  Sauce først. Gnocchi i. Ost under låg.

  Det er pizza-energi uden ovn.
tip: Brug mozzarella i tern, ikke forrevet. Forrevet har stivelse og smelter mere gummiagtigt.
=====
title: One pot quinoa med kylling, tomat og spinat
slug: one-pot-quinoa-kylling-tomat
category: gryde
description: One pot quinoa med kylling, tomat og spinat — proteinrig midtugemad i samme gryde på ca. 35 minutter.
prepTime: PT10M
cookTime: PT25M
totalTime: PT35M
servings: 4
difficulty: nem
tags:
  - one pot
  - quinoa
  - kylling
  - tomat
  - spinat
  - gryde
  - protein
  - hverdagsmad
imageAlt: Quinoa med kylling, tomat og spinat i gryde
ingredients:
  - 250 g quinoa, skyllet
  - 400 g kyllingebryst i tern
  - 1 dåse (400 g) hakkede tomater
  - 1 løg, 2 fed hvidløg
  - 5 dl kyllingebouillon
  - 150 g frisk spinat
  - 1 spsk olie
  - 1 tsk spidskommen
  - Salt, peber, citron, flagesalt
steps:
  - Brun kylling i olie 4–5 minutter. Tag op.
  - Svits løg 3 minutter. Hvidløg og spidskommen 30 sekunder. Quinoa i, rør 1 minut.
  - Tomater og bouillon i. Bring i kog. Kylling tilbage. Simre under låg 15–18 minutter.
  - Spinat i. Rør til den falder sammen. Citron og flagesalt til sidst.
  - Server i gryden.
faq:
  - question: Skal quinoa skylles?
    answer: Ja. Skyller væk bitter saponin. Brug finmasket si.
  - question: For våd quinoa?
    answer: Tag låget af de sidste 3 minutter, eller brug ½ dl mindre bouillon næste gang.
  - question: Vegetarisk?
    answer: Drop kylling, brug kikærter og grøntsagsbouillon. Samme tider.
  - question: Meal prep?
    answer: Holder 3 dage i køl. Quinoa suger videre — løsn med lidt vand ved genopvarmning.
body: |
  One pot quinoa med kylling er den proteinrige midtuge: quinoa, tomat og kød i samme gryde, spinat til sidst.

  Skyl kornet. Brun kødet. Citron til finish.

  Quinoa er ikke kun salat — i gryden bliver den mættende.
tip: Quinoa er færdig, når kimspirerne er synlige, og væsken er suget. Smag et korn — det skal være blødt, ikke knasende.
=====
title: One pot fiskefrikadeller i cremet dildsauce
slug: one-pot-fiskefrikadeller-dildsauce
category: gryde
description: One pot fiskefrikadeller i cremet dildsauce — danske fiskefrikadeller simret i samme gryde med dild og fløde.
prepTime: PT20M
cookTime: PT25M
totalTime: PT45M
servings: 4
difficulty: mellem
tags:
  - one pot
  - fiskefrikadeller
  - fisk
  - dild
  - fløde
  - gryde
  - dansk klassiker
  - hverdagsmad
imageAlt: Fiskefrikadeller i cremet dildsauce i gryde
ingredients:
  - 500 g fiskefars (torsk eller sej) eller færdige fiskefrikadeller
  - 1 æg (hvis du laver farsen selv)
  - 1 dl piskefløde
  - 2 dl fiskebouillon eller grøntsagsbouillon
  - 1 løg, finthakket
  - 1 spsk smør
  - 1 stor bundt frisk dild, hakket
  - 1 spsk citronsaft
  - Salt, peber, evt. 1 spsk mel til jævning
steps:
  - Form frikadeller af farsen (eller brug færdige). Brun dem let i smør i gryden. Tag op.
  - Svits løg 3 minutter i samme fedt. Drys evt. mel i, rør 30 sekunder.
  - Bouillon i under piskning. Fløde i. Bring i let kog.
  - Frikadeller tilbage. Simre under låg 12–15 minutter.
  - Dild og citron i uden for hård kog. Smag til. Server med kartofler eller brød.
faq:
  - question: Færdigfars eller selv?
    answer: Begge virker. Købt fars sparer tid. Hjemmelavet: torsk, æg, lidt mel, salt — ikke for våd.
  - question: Spalter saucen?
    answer: Hold varmen lav, når fløde og dild kommer i. Kog ikke hårdt efter fløden.
  - question: Uden fløde?
    answer: Creme fraiche 18 % til sidst uden for varmen, eller ekstra bouillon og en klat smør.
  - question: Kan man bruge laks?
    answer: Ja — laksefars giver federe frikadeller. Skær ned på saltet.
body: |
  One pot fiskefrikadeller i dildsauce er den danske gryde: frikadeller brunet, sauce i samme gryde, dild til sidst.

  Brun let. Simre lavt. Dild uden for varmen.

  Det er klassiker uden tre gryder i vasken.
tip: Dild mister aroma ved lang kogning — rør den i lige før servering, så den smager grøn og frisk.
=====
title: One pot svinemørbrad med æble og sennep i støbejern
slug: one-pot-svinemoerbrad-aeble-sennep
category: stobejern
description: One pot svinemørbrad med æble og sennep i støbejern — mørbrad, æble og sennepssauce i samme gryde.
prepTime: PT10M
cookTime: PT30M
totalTime: PT40M
servings: 4
difficulty: mellem
tags:
  - one pot
  - svinemørbrad
  - æble
  - sennep
  - støbejern
  - efterår
  - hverdagsmad
imageAlt: Svinemørbrad med æble og sennep i støbejernsgryde
ingredients:
  - 600 g svinemørbrad i medallioner
  - 2 æbler i både
  - 1 løg i både
  - 2 dl æblecider eller æblejuice
  - 1½ dl piskefløde
  - 2 spsk grov sennep
  - 1 spsk smør, 1 spsk olie
  - Salt, peber, timian
steps:
  - Salt og peber på mørbrad. Brun hårdt i olie og smør i støbejernet. Tag op.
  - Svits løg og æble 4–5 minutter. Timian i.
  - Cider i, skrab bunden. Fløde og sennep i. Bring i let kog.
  - Mørbrad tilbage. Simre under låg 12–15 minutter, til kødet er gennemstegt (ca. 65–68 °C).
  - Smag til. Server i gryden med kartofler eller brød.
faq:
  - question: Hvilke æbler?
    answer: Syrlige sorter (Ingrid Marie, Granny Smith) holder formen og balancerer fløden.
  - question: For sød sauce?
    answer: Mere sennep og peber. Undgå sød æblejuice — brug cider eller tør juice.
  - question: Hel mørbrad i stedet for medallioner?
    answer: Ja. Brun hele stykket, og giv 5–10 minutter ekstra under låg. Viltemperatur er stadig bedst.
  - question: Uden fløde?
    answer: Extra cider og en klat smør til sidst. Saucen bliver tyndere, men æble-sennep holder.
body: |
  One pot svinemørbrad med æble og sennep er efterårets støbejernsgryde: brunet kød, æble, sennep og fløde i samme gryde.

  Brun hårdt. Skrab fonden. Sennep til sidst i saucen.

  Æble og svin er ikke kun jul — det er midtuge med bid.
tip: Tag kødet ud et par minutter før du tror. Det steger videre i den varme sauce, mens du smager til.
=====
title: One pot couscous med grøntsager og harissa
slug: one-pot-couscous-grontsager-harissa
category: gryde
description: One pot couscous med grøntsager og harissa — hurtig vegetarisk gryde med nordafrikansk varme.
prepTime: PT10M
cookTime: PT20M
totalTime: PT30M
servings: 4
difficulty: nem
tags:
  - one pot
  - couscous
  - harissa
  - grøntsager
  - vegetar
  - gryde
  - hurtig mad
  - hverdagsmad
imageAlt: Couscous med grøntsager og harissa i gryde
ingredients:
  - 250 g couscous
  - 1 courgette i tern
  - 1 rød peberfrugt i tern
  - 1 løg, 2 fed hvidløg
  - 1 dåse (400 g) kikærter, drænede
  - 1 dåse (400 g) hakkede tomater
  - 4 dl grøntsagsbouillon
  - 1–2 spsk harissa
  - 2 spsk olivenolie
  - Salt, peber, citron, frisk koriander
steps:
  - Svits løg, peberfrugt og courgette i olien 5–6 minutter. Hvidløg og harissa 30 sekunder.
  - Kikærter og tomater i. Simre 5 minutter.
  - Bouillon i. Bring i kog. Couscous i, rør, tag af varmen. Låg på 8–10 minutter.
  - Løsn med gaffel. Citron, salt og koriander over.
  - Server i gryden.
faq:
  - question: Instant couscous?
    answer: Ja — den suger bare væsken. Brug ikke perlecouscous uden ekstra kogetid.
  - question: For stærkt?
    answer: Start med 1 spsk harissa. En klat yoghurt mildner ved bordet.
  - question: Med kød?
    answer: Brun kylling eller lam først, tag op, og kom tilbage med couscousen.
  - question: Bliver couscousen våd?
    answer: Mål væsken. For meget tomatvæske? Simre 2 minutter ekstra før couscous, eller brug ½ dl mindre bouillon.
body: |
  One pot couscous med harissa er den hurtige grøntsagsgryde: grønt, kikærter og couscous i samme gryde, varme fra harissa.

  Svits grønt. Tag af varmen. Lad couscousen suge.

  Det er tagine-stemning på en hverdagsaften.
tip: Harissa varierer i styrke. Smag pastaen på skeen, før du hælder — den er nemmere at tilføje end at trække ud.
=====
title: One pot kartoffel-pølsegryde med sennep
slug: one-pot-kartoffel-poelse-sennep
category: gryde
description: One pot kartoffel-pølsegryde med sennep — kartofler, pølser og sennepssauce i samme gryde.
prepTime: PT10M
cookTime: PT30M
totalTime: PT40M
servings: 4
difficulty: nem
tags:
  - one pot
  - kartofler
  - pølse
  - sennep
  - gryde
  - hverdagsmad
  - dansk klassiker
imageAlt: Kartoffel-pølsegryde med sennep i gryde
ingredients:
  - 800 g kartofler i tern
  - 400 g grillpølser eller medister i skiver
  - 1 løg i både
  - 2 dl bouillon
  - 1½ dl piskefløde
  - 2 spsk grov sennep
  - 1 spsk olie eller smør
  - Salt, peber, dild eller persille
steps:
  - Brun pølseskiverne i olien. Tag op.
  - Svits løg 3 minutter. Kartofler i, rør 2 minutter.
  - Bouillon i. Bring i kog. Simre under låg 15–18 minutter, til kartoflerne er møre.
  - Fløde og sennep i. Pølser tilbage. Simre 3–4 minutter uden låg.
  - Smag til. Urter over. Server i gryden.
faq:
  - question: Hvilke pølser?
    answer: Grillpølse, medister eller frankfurter. Krydrede pølser giver mere smag — skær ned på saltet i bouillonen.
  - question: For tynd sauce?
    answer: Mos et par kartoffeltern i gryden, eller simre 5 minutter ekstra uden låg.
  - question: Kan den i ovn?
    answer: Ja — brun pølse og løg, kom i fad med kartofler og væske, bag 200 °C ca. 35 minutter. Fløde-sennep til sidst.
  - question: Restemad?
    answer: Brug kogte kartofler — så er det nærmere biksemad. Brun dem hårdt, og kort simretid.
body: |
  One pot kartoffel-pølsegryde er den danske midtuge: kartofler, pølse og sennep i samme gryde, én ske i vasken.

  Brun pølsen. Kog kartoflerne. Sennep i fløden.

  Det er pølseret med mere kartoffel — og mere sennep.
tip: Grov sennep holder kornene synlige og giver bid. Mild sennep bliver flad i den varme fløde.
=====
'''

SCALAR_KEYS = {
    "title",
    "slug",
    "category",
    "description",
    "prepTime",
    "cookTime",
    "totalTime",
    "servings",
    "difficulty",
    "imageAlt",
    "featured",
}


def parse_block(block: str) -> dict:
    data: dict = {}
    mode = None
    body_lines: list[str] = []
    current_q = ""
    i = 0
    lines = block.strip().split("\n")
    while i < len(lines):
        line = lines[i]

        if mode in {"tags", "ingredients", "steps", "faq"} and ": " in line and not line.startswith(" "):
            mode = None

        if mode != "body" and line.startswith("tags:"):
            mode = "tags"
            data["tags"] = []
        elif mode != "body" and line.startswith("ingredients:"):
            mode = "ingredients"
            data["ingredients"] = []
        elif mode != "body" and line.startswith("steps:"):
            mode = "steps"
            data["steps"] = []
        elif mode != "body" and line.startswith("faq:"):
            mode = "faq"
            data["faq"] = []
        elif line.startswith("body: |"):
            mode = "body"
            body_lines = []
        elif line.startswith("tip: "):
            mode = None
            data["tip"] = line[5:]
        elif mode != "body" and ": " in line and not line.startswith(" "):
            key, _, val = line.partition(": ")
            if key in SCALAR_KEYS:
                data[key] = val
                mode = None
            elif key == "tip":
                mode = None
                data["tip"] = val
        elif mode == "tags" and line.startswith("  - "):
            data["tags"].append(line[4:])
        elif mode == "ingredients" and line.startswith("  - "):
            data["ingredients"].append(line[4:])
        elif mode == "steps" and line.startswith("  - "):
            data["steps"].append(line[4:])
        elif mode == "faq" and line.startswith("  - question: "):
            current_q = line[14:]
        elif mode == "faq" and line.startswith("    answer: "):
            data["faq"].append({"question": current_q, "answer": line[12:]})
        elif mode == "body":
            if line.startswith("tip: "):
                mode = None
                data["tip"] = line[5:]
            else:
                body_lines.append(line)
        i += 1
    data["body"] = "\n".join(body_lines).strip()
    return data


def yaml_str(s: str) -> str:
    return '"' + s.replace('"', '\\"') + '"'


def to_mdx(d: dict) -> str:
    tags = "\n".join(f"  - {yaml_str(t)}" for t in d["tags"])
    ings = "\n".join(f"  - {yaml_str(x)}" for x in d["ingredients"])
    steps = "\n".join(f"  - {yaml_str(x)}" for x in d["steps"])
    faqs = "\n".join(
        f'  - question: {yaml_str(f["question"])}\n    answer: {yaml_str(f["answer"])}'
        for f in d["faq"]
    )
    slug = d["slug"]
    cat = d["category"]
    return f"""---
title: {yaml_str(d["title"])}
slug: {slug}
category: {cat}
description: {yaml_str(d["description"])}
prepTime: "{d["prepTime"]}"
cookTime: "{d["cookTime"]}"
totalTime: "{d["totalTime"]}"
servings: {d["servings"]}
difficulty: {d["difficulty"]}
tags:
{tags}
image: /recipes/{cat}/{slug}.jpg
imageAlt: {yaml_str(d["imageAlt"])}
publishedAt: {PUBLISHED}
featured: false
ingredients:
{ings}
steps:
{steps}
faq:
{faqs}
---

{d["body"]}

<Tip>
{d["tip"]}
</Tip>
"""


def main() -> None:
    blocks = [b for b in RECIPES.split("=====") if b.strip()]
    print(f"blocks: {len(blocks)}")
    written: list[tuple[str, str]] = []
    for b in blocks:
        d = parse_block(b)
        assert d.get("faq") and len(d["faq"]) >= 3, (d.get("slug"), len(d.get("faq", [])))
        assert d.get("tip"), d.get("slug")
        assert d.get("slug") and d.get("category"), d
        out = ROOT / d["category"]
        out.mkdir(parents=True, exist_ok=True)
        path = out / f"{d['slug']}.mdx"
        if path.exists():
            raise SystemExit(f"slug collision: {path}")
        path.write_text(to_mdx(d), encoding="utf-8")
        written.append((d["category"], d["slug"]))
        print("wrote", d["category"] + "/" + path.name)

    for cat, slug in written:
        dest = PUBLIC / cat / f"{slug}.jpg"
        dest.parent.mkdir(parents=True, exist_ok=True)
        src = IMG_MAP.get(slug)
        if src is None or not src.exists():
            raise SystemExit(f"missing image source for {slug}: {src}")
        shutil.copyfile(src, dest)
        print("img", dest.relative_to(PUBLIC.parent))

    print(f"done: {len(written)} recipes")


if __name__ == "__main__":
    main()
