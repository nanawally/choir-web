export type Language = "en" | "sv";

const translations = {
  // Nav
  "nav.concerts": { en: "Concerts", sv: "Konserter" },
  "nav.songs": { en: "Songs", sv: "Stycken" },
  "nav.chorists": { en: "Chorists", sv: "Korister" },
  "nav.voiceGroups": { en: "Voice Groups", sv: "Stämdelningar" },
  "nav.baseFormations": { en: "Base Formations", sv: "Grunduppställningar" },
  "nav.krysslistan": { en: "Krysslistan", sv: "Krysslistan" },
  "nav.termPlan": { en: "Term Plan", sv: "Terminsplan" },
  "nav.settings": { en: "Settings", sv: "Inställningar" },
  "nav.logOut": { en: "Log out", sv: "Logga ut" },
  "nav.logIn": { en: "Log in", sv: "Logga in" },

  // Home page
  "home.manageConcerts": {
    en: "Manage concerts and formations",
    sv: "Hantera konserter och uppställningar",
  },
  "home.manageSongs": {
    en: "Manage your repertoire library",
    sv: "Hantera repertoarbiblioteket",
  },
  "home.manageChorists": {
    en: "Manage choir members and voice assignments",
    sv: "Hantera korister och stämindelningar",
  },
  "home.manageVoiceGroups": {
    en: "Manage voice groups and parts",
    sv: "Hantera stämdelningar och stämmor",
  },
  "home.manageBaseFormations": {
    en: "Template formations for new concerts",
    sv: "Malluppställningar för nya konserter",
  },
  "home.attendance": { en: "Attendance tracking", sv: "Närvarohantering" },
  "home.schedule": { en: "Semester schedule", sv: "Terminsschema" },

  // Login
  "login.username": { en: "Username", sv: "Användarnamn" },
  "login.password": { en: "Password", sv: "Lösenord" },
  "login.invalidCredentials": {
    en: "Invalid credentials",
    sv: "Ogiltiga inloggningsuppgifter",
  },
  "login.loggingIn": { en: "Logging in...", sv: "Loggar in..." },
  "login.logIn": { en: "Log in", sv: "Logga in" },

  // Common
  "common.save": { en: "Save", sv: "Spara" },
  "common.cancel": { en: "Cancel", sv: "Avbryt" },
  "common.close": { en: "Close", sv: "Stäng" },
  "common.create": { en: "Create", sv: "Skapa" },
  "common.delete": { en: "Delete", sv: "Ta bort" },
  "common.edit": { en: "Edit", sv: "Redigera" },
  "common.rename": { en: "Rename", sv: "Byt namn" },
  "common.add": { en: "Add", sv: "Lägg till" },
  "common.search": { en: "Search...", sv: "Sök..." },
  "common.filter": { en: "Filter", sv: "Filtrera" },
  "common.clearAll": { en: "Clear all", sv: "Rensa alla" },
  "common.showMore": { en: "Show more", sv: "Visa fler" },
  "common.showLess": { en: "Show less", sv: "Visa färre" },
  "common.yes": { en: "Yes", sv: "Ja" },
  "common.no": { en: "No", sv: "Nej" },
  "common.loading": { en: "Loading...", sv: "Laddar..." },
  "common.copy": { en: "Copy", sv: "Kopiera" },
  "common.creating": { en: "Creating...", sv: "Skapar..." },
  "common.uploading": { en: "Uploading...", sv: "Laddar upp..." },
  "common.adding": { en: "Adding...", sv: "Lägger till..." },
  "common.standard": { en: "Standard", sv: "Standard" },
  "common.other": { en: "Other", sv: "Övrig" },
  "common.name": { en: "Name", sv: "Namn" },
  "common.unassigned": { en: "— Unassigned —", sv: "— Ej tilldelad —" },
  "common.duplicate": { en: "Duplicate", sv: "Duplicera" },
  "common.saving": { en: "Saving...", sv: "Sparar..." },
  "common.saved": { en: "Saved", sv: "Sparat" },
  "common.undo": { en: "Undo", sv: "Ångra" },
  "common.redo": { en: "Redo", sv: "Gör om" },
  "common.downloadCsv": { en: "Download CSV", sv: "Ladda ner CSV" },
  "common.downloadPng": { en: "Download PNG", sv: "Ladda ner PNG" },
  "common.columnVisibility": {
    en: "Column visibility",
    sv: "Kolumnsynlighet",
  },
  "common.options": { en: "Options", sv: "Alternativ" },
  "common.doubleClickToEdit": {
    en: "Double-click to edit",
    sv: "Dubbelklicka för att redigera",
  },
  "common.clickToRename": {
    en: "Click to rename",
    sv: "Klicka för att byta namn",
  },
  "common.clickToOpenPdf": {
    en: "Click to open full PDF",
    sv: "Klicka för att öppna hela PDF:en",
  },

  // Songs
  "songs.title": { en: "Songs", sv: "Stycken" },
  "songs.addSong": { en: "+ Add song", sv: "+ Lägg till stycke" },
  "songs.addSongTitle": { en: "Add Song", sv: "Lägg till stycke" },
  "songs.editSong": { en: "Edit Song", sv: "Redigera stycke" },
  "songs.noSongs": { en: "No songs yet.", sv: "Inga stycken ännu." },
  "songs.noMatch": {
    en: "No songs match your search.",
    sv: "Inga stycken matchar din sökning.",
  },
  "songs.confirmDelete": {
    en: "Delete this song and remove it from all concerts?",
    sv: "Ta bort detta stycke och ta bort den från alla konserter?",
  },
  "songs.composer": { en: "Composer", sv: "Kompositör" },
  "songs.composerSortKey": { en: "Sort name (optional)", sv: "Sorteringsnamn (valfritt)" },
  "songs.arranger": { en: "Arranger", sv: "Arrangör" },
  "songs.arrangerSortKey": { en: "Sort name (optional)", sv: "Sorteringsnamn (valfritt)" },
  "songs.lyricist": { en: "Lyricist", sv: "Textförfattare" },
  "songs.lyricistSortKey": { en: "Sort name (optional)", sv: "Sorteringsnamn (valfritt)" },
  "songs.delning": { en: "Delning", sv: "Delning" },
  "songs.languages": { en: "Languages", sv: "Språk" },
  "songs.languagesHint": {
    en: "Languages (comma-separated)",
    sv: "Språk (kommaseparerade)",
  },
  "songs.length": { en: "Length", sv: "Längd" },
  "songs.lengthHint": {
    en: "Length (MM:SS or MM)",
    sv: "Längd (MM:SS eller MM)",
  },
  "songs.accompanied": { en: "Accompanied", sv: "Ackompanjerad" },
  "songs.instrument": { en: "Instrument", sv: "Instrument" },
  "songs.soloists": { en: "Soloists", sv: "Solister" },
  "songs.soloistNamesHint": {
    en: "Soloist names (comma-separated)",
    sv: "Solistnamn (kommaseparerade)",
  },
  "songs.soloistPlaceholder": { en: "Anna, Erik", sv: "Anna, Erik" },
  "songs.soloistReservs": {
    en: "Reserve soloists",
    sv: "Reservsolister",
  },
  "songs.hasSoloistReservs": {
    en: "Has reserve soloists",
    sv: "Har reservsolister",
  },
  "songs.year": { en: "Year", sv: "År" },
  "songs.yearFrom": { en: "From", sv: "Från" },
  "songs.yearTo": { en: "To", sv: "Till" },
  "songs.sheetMusic": { en: "Sheet music", sv: "Noter" },
  "songs.sheetMusicTitle": { en: "Sheet Music", sv: "Noter" },
  "songs.lyrics": { en: "Lyrics", sv: "Text" },
  "songs.noLyrics": { en: "No lyrics added yet.", sv: "Ingen text tillagd ännu." },
  "songs.tabInfo": { en: "Info", sv: "Info" },
  "songs.tabListening": { en: "Listening", sv: "Lyssna" },
  "songs.voicePartFiles": { en: "Voice Part Files", sv: "Stämfiler" },
  "songs.links": { en: "Links", sv: "Länkar" },
  "songs.noAudioFiles": { en: "No audio files uploaded yet.", sv: "Inga ljudfiler uppladdade ännu." },
  "songs.noLinks": { en: "No links added yet.", sv: "Inga länkar tillagda ännu." },
  "songs.uploadAudio": { en: "Upload audio", sv: "Ladda upp ljud" },
  "songs.addLink": { en: "Add link", sv: "Lägg till länk" },
  "songs.linkUrl": { en: "URL", sv: "URL" },
  "songs.linkLabel": { en: "Label (optional)", sv: "Etikett (valfri)" },
  "songs.general": { en: "General", sv: "Allmänt" },
  "songs.confirmDeleteAudio": { en: "Delete this audio file?", sv: "Ta bort denna ljudfil?" },
  "songs.available": { en: "Available", sv: "Tillgänglig" },
  "songs.collection": { en: "Collection", sv: "Samling" },
  "songs.usedIn": { en: "Used in", sv: "Används i" },
  "songs.viewFullPdf": { en: "View full PDF", sv: "Visa hel PDF" },
  "songs.uploadPdf": { en: "Upload PDF", sv: "Ladda upp PDF" },
  "songs.choosePdf": { en: "Choose PDF", sv: "Välj PDF" },
  "songs.sheetMusicPdf": { en: "Sheet music PDF", sv: "Not-PDF" },
  "songs.confirmDeleteSheet": {
    en: "Delete the uploaded sheet music?",
    sv: "Ta bort den uppladdade noten?",
  },
  "songs.openSong": { en: "Open song", sv: "Öppna stycke" },

  // Concerts
  "concerts.title": { en: "Concerts", sv: "Konserter" },
  "concerts.newConcert": { en: "+ New concert", sv: "+ Ny konsert" },
  "concerts.noConcerts": { en: "No concerts yet.", sv: "Inga konserter ännu." },
  "concerts.confirmDelete": {
    en: "Delete {name} and all its formations?",
    sv: "Ta bort {name} och alla dess uppställningar?",
  },
  "concerts.uploadImage": { en: "Upload image", sv: "Ladda upp bild" },
  "concerts.confirmDeleteImage": {
    en: "Delete the concert image?",
    sv: "Ta bort konsertbilden?",
  },
  "concerts.invalidImageType": {
    en: "Please select an image file (JPEG, PNG, or WebP).",
    sv: "Välj en bildfil (JPEG, PNG eller WebP).",
  },
  "concerts.nameForCopy": { en: "Name for the copy:", sv: "Namn för kopian:" },
  "concerts.concertName": { en: "Concert name...", sv: "Konsertnamn..." },
  "concerts.createSongbook": { en: "Create songbook", sv: "Skapa sångbok" },
  "concerts.createSongbookTitle": { en: "Create songbook from concert", sv: "Skapa sångbok från konsert" },
  "concerts.copyImageToSongbook": { en: "Copy concert image to songbook", sv: "Kopiera konsertbild till sångbok" },
  "concerts.backToConcerts": {
    en: "Back to concerts",
    sv: "Tillbaka till konserter",
  },
  "concerts.editSetlist": { en: "Edit Setlist", sv: "Redigera konsertrepertoar" },
  "concerts.addFromSongbook": { en: "Add from songbook…", sv: "Lägg till från sångbok…" },
  "concerts.useSongbookImage": { en: "Use cover image from", sv: "Använd omslagsbild från" },
  "concerts.songCatalog": { en: "Song Catalog", sv: "Styckebibliotek" },
  "concerts.setlist": { en: "Setlist", sv: "Konsertrepertoar" },
  "concerts.setlistEmpty": {
    en: "Click a song on the left to add it.",
    sv: "Klicka på ett stycke till vänster för att lägga till.",
  },

  // Chorists
  "chorists.title": { en: "Chorists", sv: "Korister" },
  "chorists.searchByName": { en: "Search by name...", sv: "Sök på namn..." },
  "chorists.addChorist": { en: "+ Add chorist", sv: "+ Lägg till korist" },
  "chorists.addTitle": { en: "Add chorist", sv: "Lägg till korist" },
  "chorists.editTitle": { en: "Edit chorist", sv: "Redigera korist" },
  "chorists.firstName": { en: "First name", sv: "Förnamn" },
  "chorists.lastName": { en: "Last name", sv: "Efternamn" },
  "chorists.sectionLeader": {
    en: "Section leader (stämfiskal)",
    sv: "Stämfiskal",
  },
  "chorists.archived": { en: "Archived Chorists", sv: "Arkiverade korister" },
  "chorists.noChorists": { en: "No chorists yet.", sv: "Inga korister ännu." },
  "chorists.noMatch": {
    en: "No chorists match your search.",
    sv: "Inga korister matchar din sökning.",
  },
  "chorists.noArchived": {
    en: "No archived chorists.",
    sv: "Inga arkiverade korister.",
  },
  "chorists.notes": { en: "Notes", sv: "Anteckningar" },
  "chorists.notesPlaceholder": {
    en: "Internal notes about this chorist...",
    sv: "Interna anteckningar om denna korist...",
  },
  "chorists.archive": { en: "Archive", sv: "Arkivera" },
  "chorists.unarchive": { en: "Unarchive", sv: "Avarkivera" },
  "chorists.confirmArchive": {
    en: "Archive {name}?",
    sv: "Arkivera {name}?",
  },
  "chorists.alsoDeleteUser": {
    en: "Also delete user account \"{name}\"?",
    sv: "Ta även bort användarkontot \"{name}\"?",
  },
  "chorists.confirmDeleteBoth": {
    en: "Are you sure you wish to permanently delete chorist {choristName} and user {username}? This cannot be undone.",
    sv: "Är du säker på att du vill permanent ta bort korist {choristName} och användare {username}? Detta kan inte ångras.",
  },
  "chorists.confirmDeleteOnly": {
    en: "Are you sure you wish to delete chorist {choristName}? This will not delete user {username}. This deletion cannot be undone.",
    sv: "Är du säker på att du vill ta bort korist {choristName}? Användarkontot {username} behålls. Denna borttagning kan inte ångras.",
  },
  "chorists.confirmDeleteNoUser": {
    en: "Are you sure you wish to permanently delete chorist {name}? This cannot be undone.",
    sv: "Är du säker på att du vill permanent ta bort korist {name}? Detta kan inte ångras.",
  },
  "settings.alsoDeleteChorist": {
    en: "Also delete chorist \"{name}\" from the choir?",
    sv: "Ta även bort koristen \"{name}\" från kören?",
  },
  "settings.confirmDeleteUserAndChorist": {
    en: "Are you sure you wish to permanently delete user {username} and chorist {choristName}? This cannot be undone.",
    sv: "Är du säker på att du vill permanent ta bort användare {username} och korist {choristName}? Detta kan inte ångras.",
  },
  "settings.confirmDeleteUserOnly": {
    en: "Are you sure you wish to delete user {username}? This will not delete chorist {choristName}. This deletion cannot be undone.",
    sv: "Är du säker på att du vill ta bort användare {username}? Koristen {choristName} behålls. Denna borttagning kan inte ångras.",
  },
  "settings.confirmDeleteUserNoChorist": {
    en: "Are you sure you wish to permanently delete user {username}? This cannot be undone.",
    sv: "Är du säker på att du vill permanent ta bort användare {username}? Detta kan inte ångras.",
  },
  "chorists.sectionLeaderTooltip": {
    en: "Section leader",
    sv: "Stämfiskal",
  },
  "chorists.createAccount": { en: "Create account", sv: "Skapa konto" },
  "chorists.accountPending": { en: "Account pending", sv: "Konto väntar" },
  "chorists.accountActive": { en: "Account active", sv: "Konto aktivt" },

  // Voice Groups
  "voiceGroups.title": { en: "Voice Groups", sv: "Stämdelningar" },
  "voiceGroups.description": {
    en: "Standard groups appear in the chorists table and at the top of the concert editor dropdown.",
    sv: "Standardindelningar visas i koristtabellen och högst upp i konsertredigerarens rullgardinsmeny.",
  },
  "voiceGroups.addGroup": { en: "+ Add group", sv: "+ Lägg till stämdelning" },
  "voiceGroups.groupName": { en: "Group name...", sv: "Stämdelningsnamn..." },
  "voiceGroups.noGroups": {
    en: "No voice groups yet.",
    sv: "Inga stämdelningar ännu.",
  },
  "voiceGroups.addPart": { en: "+ Add part", sv: "+ Lägg till stämma" },
  "voiceGroups.partName": { en: "Part name...", sv: "Stämnamn..." },
  "voiceGroups.newGroup": { en: "New group...", sv: "Ny stämdelning..." },
  "voiceGroups.noGroup": { en: "No voice group", sv: "Ingen stämdelning" },
  "voiceGroups.parts": { en: "Parts", sv: "Stämmor" },
  "voiceGroups.partCount": { en: "part", sv: "stämma" },
  "voiceGroups.partsCount": { en: "parts", sv: "stämmor" },
  "voiceGroups.deleteGroup": {
    en: "Delete group",
    sv: "Ta bort stämdelning",
  },
  "voiceGroups.confirmDeleteGroup": {
    en: "Delete {name}?",
    sv: "Ta bort {name}?",
  },
  "voiceGroups.manageGroup": { en: "Manage group", sv: "Hantera stämdelning" },
  "voiceGroups.assignChorist": { en: "+ Assign chorist", sv: "+ Tilldela korist" },
  "voiceGroups.unassign": { en: "Unassign", sv: "Ta bort tilldelning" },
  "voiceGroups.noParts": {
    en: "No parts in this group yet.",
    sv: "Inga stämmor i denna grupp ännu.",
  },

  // Base Formations
  "baseFormations.title": { en: "Base Formations", sv: "Grunduppställningar" },
  "baseFormations.description": {
    en: "Base formations are templates that can be copied into concerts.",
    sv: "Grunduppställningar är mallar som kan kopieras till konserter.",
  },
  "baseFormations.newFormation": {
    en: "+ New base formation",
    sv: "+ Ny grunduppställning",
  },
  "baseFormations.formationName": {
    en: "Formation name...",
    sv: "Uppställningsnamn...",
  },
  "baseFormations.noFormations": {
    en: "No base formations yet.",
    sv: "Inga grunduppställningar ännu.",
  },
  "baseFormations.confirmDelete": {
    en: "Delete {name} and all its placements?",
    sv: "Ta bort {name} och alla dess placeringar?",
  },
  "baseFormations.backToBaseFormations": {
    en: "Back to base formations",
    sv: "Tillbaka till grunduppställningar",
  },
  "baseFormations.chorists": { en: "Chorists", sv: "Korister" },
  "baseFormations.allPlaced": {
    en: "All chorists placed.",
    sv: "Alla korister placerade.",
  },
  "baseFormations.placed": { en: "Placed", sv: "Placerade" },

  // Formations
  "formations.addFormation": {
    en: "Add Formation",
    sv: "Lägg till uppställning",
  },
  "formations.newEmpty": {
    en: "New empty formation",
    sv: "Ny tom uppställning",
  },
  "formations.formationName": {
    en: "Formation name",
    sv: "Uppställningsnamn",
  },
  "formations.startFromBase": {
    en: "Start from base formation",
    sv: "Utgå från grunduppställning",
  },
  "formations.reuseFromConcert": {
    en: "Reuse from this concert",
    sv: "Återanvänd från denna konsert",
  },
  "formations.saveFormation": {
    en: "Save formation",
    sv: "Spara uppställning",
  },
  "formations.addNewFormation": {
    en: "Add new formation",
    sv: "Lägg till ny uppställning",
  },
  "formations.confirmDelete": {
    en: "Delete {name}?",
    sv: "Ta bort {name}?",
  },
  "formations.confirmUnlink": {
    en: "Remove \"{name}\" from this song? It is also used by {count} other song(s) and will not be deleted.",
    sv: "Ta bort \"{name}\" från detta stycke? Den används även av {count} andra stycke(n) och tas inte bort från dessa.",
  },
  "formations.arcRows": {
    en: "Arc rows (empty = rectangular grid)",
    sv: "Bågade rader (tomt = rektangulärt rutnät)",
  },
  "formations.arcRowsShort": { en: "Arc rows", sv: "Bågade rader" },
  "formations.addRow": { en: "+ Add row", sv: "+ Lägg till rad" },
  "formations.row": { en: "Row", sv: "Rad" },
  "formations.copyTo": { en: "Copy to...", sv: "Kopiera till..." },
  "formations.copyToWhichConcert": {
    en: "Copy to which concert?",
    sv: "Kopiera till vilken konsert?",
  },
  "formations.copiedTo": { en: "Copied to", sv: "Kopierad till" },
  "formations.noConcertsToCopy": {
    en: "No other concerts to copy to.",
    sv: "Inga andra konserter att kopiera till.",
  },
  "formations.enterNumber": {
    en: "Enter number:",
    sv: "Ange nummer:",
  },
  "formations.formations": { en: "Formations", sv: "Uppställningar" },
  "formations.arc": { en: "Arc", sv: "Båge" },
  "formations.grid": { en: "Grid", sv: "Rutnät" },
  "formations.title": { en: "Formation", sv: "Uppställning" },
  
  // Roster
  "roster.title": { en: "Concert Roster", sv: "Konsertkorister" },
  "roster.editRoster": { en: "Edit Roster", sv: "Redigera korister" },
  "roster.unplaced": { en: "Unplaced", sv: "Ej placerade" },
  "roster.placed": { en: "Placed", sv: "Placerade" },
  "roster.unplace": { en: "Remove from grid", sv: "Ta bort från rutnätet" },
  "roster.showOnGrid": { en: "Show on grid", sv: "Visa i rutnätet" },
  "roster.hideFromGrid": {
    en: "Hide from grid",
    sv: "Dölj från rutnätet",
  },

  // Krysslistan
  "krysslistan.title": { en: "Krysslistan", sv: "Krysslistan" },
  "krysslistan.noSheet": {
    en: "No sheet configured.",
    sv: "Inget ark konfigurerat.",
  },

  // Term Plan
  "termPlan.title": { en: "Term Plan", sv: "Terminsplan" },
  "termPlan.noSheet": {
    en: "No sheet configured.",
    sv: "Inget ark konfigurerat.",
  },
  "termPlan.newPlan": { en: "New Plan", sv: "Ny plan" },
  "termPlan.planName": { en: "Plan name", sv: "Plannamn" },
  "termPlan.deletePlan": { en: "Delete Plan", sv: "Ta bort plan" },
  "termPlan.confirmDelete": {
    en: 'Delete plan "{name}"? All sessions and focus items will be lost.',
    sv: 'Ta bort plan "{name}"? Alla repetitioner och fokuspunkter försvinner.',
  },
  "termPlan.addSession": { en: "Add session", sv: "Lägg till repetition" },
  "termPlan.addFocusItem": { en: "Add focus song", sv: "Lägg till fokussång" },
  "termPlan.date": { en: "Date", sv: "Datum" },
  "termPlan.eventType": { en: "Event", sv: "Händelse" },
  "termPlan.time": { en: "Time", sv: "Tid" },
  "termPlan.venue": { en: "Venue", sv: "Replokal" },
  "termPlan.noPlans": { en: "No term plans yet.", sv: "Inga terminsplaner ännu." },
  "termPlan.noSessions": { en: "No sessions in this plan yet.", sv: "Inga repetitioner i denna plan ännu." },
  "termPlan.viewOldSheet": { en: "View old sheet", sv: "Visa gammalt ark" },

  // Songbooks
  "nav.songbooks": { en: "Songbooks", sv: "Sångböcker" },
  "home.manageSongbooks": { en: "Named song collections", sv: "Namngivna styckesamlingar" },
  "songbooks.title": { en: "Songbooks", sv: "Sångböcker" },
  "songbooks.newSongbook": { en: "+ New songbook", sv: "+ Ny sångbok" },
  "songbooks.noSongbooks": { en: "No songbooks yet.", sv: "Inga sångböcker ännu." },
  "songbooks.songbookName": { en: "Songbook name...", sv: "Sångboksnamn..." },
  "songbooks.confirmDelete": {
    en: "Delete {name}?",
    sv: "Ta bort {name}?",
  },
  "songbooks.uploadImage": { en: "Upload image", sv: "Ladda upp bild" },
  "songbooks.confirmDeleteImage": {
    en: "Delete the songbook image?",
    sv: "Ta bort sångboksbilden?",
  },
  "songbooks.invalidImageType": {
    en: "Please select an image file (JPEG, PNG, or WebP).",
    sv: "Välj en bildfil (JPEG, PNG eller WebP).",
  },
  "songbooks.nameForCopy": { en: "Name for the copy:", sv: "Namn för kopian:" },
  "songbooks.backToSongbooks": { en: "Back to songbooks", sv: "Tillbaka till sångböcker" },
  "songbooks.editSongbook": { en: "Edit Songbook", sv: "Redigera sångbok" },
  "songbooks.songCatalog": { en: "Song Catalog", sv: "Styckebibliotek" },
  "songbooks.songs": { en: "Songs", sv: "Stycken" },
  "songbooks.songsEmpty": {
    en: "Click a song on the left to add it.",
    sv: "Klicka på ett stycke till vänster för att lägga till.",
  },
  "songbooks.noSongs": { en: "No songs in this songbook yet.", sv: "Inga stycken i denna sångbok ännu." },
  "songbooks.pinned": { en: "Pinned", sv: "Fäst" },
  "songbooks.confirmRemoveSong": {
    en: "Remove \"{name}\" from this songbook?",
    sv: "Ta bort \"{name}\" från denna sångbok?",
  },
  "songbooks.addSong": { en: "+ Add song", sv: "+ Lägg till stycke" },
  "songbooks.removeFromSongbook": { en: "Remove from songbook", sv: "Ta bort från sångbok" },
  "songbooks.deleteFromCatalog": { en: "Delete from catalog", sv: "Ta bort från biblioteket" },

  // Settings
  "settings.title": { en: "Settings", sv: "Inställningar" },
  "settings.language": { en: "Language", sv: "Språk" },
  "settings.english": { en: "English", sv: "Engelska" },
  "settings.swedish": { en: "Svenska", sv: "Svenska" },
  "settings.theme": { en: "Theme", sv: "Tema" },
  "settings.themeSystem": { en: "System", sv: "System" },
  "settings.themeLight": { en: "Light", sv: "Ljust" },
  "settings.themeDark": { en: "Dark", sv: "Mörkt" },
  "settings.users": { en: "Users", sv: "Användare" },
  "settings.usersTitle": { en: "User management", sv: "Hantera användare" },
  "settings.createUser": { en: "Create user", sv: "Skapa användare" },
  "settings.username": { en: "Username", sv: "Användarnamn" },
  "settings.role": { en: "Role", sv: "Roll" },
  "settings.resetAccount": { en: "Reset account", sv: "Återställ konto" },
  "settings.showSetupQr": { en: "Show setup QR", sv: "Visa QR-kod" },
  "settings.noUsers": { en: "No users yet.", sv: "Inga användare ännu." },
  "settings.account": { en: "Account", sv: "Konto" },
  "settings.changePassword": { en: "Change password", sv: "Ändra lösenord" },
  "settings.currentPassword": { en: "Current password", sv: "Nuvarande lösenord" },
  "settings.newPassword": { en: "New password", sv: "Nytt lösenord" },
  "settings.confirmNewPassword": { en: "Confirm new password", sv: "Bekräfta nytt lösenord" },
  "settings.passwordMismatch": { en: "Passwords do not match", sv: "Lösenorden stämmer inte" },
  "settings.passwordChanged": { en: "Password updated", sv: "Lösenord uppdaterat" },
  "settings.wrongPassword": { en: "Current password is incorrect", sv: "Nuvarande lösenord är felaktigt" },
  "settings.deleteAccount": { en: "Delete account", sv: "Radera konto" },
  "settings.deleteAccountConfirm": { en: "This will permanently delete your login account. Enter your password to confirm.", sv: "Detta raderar ditt inloggningskonto permanent. Ange ditt lösenord för att bekräfta." },
  "setup.title": { en: "Set up your account", sv: "Skapa ditt konto" },
  "setup.intro": { en: "You're setting up the account", sv: "Du skapar kontot" },
  "setup.password": { en: "Password", sv: "Lösenord" },
  "setup.confirmPassword": { en: "Confirm password", sv: "Bekräfta lösenord" },
  "setup.mismatch": { en: "Passwords don't match", sv: "Lösenorden matchar inte" },
  "setup.submit": { en: "Set password", sv: "Ange lösenord" },
  "setup.success": { en: "Account set up! You can now log in.", sv: "Konto skapat! Du kan nu logga in." },
  "setup.invalidToken": { en: "This setup link is invalid or has expired.", sv: "Denna länk är ogiltig eller har gått ut." },
  "setup.loading": { en: "Loading…", sv: "Laddar…" },
  "setup.goToLogin": { en: "Go to login page", sv: "Gå till inloggningssidan" },
  "qrModal.title": { en: "Account created", sv: "Konto skapat" },
  "qrModal.instruction": { en: "Have the member scan this QR code to set their password.", sv: "Be medlemmen skanna denna QR-kod för att ange sitt lösenord." },
  "qrModal.username": { en: "Username:", sv: "Användarnamn:" },
  "qrModal.copy": { en: "Copy link", sv: "Kopiera länk" },
  "qrModal.copied": { en: "Copied!", sv: "Kopierat!" },
  
  // Songbook hidden
  "songbooks.hidden": { en: "Hidden", sv: "Dold" },
  "songbooks.toggleHidden": { en: "Toggle visibility", sv: "Ändra synlighet" },

  // Permissions
  "settings.permissions": { en: "Permissions", sv: "Behörigheter" },
  "settings.permissionsTitle": { en: "Permission groups", sv: "Behörighetsgrupper" },
  "permissions.newGroup": { en: "+ New group", sv: "+ Ny grupp" },
  "permissions.groupName": { en: "Group name...", sv: "Gruppnamn..." },
  "permissions.canView": { en: "View", sv: "Se" },
  "permissions.canEdit": { en: "Edit", sv: "Redigera" },
  "permissions.canDelete": { en: "Delete", sv: "Ta bort" },
  "permissions.members": { en: "Members", sv: "Medlemmar" },
  "permissions.addMember": { en: "+ Add member", sv: "+ Lägg till medlem" },
  "permissions.noGroups": { en: "No permission groups yet.", sv: "Inga behörighetsgrupper ännu." },
  "permissions.noMembers": { en: "No members.", sv: "Inga medlemmar." },
  "permissions.confirmDeleteGroup": { en: "Delete group {name}?", sv: "Ta bort grupp {name}?" },
  "permissions.feature.chorists": { en: "Chorists", sv: "Korister" },
  "permissions.feature.choristsNotes": { en: "Chorist notes", sv: "Koristanteckningar" },
  "permissions.feature.voiceGroups": { en: "Voice groups", sv: "Stämdelningar" },
  "permissions.feature.songs": { en: "Songs", sv: "Stycken" },
  "permissions.feature.songbooks": { en: "Songbooks", sv: "Sångböcker" },
  "permissions.feature.songbooksHidden": { en: "Hidden songbooks", sv: "Dolda sångböcker" },
  "permissions.feature.concerts": { en: "Concerts", sv: "Konserter" },
  "permissions.feature.formations": { en: "Formations", sv: "Uppställningar" },
  "permissions.feature.baseFormations": { en: "Base formations", sv: "Grunduppställningar" },
  "permissions.feature.permissions": { en: "Permissions", sv: "Behörigheter" },
  "permissions.feature.users": { en: "Users", sv: "Användare" },
  "permissions.feature.krysslistan": { en: "Krysslistan", sv: "Krysslistan" },
  "permissions.feature.termPlan": { en: "Term plan", sv: "Terminsplanering" },

  // Errors
  "error.accessDenied": { en: "Access Denied", sv: "Åtkomst nekad" },
  "error.accessDeniedDetail": {
    en: "You don't have permission to view this page.",
    sv: "Du har inte behörighet att se den här sidan.",
  },
  "error.notFound": { en: "Not Found", sv: "Hittades inte" },
  "error.notFoundDetail": {
    en: "This page doesn't exist or has been removed.",
    sv: "Den här sidan finns inte eller har tagits bort.",
  },
  "error.pageNotFound": { en: "Page Not Found", sv: "Sidan hittades inte" },
  "error.pageNotFoundDetail": {
    en: "The page you're looking for doesn't exist.",
    sv: "Sidan du letar efter finns inte.",
  },
  "error.goHome": { en: "Go to home", sv: "Gå till startsidan" },
  "error.somethingWentWrong": { en: "Something went wrong", sv: "Något gick fel" },
  "error.somethingWentWrongDetail": {
    en: "An unexpected error occurred. Please try again.",
    sv: "Ett oväntat fel inträffade. Försök igen.",
  },
  "error.tryAgain": { en: "Try again", sv: "Försök igen" },
} as const;

export type TranslationKey = keyof typeof translations;

export function translate(key: TranslationKey, lang: Language): string {
  return translations[key][lang];
}
