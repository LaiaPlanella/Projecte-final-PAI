# Nit Segura BCN

Projecte final de l'assignatura **Programació d'Aplicacions a Internet (PAI)** del curs 2026-2027 (Grau en Gestió de Ciutats Intel·ligents i Sostenibles, UAB).

Fem una guia pràctica sobre el transport públic nocturn a Barcelona (**Nit Segura BCN**) per facilitar que els desplaçaments a la nit siguin més segurs i sostenibles, donant a conèixer línies com el Nitbus i els busos llançadora, les seves freqüències i franges horàries (incloent-hi les consideracions en dies festius i vigílies de festiu) i com ajuden a reduir l'ús del cotxe privat i les emissions.

## Integrants de l'equip
- Laia Planella Colomeda (NIU: 1791574)
- Júlia Sicart Alomar (NIU: 1797475)

## Enllaços
- **Web a WordPress.com (Part 3):** *(en pausa / pendent d'afegir l'enllaç públic si s'acaba d'enllestir)*

## Estat del projecte (Lliurament 2 · 4 de desembre)

### Què ja funciona
- **Part 1 (`PART1_FORMULARI/`):** Tenim muntat el formulari amb HTML, CSS i JavaScript. Fem la validació progressiva camp per camp sense fer servir expressions regulars, amb capitalització de noms, comprovació del rang d'edat, codi postal de 5 dígits, correu, requisits i mostrar/ocultar contrasenya, privacitat, botó d'esborrar i resum final sense mostrar la contrasenya.
- **Part 2 (`PART2_BASE_DE_DADES/`):** Ja carreguem el CSV oficial d'accidents de 2025 d'Open Data BCN i tenim resoltes les funcions `exercici01()`, `exercici02()`, `exercici03()` (incloent-hi el districte `-1` com a desconegut o no identificat) i `exercici04()` amb el selector dinàmic, a més dels estils CSS propis.
- **Part 4 (`PART4_WEB_MANUAL/`):** Ja hem desenvolupat la web des de zero amb HTML, CSS i JavaScript, organitzada per carpetes (`css/`, `js/`, i carpeta d'imatges amb la icona del bus), *responsive* i amb interacció real. Inclou `index.html`, `linies.html` amb filtratge per zona de les 23 línies (`N0`–`N28`), freqüències i franges del plànol Nitbus, referències a dies festius i vigílies de festiu, i `seguretat.html` amb consells i preguntes freqüents desplegables.

### Què ens queda per fer
- **Part 3:** Decidir si es dona per tancada o es polid el lloc gratuït a WordPress.com amb pàgines, categories i entrades amb text i imatges.
- **Part 4:** Verificar en local la càrrega de la icona en totes les pàgines i revisar que les rutes i noms de fitxers estiguin unificats al repositori.
- **Lliurament final i defensa:** Preparar la memòria en PDF abans del 18 de desembre i la presentació presencial (17 o 18 de desembre).

## Origen del codi de partida (Part 2)
El codi inicial de la Part 2 s'ha agafat del repositori del professor: `https://github.com/MarcEsteve/projecte-final-pai`. El fitxer CSV de 2025 (*Accidents gestionats per la Guàrdia Urbana. Causes de conductor*, Open Data BCN) es descarrega a part i es carrega des del navegador sense pujar-lo al repositori.
