#!/usr/bin/env python3
"""Batch 3 — ærter, gnocchi, pasta, kartoffelfad, kompot, quinoa, pandekager, kold suppe (dec 2026)."""
from __future__ import annotations

import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "content/recipes"
PUBLIC = Path(__file__).resolve().parent.parent / "public/recipes"
PUBLISHED = "2026-12-03"

# Temporary covers from visually close existing recipes; replaced with unique AI later.
IMG_MAP = {
    "aertefrikadeller-feta-mynte": PUBLIC / "pande" / "frikadeller-pande.jpg",
    "kartoffel-aertecurry-aloo-matar": PUBLIC / "gryde" / "hokkaidokarry-kikaerter-spinat.jpg",
    "kold-aerte-myntesuppe-rygeost": PUBLIC / "gryde" / "gule-aerter.jpg",
    "gnocchi-aerter-citron": PUBLIC / "pande" / "gnocchi-kylling-spinat.jpg",
    "pasta-bagte-cherrytomater-burrata": PUBLIC / "ovn" / "bagt-feta-cherrytomat-dip.jpg"
    if (PUBLIC / "ovn" / "bagt-feta-cherrytomat-dip.jpg").exists()
    else PUBLIC / "antipasti" / "burrata-rucola-troeffelolie.jpg",
    "kartoffelfad-chorizo-rosmarin": PUBLIC / "ovn" / "kartoffelgratin-gruyere.jpg"
    if (PUBLIC / "ovn" / "kartoffelgratin-gruyere.jpg").exists()
    else PUBLIC / "stobejern" / "knuste-kartofler-hvidloeg-rosmarin.jpg",
    "roedloegskompot": PUBLIC / "sylte" / "karamelliseret-loegmarmelade-balsamico.jpg",
    "quinoadeller": PUBLIC / "ovn" / "bagt-feta-quinoa-oliven.jpg"
    if (PUBLIC / "ovn" / "bagt-feta-quinoa-oliven.jpg").exists()
    else PUBLIC / "pizzaovn" / "peberfrugter-quinoa-hytteost-pizzaovn.jpg",
    "ostepandekager-purloeg": PUBLIC / "pande" / "proteinpandekager-hytteost.jpg",
    "kold-agurke-yoghurtsuppe-purloeg": PUBLIC / "dips" / "hytteost-tzatziki-grillet-agurk.jpg"
    if (PUBLIC / "dips" / "hytteost-tzatziki-grillet-agurk.jpg").exists()
    else PUBLIC / "dips" / "tzatziki.jpg",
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
        "title": "Ærtefrikadeller med feta og mynte",
        "slug": "aertefrikadeller-feta-mynte",
        "category": "pande",
        "description": "Ærtefrikadeller med feta og mynte — grønne, saftige vegetarfrikadeller på pande. Salt ost, frisk mynte, sprød skorpe.",
        "prepTime": "PT15M",
        "cookTime": "PT15M",
        "totalTime": "PT30M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "ærtefrikadeller",
            "ærter",
            "feta",
            "mynte",
            "vegetar",
            "frikadeller",
            "pande",
            "hverdagsmad",
        ],
        "imageAlt": "Grønne ærtefrikadeller med feta og mynte på pande",
        "featured": True,
        "ingredients": [
            "400 g frosne ærter, optøet",
            "100 g feta, smuldret",
            "1 lille løg, finthakket",
            "1 fed hvidløg, presset",
            "1 æg",
            "4–5 spsk rasp eller panko",
            "1 håndfuld frisk mynte, hakket",
            "½ tsk spidskommen (valgfrit)",
            "Salt, peber",
            "Olie og smør til stegning",
            "Citron til servering",
        ],
        "steps": [
            "Blend ærterne groft — ikke til puré. Der skal være bid.",
            "Rør ærtemasse, feta, løg, hvidløg, æg, rasp, mynte, spidskommen, salt og peber sammen. Farcen skal kunne formes; tilsæt mere rasp ved behov.",
            "Form 10–12 flade frikadeller med våde hænder. Køl 10 minutter, hvis farcen er blød.",
            "Steg i olie og smør på middel varme 3–4 minutter på hver side, til de er gyldne og faste.",
            "Server med citronsaft, ekstra mynte og evt. yoghurt eller tzatziki.",
        ],
        "faq": [
            {
                "q": "Frosne eller friske ærter?",
                "a": "Frosne er finere her — sødere og mere ensartede. Optø og dryp dem godt.",
            },
            {
                "q": "Falder de fra hinanden?",
                "a": "For våd farce. Mere rasp, eller 10 minutter i køleskab før stegning.",
            },
            {
                "q": "Uden æg?",
                "a": "1 spsk chia + 3 spsk vand i 5 minutter, eller ekstra rasp og en skefuld yoghurt.",
            },
            {
                "q": "Tilbehør?",
                "a": "Salat, bagte kartofler, pitabrød eller cremet yoghurt med citron.",
            },
        ],
        "body": """Ærtefrikadeller er den grønne genvej: ærter, feta, mynte. Ingen hakket kød.

Blend groft. Steg gyldent. Osten salter, mynten letter.

De skal se ud som frikadeller — og smage sommer.""",
        "tip": "Dryp ærterne grundigt. Overskudsvand er det, der gør farcen slap.",
        "outro": """Ærtefrikadeller med feta og mynte: grov ærtemasse, salt ost, pandestegt skorpe.

Mere pande under [pande-opskrifter](/opskrifter/pande) — eller klassiske [frikadeller på pande](/opskrifter/pande/frikadeller-pande), hvis kødet skal med.""",
    },
    {
        "title": "Kartoffel-ærtecurry (Aloo Matar)",
        "slug": "kartoffel-aertecurry-aloo-matar",
        "category": "gryde",
        "description": "Kartoffel-ærtecurry (Aloo Matar) — indisk gryde med kartofler, ærter, tomat og varme krydderier. Hurtig hverdags-curry.",
        "prepTime": "PT15M",
        "cookTime": "PT30M",
        "totalTime": "PT45M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "aloo matar",
            "kartoffel-ærtecurry",
            "curry",
            "ærter",
            "kartofler",
            "indisk",
            "vegetar",
            "gryde",
            "hverdagsmad",
        ],
        "imageAlt": "Kartoffel-ærtecurry Aloo Matar i gryde med friske ærter",
        "featured": True,
        "ingredients": [
            "600 g kartofler, skrællet og i tern (2–3 cm)",
            "250 g frosne ærter",
            "1 stort løg, finthakket",
            "3 fed hvidløg, presset",
            "1 spsk frisk ingefær, reven",
            "400 g hakkede tomater (1 dåse)",
            "2 spsk tomatpuré",
            "2 spsk ghee eller olie",
            "1 tsk spidskommen (frø)",
            "1 tsk gurkemeje",
            "1–1½ tsk garam masala",
            "½–1 tsk chilipulver eller cayenne",
            "1½ dl vand eller grøntsagsbouillon",
            "Salt, frisk koriander, citron",
        ],
        "steps": [
            "Varm ghee i en tung gryde. Svits spidskommenfrø 20 sekunder, til de dufter. Tilsæt løg, og steg gyldent 6–8 minutter.",
            "Rør hvidløg, ingefær, gurkemeje, garam masala, chili og tomatpuré i. Steg 1 minut.",
            "Tilsæt hakkede tomater og salt. Simre 5 minutter, til saucen tykner lidt.",
            "Kartoffeltærn og vand i. Låg på. Simre 15–18 minutter, til kartoflerne er møre.",
            "Ærter i de sidste 4–5 minutter. Smag til med salt, citron og garam masala. Drys koriander over. Server med ris eller naan.",
        ],
        "faq": [
            {
                "q": "Hvor stærk skal den være?",
                "a": "Start mildt. Chili kan altid øges til sidst — garam masala løfter uden ekstra hede.",
            },
            {
                "q": "Kan jeg bruge friske ærter?",
                "a": "Ja. Giv dem 2–3 minutter ekstra i gryden.",
            },
            {
                "q": "Uden ghee?",
                "a": "Neutral olie virker. En knivspids smør til sidst giver lidt af den samme rundhed.",
            },
            {
                "q": "Tilbehør?",
                "a": "Basmatiris, naan, raita eller almindelig yoghurt med citron.",
            },
        ],
        "body": """Aloo Matar er kartoffel og ærter i tomatcurry — ingen fløde, ingen drama.

Løg gyldne. Krydderier i fedtet. Kartofler møre, ærter grønne.

Det er hverdags-indisk, der lugter af mere end det tager.""",
        "tip": "Svits krydderierne i fedtet før tomaten. Rå pulver i væske smager støvet.",
        "outro": """Kartoffel-ærtecurry (Aloo Matar): tern, tomat, garam masala, ærter til sidst.

Flere gryderet under [gryde-opskrifter](/opskrifter/gryde) — prøv også [hokkaidokarry med kikærter](/opskrifter/gryde/hokkaidokarry-kikaerter-spinat).""",
    },
    {
        "title": "Kold ærte-myntesuppe med rygeost",
        "slug": "kold-aerte-myntesuppe-rygeost",
        "category": "gryde",
        "description": "Kold ærte-myntesuppe med rygeost — silkeblød, grøn sommersuppe. Ærter, mynte, citron og cremet rygeost på toppen.",
        "prepTime": "PT15M",
        "cookTime": "PT15M",
        "totalTime": "PT1H30M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "ærtesuppe",
            "kold suppe",
            "ærter",
            "mynte",
            "rygeost",
            "sommer",
            "vegetar",
            "gryde",
        ],
        "imageAlt": "Kold grøn ærte-myntesuppe med klatter rygeost og mynte",
        "featured": True,
        "ingredients": [
            "500 g frosne ærter",
            "1 lille skalotteløg eller ½ almindelig løg",
            "1 fed hvidløg",
            "1 spsk smør eller olie",
            "6 dl grøntsagsbouillon",
            "1 håndfuld frisk mynteblade",
            "Saft af ½–1 citron",
            "Salt, peber",
            "100–150 g rygeost til topping",
            "Evt. 2 spsk creme fraiche eller yoghurt i blendet suppe",
            "Olivenolie og ekstra mynte til servering",
        ],
        "steps": [
            "Svits løg og hvidløg blødt i smør 3–4 minutter uden farve.",
            "Tilsæt ærter og bouillon. Kog op, og simre 5–7 minutter, til ærterne er møre men stadig grønne.",
            "Tag af varmen. Tilsæt mynte. Blend helt glat. Smag til med citron, salt og peber — evt. creme fraiche.",
            "Køl hurtigt ned (isbad eller køleskab) mindst 1 time. Suppen skal være kold, ikke lunken.",
            "Server med klatter rygeost, mynteblade og et skvæt olivenolie.",
        ],
        "faq": [
            {
                "q": "Skal den virkelig være kold?",
                "a": "Ja — det er pointen. Varm den, og den bliver en almindelig ærtesuppe. Kold + mynte + rygeost er sommer.",
            },
            {
                "q": "Uden rygeost?",
                "a": "Feta, hytteost eller creme fraiche. Rygeosten giver den røgede kontrast.",
            },
            {
                "q": "Kan den laves dagen før?",
                "a": "Gerne. Den bliver bedre efter en nat. Rør op, og smag citron til igen før servering.",
            },
            {
                "q": "For tyk?",
                "a": "Fortynd med kold bouillon eller vand. Blend igen, hvis den skiller.",
            },
        ],
        "body": """Kold ærte-myntesuppe er sommer i en skål: grøn, skarp, cremet.

Kort kog. Hurtig køl. Rygeost ovenpå — ikke i blendet.

Den skal smage ært og mynte, ikke løgsuppe.""",
        "tip": "Blend mynte i til sidst, ikke under kog. Lange kogte urter bliver brune og bitre.",
        "outro": """Kold ærte-myntesuppe med rygeost: kort blanchering, fuld blend, lang køl.

Mere under [gryde-opskrifter](/opskrifter/gryde) — eller [gule ærter](/opskrifter/gryde/gule-aerter), hvis det skal være den varme klassiker.""",
    },
    {
        "title": "Gnocchi med ærter, citron, smør og parmesan",
        "slug": "gnocchi-aerter-citron",
        "category": "pande",
        "description": "Gnocchi med ærter, citron, smør og parmesan — sprøde gnocchi på pande, søde ærter og lys citronsmørsauce. Klar på 20 minutter.",
        "prepTime": "PT5M",
        "cookTime": "PT15M",
        "totalTime": "PT20M",
        "servings": 3,
        "difficulty": "nem",
        "tags": [
            "gnocchi",
            "ærter",
            "citron",
            "parmesan",
            "smør",
            "pande",
            "hurtig mad",
            "vegetar",
        ],
        "imageAlt": "Gnocchi med ærter, citron, smør og parmesan på pande",
        "featured": True,
        "ingredients": [
            "500 g friske eller vakuumpakkede gnocchi",
            "200 g frosne ærter",
            "60 g smør",
            "1 fed hvidløg, finthakket",
            "Skal + saft af 1 citron",
            "60 g parmesan, revet",
            "Salt, peber",
            "Evt. frisk basilikum eller mynte",
            "1 spsk olie til stegning",
        ],
        "steps": [
            "Varm olie i en stor pande. Steg gnocchi 5–7 minutter uden at koge dem først — vend undervejs, til de er gyldne.",
            "Skub gnocchi til siden. Smør og hvidløg i. Svits 30 sekunder.",
            "Ærter i. Steg 2–3 minutter, til de er varme og grønne.",
            "Rør citronskal, lidt saft og parmesan i. Smag til med salt, peber og mere citron.",
            "Server straks med ekstra parmesan og urter.",
        ],
        "faq": [
            {
                "q": "Skal gnocchi koges først?",
                "a": "Nej til den her. Direkte i panden giver skorpe. Kogte bliver bløde og klæber.",
            },
            {
                "q": "For sur?",
                "a": "Start med skal + 1 spsk saft. Smør og parmesan balancerer — tilsæt mere saft efter smag.",
            },
            {
                "q": "Frosne gnocchi?",
                "a": "Ja. Steg lidt længere, og undgå at overfylde panden.",
            },
            {
                "q": "Protein ved siden af?",
                "a": "Stegt kylling, rejer eller en spejlæg ovenpå.",
            },
        ],
        "body": """Gnocchi, ærter, citron, smør, parmesan. Fem ting. Én pande.

Steg gnocchiene sprøde. Ærterne skal bare varmes. Citronen skal smages, ikke drukne.

Det er den hurtige midtuge, der føles som restaurant.""",
        "tip": "Lad gnocchiene sidde stille det første minut. Skorpe først, vend siden.",
        "outro": """Gnocchi med ærter, citron og parmesan: pandestegt skorpe, grønne ærter, lys smørsauce.

Flere one-pan under [pande-opskrifter](/opskrifter/pande) — fx [gnocchi med chorizo og spinat](/opskrifter/pande/gnocchi-chorizo-spinat).""",
    },
    {
        "title": "Pasta med bagte cherrytomater, hvidløg og burrata",
        "slug": "pasta-bagte-cherrytomater-burrata",
        "category": "ovn",
        "description": "Pasta med bagte cherrytomater, hvidløg og burrata — søde ovntomater, blød burrata og al dente pasta. Minimal indsats, maksimal sauce.",
        "prepTime": "PT10M",
        "cookTime": "PT30M",
        "totalTime": "PT40M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "pasta",
            "cherrytomater",
            "burrata",
            "hvidløg",
            "ovn",
            "italiensk",
            "vegetar",
            "hverdagsmad",
        ],
        "imageAlt": "Pasta med bagte cherrytomater, hvidløg og flækket burrata",
        "featured": True,
        "ingredients": [
            "500 g cherrytomater",
            "5 fed hvidløg, knuste eller i skiver",
            "4 spsk olivenolie",
            "1 tsk flagesalt",
            "Peber, evt. chili",
            "1 tsk sukker (valgfrit, hvis tomaterne er sure)",
            "Friske basilikumblade",
            "400 g pasta (spaghetti, linguine eller penne)",
            "2 kugler burrata (á ca. 100–125 g)",
            "Evt. parmesan til servering",
        ],
        "steps": [
            "Varm ovnen til 200 °C. Læg tomater, hvidløg, olie, salt, peber og evt. chili/sukker på en bradepande. Ryst sammen.",
            "Bag 25–30 minutter, til tomaterne sprænger og saften karamelliserer lidt i bunden.",
            "Kog pastaen al dente i saltet vand. Gem 1 dl kogevand. Hæld pastaen af.",
            "Hæld pastaen ud på bradepanden (eller i en skål med tomaterne). Vend med kogevand, til saucen binder.",
            "Anret med flækket burrata, basilikum og evt. parmesan. Server med det samme.",
        ],
        "faq": [
            {
                "q": "Kan jeg bruge mozzarella i stedet?",
                "a": "Ja — men burrata er cremet midte. Mozzarella er fastere. Begge virker.",
            },
            {
                "q": "Tomaterne brænder?",
                "a": "For høj hylde eller for lidt olie. Midterste rille, og ryst panden halvvejs.",
            },
            {
                "q": "Hvilken pasta?",
                "a": "Lange typer fanger olien. Penne fanger tomatstykkerne. Begge er fine.",
            },
            {
                "q": "Kan tomaterne bages dagen før?",
                "a": "Ja. Varm dem med pastaen og lidt kogevand — burrata først lige før servering.",
            },
        ],
        "body": """Bagte cherrytomater er pastasauce uden gryde: ovn, olie, hvidløg, salt.

Tomaterne sprænger. Bundens saft er dressingen. Burrata flækkes ovenpå.

Ingen dåsetomat. Ingen langsimring. Bare varme og timing.""",
        "tip": "Gem kogevand. Det er det, der gør olie + tomat til sauce i stedet for en fed pøl.",
        "outro": """Pasta med bagte cherrytomater og burrata: ovn til tomaterne, gryde til pastaen, ost til sidst.

Mere ovn under [ovn-opskrifter](/opskrifter/ovn) — eller [langtidsbagte confiterede cherrytomater](/opskrifter/ovn/langtidsbagte-confiterede-cherrytomater) til glas.""",
    },
    {
        "title": "Kartoffelfad med chorizo, løg og rosmarin",
        "slug": "kartoffelfad-chorizo-rosmarin",
        "category": "ovn",
        "description": "Kartoffelfad med chorizo, løg og rosmarin — tynde kartoffelskiver, krydret pølse og duftende urter. Ét fad til hverdag og weekend.",
        "prepTime": "PT20M",
        "cookTime": "PT50M",
        "totalTime": "PT1H10M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "kartoffelfad",
            "chorizo",
            "rosmarin",
            "kartofler",
            "ovn",
            "fadret",
            "hverdagsmad",
            "one pan",
        ],
        "imageAlt": "Kartoffelfad med chorizo, løg og rosmarin fra ovnen",
        "featured": True,
        "ingredients": [
            "1 kg kartofler, skrællet og skåret i tynde skiver",
            "200 g chorizo, i skiver eller tern",
            "2 løg, i tynde både",
            "3 fed hvidløg, skåret",
            "2–3 kviste frisk rosmarin (eller 1 tsk tørret)",
            "3 spsk olivenolie",
            "1 dl bouillon eller vand",
            "Salt, peber",
            "Evt. 50 g revet ost til topping (valgfrit)",
        ],
        "steps": [
            "Varm ovnen til 200 °C. Smør et ildfast fad.",
            "Steg chorizo kort på pande, til den afgiver olie. Tag op. Svits løg 3–4 minutter i chorizo-olien.",
            "Vend kartoffelskiver med olie, hvidløg, rosmarin, salt og peber. Læg lagvist i fadet med løg og chorizo imellem.",
            "Hæld bouillon ned langs kanten. Dæk med folie. Bag 30 minutter.",
            "Fjern folien. Bag 15–20 minutter mere, til toppen er gylden og kartoflerne møre. Evt. ost de sidste 5 minutter. Hvile 5 minutter før servering.",
        ],
        "faq": [
            {
                "q": "Hvor tynde skiver?",
                "a": "Ca. 3 mm — mandolin hjælper. For tykke = længere tid og hård midte.",
            },
            {
                "q": "Mild chorizo?",
                "a": "Ja. Krydret chorizo giver mere varme; salt forsigtigt uanset type.",
            },
            {
                "q": "Kan det forberedes?",
                "a": "Samle fadet, køl, og bag fra køleskab +5–10 minutter. Undgå at lade rå kartoffel ligge i salt for længe — de trækker væde.",
            },
            {
                "q": "Tilbehør?",
                "a": "Grøn salat, aioli eller en dollop creme fraiche. Det er en hel aftensmad i fadet.",
            },
        ],
        "body": """Kartoffelfad med chorizo er lag på lag: kartoffel, pølse, løg, rosmarin.

Chorizoen salter. Rosmarinen dufter. Folien giver mørhed, den frie ovn giver skorpe.

Ét fad. Mindre opvask. Mere stilhed ved bordet.""",
        "tip": "Læg de pæneste skiver øverst, og pensl dem med lidt ekstra olie — det er det, gæsterne ser.",
        "outro": """Kartoffelfad med chorizo, løg og rosmarin: tynde skiver, folie først, skorpe til sidst.

Flere fade under [ovn-opskrifter](/opskrifter/ovn) — eller [kartoffelgratin med gruyère](/opskrifter/ovn/kartoffelgratin-gruyere) uden pølse.""",
    },
    {
        "title": "Rødløgskompot med rødvin og balsamico",
        "slug": "roedloegskompot",
        "category": "gryde",
        "description": "Rødløgskompot med rødvin og balsamico — sød-syrlig, blank og dyb. Til ost, kød, burgere og julefrokost.",
        "prepTime": "PT10M",
        "cookTime": "PT40M",
        "totalTime": "PT50M",
        "servings": 8,
        "difficulty": "nem",
        "tags": [
            "rødløgskompot",
            "rødløg",
            "balsamico",
            "rødvin",
            "tilbehør",
            "kompot",
            "gryde",
            "festmad",
        ],
        "imageAlt": "Blank rødløgskompot med rødvin og balsamico i gryde",
        "featured": True,
        "ingredients": [
            "6 store rødløg (ca. 800 g), i tynde både",
            "2 spsk smør",
            "1 spsk olivenolie",
            "2 spsk brunt sukker eller honning",
            "1½ dl tør rødvin",
            "3 spsk balsamico",
            "1 tsk timian (frisk eller tørret)",
            "1 laurbærblad",
            "Salt, peber",
            "Evt. 1 spsk rødvin- eller æbleeddike til syre til sidst",
        ],
        "steps": [
            "Varm smør og olie i en tung gryde. Tilsæt løg og en snert salt. Steg på middel-lav varme 15 minutter under omrøring, til de blødgøres.",
            "Drys sukker over. Steg 5 minutter mere, til løgene bliver blanke og begynder at karamellisere.",
            "Hæld rødvin og balsamico i. Tilsæt timian og laurbær. Skru ned, og simre uden låg 20–25 minutter, til væsken er sirupsagtig.",
            "Fjern laurbær. Smag til med salt, peber og evt. lidt eddike. Kompotten skal være sød-syrlig, ikke grødet sød.",
            "Køl af. Server lun eller kold. Holder en uge på glas i køleskab.",
        ],
        "faq": [
            {
                "q": "Alkoholfri?",
                "a": "Erstat rødvinen med æblejuice + 1 spsk balsamico ekstra. Kog samme tid.",
            },
            {
                "q": "For sød?",
                "a": "Mere balsamico eller eddike til sidst. Sukkeret kan også skæres ned næste gang.",
            },
            {
                "q": "Hvad bruger jeg den til?",
                "a": "Osteboard, stegt flæsk, burgers, leverpostej, andesteg, grilled cheese.",
            },
            {
                "q": "Kan den fryses?",
                "a": "Ja — i små bøtter. Tø i køleskab, og varm let eller server kold.",
            },
        ],
        "body": """Rødløgskompot er tålmodighed i en gryde: løg, vin, balsamico, lav varme.

De skal synke sammen, ikke steges sprøde. Siruppen er færdig, når skeen trækker spor.

Lav et glas ekstra. Det forsvinder på ostebordet.""",
        "tip": "Lav varme hele vejen. Brændte løg smager bittert — blanke, mørkerøde løg smager dybt.",
        "outro": """Rødløgskompot med rødvin og balsamico: langsomt løg, kort sirup, stor effekt på bræt og burger.

Mere under [gryde-opskrifter](/opskrifter/gryde) — eller [karamelliseret løgmarmelade](/opskrifter/sylte/karamelliseret-loegmarmelade-balsamico) til syltehylden.""",
    },
    {
        "title": "Quinoadeller med gulerod, forårsløg og spidskommen",
        "slug": "quinoadeller",
        "category": "pande",
        "description": "Quinoadeller med gulerod, forårsløg og spidskommen — sprøde vegetariske deller på pande. Proteinfyldt hverdagsmad på 30 minutter.",
        "prepTime": "PT15M",
        "cookTime": "PT25M",
        "totalTime": "PT40M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "quinoadeller",
            "quinoa",
            "gulerod",
            "forårsløg",
            "spidskommen",
            "vegetar",
            "pande",
            "hverdagsmad",
        ],
        "imageAlt": "Quinoadeller med gulerod, forårsløg og spidskommen på pande",
        "featured": True,
        "ingredients": [
            "2 dl quinoa (tørmål), skyllet",
            "4 dl vand eller bouillon",
            "2 gulerødder, fintrevet",
            "3 forårsløg, finthakkede",
            "1 fed hvidløg, presset",
            "1 æg",
            "4 spsk rasp eller havregryn",
            "1 tsk spidskommen",
            "½ tsk røget paprika (valgfrit)",
            "Salt, peber",
            "Olie til stegning",
            "Yoghurt eller tahin-dressing til servering",
        ],
        "steps": [
            "Kog quinoa i vand/bouillon 12–15 minutter, til den er mør og væsken er opsuget. Hæld af, og køl 5–10 minutter. Den skal være relativ tør.",
            "Bland quinoa, gulerod, forårsløg, hvidløg, æg, rasp, spidskommen, paprika, salt og peber. Form 10–12 flade deller.",
            "Varm olie i en pande på middel varme. Steg 3–4 minutter på hver side, til de er sprøde og gyldne.",
            "Server med yoghurt, salat eller i pitabrød med pickles.",
        ],
        "faq": [
            {
                "q": "Falder de fra hinanden?",
                "a": "Quinoaen skal være afkølet og tør. Ekstra rasp + 10 minutter i køleskab redder blød farce.",
            },
            {
                "q": "Uden æg?",
                "a": "2 spsk kikærtemel + 2 spsk vand, eller en skefuld tahin som binder.",
            },
            {
                "q": "Kan de bages i ovn?",
                "a": "Ja — 200 °C i 20–25 minutter, vend halvvejs. Panden giver mere skorpe.",
            },
            {
                "q": "Meal prep?",
                "a": "Kog quinoa dagen før. Steg dellerne friske, eller genopvarm i pande/airfryer.",
            },
        ],
        "body": """Quinoadeller er restemad forklædt som aftensmad: kogt quinoa, reven gulerod, forårsløg, spidskommen.

Tør masse. Fast form. Gylden pande.

De skal knase udenpå og smage krydderi indeni.""",
        "tip": "Skyl quinoaen godt — bitter saponin ruinerer ellers hele panden.",
        "outro": """Quinoadeller med gulerod, forårsløg og spidskommen: tør quinoa, sprød pande, yoghurt ved siden af.

Mere under [pande-opskrifter](/opskrifter/pande) — eller [ærtefrikadeller med feta](/opskrifter/pande/aertefrikadeller-feta-mynte) i samme spor.""",
    },
    {
        "title": "Ostepandekager med purløg",
        "slug": "ostepandekager-purloeg",
        "category": "pande",
        "description": "Ostepandekager med purløg — salte, bløde pandekager med ost og friske urter. Hurtig frokost, aftensmad eller brunch.",
        "prepTime": "PT10M",
        "cookTime": "PT20M",
        "totalTime": "PT30M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "ostepandekager",
            "pandekager",
            "purløg",
            "ost",
            "pande",
            "brunch",
            "frokost",
            "vegetar",
        ],
        "imageAlt": "Salte ostepandekager med purløg på pande",
        "featured": True,
        "ingredients": [
            "2 dl hvedemel",
            "2 æg",
            "3 dl mælk",
            "100 g revet ost (cheddar, væsterhav eller blandet)",
            "1 bundt purløg, finthakket",
            "½ tsk salt",
            "Peber",
            "1 spsk smeltet smør i dejen",
            "Smør eller olie til stegning",
            "Evt. creme fraiche og ekstra purløg til servering",
        ],
        "steps": [
            "Pisk æg, mælk, mel, salt og peber til en glat dej. Rør smeltet smør, ost og purløg i. Hvile 5–10 minutter.",
            "Varm en pande på middel varme med lidt smør. Hæld en øse dej ud, og fordel til en tynd pandekage.",
            "Steg 1–2 minutter, til undersiden er gylden. Vend, og steg 1 minut mere. Osten skal smelte, ikke brænde.",
            "Hold færdige pandekager varme under et viskestykke. Gentag med resten af dejen.",
            "Server med creme fraiche, ekstra purløg, røget laks eller en grøn salat.",
        ],
        "faq": [
            {
                "q": "Hvilken ost?",
                "a": "En der smelter: cheddar, mozzarella, væsterhav, emmentaler. Undgå kun tør parmesan — bland den evt. i.",
            },
            {
                "q": "Dejen for tyk?",
                "a": "Tilsæt 1–2 spsk mælk. Den skal løbe, men ikke være vandtynd.",
            },
            {
                "q": "Kan de fryses?",
                "a": "Ja — med bagepapir imellem. Varm i pande eller ovn 160 °C i 5–8 minutter.",
            },
            {
                "q": "Søde i stedet?",
                "a": "Drop ost og purløg, tilsæt sukker og vanilje. Det er en anden ret — den her er salt.",
            },
        ],
        "body": """Ostepandekager er den salte kusine: ost i dejen, purløg i hver bid.

Tynde. Gyldne. Lune nok til at osten trækker tråde.

Lav en stak. De forsvinder, før spejlægget er færdigt.""",
        "tip": "For høj varme brænder osten, før midten sætter sig. Middel blus — tålmodighed.",
        "outro": """Ostepandekager med purløg: salt dej, frisk urt, pandestegt stak.

Mere under [pande-opskrifter](/opskrifter/pande) — eller [proteinpandekager med hytteost](/opskrifter/pande/proteinpandekager-hytteost), hvis det skal være tykkere.""",
    },
    {
        "title": "Kold agurke-yoghurtsuppe med purløg og dild",
        "slug": "kold-agurke-yoghurtsuppe-purloeg",
        "category": "gryde",
        "description": "Kold agurke-yoghurtsuppe med purløg og dild — frisk, syrlig sommersuppe uden kog. Agurk, yoghurt, urter og citron på 15 minutter.",
        "prepTime": "PT15M",
        "cookTime": "PT0M",
        "totalTime": "PT45M",
        "servings": 4,
        "difficulty": "nem",
        "tags": [
            "agurkesuppe",
            "kold suppe",
            "yoghurt",
            "agurk",
            "purløg",
            "dild",
            "sommer",
            "gryde",
            "vegetar",
        ],
        "imageAlt": "Kold agurke-yoghurtsuppe med purløg og dild i skål",
        "featured": False,
        "ingredients": [
            "2 store agurker (ca. 600–700 g), skrællet efter smag",
            "4 dl græsk yoghurt (eller 3 dl yoghurt + 1 dl creme fraiche)",
            "1 lille fed hvidløg",
            "Saft af ½–1 citron",
            "1 bundt purløg, hakket",
            "1 stor håndfuld dild, hakket",
            "2 spsk olivenolie",
            "Salt, peber",
            "Evt. ½ dl koldt vand til konsistens",
            "Flagesalt og ekstra urter til servering",
        ],
        "steps": [
            "Skær agurkerne i tern. Gem en håndfuld til topping.",
            "Blend resten med yoghurt, hvidløg, citronsaft, halvdelen af purløg og dild, olie, salt og peber til en glat, kold suppe.",
            "Smag til — den skal være syrlig og frisk. Fortynd med koldt vand, hvis den er for tyk.",
            "Køl mindst 30 minutter. Rør op før servering.",
            "Anret med agurketern, resten af urterne, olivenolie og flagesalt.",
        ],
        "faq": [
            {
                "q": "Hvorfor kategori gryde, når den ikke koges?",
                "a": "Supper ligger her — også de kolde. Ingen gryde nødvendig; en blender klarer det.",
            },
            {
                "q": "Kan jeg bruge tyrkisk yoghurt?",
                "a": "Ja. Jo tykkere yoghurt, jo mere vand skal du evt. tilsætte.",
            },
            {
                "q": "Bitter agurk?",
                "a": "Smag enden. Skræl, og fjern kernerne, hvis den er stor og vandig.",
            },
            {
                "q": "Holder den til dagen efter?",
                "a": "Ja, 1–2 dage i køleskab. Rør op, og smag citron/salt til igen — agurken slipper væde.",
            },
        ],
        "body": """Kold agurke-yoghurtsuppe er blender-mad: agurk, yoghurt, purløg, dild, citron.

Ingen kog. Ingen stivelse. Bare kulde og syre.

Den skal smage som en tzatziki, man kan spise med ske.""",
        "tip": "Salt agurketernene til topping let, og lad dem dryppe 5 minutter — så fortynder de ikke suppen.",
        "outro": """Kold agurke-yoghurtsuppe med purløg og dild: blend, køl, toppings til sidst.

Flere supper under [gryde-opskrifter](/opskrifter/gryde) — eller [kold ærte-myntesuppe](/opskrifter/gryde/kold-aerte-myntesuppe-rygeost), hvis det skal være grønt og cremet på en anden måde.""",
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
