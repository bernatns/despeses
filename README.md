# despeses

Aplicació web (PWA) per portar les despeses personals. Un sol `index.html` + Supabase.

## Posada en marxa després d'actualitzar a v5.0

1. **Migració de Supabase (un cop):** obre Supabase → SQL Editor, enganxa
   [`supabase/migracio.sql`](supabase/migracio.sql) i executa-ho.
   - Afegeix la columna `refund` (devolucions). Sense aquesta columna l'app funciona igual,
     però la casella "És una devolució" queda desactivada.
   - Deixa cada taula amb regles d'accés estrictes (cada usuari només veu les seves files).
   - No esborra ni modifica cap dada.
2. **Dades privades:** les nòmines antigues i els valors de la calculadora ja no són al codi
   (el repositori és públic). Restaura un cop el fitxer `despeses-dades-privades.json`
   amb ⚙ → Restaurar backup. No l'afegeixis mai al repositori.

## Funcionalitats

- **Sense connexió:** l'app s'obre amb les darreres dades i pots afegir moviments (i corregir els que
  encara no s'han enviat). Es desen al dispositiu, surten com a «per enviar» i s'envien sols quan torna la
  connexió, sense duplicar-se
- **Pujades de preu:** avisa quan un cobrament que sempre era igual puja («Netflix ha pujat de 12,99 € a
  15,99 €»). Mensual: els 3 cobraments anteriors iguals. Anual (categories fixes): respecte de fa un any.
  Surt al mes del canvi i, tot l'any, a Resum › L'any
- **Mes:** fletxes (o lliscar) per canviar de mes; resum amb estalvi, comparació amb la mitjana i
  previsió de final de mes (el que portes + el que sols gastar a partir d'avui); avisos de pressupost i de despeses fixes que falten; moviments agrupats per
  dia (toca'ls per editar; en esborrar, «Desfer»)
- **Resum:** l'any (resum, categories i gràfics), comparar anys (el mateix període si un és l'any en curs)
  i historial de nòmines. A l'historial, des del juliol del 2026 cada línia és el mes de la nòmina: la que
  s'apunta amb data de l'1 de gener surt a desembre. En rosa, les previsions, que deixen pas al valor real
- **Evolució d'una categoria:** 12 mesos amb el pressupost, mitjana, comparació amb l'any anterior i on
  gastes més
- **Importació d'extractes:** cada moviment va al mes de la seva data; els comerços coneguts queden
  plegats; selecció múltiple; regles per paraula clau («conté LIDL → Menjar+super»); detecta duplicats
  (també si havies canviat la categoria) i devolucions
- **Afegir ràpid:** import primer, botons amb les categories més usades, Intro per desar i «Desar i una altra»
- **Etiquetes:** escriu `#etiqueta` (o al camp Etiquetes) per agrupar moviments de categories diferents
  (un viatge, una obra…); vista a Resum › Etiquetes, reanomenar/treure, i etiquetar resultats del cercador
- **Comparacions i previsions:** el mes es compara amb la mitjana i amb el mateix mes de l'any passat;
  a Resum › L'any hi ha la previsió d'estalvi a 31 de desembre
- Cercador de tots els apunts (sense haver de posar accents), amb canvi de categoria de tots els resultats
  de cop; exportació a CSV (Excel) i backups JSON
- Diversos dispositius: les dades s'actualitzen en tornar a l'app
- Recuperació i canvi de contrasenya (Més → Canviar contrasenya)
- Pressupost mensual per categoria
- Mode fosc (automàtic / clar / fosc)
- Mòbil: barra de navegació inferior; escriptori: barra lateral

## Arxius

| Fitxer | Què és |
| --- | --- |
| `index.html` | Tota l'app |
| `sw.js` | Service worker (obrir l'app sense connexió). En canviar de versió: `CACHE`, i `LIB` si canvia la llibreria de Supabase a `index.html` |
| `manifest.webmanifest`, `icon-*.png`, `favicon-32.png` | PWA i logo |
| `supabase/migracio.sql` | Migració i regles d'accés |
| `test.html` | Pàgina de diagnòstic de connexió a Supabase |

## Pendents

- **Neteja final de dades privades a GitHub (opcional).** El 8/11/2026 es va reescriure l'historial
  de Git per treure'n nòmines i dades personals; les branques ja estan netes. GitHub, però,
  conserva còpies dels commits antics (vistes en memòria cau i la PR #1). Per eliminar-les:
  demanar-ho a GitHub Support (support.github.com/contact → "Remove sensitive data / cached views"),
  o bé esborrar i tornar a crear el repositori amb l'historial net (cal tornar a configurar GitHub Pages).
- Qualsevol còpia local del repo descarregada abans del 8/11/2026 s'ha d'esborrar i tornar a clonar
  (si no, un push en tornaria a pujar l'historial antic).
