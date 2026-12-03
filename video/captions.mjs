// Writes the video's captions, each phrase timed where `assemble.mjs` places it:
// `node captions.mjs <folder>`. One entry per phrase of each voice, in the order it is cut (`audio.mjs`).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { segments } from './audio.mjs'
import { work } from './lib.mjs'

const languages = ['en', 'ca', 'es', 'fr', 'de']
const phrases = {
  1: [
    ['This website has no template behind it.|And everything you see on it can be edited from here.', 'Aquest web no té cap plantilla al darrere.|I tot el que hi veus es pot editar des d’aquí.', 'Esta web no tiene ninguna plantilla detrás.|Y todo lo que ves en ella se puede editar desde aquí.', 'Ce site n’utilise aucun modèle tout fait.|Et tout ce que vous y voyez se modifie ici.', 'Hinter dieser Website steckt keine Vorlage.|Und alles, was Sie sehen, lässt sich hier bearbeiten.'],
    ['This is Croon, a headless CMS made for studios|that design every site from scratch.', 'Això és Croon, un headless CMS fet per a estudis|que dissenyen cada web des de zero.', 'Esto es Croon, un headless CMS hecho para estudios|que diseñan cada web desde cero.', 'Voici Croon, un CMS headless pensé pour les studios|qui dessinent chaque site de zéro.', 'Das ist Croon, ein Headless CMS für Studios,|die jede Website von Grund auf gestalten.'],
  ],
  10: [
    ['Let’s build this website from the start.', 'Construïm aquest web des de zero.', 'Construyamos esta web desde el principio.', 'Construisons ce site depuis le début.', 'Bauen wir diese Website von Anfang an.'],
    ['First, the part you do.', 'Primer, la teva part.', 'Primero, tu parte.', 'D’abord, votre partie.', 'Zuerst Ihr Teil.'],
    ['Everything begins with models.', 'Tot comença amb els models.', 'Todo empieza con los modelos.', 'Tout commence par les modèles.', 'Alles beginnt mit Modellen.'],
    ['Projects, services, team.', 'Projectes, serveis, equip.', 'Proyectos, servicios, equipo.', 'Projets, services, équipe.', 'Projekte, Leistungen, Team.'],
    ['A collection for many records, or a singleton|for just one, like the site settings.', 'Una col·lecció per a molts registres, o un singleton|per a un de sol, com la configuració del web.', 'Una colección para muchos registros, o un singleton|para uno solo, como los ajustes de la web.', 'Une collection pour plusieurs entrées, ou un singleton|pour une seule, comme les réglages du site.', 'Eine Sammlung für viele Einträge oder ein Singleton|für nur einen, etwa die Website-Einstellungen.'],
  ],
  11: [
    ['Then, the fields.', 'Després, els camps.', 'Después, los campos.', 'Ensuite, les champs.', 'Dann die Felder.'],
    ['Text, images, dates, relations, colors.', 'Text, imatges, dates, relacions, colors.', 'Texto, imágenes, fechas, relaciones, colores.', 'Texte, images, dates, relations, couleurs.', 'Text, Bilder, Daten, Beziehungen, Farben.'],
    ['For each one, you choose if it’s required, if it’s translated,|what values it accepts, and how editors see it.', 'Per a cadascun, tries si és obligatori, si es tradueix,|quins valors accepta i com el veuen els editors.', 'Para cada uno eliges si es obligatorio, si se traduce,|qué valores acepta y cómo lo ven los editores.', 'Pour chacun, vous choisissez s’il est obligatoire, s’il est traduit,|les valeurs acceptées et la vue des éditeurs.', 'Für jedes legen Sie fest, ob es Pflicht ist, übersetzt wird,|welche Werte gelten und wie es Redakteure sehen.'],
    ['Tabs and groups keep long records tidy.', 'Les pestanyes i els grups mantenen|ordenats els registres llargs.', 'Las pestañas y los grupos mantienen|ordenados los registros largos.', 'Onglets et groupes gardent|les longues entrées bien rangées.', 'Tabs und Gruppen halten|lange Einträge übersichtlich.'],
  ],
  12: [
    ['For pages, you make blocks.', 'Per a les pàgines, fas blocs.', 'Para las páginas, creas bloques.', 'Pour les pages, vous créez des blocs.', 'Für Seiten erstellen Sie Blöcke.'],
    ['A hero, a gallery, a quote.', 'Un hero, una galeria, una cita.', 'Un hero, una galería, una cita.', 'Un hero, une galerie, une citation.', 'Ein Hero, eine Galerie, ein Zitat.'],
    ['Each one is your design, turned into fields.', 'Cadascun és el teu disseny, convertit en camps.', 'Cada uno es tu diseño, convertido en campos.', 'Chacun est votre design, transformé en champs.', 'Jeder ist Ihr Design, in Felder übersetzt.'],
    ['And you decide which blocks each page can use.', 'I decideixes quins blocs pot fer servir cada pàgina.', 'Y decides qué bloques puede usar cada página.', 'Et vous décidez quels blocs chaque page peut utiliser.', 'Und Sie bestimmen, welche Blöcke eine Seite nutzen darf.'],
  ],
  13: [
    ['Last, the menu.', 'Per acabar, el menú.', 'Por último, el menú.', 'Enfin, le menu.', 'Zum Schluss das Menü.'],
    ['Group things the way your client thinks,|and hide the rest.', 'Agrupa les coses com les pensa el teu client|i amaga la resta.', 'Agrupa las cosas como las piensa tu cliente|y oculta el resto.', 'Regroupez les choses comme votre client les pense,|et masquez le reste.', 'Ordnen Sie alles so, wie Ihr Kunde denkt,|und blenden Sie den Rest aus.'],
    ['And everything you build is saved as files,|so it lives in your repository.', 'I tot el que construeixes es desa en fitxers,|i així viu al teu repositori.', 'Y todo lo que construyes se guarda en archivos,|así que vive en tu repositorio.', 'Et tout ce que vous construisez est enregistré en fichiers,|donc dans votre dépôt.', 'Und alles, was Sie bauen, wird als Dateien gespeichert|und liegt in Ihrem Repository.'],
  ],
  4: [['Your website reads it all through a clean API,|with the framework you already use.', 'El teu web ho llegeix tot amb una API neta,|amb el framework que ja fas servir.', 'Tu web lo lee todo con una API limpia,|con el framework que ya usas.', 'Votre site lit tout via une API claire,|avec le framework que vous utilisez déjà.', 'Ihre Website liest alles über eine saubere API,|mit dem Framework, das Sie schon nutzen.']],
  14: [
    ['Now, invite your client as an editor.', 'Ara, convida el teu client com a editor.', 'Ahora, invita a tu cliente como editor.', 'Maintenant, invitez votre client comme éditeur.', 'Laden Sie nun Ihren Kunden als Redakteur ein.'],
    ['No models. No settings. Just their content.', 'Sense models. Sense configuració.|Només el seu contingut.', 'Sin modelos. Sin ajustes.|Solo su contenido.', 'Ni modèles, ni réglages.|Juste son contenu.', 'Keine Modelle. Keine Einstellungen.|Nur die eigenen Inhalte.'],
  ],
  2: [
    ['This is all they see.', 'Això és tot el que veuen.', 'Esto es todo lo que ven.', 'Voici tout ce qu’il voit.', 'Das ist alles, was er sieht.'],
    ['Their own menu, with their own words.', 'El seu menú, amb les seves paraules.', 'Su menú, con sus palabras.', 'Son propre menu, avec ses propres mots.', 'Das eigene Menü, in eigenen Worten.'],
    ['They open a project, change the title,|and switch language without leaving the page.', 'Obren un projecte, canvien el títol|i canvien d’idioma sense sortir de la pàgina.', 'Abren un proyecto, cambian el título|y cambian de idioma sin salir de la página.', 'Il ouvre un projet, change le titre|et passe d’une langue à l’autre sans quitter la page.', 'Er öffnet ein Projekt, ändert den Titel|und wechselt die Sprache, ohne die Seite zu verlassen.'],
    ['Before publishing, they can see the draft|on the real website.', 'Abans de publicar, poden veure l’esborrany|al web real.', 'Antes de publicar, pueden ver el borrador|en la web real.', 'Avant de publier, il peut voir le brouillon|sur le vrai site.', 'Vor dem Veröffentlichen sieht er den Entwurf|auf der echten Website.'],
    ['And if something goes wrong,|they restore an earlier version.', 'I si alguna cosa va malament,|recuperen una versió anterior.', 'Y si algo va mal,|recuperan una versión anterior.', 'Et en cas de problème,|il restaure une version antérieure.', 'Und wenn etwas schiefgeht,|stellt er eine frühere Version wieder her.'],
  ],
  3: [
    ['Pages are built with the blocks you made.', 'Les pàgines es munten amb els blocs que has fet.', 'Las páginas se montan con los bloques que has creado.', 'Les pages se composent avec vos blocs.', 'Seiten entstehen aus Ihren Blöcken.'],
    ['Your client adds them, and puts them in order.', 'El teu client els afegeix i els ordena.', 'Tu cliente los añade y los ordena.', 'Votre client les ajoute et les ordonne.', 'Ihr Kunde fügt sie hinzu und ordnet sie.'],
    ['They get freedom.', 'Ells tenen llibertat.', 'Ellos tienen libertad.', 'Il a la liberté.', 'Er bekommt Freiheit.'],
    ['You keep the design.', 'Tu conserves el disseny.', 'Tú conservas el diseño.', 'Vous gardez le design.', 'Sie behalten das Design.'],
  ],
  15: [
    ['Or just ask.', 'O només cal demanar-ho.', 'O simplemente pídelo.', 'Ou demandez, simplement.', 'Oder fragen Sie einfach.'],
    ['Connect Claude or ChatGPT to Croon,|and choose what they can do.', 'Connecta Claude o ChatGPT a Croon|i tria què poden fer.', 'Conecta Claude o ChatGPT a Croon|y elige qué pueden hacer.', 'Connectez Claude ou ChatGPT à Croon|et choisissez ce qu’ils peuvent faire.', 'Verbinden Sie Claude oder ChatGPT mit Croon|und legen Sie fest, was sie dürfen.'],
    ['Ask for a new project, in two languages,|and it’s there as a draft.', 'Demana un projecte nou, en dos idiomes,|i el tens com a esborrany.', 'Pide un proyecto nuevo, en dos idiomas,|y lo tienes como borrador.', 'Demandez un nouveau projet, en deux langues,|et il est là, en brouillon.', 'Bitten Sie um ein neues Projekt in zwei Sprachen,|und es liegt als Entwurf bereit.'],
    ['Your client reviews it, and publishes.', 'El teu client el revisa i el publica.', 'Tu cliente lo revisa y lo publica.', 'Votre client le relit et le publie.', 'Ihr Kunde prüft es und veröffentlicht.'],
    ['Every change follows the same rules as a person’s.', 'Cada canvi segueix les mateixes regles|que el d’una persona.', 'Cada cambio sigue las mismas reglas|que el de una persona.', 'Chaque changement suit les mêmes règles|que celui d’une personne.', 'Für jede Änderung gelten dieselben Regeln|wie für Menschen.'],
  ],
  5: [
    ['Great hosted CMSs already exist.', 'Ja hi ha CMS allotjats molt bons.', 'Ya existen CMS alojados muy buenos.', 'De très bons CMS hébergés existent déjà.', 'Gute gehostete CMS gibt es schon.'],
    ['The difference is where your content lives,|and what you pay.', 'La diferència és on viu el teu contingut|i què pagues.', 'La diferencia es dónde vive tu contenido|y qué pagas.', 'La différence, c’est où vit votre contenu|et ce que vous payez.', 'Der Unterschied ist, wo Ihre Inhalte liegen|und was Sie zahlen.'],
    ['Croon runs on the hosting you choose.', 'Croon funciona al hosting que triïs.', 'Croon funciona en el hosting que elijas.', 'Croon fonctionne sur l’hébergement de votre choix.', 'Croon läuft auf dem Hosting Ihrer Wahl.'],
    ['Upload the files, open one page, and it’s ready.', 'Puges els fitxers, obres una pàgina i ja està.', 'Subes los archivos, abres una página y listo.', 'Envoyez les fichiers, ouvrez une page, c’est prêt.', 'Dateien hochladen, eine Seite öffnen, fertig.'],
    ['No monthly fee to us.|No limits on records or users.', 'Sense quota mensual per a nosaltres.|Sense límits de registres ni d’usuaris.', 'Sin cuota mensual para nosotros.|Sin límites de registros ni de usuarios.', 'Aucun abonnement mensuel chez nous.|Aucune limite d’entrées ni d’utilisateurs.', 'Keine Monatsgebühr an uns.|Keine Grenzen bei Einträgen oder Nutzern.'],
    ['The hosting is yours to look after,|and so is the content.', 'El hosting el cuides tu,|i el contingut també és teu.', 'El hosting lo cuidas tú,|y el contenido también es tuyo.', 'L’hébergement est à vous d’entretenir,|et le contenu est à vous aussi.', 'Um das Hosting kümmern Sie sich selbst,|und um die Inhalte auch.'],
    ['All of this is Croon Community, and it’s free.', 'Tot això és Croon Community, i és gratuït.', 'Todo esto es Croon Community, y es gratis.', 'Tout cela, c’est Croon Community, et c’est gratuit.', 'All das ist Croon Community, und es ist kostenlos.'],
  ],
  6: [
    ['Some projects need more.', 'Alguns projectes necessiten més.', 'Algunos proyectos necesitan más.', 'Certains projets demandent plus.', 'Manche Projekte brauchen mehr.'],
    ['That’s Croon Pro.', 'Això és Croon Pro.', 'Eso es Croon Pro.', 'C’est Croon Pro.', 'Das ist Croon Pro.'],
    ['Rich structured text, tables, video and code.|Fields that appear only when they’re needed.', 'Text estructurat, taules, vídeo i codi.|Camps que només apareixen quan calen.', 'Texto estructurado, tablas, vídeo y código.|Campos que solo aparecen cuando hacen falta.', 'Texte structuré, tableaux, vidéo et code.|Des champs qui n’apparaissent qu’au besoin.', 'Strukturierter Text, Tabellen, Video und Code.|Felder, die nur bei Bedarf erscheinen.'],
    ['Forms, with their submissions in the same panel.', 'Formularis, amb les respostes al mateix panell.', 'Formularios, con las respuestas en el mismo panel.', 'Des formulaires, avec les réponses dans le même panneau.', 'Formulare, mit den Einsendungen im selben Panel.'],
    ['And lists you can export to Excel.', 'I llistes que pots exportar a Excel.', 'Y listas que puedes exportar a Excel.', 'Et des listes à exporter vers Excel.', 'Und Listen, die Sie nach Excel exportieren können.'],
  ],
  7: [
    ['Editors also get help from AI, with your own key.', 'Els editors també tenen l’ajuda de la IA,|amb la teva clau.', 'Los editores también tienen la ayuda de la IA,|con tu propia clave.', 'Les éditeurs sont aussi aidés par l’IA,|avec votre propre clé.', 'Redakteure bekommen auch Hilfe von KI,|mit Ihrem eigenen Schlüssel.'],
    ['It writes, translates and prepares SEO texts.', 'Escriu, tradueix i prepara textos SEO.', 'Escribe, traduce y prepara textos SEO.', 'Elle rédige, traduit et prépare les textes SEO.', 'Sie schreibt, übersetzt und bereitet SEO-Texte vor.'],
    ['They review everything before saving.', 'Ells ho revisen tot abans de desar.', 'Ellos lo revisan todo antes de guardar.', 'Ils relisent tout avant d’enregistrer.', 'Sie prüfen alles vor dem Speichern.'],
  ],
  8: [
    ['And when a client needs something unique,', 'I quan un client necessita una cosa única,', 'Y cuando un cliente necesita algo único,', 'Et quand un client a besoin de quelque chose d’unique,', 'Und wenn ein Kunde etwas Besonderes braucht,'],
    ['you can build it. Extensions add your own fields, rules|and actions to the panel, and updates never touch them.', 'la pots construir. Les extensions afegeixen camps, regles|i accions pròpies, i les actualitzacions no les toquen mai.', 'puedes construirlo. Las extensiones añaden campos, reglas|y acciones propias, y las actualizaciones no las tocan.', 'vous pouvez le créer. Les extensions ajoutent vos champs, règles|et actions, et les mises à jour n’y touchent jamais.', 'können Sie es bauen. Erweiterungen ergänzen eigene Felder, Regeln|und Aktionen, und Updates rühren sie nie an.'],
  ],
  9: [
    ['Croon Pro is a single payment per project.', 'Croon Pro és un sol pagament per projecte.', 'Croon Pro es un solo pago por proyecto.', 'Croon Pro, c’est un paiement unique par projet.', 'Croon Pro ist eine einmalige Zahlung pro Projekt.'],
    ['You’ll find the price at croon.dev.', 'Trobaràs el preu a croon.dev.', 'Encontrarás el precio en croon.dev.', 'Vous trouverez le prix sur croon.dev.', 'Den Preis finden Sie auf croon.dev.'],
    ['Croon.', 'Croon.', 'Croon.', 'Croon.', 'Croon.'],
    ['Your design, your client’s content, your hosting.', 'El teu disseny, el contingut del teu client, el teu hosting.', 'Tu diseño, el contenido de tu cliente, tu hosting.', 'Votre design, le contenu de votre client, votre hébergement.', 'Ihr Design, die Inhalte Ihres Kunden, Ihr Hosting.'],
  ],
}

const stamp = (t) => `${String(Math.floor(t / 60)).padStart(2, '0')}:${(t % 60).toFixed(3).padStart(6, '0')}`
const cues = []
let start = 0
for (const n of [1, 10, 11, 12, 13, 4, 14, 2, 3, 15, 5, 6, 7, 8, 9]) {
  const scene = JSON.parse(readFileSync(join(work, 'scenes', String(n), 'cues.json'), 'utf8'))
  if (start) start -= 0.4
  const cut = segments(n)
  if (scene.cues.length !== phrases[n].length) throw new Error(`Scene ${n}: ${scene.cues.length} cues, ${phrases[n].length} phrases`)
  for (const { seg, start: at } of scene.cues) cues.push({ from: start + at + (seg ? 0.2 : 0), to: start + at + cut[seg].to - cut[seg].from, texts: phrases[n][seg] })
  start += scene.seconds
}
const folder = process.argv[2]
mkdirSync(folder, { recursive: true })
for (const [i, language] of languages.entries()) {
  const body = cues.map(({ from, to, texts }, k) => {
    if (texts.length !== languages.length) throw new Error(texts[0])
    const end = Math.min(to + 0.25, (cues[k + 1]?.from ?? Infinity) - 0.04)
    return `${stamp(from)} --> ${stamp(end)}\n${texts[i].replaceAll('|', '\n')}`
  })
  writeFileSync(join(folder, `croon-walkthrough.${language}.vtt`), `WEBVTT\n\n${body.join('\n\n')}\n`)
}
console.log(cues.length, 'captions, last ends', stamp(cues.at(-1).to))
