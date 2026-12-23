export const messages = {"Artwork saved": "Immagine salvata", "Artwork transfer expired.": "Trasferimento immagine scaduto.", "Background removed.": "Sfondo rimosso.", "Character editor": "Editor del personaggio", "Character removed.": "Personaggio rimosso.", "Check the code on the dial.": "Controlla il codice sul dispositivo.", "Checking the replacement link.": "Verifica del nuovo link.", "Choose USB port": "Scegli porta USB", "Choose dial": "Scegli dispositivo", "Choose the code shown on your dial.": "Scegli il codice visualizzato sul dispositivo.", "Connect once to manage Wi-Fi, characters and artwork. On 0.1.8, open Phone setup on the dial.": "Collega il dispositivo per gestire Wi-Fi, personaggi e immagini. Con la versione 0.1.8 usa la configurazione da telefono.", "Connect your dial": "Collega il dispositivo", "Connected dial": "Dispositivo collegato", "Connecting to the selected network.": "Connessione alla rete selezionata.", "Decision saved.": "Scelta salvata.", "Dial": "Dispositivo", "Dial disconnected.": "Dispositivo scollegato.", "Disconnect": "Disconnetti", "Empty character library": "Nessun personaggio", "Export or import over USB": "Esporta o importa tramite USB", "Find dials": "Trova dispositivi", "Find previously connected dials, or choose a USB port for a new dial.": "Cerca i dispositivi già collegati oppure scegli una porta USB per un nuovo dispositivo.", "Firmware 0.1.8 uses phone setup.": "Il firmware 0.1.8 usa la configurazione da telefono.", "Icon transfer interrupted": "Trasferimento icona interrotto", "Image could not fit the dial.": "L'immagine supera i limiti del dispositivo.", "Inventory changes stay on the dial. Accepting a Beyond refresh can remove items and their local edits.": "Le modifiche all’inventario restano sul dispositivo. Accettare un aggiornamento da Beyond può rimuovere oggetti e modifiche locali.", "Is this your dial?": "È questo il tuo dispositivo?", "Links queued on the dial.": "Link in coda sul dispositivo.", "Looking for dials…": "Ricerca dei dispositivi…", "Manage your characters, artwork and table Wi-Fi.": "Gestisci personaggi, immagini e Wi-Fi del tavolo.", "Network forgotten.": "Rete rimossa.", "Network saved": "Rete salvata", "No available dials found. Choose a USB port or close other serial tools and try again.": "Nessun dispositivo disponibile. Scegli una porta USB oppure chiudi gli altri programmi che la usano e riprova.", "No port selected.": "Nessuna porta selezionata.", "Open this page in desktop Chrome or Edge.": "Apri questa pagina in Chrome o Edge sul computer.", "Picker appearance saved.": "Aspetto del selettore salvato.", "Player data": "Dati del giocatore", "Player guide": "Guida per i giocatori", "Portrait reset to default.": "Ritratto predefinito ripristinato.", "Profile icon unavailable.": "Icona del profilo non disponibile.", "Pulse sent. Did you feel it on your dial?": "Impulso inviato. Hai sentito vibrare il dispositivo?", "Pulse this dial": "Fai vibrare il dispositivo", "Saved artwork unavailable.": "Immagine salvata non disponibile.", "Scanning nearby networks.": "Ricerca reti vicine.", "Select the dial’s USB port. If the names match, select the row that reappears when you reconnect it.": "Scegli la porta USB del dispositivo. Se i nomi coincidono, seleziona la voce che riappare quando lo ricolleghi.", "Set up your dial": "Configura il tuo dispositivo", "Setup by phone": "Configurazione da telefono", "Tap the dial’s top status arc to see its USB code. You can also identify it by touch with Pulse this dial.": "Tocca l’arco di stato superiore per vedere il codice USB. Puoi anche riconoscere il dispositivo facendolo vibrare.", "The dial changed. Find dials again.": "Il dispositivo è cambiato. Ripeti la ricerca.", "USB installer": "Installazione USB", "Update the dial firmware for USB artwork.": "Aggiorna il firmware per gestire le immagini tramite USB.", "Update the dial firmware to edit portraits.": "Aggiorna il firmware per modificare i ritratti.", "Use this dial": "Usa questo dispositivo", "save": "TS"};
export const markup = "<p id=\"wifi\" class=\"connection-state\">Verifica della connessione…</p>\n<section id=\"review\" hidden><h2>Verifica aggiornamento scheda</h2><p>Le modifiche all’inventario restano sul dispositivo. Applicare un aggiornamento della scheda può rimuovere oggetti e modifiche locali.</p><p id=\"before\"></p><p id=\"after\"></p><small id=\"revision\"></small><p>\n<button id=\"apply\">Applica aggiornamento</button><button class=\"alt\" id=\"keep\">Tieni la scheda attuale</button></p></section>\n<section class=\"characters\"><h2>I tuoi personaggi</h2><ul id=\"library\"></ul>\n<div id=\"localActions\" hidden><button type=\"button\" id=\"newLocal\">Crea personaggio</button><button type=\"button\" class=\"alt\" id=\"importLocal\">Importa file del personaggio</button></div>\n<p id=\"localImportStatus\" role=\"status\" tabindex=\"-1\" hidden></p>\n<dialog id=\"localEditor\" aria-labelledby=\"localTitle\"><form id=\"localForm\"><h2 id=\"localTitle\"></h2><fieldset id=\"localArt\">\n<legend>Immagini del personaggio</legend>\n<div class=\"local-art-inputs\">\n<div><label>Ritratto<img id=\"portraitPreview\" alt=\"\" hidden><input id=\"portraitFile\" type=\"file\" accept=\"image/*\"></label><button type=\"button\" class=\"alt\" id=\"portraitReframe\" hidden>Ritaglia ritratto</button></div>\n<div><label>Sfondo<img id=\"backgroundPreview\" alt=\"\" hidden><input id=\"backgroundFile\" type=\"file\" accept=\"image/*\"></label><button type=\"button\" class=\"alt\" id=\"backgroundReframe\" hidden>Ritaglia sfondo</button></div>\n</div></fieldset><div id=\"localFields\"></div><p id=\"localError\" role=\"alert\"></p><button type=\"submit\" id=\"localSave\">Salva personaggio</button><button type=\"button\" class=\"alt\" id=\"replaceFile\">Carica file del personaggio</button><button type=\"button\" class=\"alt\" id=\"localCancel\">Annulla</button></form></dialog>\n<input id=\"localUpload\" type=\"file\" accept=\"application/json,.json\" hidden>\n<details id=\"add-panel\"><summary>Aggiungi personaggio</summary><p><small>Usa link a singole schede accessibili senza accedere all&#x27;account. <a href=\"https://www.dndbeyond.com/characters\" rel=\"noopener noreferrer\" target=\"_blank\">Apri i miei personaggi su D&amp;D Beyond</a></small></p><form id=\"add\"><label>Link D&amp;D Beyond<textarea name=\"link\" rows=\"3\" required maxlength=\"3000\" placeholder=\"Incolla un link per riga\"></textarea></label><label>Sfondo alternativo per un personaggio (facoltativo)<input type=\"file\" accept=\"image/*\" id=\"addPhoto\"></label><div id=\"addArtDraft\" hidden><img id=\"addArtPreview\" alt=\"Sfondo\"><button type=\"button\" class=\"alt\" id=\"addReframe\">Ritaglia sfondo</button><button type=\"button\" class=\"text-action\" id=\"clearAddArt\">Rimuovi sfondo</button></div><button id=\"addLinks\">Aggiungi al dispositivo</button></form></details><ul id=\"jobs\" aria-live=\"polite\"></ul><div id=\"messageHome\"><p id=\"message\" role=\"status\"></p></div></section>\n<div class=\"setup-sidebar\"><section class=\"network\"><details id=\"network\"><summary>Wi-Fi del tavolo</summary><p id=\"netmsg\" role=\"status\"></p><p id=\"wifiAction\" role=\"status\"></p>\n<ul id=\"saved\"></ul><button class=\"alt\" id=\"scan\">Cerca reti vicine</button>\n<form id=\"connect\"><label>Reti Wi-Fi vicine<select id=\"nearby\"><option value=\"\">Inserisci un&#x27;altra rete…</option></select></label>\n<label id=\"manual\">Nome rete<input name=\"ssid\" maxlength=\"32\" id=\"ssid\"></label>\n<label>Password<input type=\"password\" name=\"pass\" maxlength=\"64\" id=\"password\" autocomplete=\"off\"></label>\n<label class=\"inline\"><input type=\"checkbox\" id=\"show\"> Mostra password</label><button id=\"join\">Collega il dispositivo</button><button class=\"alt\" type=\"button\" id=\"store\">Salva rete</button></form></details></section>\n<section class=\"appearance\"><details id=\"preferences\"><summary>Preferenze del dispositivo</summary><label>Lingua<select id=\"language\"><option value=\"en\" lang=\"en\">English</option><option value=\"it\" lang=\"it\">Italiano</option><option value=\"es\" lang=\"es\">Español</option></select></label>\n<label>Mostra nel selettore<select id=\"pickerArt\"><option value=\"both\">Sfondo e icona</option><option value=\"icon\">Solo icona</option><option value=\"background\">Solo sfondo</option></select></label></details></section>\n</div>\n<dialog id=\"crop\" aria-labelledby=\"cropTitle\"><h2 id=\"cropTitle\">Ritaglia lo sfondo</h2><canvas tabindex=\"0\" id=\"preview\" width=\"360\" height=\"360\" aria-label=\"Anteprima del ritaglio circolare\"></canvas><p><small id=\"cropHint\">Trascina per spostare l’immagine. Puoi modificare di nuovo l’inquadratura in seguito.</small></p><label>Zoom<input id=\"zoom\" type=\"range\" min=\"1\" max=\"4\" value=\"1\" step=\"0.02\"></label><button id=\"useCrop\">Usa ritaglio</button><button id=\"cancelCrop\" class=\"alt\">Annulla</button></dialog>\n<input type=\"file\" id=\"choosePhoto\" accept=\"image/*\" hidden><dialog id=\"editor\"><form id=\"edit\"><h2>Modifica link personaggio</h2><label id=\"editName\" for=\"editURL\"></label><input id=\"editURL\" name=\"link\" type=\"url\" required><input type=\"hidden\" name=\"id\" id=\"editId\">\n<button>Verifica link</button><button type=\"button\" class=\"alt\" id=\"cancel\">Annulla</button></form></dialog>\n";
export function mountSettings(root, requestSetup, lang, reload, artwork = true, portraitEditing = true) {
let stopped=false;
const el=id=>root.querySelector("#"+id);let state={},first=true,requestNumber=0,wifiBusy=false;const last={};
const make=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n};
const btn=(title,fn)=>{const b=make('button',title);b.type='button';b.onclick=fn;return b};
function changed(key,value){const str=JSON.stringify(value);if(last[key]===str)return false;last[key]=str;return true}
const message=el('message');
let messageOwner=0;
function placeMessage(id=0){
 messageOwner=Number(id)||0;
 const entry=root.querySelector('details[data-character="'+messageOwner+'"]');
 if(entry && entry.open)entry.insertBefore(message,entry.querySelector('.remove-character'));
 else el('messageHome').append(message);
}
async function post(path,fields={},owner=fields.id){placeMessage(owner);try{const r=await requestSetup(path,{method:'POST',body:new URLSearchParams(fields)});
el('message').textContent=await r.text();await update();return r.ok}catch{el('message').textContent="Ricollegati al dispositivo e riprova.";return false}}
function setArtBusy(busy){
 artBusy=busy;
 language.disabled=busy || changingLanguage || waitingPhotos.size>0;
 for(const control of root.querySelectorAll('[data-artwork],#addPhoto,#addReframe,#clearAddArt'))control.disabled=busy;
}
function artButton(label,action){const control=btn(label,action);control.dataset.artwork='';control.disabled=artBusy;return control}
function edit(id,name){el('editId').value=id;el('editName').textContent=name;el('editURL').value='https://www.dndbeyond.com/characters/'+id;el('editor').showModal()}
// Read visible artwork one JPEG at a time; the dial has one USB image snapshot.
const previewUrls=new Set();
let previewQueue=Promise.resolve(),previewObserver;
function clearPreviews(){
 previewObserver?.disconnect();
 for(const url of previewUrls)URL.revokeObjectURL(url);
 previewUrls.clear();
}
function previewImage(entry,frame,id,kind,onResult){
 if(frame.dataset.started)return;
 frame.dataset.started='1';
 previewQueue=previewQueue.then(async()=>{
  if(stopped || !entry.isConnected)return;
  let url;
  try{
   const response=await requestSetup('/avatar/saved?id='+id+'&kind='+kind,{cache:'no-store'});
   if(!response.ok)throw Error();
   const blob=await response.blob();
   if(stopped || !entry.isConnected)return;
   url=URL.createObjectURL(blob);previewUrls.add(url);frame.src=url;
   await frame.decode();
   if(stopped || !entry.isConnected)return;
   frame.hidden=false;
   const sample=entry.querySelector(kind==='background'?'.background-sample':'.portrait-sample');
   if(sample){sample.src=url;sample.hidden=false;}
   delete frame.dataset.failed;
  }catch{
   if(url){URL.revokeObjectURL(url);previewUrls.delete(url);}
   delete frame.dataset.started;frame.dataset.failed='1';
  }
  if(!stopped && entry.isConnected)onResult();
 });
}
function artworkImage(parent,kind){
 const image=document.createElement('img');image.className=kind;image.alt='';image.hidden=true;parent.append(image);return image;
}
// These are the build limits accepted by localchar::convert on the dial.
const maneuvers = new Set([
  "Ambush",
  "Bait and Switch",
  "Commander’s Strike",
  "Commanding Presence",
  "Disarming Attack",
  "Distracting Strike",
  "Evasive Footwork",
  "Feinting Attack",
  "Goading Attack",
  "Lunging Attack",
  "Maneuvering Attack",
  "Menacing Attack",
  "Parry",
  "Precision Attack",
  "Pushing Attack",
  "Rally",
  "Riposte",
  "Sweeping Attack",
  "Tactical Assessment",
  "Trip Attack",
  "Battle Shout",
  "Demoralizing Shout",
  "Heroic Leap",
  "Mortal Strike",
  "Warding Maneuver"
]);
const utf8 = new TextEncoder();
const object = value => value !== null && typeof value === "object" && !Array.isArray(value);
const integer = (value, min, max) => Number.isInteger(value) && value >= min && value <= max;
const label = (value, max) => typeof value === "string" && value.trim().length > 0 &&
  !/[\u0000-\u001f\u007f]/.test(value) && utf8.encode(value).length <= max;

// Mirrors spellTiming::normalized and encounterClock::spanDeadline.
function spellTime(t) {
  if (!object(t)) return false;
  if (["instant","until","unknown"].includes(t.kind)) return true;
  if (t.confirmed!==true) return false;
  if (t.kind==="start" || t.kind==="end") return true;
  if (t.kind!=="span" || !integer(t.amount,1,4294967295) || typeof t.unit!=="string") return false;
  const seconds={second:1,round:6,minute:60,hour:3600,day:86400}[t.unit];
  return integer(t.amount*seconds/6,1,4294967295);
}

function attackDice(text) {
  if (!label(text, 24)) return false;
  const match = /^ *\+?(\d+)[dD] *\+?(\d+) *(?:[+-] *(\d+) *)?$/.exec(text);
  return !!match && integer(Number(match[1]), 1, 100) && integer(Number(match[2]), 2, 100) &&
    Number(match[3] || 0) <= 1000;
}

function classRanks(file,cls) {
  const ranks=new Map();
  let total=0;
  for (const part of (file.class===cls?cls+" "+file.level:file.class||"").split(" / ")) {
    const m=/^(Barbarian|Fighter|Paladin|Ranger|Bard|Cleric|Druid|Monk|Rogue|Warlock|Artificer|Sorcerer|Wizard) ([1-9][0-9]?)$/.exec(part);
    if (!m || ranks.has(m[1])) return new Map();
    ranks.set(m[1],Number(m[2]));
    total+=Number(m[2]);
  }
  return total===file.level?ranks:new Map();
}

// Warcraft chapter 1, by published ID. Subclass choices are explicit.
function wowSpell(file,s,grants) {
  const offset=s.spellId-3415640;
  const names=["Bonestorm", "Chains of Ice", "Death and Decay", "Death Grip", "Frostscythe", "Leeching Strike", "Remorseless Winter", "Rune Strike", "Scourge Strike", "Vampiric Blood", "Chaos Nova", "Collapsing Star", "Consume Soul", "Demon Spikes", "Eye Beam", "Fel Rush", "Fiery Brand", "Infernal Strike", "Metamorphosis", "Sigil of Chains", "Sigil of Flame", "Soul Reap", "Throw Glaive", "Feral Prowl", "Innervate", "Moonfire", "Regrowth", "Roar of Ursoc", "Starfall", "Tranquility", "Tree of Life", "Wrath", "Azure Strike", "Azure Sweep", "Blistering Scales", "Breath of Eons", "Dream Breath", "Dream Flight", "Ebon Might", "Emberstorm", "Emerald Blossom", "Eruption", "Lay Waste", "Living Flame", "Rescue", "Shattering Star", "Time Dilation", "Upheaval", "Explosive Trap", "Freezing Trap", "Serpent Sting", "Combustion", "Flurry", "Frost Nova", "Mass Polymorph", "Consecration", "Divine Shield", "Guided Prayer", "Apotheosis", "Holy Nova", "Prayer of Mending", "Psychic Horror", "Shadow Word: Pain", "Void Eruption", "Curse of Agony", "Hand of Gul’dan", "Rain of Fire"];
  if (!integer(s.spellId,3415617,3415683) || names[offset+23]!==s.name ||
      Number("5121233111441321213523125132468016342514327155445136319243943415233"[offset+23])!==s.level || typeof s.prepared!=="boolean" ||
      "timing" in s || s.homebrew===true) return false;
  const [,cls,ability]=[[-14,"Paladin",6],[-1,"Ranger",5],[8,"Druid",5],[24,"Sorcerer",6],[27,"Ranger",5],
    [31,"Wizard",4],[34,"Paladin",6],[40,"Cleric",5],[43,"Warlock",6]].find(([last])=>offset<=last);
  const focus=[-14,-9,3,6,11,12,14,17,25,26,31,32,40,42,43].includes(offset);
  const runic=s.spellId===3415624;
  const src=runic?"RunicSmite":offset<=-14?"EbonBlade":offset<0?"DemonHunter":cls;
  const columns=["","Blood rune","Frost rune","Unholy rune","Devourer","Havoc","Vengeance"];
  const choice=offset<0?[
    1,2,0,0,2,1,2,0,3,1, // Paladin, including Rune Strike
    0,4,4,6,5,5,6,6,0,6,0,4,0 // Ranger
  ][offset+23]:0;
  if (choice) {
    if (s.column!==columns[choice] || (grants[cls] && grants[cls]!==s.column)) return false;
    grants[cls]=s.column;
  } else if ("column" in s) return false;
  if (s.grant!=="wow24."+src || (offset<0 && !s.prepared) || ("ability" in s && s.ability!==ability) ||
      ("concentration" in s && s.concentration!==focus)) return false;
  const ranks=classRanks(file,cls);
  const stride=cls==="Ranger" || cls==="Paladin"?4:2;
  if (runic) grants.smite=ranks.get(cls);
  if (src==="DemonHunter") grants.hunter=true;
  return ranks.get(cls)>=Math.max(runic?2:offset<0?3:1,1+stride*(s.level-1));
}

function characterProblem(file, modifierKeys) {
  if (!object(file) || file.format !== "questwheel.character" || ![1,2].includes(file.version))
    return "Scegli un file personaggio Questwheel di versione 1 o 2.";
  if (!label(file.name, 63) || ("class" in file && !label(file.class, 96)) ||
      !integer(file.level, 1, 20) || !integer(file.maxHP, 1, 9999))
    return "Controlla nome, classe, livello e PF massimi.";
  if (!Array.isArray(file.scores) || file.scores.length !== 6 || !file.scores.every(n => integer(n, 1, 30)))
    return "Inserisci sei punteggi di caratteristica da 1 a 30.";
  if ("rollFlags" in file && (file.version!==2 || !object(file.rollFlags) ||
      !Object.keys(file.rollFlags).length ||
      !Object.entries(file.rollFlags).every(([key,n])=>modifierKeys.has(key) && integer(n,1,15))))
    return "Controlla i modificatori di abilità, prove e tiri salvezza.";
  if ("modifiers" in file && (!object(file.modifiers) ||
      !Object.entries(file.modifiers).every(([key,n]) => modifierKeys.has(key) && integer(n, -100, 100))))
    return "Controlla i modificatori di abilità, prove e tiri salvezza.";
  if ("invocations" in file && (file.version!==2 || !Array.isArray(file.invocations) ||
      file.invocations.length!==1 || file.invocations[0]!=="wow24.curseOfCorruption" ||
      file.castingRules===2014 || !(classRanks(file,"Warlock").get("Warlock")>=2)))
    return "Controlla la supplica occulta e il livello da warlock.";
  if ("monkInitiative" in file) {
    const m=file.monkInitiative, rank=classRanks(file,"Monk").get("Monk");
    const modern=m?.grant==="phb24.monk";
    if(file.version!==2 || !object(m) || !(m.perfect===true || m.metabolism===true) ||
       Object.keys(m).length!==1+Number(m.perfect===true)+Number(m.metabolism===true) ||
       (!modern && (m.grant!=="phb14.monk" || m.metabolism || "monkFocus" in file || "mysticBrew" in file)) ||
       ("monkSave" in file && modern!==(file.monkSave==="phb24.disciplinedSurvivor")) ||
       !(rank>=(m.perfect?(modern?15:20):2)) ||
       (Array.isArray(file.passives) && file.passives.some(p=>["phb14.fighter","phb24.fighter"].includes(p?.grant) &&
        p.level+rank>file.level))) return "Controlla Focus e livello da Monaco.";
  }
  if ("monkSave" in file) {
    const rank=classRanks(file,"Monk").get("Monk");
    if (file.version!==2 || !(rank>=14) || (file.monkSave!=="phb24.disciplinedSurvivor" &&
        (file.monkSave!=="phb14.diamondSoul" || "monkFocus" in file || "mysticBrew" in file)) ||
        (Array.isArray(file.passives) && file.passives.some(p=>["phb14.fighter","phb24.fighter"].includes(p?.grant) &&
         p.level+rank>file.level))) return "Controlla Focus e livello da Monaco.";
  }
  if ("monkFocus" in file) {
    const m=file.monkFocus;
    if (file.version!==2 || !object(m) || m.grant!=="phb24.monk" ||
        !integer(m.level,2,file.level) || classRanks(file,"Monk").get("Monk")!==m.level ||
        (m.heightened===true && m.level<10) || (m.deflect===true && m.level<3) ||
        Object.keys(m).length!==2+Number(m.deflect===true)+Number(m.heightened===true)+Number(typeof m.arts==="boolean"))
      return "Controlla Focus e livello da Monaco.";
  }
  if ("species" in file) {
    const s=file.species;
    if (file.version!==2 || !object(s) || !label(s.name,48) ||
        Object.keys(s).some(k=>!["name","lineage","speed","dark","resists","languages"].includes(k)) ||
        ("lineage" in s && !label(s.lineage,48)) ||
        ["speed","dark"].some(k=>k in s && !integer(s[k],0,999)) ||
        ["resists","languages"].some(k=>k in s && (!Array.isArray(s[k]) || s[k].length>16 ||
          s[k].some(x=>!label(x,32))))) return "Controlla i tratti della specie.";
  }
  if ("circleMagic" in file && (file.version!==2 || file.circleMagic!=="frhof.lead"))
    return "Controlla i privilegi passivi e i livelli di classe.";
  if ("clockwork" in file && (file.version!==2 || file.clockwork!=="phb24.rockGnome" ||
      "dragonborn" in file || "originAction" in file || "originRest" in file)) return "Controlla i tratti della specie.";
  if ("tinkersMagic" in file && (file.castingRules===2014 || file.version!==2 || file.tinkersMagic!=="forge.artificer" ||
      !classRanks(file,"Artificer").get("Artificer")))
    return "Controlla i privilegi passivi e i livelli di classe.";
  if ("replicaPlans" in file) {
    const plans=file.replicaPlans;
    if (!file.tinkersMagic || !(classRanks(file,"Artificer").get("Artificer")>=2) ||
        !Array.isArray(plans) || !plans.length ||
        !plans.every(p=>object(p) && Object.keys(p).length===2 &&
          integer(p.id,1,4294967295) && label(p.name,60)) ||
        new Set(plans.map(p=>p.id)).size!==plans.length)
      return "Controlla i privilegi passivi e i livelli di classe.";
  }
  if ("innateSorcery" in file && (file.version!==2 || file.innateSorcery!=="phb24.sorcerer" ||
      !classRanks(file,"Sorcerer").get("Sorcerer") || file.castingRules===2014))
    return "Controlla i privilegi passivi e i livelli di classe.";
  if ("portalStep" in file && (file.version!==2 || file.portalStep!=="portalJumper"))
    return "Controlla i privilegi passivi e i livelli di classe.";
  if ("dragonborn" in file) {
    const d=file.dragonborn, modern=d?.grant==="phb24.dragonborn", flight=d?.flight===true;
    const choices=modern?["Acid","Lightning","Fire","Cold","Poison"]:
      ["Black","Copper","Blue","Bronze","Brass","Gold","Red","Silver","White","Green"];
    if (file.version!==2 || (!modern && d?.grant!=="phb14.dragonborn") ||
        !choices.includes(d.breath) || Object.keys(d).length!==2+Number(flight) ||
        (flight && (!modern || file.level<5))) return "Controlla i privilegi passivi e i livelli di classe.";
  }
  if ("valor" in file) {
    const modern=file.valor==="phb24.valor";
    if(file.version!==2 || (!modern && file.valor!=="phb14.valor") ||
       !(classRanks(file,"Bard").get("Bard")>=6) ||
       (file.bardicInspiration && file.bardicInspiration.grant!==(modern?"phb24.bard":"phb14.bard")))
      return "Controlla il Collegio del Valore e il livello da Bardo.";
  }
  if ("bardicInspiration" in file) {
    const song=file.bardicInspiration, modern=song?.grant==="phb24.bard", font=song?.font===true;
    const rank=classRanks(file,"Bard").get("Bard");
    if (file.version!==2 || !rank || (!modern && song?.grant!=="phb14.bard") ||
        Object.keys(song).length!==1+Number(font) || (font && (!modern || rank<5)))
      return "Controlla i privilegi passivi e i livelli di classe.";
  }
  if ("divineSmite" in file) {
    const modern=file.divineSmite==="phb24.paladin";
    if(file.version!==2 || !(classRanks(file,"Paladin").get("Paladin")>=2) ||
       (!modern && file.divineSmite!=="phb14.paladin") ||
       (file.paladinPool && modern===(file.paladinPool.grant==="phb14.layOnHands")) ||
       (Array.isArray(file.spells) && file.spells.some(s=>s?.spellId===3415624)))
      return "Controlla Punizione Divina e il livello da Paladino.";
  }
  if ("paladinPool" in file) {
    const p=file.paladinPool, legacy=p?.grant==="phb14.layOnHands", coil=p?.grant==="wow24.deathCoil";
    const improved=p?.[coil?"improvedDeathCoil":"infusionOfLight"]===true;
    const rank=classRanks(file,"Paladin").get("Paladin");
    if (file.version!==2 || !rank || (!legacy && !coil && p?.grant!=="phb24.layOnHands") ||
        Object.keys(p).length!==1+Number(improved) || (improved && (legacy || rank<(coil?14:15))))
      return "Controlla i privilegi passivi e i livelli di classe.";
  }
  if ("originFeats" in file) {
    const feats=file.originFeats;
    if (file.version!==2 || !Array.isArray(feats) || !feats.length ||
        new Set(feats).size!==feats.length ||
        !feats.every(n=>["phb24.lucky","phb24.healer","phb24.savageAttacker"].includes(n)))
      return "Controlla i talenti di origine.";
  }
  const typedStock=Array.isArray(file.resources) && file.resources.some(r=>r?.kind);
  if ("arcanaFeats" in file) {
    const feats=file.arcanaFeats;
    const names=["Arcane Artist","Arcane Eloquence","Arcane Omens","Arcane Overload","Arcane Undertaker","Transmuted Anatomy"];
    if (file.level>=4) names.push("Spell Resistant","Divination Adept");
    if (file.version!==2 || !Array.isArray(feats) || !feats.length ||
        new Set(feats).size!==feats.length || !feats.every(n=>names.includes(n)))
      return "Controlla i privilegi passivi e i livelli di classe.";
  }
  if ("channels" in file) {
    const seen=new Set();
    if (file.version!==2 || !Array.isArray(file.channels) || !integer(file.channels.length,1,2) ||
        !file.channels.every(c=>{
          if (!object(c) || seen.has(c.grant)) return false;
          seen.add(c.grant);
          const cleric=c.grant==="phb24.Cleric", cls=cleric?"Cleric":"Paladin";
          const rank=classRanks(file,cls).get(cls);
          if (c.grant!=="phb24."+cls || !(rank>=(cleric?2:3))) return false;
          const required=cleric?{holyBolt:3,luminousBarrier:6,shadowform:3,searUndead:5,modifyMagic:3}:{beaconOfLight:3};
          return [c.holyBolt||c.luminousBarrier,c.shadowform,c.modifyMagic].filter(Boolean).length<=1 &&
            Object.keys(c).every(k=>k==="grant" || (c[k]===true && rank>=required[k]));
        })) return "Controlla i privilegi passivi e i livelli di classe.";
  }
  if ("attunement" in file) {
    const a=file.attunement, ids=new Set(), worn=new Set(), limit=a?.limit??3;
    if (file.version!==2 || !object(a) || !Array.isArray(a.items) || !integer(a.items.length,1,32) ||
        (Object.keys(a).length!==1 && (Object.keys(a).length!==3 || !integer(limit,4,6) ||
          !["forge","rising"].includes(a.edition) ||
          !(classRanks(file,"Artificer").get("Artificer")>=10+4*(limit-4)))) ||
        !a.items.every(i=>{
          if (!object(i) || Object.keys(i).length!==4 || !integer(i.id,1,4294967295) ||
              !integer(i.type,1,4294967295) || ids.has(i.id) || !label(i.name,64) ||
              typeof i.worn!=="boolean" || (i.worn && worn.has(i.type))) return false;
          ids.add(i.id);
          if (i.worn) worn.add(i.type);
          return worn.size<=limit;
        })) return "Controlla gli oggetti in sintonia e i limiti di classe.";
  }
  if ("flashOfGenius" in file) {
    const f=file.flashOfGenius, original=f?.grant==="rising.flashOfGenius", advanced=f?.advanced===true;
    const soul=f?.soul===true, rank=classRanks(file,"Artificer").get("Artificer");
    if (file.version!==2 || (!original && f?.grant!=="forge.flashOfGenius") ||
        !(rank>=(advanced?14:7)) || (soul && (!advanced || rank!==20)) ||
        (file.attunement?.edition && original!==(file.attunement.edition==="rising")) ||
        (original && advanced) || Object.keys(f).length!==1+Number(advanced)+Number(soul))
      return "Controlla i privilegi passivi e i livelli di classe.";
  }
  if ("spellStorage" in file) {
    const item=file.spellStorage, forge=item?.grant==="forge.spellStoringItem", ids=new Set();
    if (file.version!==2 || !(classRanks(file,"Artificer").get("Artificer")>=11) ||
        (!forge && item?.grant!=="rising.spellStoringItem") || Object.keys(item).length!==2 ||
        !Array.isArray(item.choices) || !integer(item.choices.length,1,24) || !item.choices.every(s=>{
          if (!object(s) || !integer(s.spellId,1,4294967295) || ids.has(s.spellId) ||
              !label(s.name,60) || !integer(s.level,1,forge?3:2) || s.oneAction!==true ||
              typeof s.concentration!=="boolean" || ((s.concentration || "rounds" in s) && !integer(s.rounds,1,2147483647)) ||
              (forge && s.consumed!==false) || ("consumed" in s && typeof s.consumed!=="boolean") ||
              Object.keys(s).length!==5+Number("rounds" in s)+Number("consumed" in s)) return false;
          ids.add(s.spellId);
          return true;
        })) return "Controlla la lista degli incantesimi dell’artefice.";
  }
  if ("restRules" in file && (![2014,2024].includes(file.restRules) ||
      (file.restRules===2024 && "castingRules" in file))) return "Controlla le regole di lancio.";
  if ("originRest" in file && (file.version!==2 ||
      !["wow24.trollHealing","wow24.innerPeace","wow24.quietContemplation"].includes(file.originRest) ||
      ("originAction" in file && !(file.originRest==="wow24.quietContemplation" && file.originAction==="wow24.azeriteSurge"))))
    return "Controlla i privilegi passivi e i livelli di classe.";
  if ("originAction" in file) {
    const a=file.originAction;
    const known=Array.isArray(a)
      ? a.length>0 && a.length<=2 && new Set(a).size===a.length &&
        (a.every(key=>key==="phb24.adrenalineRush" || key==="phb24.relentlessEndurance" ||
                     (key==="phb24.stonecunning" && a.length===1)) ||
         (a.every(key=>["phb24.cloud","phb24.fire","phb24.frost","phb24.hill","phb24.stone","phb24.storm"].includes(key) ||
                        (key==="phb24.largeForm" && file.level>=5)) &&
          (a.length===1 || a.includes("phb24.largeForm"))))
      : ["forge.shifting","forge.beasthide","wow24.darkflight","wow24.builtForSuccess","wow24.azeriteSurge","wow24.touchOfTheGrave"].includes(a);
    if (file.version!==2 || "dragonborn" in file || !known) return "Controlla i tratti della specie.";
  }
  if ("mysticBrew" in file) {
    const b=file.mysticBrew;
    if (file.version!==2 || !object(b) || b.grant!=="wow24.warriorOfMysticBrews" ||
        !integer(b.level,6,file.level) || classRanks(file,"Monk").get("Monk")!==b.level ||
        (b.wizened===true && b.level<11) || (b.master===true && b.level<17) ||
        Object.keys(b).length!==2+Number(b.focus===true)+Number(b.wizened===true)+Number(b.master===true))
      return "Controlla Mystic Brew e il livello da Monaco.";
  }
  if (file.version!==2 && Array.isArray(file.passives) && file.passives.some(p=>p?.grant==="forge.artillerist" || (object(p) && ("elixir" in p || "sneakAttack" in p))))
    return "Controlla i privilegi passivi e i livelli di classe.";
  if ("armorTrained" in file && (typeof file.armorTrained!=="boolean" || !file.armorModel))return "Controlla il modello di armatura.";
  if ("armorModel" in file && (file.version!==2 || file.armorModel!=="forge.armorer" ||
      !(classRanks(file,"Artificer").get("Artificer")>=3) ||
      (Array.isArray(file.companions) && file.companions.some(a=>["forge.defender","rising.defender"].includes(a?.grant)))))
    return "Controlla il modello di armatura.";
  if ("wizardStudy" in file) {
    const w=file.wizardStudy;
    if (file.version!==2 || !object(w) || !["phb14.wizard","phb24.wizard"].includes(w.grant) ||
        !integer(w.level,1,file.level) || classRanks(file,"Wizard").get("Wizard")!==w.level ||
        (w.recovery!==true && w.memorize!==true) ||
        (w.memorize===true && (w.level<5 || w.grant!=="phb24.wizard")) ||
        Object.keys(w).length!==2+Number(w.recovery===true)+Number(w.memorize===true))
      return "Controlla i privilegi e il livello da Mago.";
  }
  for(const key of ["fontOfMagic","quickenedSpell","distantSpell","twinnedSpell"]) if (key in file) {
    const old=file[key]==="phb14.sorcerer";
    if (file.version!==2 || (!old && file[key]!=="phb24.sorcerer") ||
        old!==(file.castingRules===2014) || !(classRanks(file,"Sorcerer").get("Sorcerer")>=(old && key!=="fontOfMagic"?3:2)))
      return "Controlla le regole di lancio.";
  }
  if (Array.isArray(file.spells) && file.spells.some(s=>object(s) && "oneAction" in s &&
      ((!file.quickenedSpell && !file.valor) || s.oneAction!==true || "castAs" in s || (file.valor && ("castUnit" in s || s.homebrew===true))))) return "Controlla le regole di lancio.";
  if (Array.isArray(file.spells)) for(const s of file.spells) if(object(s)){
    if ("initiate" in s && (file.version!==2 || file.castingRules===2014 ||
        !["Cleric","Druid"].includes(s.initiate) || ![2619079,2619143].includes(s.spellId) ||
        !integer(s.ability,4,6) || s.prepared!==true || s.druidSpell ||
        ["grant","prepareAs","ritualAs","sorcererRoll"].some(k=>k in s) ||
        file.spells.filter(x=>x?.initiate===s.initiate).length!==1))return "Controlla le regole di lancio.";
    if ("sorcererRoll" in s && (file.innateSorcery!=="phb24.sorcerer" ||
        !(s.sorcererRoll==="attack" || integer(s.sorcererRoll,1,6)) ||
        s.homebrew || s.druidSpell || "grant" in s || "prepareAs" in s || "ritualAs" in s ||
        ("ability" in s && s.ability!==6) || 2*s.level-1>classRanks(file,"Sorcerer").get("Sorcerer")))
      return "Controlla le regole di lancio.";
    if ("rangeFeet" in s && (!(file.distantSpell || file.twinnedSpell) || !integer(s.rangeFeet,1,65535) ||
        s.touchAction || s.selfOnly || s.castSelfOnly || s.spellId===2247 || s.spellId===2619019)) return "Controlla le regole di lancio.";
    if(file.twinnedSpell && [2025,2618964,2147,2619153,2226].includes(s.spellId)){
      const [name,level]=s.spellId===2226?["Ray of Frost",0]:[2147,2619153].includes(s.spellId)?["Hold Person",2]:["Charm Person",1];
      if(!s.rangeFeet || s.homebrew || s.name!==name || s.level!==level)return "Controlla le regole di lancio.";
    }
  }
  if ("castingRules" in file && (file.castingRules!==2014 || (Array.isArray(file.spells) &&
      file.spells.some(s=>s?.castEdition===2024 || (s?.prepareAs && s.prepareAs!=="Artificer") || s?.grant?.startsWith?.("wow24.")))))
    return "Controlla le regole di lancio.";
  const componentFields=s=>object(s) && ("material" in s || "druidSpell" in s)?2:0;
  if (Array.isArray(file.spells) && file.spells.some(s=>componentFields(s) &&
      (file.version!==2 || !Array.isArray(file.passives) ||
       !file.passives.some(p=>p?.beastSpells===true && p.wildShape===true && ["phb14.druid","phb24.druid"].includes(p.grant)) ||
       !["none","ordinary","restricted"].includes(s.material) || typeof s.druidSpell!=="boolean" ||
       ["prepareAs","ritualAs"].some(k=>k in s && (s[k]==="Druid")!==s.druidSpell) ||
       s.homebrew===true || ("grant" in s && (s.grant==="phb24.druid")!==s.druidSpell)))) return "Controlla le regole di lancio.";
  const shadows=s=>s?.grant==="invocation.armorOfShadows";
  if (Array.isArray(file.spells)) {
    const grants=file.spells.filter(shadows);
    if (grants.length>1 || grants.some(s=>file.version!==2 || ![2172,2619006].includes(s.spellId) ||
        Object.keys(s).length!==componentFields(s)+6 || s.name!=="Mage Armor" || s.level!==1 || s.prepared!==true || s.selfOnly!==true))
      return "Controlla l’incantesimo a contatto.";
  }
  if ("defense" in file && (file.version!==2 || !("armorClass" in file) || !object(file.defense) ||
      typeof file.defense.armored!=="boolean" || (file.defense.armored ? "mageAC" in file.defense : !integer(file.defense.mageAC,1,99))))
    return "Controlla la classe armatura.";
  if ("armorClass" in file && !integer(file.armorClass,1,99)) return "Controlla la classe armatura.";
  const alchemistRank=rank=>classRanks(file,"Artificer").get("Artificer")===rank &&
    !("armorModel" in file) && !(Array.isArray(file.companions) &&
      file.companions.some(a=>["forge.defender","rising.defender"].includes(a?.grant)));
  let reagents=false, cauldron=false, fireGrants=0, tomeRituals=0;
  if (Array.isArray(file.spells)) for (const s of file.spells) {
    if (object(s) && (["forge.mapping","forge.cartographer"].includes(s.grant) ||
        (s.spellId===2618858 && "grant" in s) || "guidedPrecision" in s)){
      const bit=s.grant==="forge.mapping"?1:s.grant==="forge.cartographer"?2:0;
      const guided=s.guidedPrecision===true;
      if (file.version!==2 || !bit || s.spellId!==2618858 || s.name!=="Faerie Fire" || s.level!==1 ||
          s.prepared!==true || Object.keys(s).length!==componentFields(s)+5+Number(guided) ||
          !(classRanks(file,"Artificer").get("Artificer")>=(guided?5:3)) ||
          (fireGrants&bit) || (fireGrants && !!(fireGrants&4)!==guided))
        return "Controlla la preparazione degli incantesimi e il livello di classe.";
      fireGrants|=bit|(guided?4:0);
    }
    const bardWisp=s?.grant==="phb24.bard" && s.spellId===2618840;
    if (!bardWisp && ["phb14.bard","phb24.bard"].includes(s?.grant) &&
        (!file.valor || !s.oneAction || s.grant!==(file.valor==="phb24.valor"?"phb24.bard":"phb14.bard") ||
         "prepareAs" in s)) return "Controlla l’origine dell’incantesimo da Bardo.";
    if (bardWisp || s?.grant==="phb24.cleric" || s?.grant==="phb24.druid") {
      const cleric=s.grant==="phb24.cleric", cls=bardWisp?"Bard":cleric?"Cleric":"Druid";
      if (file.version!==2 || !classRanks(file,cls).get(cls) || (bardWisp && file.valor==="phb14.valor") ||
          Object.keys(s).length!==componentFields(s)+5 || s.level!==0 || s.ability!==(bardWisp?6:5) ||
          s.spellId!==(cleric?2618967:2618840) || s.name!==(cleric?"Sacred Flame":"Starry Wisp"))
        return "Controlla la preparazione degli incantesimi e il livello di classe.";
    }
    if (s?.grant==="phb24.moon") {
      const row=Array.isArray(file.passives) && file.passives.find(p=>p?.grant==="phb24.druid" && p.moon===true);
      const spells=[[2618840,"Starry Wisp"],[2619079,"Cure Wounds"],[2619134,"Moonbeam"],
        [2619044,"Conjure Animals"],[2618835,"Fount of Moonlight"],[2619026,"Mass Cure Wounds"]];
      if (file.version!==2 || !row || !integer(s.level,0,5) || row.level<Math.max(3,2*s.level-1) ||
          Object.keys(s).length!==componentFields(s)+5 || s.ability!==5 || s.spellId!==spells[s.level][0] ||
          s.name!==spells[s.level][1]) return "Controlla la preparazione degli incantesimi e il livello di classe.";
    }
    const shield=s?.spellId===2619019 || s?.spellId===2247;
    const frost=s?.spellId===2618870;
    const word=s?.spellId===2619143 || s?.spellId===2140;
    if(word && (s.name!=="Healing Word" || s.level!==1 || !integer(s.ability,1,6) ||
      s.castAs!=="bonus" || "castSelfOnly" in s || s.selfOnly===true || s.concentration===true ||
      ("rangeFeet" in s && s.rangeFeet!==60) || (s.timing!=null && s.timing.kind!=="instant")))
      return "Controlla Parola Guaritrice e la caratteristica da incantatore.";
    if (object(s) && (shield || frost || "castAs" in s || "castEdition" in s || "castSelfOnly" in s)) {
      if (file.version!==2 || !["bonus","reaction"].includes(s.castAs) || typeof s.prepared!=="boolean" ||
          s.homebrew===true || ("castSelfOnly" in s && s.castSelfOnly!==true) || ("castEdition" in s && s.castEdition!==2024) || (!shield && !frost && !word && "spellId" in s) ||
          ["grant","counter","max","used","ritualAs","touchAction","castUnit","castCount"].some(k=>k in s) ||
          (frost && (s.castAs!=="bonus" || s.level!==1 || s.name!=="Armor of Agathys" || s.castSelfOnly!==true ||
            s.castEdition!==2024 || s.concentration===true || "timing" in s)) ||
          (shield && (s.castAs!=="reaction" || s.level!==1 || s.name!=="Shield" || s.concentration===true || "timing" in s)))
        return "Controlla il tempo di lancio.";
    }
    if (s?.spellId===2619032 && (file.version!==2 || !["Melf's Acid Arrow","Melf’s Acid Arrow"].includes(s.name) ||
        s.level!==2 || !integer(s.ability,1,6) || "grant" in s || s.concentration===true ||
        (s.timing!=null && s.timing.kind!=="instant"))) return "Controlla incantesimo, concentrazione e caratteristica da incantatore.";
    if (s?.spellId===2618841 || s?.grant==="forge.cauldron") {
      if (file.version!==2 || s.spellId!==2618841 || s.level!==6 || !integer(s.ability,1,6) ||
          !["Tasha’s Bubbling Cauldron","Tasha's Bubbling Cauldron"].includes(s.name) ||
          s.concentration===true || s.prepared===false || ["timing","used","counter","max"].some(k=>k in s) ||
          ("grant" in s && (cauldron || !alchemistRank(s.classLevel) || s.grant!=="forge.cauldron" || !integer(s.classLevel,15,file.level) || s.ability!==4)))
        return "Controlla incantesimo, concentrazione e caratteristica da incantatore.";
      if ("grant" in s) cauldron=true;
    }
    const familiar=s?.spellId===2618877;
    if (familiar && (s.name!=="Find Familiar" || s.level!==1 || s.castUnit!=="hour" || s.castCount!==1 ||
        s.selfOnly || s.concentration || s.touchAction || s.oneAction || (s.timing && s.timing.kind!=="instant")))
      return "Controlla Trova Famiglio.";
    if ((s?.prepareAs==="rising.artificer" || s?.ritualAs==="rising.artificer") &&
        ("tinkersMagic" in file || file.castingRules===2014)) return "Controlla le regole di lancio.";
    if (object(s) && !shadows(s) && ["ritualAs","castUnit","castCount","selfOnly"].some(k=>k in s)) {
      const tome=s.ritualAs==="phb24.tome", inscribed=s.ritualAs==="phb14.ancientBook";
      const ancient=inscribed || s.ritualAs==="phb14.ancientKnown";
      const rising=s.ritualAs==="rising.artificer";
      const cls=tome || ancient?"Warlock":rising?"Artificer":s.ritualAs, stride=["Artificer","Paladin","Ranger"].includes(cls)?4:2;
      if (tome || ancient) {
        if ((file.castingRules===2014)!==ancient || s.prepared!==true || "prepareAs" in s || "spellId" in s ||
            (ancient && !(classRanks(file,cls).get(cls)>=3)) ||
            (tome && (s.level!==1 || ++tomeRituals>2))) return "Controlla le regole di lancio.";
      } else if (file.castingRules===2014 && (!["Artificer","Bard","Cleric","Druid","Wizard"].includes(cls) ||
          (cls==="Bard" && s.prepared!==true) || (cls!=="Artificer" && "prepareAs" in s) || "spellId" in s)) return "Controlla le regole di lancio.";
      if (file.version!==2 || ("selfOnly" in s && s.selfOnly!==true) || !["Artificer","Bard","Cleric","Druid","Paladin","Ranger","Sorcerer","Warlock","Wizard"].includes(cls) ||
          (cls==="Artificer" && !rising && file.castingRules!==2014 && file.tinkersMagic!=="forge.artificer") ||
          !["action","minute","hour"].includes(s.castUnit) || !integer(s.castCount,1,s.castUnit==="action"?1:999) ||
          typeof s.prepared!=="boolean" || !integer(s.level,1,cls==="Warlock" && !inscribed?5:9) || s.homebrew===true ||
          ("spellId" in s && (!familiar || rising)) || ["grant","counter","max","used"].some(k=>k in s) || ("prepareAs" in s && s.prepareAs!==s.ritualAs) ||
          !(classRanks(file,cls).get(cls)>=1+stride*(s.level-1))) return "Controlla la preparazione degli incantesimi e il livello di classe.";
    }
    if (s?.spellId!==2619016 && s?.grant!=="forge.reagents") continue;
    if (file.version!==2 || s.spellId!==2619016 || s.name!=="Lesser Restoration" || s.level!==2 ||
        s.concentration===true || (s.timing!=null && s.timing.kind!=="instant") ||
        "used" in s || "counter" in s || "max" in s) return "Controlla Ristorare Inferiore.";
    if ("grant" in s) {
      if (reagents || !alchemistRank(s.classLevel) || s.grant!=="forge.reagents" || !integer(s.classLevel,9,file.level)) return "Controlla il privilegio Restorative Reagents.";
      reagents=true;
    }
  }
  if (fireGrants && (cauldron || reagents || "armorModel" in file || file.castingRules===2014 ||
      (Array.isArray(file.companions) && file.companions.some(a=>["forge.defender","rising.defender"].includes(a?.grant)))))
    return "Controlla la preparazione degli incantesimi e il livello di classe.";
  function validList(key, max, valid) {
    return !(key in file) || (Array.isArray(file[key]) && file[key].length <= max && file[key].every(valid));
  }
  if (file.version!==2 && "soulFragments" in file) return "Per Soul Fragments serve un file di versione 2.";
  if (file.version === 2) {
    if (!validList("pactSlots",9,n => integer(n,0,4)) ||
        ("attacksPerAction" in file && !integer(file.attacksPerAction,1,4))) return "Controlla gli slot del Patto e gli attacchi.";
    const passives=new Set();
    let total=0, reliable=false;
    if (!validList("passives",7, p => {
      if (file.class && typeof p?.grant==="string" && /^phb(?:14|24)\.[a-z]+$/.test(p.grant)) {
        const owner=p.grant[6].toUpperCase()+p.grant.slice(7);
        if (classRanks(file,owner).get(owner)!==p.level) return false;
      }
      if (object(p) && "sneakAttack" in p) {
        const s=p.sneakAttack;
        const ranks={cunningStrike:5,improved:11,devious:14,kit:5,panache:9,dashing:13,duelist:17,rakish:3};
        if (!file.class || !["phb14.rogue","phb24.rogue"].includes(p.grant) || !object(s) ||
            Object.keys(s).some(k=>!Object.hasOwn(ranks,k) || s[k]!==true || p.grant!=="phb24.rogue" ||
              p.level<ranks[k] || (k!=="rakish" && !s.cunningStrike))) return false;
      }
      if (object(p) && "primalTotals" in p && (p.grant!=="phb24.barbarian" || p.rage!==true ||
          p.level<3 || !file.class ||
          !object(p.primalTotals) || !Object.keys(p.primalTotals).length ||
          Object.entries(p.primalTotals).some(([key,value])=>
            !["acrobatics","intimidation","perception","stealth","survival"].includes(key) ||
            !integer(value,-100,100)))) return false;
      if (p?.grant==="phb24.ranger") {
        const slayer=p.foeSlayer===true, precise=p.precise===true, relentless=p.relentless===true;
        if (p.favoredEnemy!==true || Object.keys(p).length!==3+Number(slayer)+Number(precise)+Number(relentless) || passives.has("ranger") ||
            !integer(p.level,slayer?20:precise?17:relentless?13:1,file.level-total)) return false;
        total+=p.level;
        passives.add("ranger");
        return true;
      }
      if (object(p) && ("favoredEnemy" in p || "foeSlayer" in p || "precise" in p || "relentless" in p)) return false;
      if (p?.grant==="phb24.cleric") {
        const gift=p.potentSpellcasting===true;
        if ((!gift && p.divineStrike!==true) || Object.keys(p).length!==3 || passives.has("cleric") ||
            !integer(p.level,7,file.level-total)) return false;
        total+=p.level;
        passives.add("cleric");
        return true;
      }
      if (object(p) && "divineStrike" in p) return false;
      if (p?.grant==="phb24.druid" || p?.grant==="phb14.druid") {
        const modern=p.grant==="phb24.druid";
        const flags={wildShape:2,moon:modern?3:2,wildResurgence:modern?5:21,
          beastSpells:18,archdruid:20,primalStrike:modern?7:21,potentSpellcasting:modern?7:21};
        if (passives.has("druid") || !integer(p.level,2,file.level-total) ||
            (!modern && p.level===20 && !p.archdruid) ||
            (p.primalStrike && p.potentSpellcasting) ||
            (!p.wildShape && ((!p.primalStrike && !p.potentSpellcasting) || Object.keys(p).length!==3)) ||
            Object.keys(p).some(k=>k!=="grant" && k!=="level" &&
              (!Object.hasOwn(flags,k) || p[k]!==true || p.level<flags[k]))) return false;
        total+=p.level;
        passives.add("druid");
        return true;
      }
      if (object(p) && ("primalStrike" in p || "potentSpellcasting" in p)) return false;
      if (p?.grant==="phb24.fighter" || p?.grant==="phb14.fighter") {
        const count=Number(p.mind===true)+Number(p.shift===true)+Number(p.heroicWarrior===true);
        const improved=p.improvedCritical===true,superior=p.superiorCritical===true;
        const wind=p.secondWind===true,surge=p.actionSurge===true,save=p.indomitable===true;
        const dice=Array.isArray(p.maneuvers),study=p.knowYourEnemy===true;
        const free=p.freeManeuver===true;
        if (free && (!dice || p.level<15)) return false;
        if ((dice || study) && (p.grant!=="phb24.fighter" || improved || p.heroicWarrior ||
            !integer(p.level,study?7:3,file.level-total))) return false;
        if (dice && (new Set(p.maneuvers).size!==p.maneuvers.length || p.maneuvers.some(m=>!maneuvers.has(m)))) return false;
        if ((!wind && ((!surge && !save && !dice && !study) || p.mind || p.shift)) || passives.has("fighter") ||
            Object.keys(p).length!==2+Number(wind)+Number(surge)+Number(save)+Number(dice)+Number(study)+Number(free)+count+Number(improved)+Number(superior) ||
            (superior && !improved) || (improved && !integer(p.level,superior?15:3,file.level-total)) ||
            (count && p.grant!=="phb24.fighter") || !integer(p.level,p.heroicWarrior?10:save?9:p.shift?5:(p.mind || surge)?2:1,file.level-total)) return false;
        total+=p.level;
        passives.add("fighter");
        return true;
      }
      if (object(p) && ("freeManeuver" in p || "maneuvers" in p || "knowYourEnemy" in p || "secondWind" in p || "actionSurge" in p || "indomitable" in p || "mind" in p || "shift" in p || "heroicWarrior" in p || "improvedCritical" in p || "superiorCritical" in p)) return false;
      if (p?.grant==="phb24.human.resourceful") {
        if (Object.keys(p).length!==1 || passives.has("resourceful")) return false;
        passives.add("resourceful");
        return true;
      }
      if (p?.grant==="goblin.nimbleEscape") {
        if (Object.keys(p).length!==1 || passives.has("goblin")) return false;
        passives.add("goblin");
        return true;
      }
      if (p?.grant==="forge.artillerist") {
        const explosive=p.explosive===true;
        if (fireGrants || cauldron || reagents || passives.has("alchemist") || passives.has("artillerist") || p.cannon!==true ||
            Object.keys(p).length!==3+Number(explosive) || !integer(p.level,explosive?9:3,file.level-total) ||
            classRanks(file,"Artificer").get("Artificer")!==p.level || "armorModel" in file ||
            (Array.isArray(file.companions) && file.companions.some(a=>["forge.defender","rising.defender"].includes(a?.grant)))) return false;
        total+=p.level;
        passives.add("artillerist");
        return true;
      }
      if (p?.grant==="forge.alchemist") {
        if (passives.has("artillerist")) return false;
        if (!alchemistRank(p.level)) return false;
        const count=Number(p.savant===true)+Number(p.chemical===true)+Number(p.elixir===true);
        if (fireGrants || !count || Object.keys(p).length!==2+count || passives.has("alchemist") ||
            !integer(p.level,p.chemical===true?15:p.savant===true?5:3,file.level-total)) return false;
        total+=p.level;
        passives.add("alchemist");
        return true;
      }
      if (object(p) && ("savant" in p || "chemical" in p)) return false;
      if (!object(p) || typeof p.grant!=="string" || !/^phb(14|24)\.(rogue|monk|barbarian)$/.test(p.grant) ||
          !integer(p.level,p.rage===true || p.sneakAttack?1:2,file.level) || ["uncannyDodge","evasion","reliable","feral","danger","cunningAction","might"].some(k=>k in p && p[k]!==true)) return false;
      const cls=p.grant.split(".")[1];
      if ("persistentRage" in p && (p.persistentRage!==true || p.rage!==true || p.level<15)) return false;
      if (("rage" in p || "heavyArmor" in p) && (p.rage!==true || cls!=="barbarian" ||
          typeof p.heavyArmor!=="boolean" || (p.level===1 && Object.keys(p).length!==4))) return false;
      total+=p.level;
      if (passives.has(cls) || total>file.level || (p.cunningAction && p.level<2) || (p.uncannyDodge && (cls!=="rogue" || p.level<5)) || !(p.uncannyDodge || p.sneakAttack || p.evasion || p.reliable || p.feral || p.danger || p.cunningAction || p.rage || p.might) || (p.cunningAction && cls!=="rogue") ||
          (p.might && (cls!=="barbarian" || p.level<18)) || (p.level<7 && (p.evasion || p.feral || p.reliable)) || (p.danger && cls!=="barbarian") ||
          (p.evasion && cls==="barbarian") || (p.feral && cls!=="barbarian") ||
          (p.reliable && (cls!=="rogue" || (p.grant==="phb14.rogue" && p.level<11)))) return false;
      passives.add(cls);
      reliable ||= p.reliable;
      return true;
    }) || ("passives" in file && !passives.size)) return "Controlla i privilegi passivi e i livelli di classe.";
    if ("training" in file && (!reliable || !object(file.training) ||
        Object.entries(file.training).some(([k,v])=>!integer(v,2,3) || !modifierKeys.has(k) ||
          /-(save|check)$/.test(k) || !Object.hasOwn(file.modifiers??{},k))))
      return "Controlla le competenze e i modificatori totali.";
    const hasPact=file.pactSlots?.some(n=>n>0);
    if ("magicalCunning" in file) {
      const rite=file.magicalCunning;
      if (!object(rite) || rite.grant!=="phb24.warlock" || !integer(rite.level,2,file.level) ||
          file.castingRules===2014 || ("class" in file && classRanks(file,"Warlock").get("Warlock")!==rite.level))
        return "Controlla Astuzia Magica e gli slot del Patto.";
    }
    if (file.magicalCunning || (hasPact && file.class)) {
      const level=file.magicalCunning?.level ?? classRanks(file,"Warlock").get("Warlock");
      if (!level) return "Controlla gli slot del Patto per il tuo livello da Warlock.";
      const rank=Math.min(5,Math.ceil(level/2));
      const cap=1+Number(level>=2)+Number(level>=11)+Number(level>=17);
      for(let i=1;i<=9;i++)
        if ((file.pactSlots?.[i-1]??0)!==(i===rank?cap:0)) return "Controlla gli slot del Patto per il tuo livello da Warlock.";
    }
    const ids = new Set(), families = new Set();
    const ongoing=new Map([[2618845,"Aid"],[2144,"Heroism"],[2016,"Bless"],[2618933,"Bless"],[2009,"Bane"],[2618900,"Bane"],[2619151,"Heroism"],[2619203,"Warding Bond"],[2618988,"Hex"],[2619166,"Hunter's Mark"]]);
    const grants={};
    let spellGrant=false;
    if (Array.isArray(file.spells)) for (const s of file.spells) {
      if (object(s) && ("prepared" in s || "prepareAs" in s || "fixedPrep" in s)) {
        const cls=s.prepareAs==="rising.artificer"?"Artificer":s.prepareAs, stat={Artificer:4,Wizard:4,Cleric:5,Druid:5,Ranger:5,Paladin:6};
        const stride=["Artificer","Ranger","Paladin"].includes(cls)?4:2;
        if (typeof s.prepared!=="boolean" ||
            ("fixedPrep" in s && (!s.prepared || s.fixedPrep!==true || "prepareAs" in s)) ||
            ("prepareAs" in s && (typeof cls!=="string" || !Object.hasOwn(stat,cls) || ("ability" in s && s.ability!==stat[cls]) ||
              "grant" in s || s.spellId===3107729 || s.homebrew===true || !integer(s.level,1,9) ||
              !(classRanks(file,cls).get(cls)>=1+stride*(s.level-1)))))
          return "Controlla la preparazione degli incantesimi e il livello di classe.";
        spellGrant=true;
      }
      if ((s?.spellId>=3415617 && s.spellId<=3415683) || String(s?.grant).startsWith("wow24.")) {
        if (!wowSpell(file,s,grants)) return "Controlla incantesimo di Warcraft, livello di classe e preparazione.";
        spellGrant=true;
      }
      if (s?.grant && [2618840,2618967].includes(s.spellId)) spellGrant=true;
      if (s?.spellId===2619032 || [2056,2140,2619079,2619143].includes(s?.spellId) || s?.spellId===2618841 || s?.spellId===2619016) spellGrant=true;
      if (!ongoing.has(s?.spellId)) continue;
      const focus=s.spellId!==2618845 && s.spellId!==2619203;
      if (s.name!==ongoing.get(s.spellId) || s.level!==(focus?1:2) ||
          (s.concentration!=null && s.concentration!==focus) ||
          (s.name==="Heroism" && !integer(s.ability,1,6))) return "Controlla incantesimo, concentrazione e caratteristica da incantatore.";
      spellGrant=true;
    }
    const fragments=file.soulFragments==="wow24.DemonHunter" && classRanks(file,"Ranger").get("Ranger")>=3;
    if (fragments) spellGrant=true;
    if ("soulFragments" in file && !fragments && (file.soulFragments!==true || !grants.hunter))
      return "Controlla la sottoclasse Demon Hunter e il livello da ranger (almeno 3).";
    if ("runicStrikes" in file && (file.runicStrikes!==true || !(grants.smite>=11)))
      return "Controlla incantesimo di Warcraft, livello di classe e preparazione.";
    if ((((!(hasPact && file.class) && !typedStock && !file.rollFlags && !file.species && !file.circleMagic && !file.clockwork && !file.invocations && !file.originFeats && !file.magicalCunning && !file.armorModel && !file.valor && !file.divineSmite && !file.fontOfMagic && !file.quickenedSpell && !file.distantSpell && !file.twinnedSpell && !file.wizardStudy && !file.originAction && !file.originRest && !file.innateSorcery && !file.tinkersMagic && !file.dragonborn && !file.portalStep && !file.bardicInspiration && !file.paladinPool && !file.arcanaFeats && !file.channels && !file.attunement && !file.flashOfGenius && !file.spellStorage && !file.mysticBrew && !file.monkFocus && !file.monkInitiative && !file.monkSave && !passives.size && !spellGrant && !(Array.isArray(file.attacks) && file.attacks.some(a=>a?.weaponKind))) || "companions" in file) && !file.companions?.length) || !validList("companions", 4, a => {
      if (!object(a) || !integer(a.id,1,65535) || ids.has(a.id) ||
          !["au.vestige","phb24.familiar","phb24.chain","phb24.investment","forge.defender","rising.defender","forge.homunculus"].includes(a.grant)) return false;
      const family = a.grant==="rising.defender" ? "forge" : a.grant==="forge.homunculus" ? "servant" : a.grant.split(".")[0];
      if ("class" in file && a.grant!=="phb24.familiar" && family!=="servant") {
        const owner=family==="forge"?"Artificer":"Warlock";
        if (classRanks(file,owner).get(owner)!==a.level) return false;
      }
      if (families.has(family) || !integer(a.level, a.grant==="phb24.investment"?5:family==="phb24" || family==="servant"?1:3, file.level) ||
          ["friend","elemental","otherworldly","soothing"].some(k => k in a && (family!=="phb24" || typeof a[k]!=="boolean")) ||
          ((a.elemental || a.soothing || a.otherworldly) && (!a.friend || file.level<4)) ||
          ("form" in a && (family!=="au" || !["celestial","fiend","undead"].includes(a.form))) ||
          ("name" in a && !label(a.name,32)) ||
          ["power","recovery"].some(k => k in a && typeof a[k]!=="boolean") ||
          ("semblance" in a && (family!=="au" || a.level<14 || typeof a.semblance!=="boolean")) ||
          (a.power && (family!=="au" || a.level<6)) || (a.recovery && (family!=="au" || a.level<10)) ||
          ["hp","used","effects","revision","spent","owner","state","actions","timers"].some(k => k in a)) return false;
      families.add(family);
      ids.add(a.id);
      return true;
    })) return "Controlla origine, ID e livello dei compagni. Conserva lo stato di gioco nel salvataggio.";
    if (!families.has("phb24") && Array.isArray(file.spells) && file.spells.some(s=>s?.spellId===2618877))
      return "Aggiungi un famiglio ai compagni per usare Trova Famiglio.";
  }
  let blade=false;
  function weaponOptions(a) {
    if ("damageType" in a && (!a.weaponKind || typeof a.damageType!=="string" ||
        !["acid","bludgeoning","cold","fire","force","lightning","necrotic","piercing","poison","psychic","radiant","slashing","thunder"].includes(a.damageType.toLowerCase()))) return false;
    if ("bondGrant" in a) {
      if (blade || a.bondGrant!=="phb24.blade" || !["melee","ranged"].includes(a.weaponKind) ||
          a.proficient!==true || !classRanks(file,"Warlock").has("Warlock")) return false;
      blade=true;
    }
    if ("twoHandSides" in a && (a.weaponKind!=="melee" || !integer(a.twoHandSides,2,100) ||
        !/^ *[+]?0*1[dD]/.test(a.damage))) return false;
    if ("monkWeapon" in a && !(a.monkWeapon===true && file.monkFocus && ["melee","ranged"].includes(a.weaponKind))) return false;
    if (!("weaponAbilities" in a || "proficient" in a)) return true;
    const choices=a.weaponAbilities;
    return a.weaponKind && typeof a.proficient==="boolean" && Array.isArray(choices) &&
      choices.length>0 && choices.length<=(Number.isInteger(a.damage)?1:6) &&
      new Set(choices).size===choices.length && choices.every(v=>["STR","DEX","CON","INT","WIS","CHA"].includes(v));
  }
  if (!validList("attacks", 12, a => object(a) && label(a.name, 60) && integer(a.toHit, -100, 100) && (attackDice(a.damage) || (a.weaponKind==="unarmed" && integer(a.damage,0,1000))) &&
      weaponOptions(a) && (!("weaponKind" in a) || (file.version===2 && ["melee","ranged","unarmed"].includes(a.weaponKind)))))
    return "Controlla gli attacchi. Usa dadi di danno come 1d8+3.";
  const touchHours=new Map([[2619004,["Longstrider",1]],[2172,["Mage Armor",8]],[2619006,["Mage Armor",8]]]);
  if (Array.isArray(file.spells) && file.spells.some(s=>!shadows(s) && touchHours.has(s?.spellId) &&
      (s.touchAction!==true || s.name!==touchHours.get(s.spellId)[0] || s.level!==1 || s.concentration===true || "ritualAs" in s ||
       s.timing?.kind!=="span" || s.timing.unit!=="hour" || s.timing.amount!==touchHours.get(s.spellId)[1] || s.timing.confirmed!==true)))
    return "Controlla l’incantesimo a contatto.";
  if (Array.isArray(file.spells) && file.spells.some(s=>object(s) && "touchAction" in s &&
      (file.version!==2 || s.touchAction!==true || typeof s.prepared!=="boolean" || !integer(s.level,0,9) || (s.level===0 && !s.prepared) ||
       s.homebrew===true || ("ritualAs" in s && s.castUnit!=="action") ||
       ("spellId" in s && !touchHours.has(s.spellId)) ||
       ("grant" in s && !["phb14.bard","phb24.bard"].includes(s.grant)) ||
       ["counter","max","used","selfOnly"].some(k=>k in s))))
    return "Controlla l’incantesimo a contatto.";
  if (Array.isArray(file.spells) && file.spells.some(s=>s?.timing!=null && !spellTime(s.timing)))
    return "Controlla la durata dell’incantesimo e conferma i tempi.";
  if (!validList("slots", 9, n => integer(n, 0, 99)) ||
      !validList("spells", 24, s => object(s) && label(s.name, 60) && integer(s.level, 0, 9)))
    return "Controlla nomi degli incantesimi, livelli e numero di slot.";
  if (file.version===2 && file.spells?.some(s => s.spellId===3107729 && (s.name!=="Homunculus Servant" ||
      s.level!==2 || typeof s.prepared!=="boolean" || s.concentration===true || (s.timing!=null && s.timing.kind!=="instant"))))
    return "Controlla Homunculus Servant e la sua preparazione.";
  if (file.version===2 && file.spells?.some(s => [2056,2619079].includes(s.spellId) && (s.homebrew===true || s.name!=="Cure Wounds" || s.level!==1 || !integer(s.ability,1,6) || s.concentration===true || (s.timing!=null && s.timing.kind!=="instant"))))
    return "Controlla Cura Ferite e la caratteristica da incantatore.";
  if (!validList("resources", 10, r => object(r) && label(r.name, 60) && integer(r.id, 1, 65535) && integer(r.uses, 0, 9999) &&
      (!("kind" in r) || (file.version===2 && ["healersKit","phb24.acid","phb24.alchemistsFire",
          "phb24.holyWater","phb24.net","phb24.oil","phb24.caltrops","phb24.antitoxin",
          "potion.healing","potion.greater","potion.superior","potion.supreme","scroll","phb24.basicScroll"].includes(r.kind)))) ||
      (file.resources && new Set(file.resources.map(r => r.id)).size !== file.resources.length))
    return "Ogni risorsa richiede un nome, un ID univoco e un numero di utilizzi.";
  if (utf8.encode(JSON.stringify(file)).length > 3500) return "Riduci il file al limite di 3.500 byte del dispositivo.";
  // USB wraps the file in a request object. Leave room in the firmware JSON reader's nesting budget.
  let level = [file];
  for (let depth = 1; level.length; ++depth) {
    if (depth > 9) return "Riduci gli oggetti annidati nel file del personaggio.";
    for (const row of level)
      for (const [key,value] of Object.entries(row))
        if (/(description$|^(snippet|timingText|brief|rulesText|text)$)/i.test(key) &&
            value != null && value !== "") return "Rimuovi le descrizioni delle regole dal file del personaggio.";
    level = level.flatMap(Object.values).filter(v => v !== null && typeof v === "object");
  }
  return "";
}

const abilityNames=['Strength','Dexterity','Constitution','Intelligence','Wisdom','Charisma'];
const skillNames=['Acrobatics','Animal Handling','Arcana','Athletics','Deception','History','Insight','Intimidation','Investigation','Medicine','Nature','Perception','Performance','Persuasion','Religion','Sleight of Hand','Stealth','Survival'];
const modifierNames=[...skillNames,...abilityNames.map(a=>a+' check'),...abilityNames.map(a=>a+' save')];
const abilityLabels=["Forza","Destrezza","Costituzione","Intelligenza","Saggezza","Carisma"];
const modifierLabels=["Acrobazia","Addestrare animali","Arcano","Atletica","Inganno","Storia","Intuizione","Intimidire","Indagare","Medicina","Natura","Percezione","Intrattenere","Persuasione","Religione","Rapidità di mano","Furtività","Sopravvivenza",...abilityLabels.map(a=>a+' · '+"Prove"),...abilityLabels.map(a=>a+' · '+"Tiri salv.")];
const slug=s=>s.toLowerCase().replaceAll(' ','-');

function blankCharacter(){
 return {format:'questwheel.character',version:1,name:'',level:1,maxHP:1,scores:[10,10,10,10,10,10]};
}
function downloadCharacter(file){
 const url=URL.createObjectURL(new Blob([JSON.stringify(file,null,2)+'\n'],{type:'application/json'}));
 const anchor=document.createElement('a');
 anchor.href=url;
 anchor.download=(file.name||'character').replace(/[^\p{L}\p{N} _-]/gu,'_')+'.questwheel.json';
 anchor.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function characterFields(fieldsRoot,file){
 fieldsRoot.replaceChildren();
 const make=(tag,text)=>{const node=document.createElement(tag);node.textContent=text;return node};
 const btn=(title,fn)=>{const node=make('button',title);node.type='button';node.onclick=fn;return node};
 function input(parent,title,value,type='text',bounds={}) {
  const label=make('label',title),field=document.createElement('input');
  field.type=type;field.value=value??'';Object.assign(field,bounds);label.append(field);parent.append(label);return field;
 }
 function listFields(key,title,columns,limit){
  const group=document.createElement('details'),rows=make('div','');
  group.append(make('summary',title),rows);fieldsRoot.append(group);
  const readers=new Map();
  const reserved=new Set(key==='resources'?(file.resources??[]).map(row=>row.id):[]);
  function add(original={}){
   if(readers.size>=limit)return;
   const row=document.createElement('fieldset');rows.append(row);
   const fields=columns.map(([key,title,min,max])=>input(row,title,original[key],min===undefined?'text':'number',
     min===undefined?{required:true,maxLength:key==='damage'?24:60}:{required:true,min,max,step:1}));
   row.append(btn("Rimuovi",()=>{row.remove();readers.delete(row)}));
   // A resource ID identifies the same counter even after its row moves or its name changes.
   let id=original.id;
   if(key==='resources' && !id){do{id=crypto.getRandomValues(new Uint16Array(1))[0]}while(!id||reserved.has(id));reserved.add(id);}
   readers.set(row,()=>{const next={...original};columns.forEach(([k,t,min],i)=>next[k]=min===undefined?fields[i].value.trim():fields[i].valueAsNumber);
    if(key==='attacks' && next.weaponKind==='unarmed' && /^[0-9]+$/.test(next.damage))next.damage=Number(next.damage);
    if(key==='resources')next.id=id;return next;});
  }
  group.append(btn("Aggiungi voce",()=>add()));
  const values=file[key]??[];
  if(!Array.isArray(values) || values.length>limit)throw Error("Controlla il file del personaggio.");
  for(const item of values)add(item);
  return ()=>Array.from(readers.values(),read=>read());
 }
 const name=input(fieldsRoot,"Nome del personaggio",file.name,'text',{required:true,maxLength:63});
 const cls=input(fieldsRoot,"Classe",file.class,'text',{maxLength:96});
 const level=input(fieldsRoot,"Livello",file.level,'number',{required:true,min:1,max:20});
 const hp=input(fieldsRoot,"PF massimi",file.maxHP,'number',{required:true,min:1,max:9999});
 const scores=document.createElement('fieldset');scores.append(make('legend',"Punteggi di caratteristica"));fieldsRoot.append(scores);
 const abilities=abilityLabels.map((a,i)=>input(scores,a,file.scores[i],'number',{required:true,min:1,max:30}));
 const adjustments=document.createElement('details');adjustments.append(make('summary',"Modificatori a prove e tiri salvezza"),make('p',"Lascia vuoto per usare il modificatore di caratteristica."));fieldsRoot.append(adjustments);
 const overrides=modifierNames.map((n,i)=>input(adjustments,modifierLabels[i],file.modifiers?.[slug(n)],'number',{min:-100,max:100}));
 const attacks=listFields('attacks',"Attacchi",[['name',"Nome"],['toHit',"Bonus al tiro per colpire",-100,100],['damage',"Dadi di danno"]],12);
 const spells=listFields('spells',"Incantesimi",[['name',"Nome"],['level',"Livello incantesimo",0,9]],24);
 const slotGroup=document.createElement('details');slotGroup.append(make('summary',"Slot incantesimo massimi"));fieldsRoot.append(slotGroup);
 const slots=Array.from({length:9},(_,i)=>input(slotGroup,"Livello"+' '+(i+1),file.slots?.[i]??0,'number',{required:true,min:0,max:99}));
 const resources=listFields('resources',"Risorse a usi limitati nello zaino",[['name',"Nome"],['uses',"Usi iniziali",0,9999]],10);
 return ()=>{
  const out={...file,name:name.value.trim(),level:level.valueAsNumber,maxHP:hp.valueAsNumber,scores:abilities.map(f=>f.valueAsNumber),attacks:attacks(),spells:spells(),slots:slots.map(f=>f.valueAsNumber),resources:resources()};
  if(cls.value.trim())out.class=cls.value.trim();else delete out.class;
  out.modifiers={...file.modifiers};
  overrides.forEach((field,i)=>{const key=slug(modifierNames[i]);if(field.value==='')delete out.modifiers[key];else out.modifiers[key]=field.valueAsNumber});
  for(const key of ['attacks','spells','resources']){
   if(!(key in file) && !out[key].length)delete out[key];
  }
  while(out.slots.length>(file.slots?.length??0) && out.slots.at(-1)===0)out.slots.pop();
  if(!('slots' in file) && !out.slots.length)delete out.slots;
  if(!('modifiers' in file) && !Object.keys(out.modifiers).length)delete out.modifiers;
  return out;
 };
}

// The display JPEG remains directly decodable by the dial. A private APP15
// segment holds a bounded, uncropped JPEG and its last framing, in the same save.
const frameHeaderBytes=14, frameSignature=0x51574331; // QWC1
// FF EF | segment length | QWC1 | zoom × 100 | center X | center Y | source JPEG.
// Integers are big-endian; each center coordinate is a fraction of 65535.
function afterJfif(bytes){
 if(bytes.length<6 || bytes[0]!==255 || bytes[1]!==216)return -1;
 return bytes[2]===255 && bytes[3]===224 ? 4+(bytes[4]<<8)+bytes[5] : 2;
}
async function readFrame(file){
 const bytes=new Uint8Array(await file.arrayBuffer()),at=afterJfif(bytes);
 if(at<0 || at+frameHeaderBytes>bytes.length || bytes[at]!==255 || bytes[at+1]!==239)return null;
 const view=new DataView(bytes.buffer,at);
 const end=at+2+view.getUint16(2),zoom=view.getUint16(8)/100;
 if(view.getUint32(4)!==frameSignature || end>bytes.length || end<=at+frameHeaderBytes ||
    zoom<1 || zoom>4 || bytes[at+frameHeaderBytes]!==255 || bytes[at+frameHeaderBytes+1]!==216)return null;
 return {source:file.slice(at+frameHeaderBytes,end,'image/jpeg'),zoom,
  x:view.getUint16(10)/65535,y:view.getUint16(12)/65535};
}
async function writeFrame(display,frame){
 const at=afterJfif(new Uint8Array(await display.slice(0,6).arrayBuffer()));
 if(at<0 || at>=display.size || frame.source.size+frameHeaderBytes-2>65535)throw Error("L'immagine supera i limiti del dispositivo.");
 const header=new DataView(new ArrayBuffer(frameHeaderBytes));
 header.setUint16(0,0xffef);header.setUint16(2,frameHeaderBytes-2+frame.source.size);
 header.setUint32(4,frameSignature);header.setUint16(8,Math.round(frame.zoom*100));
 header.setUint16(10,Math.round(frame.x*65535));header.setUint16(12,Math.round(frame.y*65535));
 return new Blob([display.slice(0,at),header.buffer,frame.source,display.slice(at)],{type:'image/jpeg'});
}
function artLimit(kind){return kind==='background'?40960:12288;}
async function prepareFrame(file,kind,saved){
 if(saved){
  const frame=await readFrame(file);
  if(frame)return frame;
 }
 const original=await loadImage(file),canvas=document.createElement('canvas');
 const budget=Math.floor(artLimit(kind)*0.44);
 let side=Math.min(kind==='portrait'?256:360,Math.max(original.width,original.height));
 // Preserve the full aspect ratio, discard photo metadata, and leave room for
 // the separately encoded square. The stored source is reused on every edit.
 for(;;){
  const scale=side/Math.max(original.width,original.height);
  canvas.width=Math.max(1,Math.round(original.width*scale));
  canvas.height=Math.max(1,Math.round(original.height*scale));
  const ctx=canvas.getContext('2d');ctx.fillStyle='#111521';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(original,0,0,canvas.width,canvas.height);
  for(const quality of [.85,.69,.50]){
   const source=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',quality));
   if(source && source.size<=budget)return {source,zoom:1,x:.5,y:.5};
  }
  if(side<=32)throw Error("L'immagine supera i limiti del dispositivo.");
  side=Math.max(32,Math.floor(side*.75));
 }
}
async function finishFrame(canvas,frame,kind){
 const display=await jpeg(canvas,artLimit(kind)-frameHeaderBytes-frame.source.size);
 return writeFrame(display,frame);
}

const localDialog=el('localEditor'), localForm=el('localForm');
const localError=el('localError');
let editingId=0,editingRevision=0,readRows;
const artKinds=['portrait','background'];
const stagedArt=new Map(),editorPictures=new Map();
let artSession=0,savingLocal=false,croppingLocal=false;
function clearEditorArt(){
 ++artSession;stagedArt.clear();
 for(const picture of editorPictures.values())URL.revokeObjectURL(picture.url);
 editorPictures.clear();
 for(const kind of artKinds){
  const preview=el(kind+'Preview');preview.hidden=true;preview.removeAttribute('src');
  el(kind+'File').value='';el(kind+'Reframe').hidden=true;
 }
}
function showEditorImage(kind,blob){
 const previous=editorPictures.get(kind),url=URL.createObjectURL(blob);
 editorPictures.set(kind,{blob,url});el(kind+'Reframe').hidden=false;
 const preview=el(kind+'Preview');preview.src=url;preview.hidden=false;
 if(previous)URL.revokeObjectURL(previous.url);
}
async function loadEditorImage(id,kind,sourceKind,session){
 try{
  const response=await requestSetup('/avatar/saved?id='+id+'&kind='+sourceKind,{cache:'no-store'});
  if(!response.ok)return;
  const blob=await response.blob();
  if(session===artSession && !stagedArt.has(kind))showEditorImage(kind,blob);
 }catch{}
}
async function frameLocal(kind,file,saved){
 const session=artSession;
 if(!file || savingLocal || croppingLocal)return;
 croppingLocal=true;el('localSave').disabled=true;
 try{
  const blob=await cropArtwork(file,kind,localDialog,saved);
  if(blob && session===artSession){stagedArt.set(kind,blob);showEditorImage(kind,blob);localError.textContent='';}
 }catch(error){localError.textContent=error.message}
 finally{croppingLocal=false;el('localSave').disabled=false;}
}
for(const kind of artKinds){
 el(kind+'Reframe').onclick=()=>frameLocal(kind,editorPictures.get(kind)?.blob,true);
 el(kind+'File').onchange=e=>{
  const input=e.target,file=input.files[0];input.value='';
  return frameLocal(kind,file,false);
 };
}
localDialog.oncancel=e=>{
 if(savingLocal || croppingLocal)e.preventDefault();
 if(croppingLocal && el('crop').open)el('crop').close('cancel');
};
localDialog.onclose=e=>{if(e.target===localDialog && !localDialog.open)clearEditorArt()};
function openEditor(file,id,revision){
 if(file?.format!=='questwheel.character'||![1,2].includes(file.version) || !Array.isArray(file.scores)||file.scores.length!==6)throw Error("Controlla il file del personaggio.");
 if(file.modifiers!==undefined && (!file.modifiers || typeof file.modifiers!=='object' || Array.isArray(file.modifiers)))throw Error("Controlla il file del personaggio.");
 if(file.slots!==undefined && (!Array.isArray(file.slots)||file.slots.length>9))throw Error("Controlla il file del personaggio.");
 if(!localDialog.open){
  clearEditorArt();
  const row=state.library?.find(item=>item[2]===id);
  el('localArt').hidden=!artwork;
  el('portraitFile').parentElement.hidden=!portraitEditing;
  if(artwork && row){
   if(row[7] || (row[3] && row[5]))loadEditorImage(id,'portrait',row[7]?'portrait':'icon',artSession);
   if(row[4])loadEditorImage(id,'background','background',artSession);
  }
 }
 editingId=id;editingRevision=revision;localError.textContent='';
 el('localTitle').textContent=revision?"Modifica personaggio":"Crea personaggio";
 readRows=characterFields(el('localFields'),file);
 if(!localDialog.open)localDialog.showModal();
}
function randomId(){let id;do{id=crypto.getRandomValues(new Uint32Array(1))[0]|0x80000000;id>>>=0;}while(state.library?.some(row=>row[2]===id));return id;}
async function getFile(id){
 const res=await requestSetup('/local/file?id='+id);if(!res.ok)throw Error(await res.text());return res.json();
}
async function editLocal(id){try{const {file,revision}=await getFile(id);openEditor(file,id,revision)}catch(e){placeMessage(id);message.textContent=e.message}}
async function exportLocal(id){
 try{const {file}=await getFile(id);downloadCharacter(file);}
 catch(e){placeMessage(id);message.textContent=e.message}
}
el('newLocal').onclick=()=>openEditor(blankCharacter(),randomId(),0);
el('importLocal').onclick=()=>{el('localUpload').value='';el('localUpload').click()};
const localModifierKeys=new Set(modifierNames.map(slug));
const importStatus=el('localImportStatus');
el('localUpload').onchange=async e=>{
 const attachment=e.target.files[0];
 if(!attachment)return;
 const replacing=localDialog.open;
 const feedback=replacing?localError:importStatus;
 feedback.hidden=false;
 feedback.textContent="Lettura del file personaggio…";
 try{
  if(attachment.size>16384)throw Error("Controlla il file del personaggio.");
  let text;
  try{
   text=await new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=reader.onabort=()=>reject(Error());
    reader.readAsText(attachment);
   });
  }catch{throw Error("Salva il file su questo telefono o computer e selezionalo di nuovo.")}
  let file;
  try{file=JSON.parse(text.replace(/^\uFEFF/,''))}
  catch{throw Error("Scegli un file JSON di un personaggio Questwheel.")}
  const problem=characterProblem(file,localModifierKeys);
  if(problem)throw Error(problem);
  openEditor(file,replacing?editingId:randomId(),replacing?editingRevision:0);
  feedback.textContent='';importStatus.hidden=true;
 }catch(error){
  feedback.textContent=error.message;
  if(!replacing)feedback.focus();
 }
};
el('replaceFile').onclick=()=>el('importLocal').click();
el('localCancel').onclick=()=>{if(!savingLocal && !croppingLocal)localDialog.close()};
localForm.onsubmit=async e=>{
 e.preventDefault();
 if(savingLocal || croppingLocal)return;
 if(stagedArt.size && artBusy){localError.textContent="Completa prima la modifica dell’immagine in corso.";return;}
 const id=editingId,withArt=stagedArt.size>0;
 savingLocal=true;localForm.inert=true;
 if(withArt)setArtBusy(true);
 let committed=false;
 try{
  localError.textContent='';
  const body=JSON.stringify({id,revision:editingRevision,file:readRows()});
  const result=await requestSetup('/local/file',{method:'POST',headers:{'Content-Type':'application/json'},body});
  if(!result.ok)throw Error(await result.text());
  const receipt=await result.json();
  if(receipt.id!==id || !receipt.revision)throw Error("Ricollegati al dispositivo e riprova.");
  editingRevision=receipt.revision;committed=true;
  for(const [kind,blob] of stagedArt){
   await sendArt(id,blob,kind);stagedArt.delete(kind);
  }
  localDialog.close();
  await update();
  const entry=root.querySelector('details[data-character="'+id+'"]');
  if(entry){entry.open=true;entry.querySelector('summary').focus();}
  placeMessage(id);message.textContent="Personaggio salvato.";
 }catch(error){
  const detail=error instanceof TypeError?"Ricollegati al dispositivo e riprova.":error.message;
  localError.textContent=committed?"Personaggio salvato. Seleziona di nuovo Salva personaggio per riprovare a salvare le immagini rimanenti."+' '+detail:detail;
 }finally{
  if(withArt)setArtBusy(false);
  savingLocal=false;localForm.inert=false;
 }
};

function renderLibrary(s){
 const library=el('library');
 const expanded=new Set(Array.from(library.querySelectorAll('details[open]'),item=>item.dataset.character));
 const focused=document.activeElement,focusRow=focused?.closest('[data-character]')?.dataset.character;
 const focusText=focusRow && focused.tagName==='BUTTON'?focused.textContent:null;
 clearPreviews();
 const visible=new Map();
 const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(items=>{
  for(const {target,isIntersecting} of items)if(isIntersecting){
   observer.unobserve(target);visible.get(target)?.();visible.delete(target);
  }
 }):null;
 previewObserver=observer;
 const rows=s.library.map(([name,detail,id,hasAvatar,background,cached,source,customPortrait,isLocal])=>{
  const li=document.createElement('li'),entry=document.createElement('details'),summary=document.createElement('summary');
  entry.dataset.character=String(id);entry.open=expanded.has(String(id));li.append(entry);
  const seal=make('span','');seal.className='character-seal';seal.setAttribute('aria-hidden','true');
  const backdrop=artworkImage(seal,'seal-background');
  const face=make('span',Array.from(name.trim())[0]||'·');face.className='seal-face';seal.append(face);
  const portrait=artworkImage(face,'seal-portrait');
  const heading=make('span','');heading.className='character-name';heading.append(make('strong',name),make('small',detail));
  if(artwork && id){
   const hint=make('span',"Modifica immagini");hint.className='art-hint';heading.append(hint);
  }
  summary.append(seal,heading);entry.append(summary);
  const retry=btn("Riprova anteprima immagini",()=>previews());
  retry.className='text-action';retry.hidden=true;entry.append(retry);
  const hint=heading.querySelector('.art-hint');
  const showResult=()=>{
   const failed=!!(portrait.dataset.failed || backdrop.dataset.failed);
   retry.hidden=!failed;
   if(hint)hint.textContent=failed?"Anteprima non disponibile":"Modifica immagini";
  };
  const previews=()=>{
   if(!artwork || !portraitEditing || !id)return;
   if(customPortrait || (cached && hasAvatar && s.artworkRevision!==undefined))
    previewImage(entry,portrait,id,customPortrait?'portrait':'icon',showResult);
   if(background)previewImage(entry,backdrop,id,'background',showResult);
  };
  entry.addEventListener('toggle',()=>{
   if(messageOwner===id)placeMessage(messageOwner);
   if(entry.open)previews();
  });
  if(observer){visible.set(summary,previews);observer.observe(summary);}
  else queueMicrotask(previews);
  if(!id)return li;
  const actions=make('div','');actions.className='character-actions';
  const manage=btn("Modifica link",()=>edit(id,name));
  const check=btn("Controlla aggiornamenti della scheda",()=>post('/character',{link:'https://www.dndbeyond.com/characters/'+id},id));
  if(isLocal)actions.append(btn("Modifica personaggio",()=>editLocal(id)),btn("Esporta file del personaggio",()=>exportLocal(id)));
  else if(s.beyond!==false)actions.append(check,manage);
  entry.append(actions);
  if(artwork){
   const layers=make('div','');layers.className='art-layers';entry.append(layers);
   const group=(title,sourceLabel)=>{
    const field=document.createElement('fieldset');field.append(make('legend',title));
    if(sourceLabel)field.append(make('small',sourceLabel));layers.append(field);return field;
   };
   const portraitTools=group("Ritratto",customPortrait?"Ritratto personalizzato":hasAvatar?"Ritratto di D&D Beyond":"Iniziale del personaggio");
   artworkImage(portraitTools,'portrait-sample');
   if(portraitEditing){
    portraitTools.append(artButton(customPortrait?"Sostituisci ritratto":"Carica ritratto",()=>chooseArtwork(id,'portrait')));
    if(customPortrait || (hasAvatar && cached))
     portraitTools.append(artButton("Ritaglia ritratto",()=>editSaved(id,'portrait',customPortrait?'portrait':'icon')));
    if(customPortrait){
     const reset=artButton(hasAvatar?"Usa ritratto di D&D Beyond":"Usa iniziale del personaggio",()=>{
      if(confirm("Rimuovere il ritratto personalizzato di "+name+'?')){
       tried.delete(id+'/'+source);post('/avatar/restore-portrait',{id});
      }
     });reset.className='text-action';portraitTools.append(reset);
    }
   }
   if(s.beyond!==false && hasAvatar && !customPortrait)portraitTools.append(artButton("Aggiorna icona profilo",()=>remoteArt(id,source)));
   const back=group("Sfondo",background?"Sfondo personalizzato":"Illustrazione del dispositivo");
   artworkImage(back,'background-sample');
   if(failedPhotos.has(id))back.append(artButton("Riprova a caricare lo sfondo",()=>{
    waitingPhotos.set(id,failedPhotos.get(id));failedPhotos.delete(id);processArt(state);
   }));
   back.append(artButton(background?"Sostituisci sfondo":"Carica sfondo",()=>chooseArtwork(id,'background')));
   if(background){
    if(portraitEditing)back.append(artButton("Ritaglia sfondo",()=>editSaved(id,'background')));
    const remove=artButton("Rimuovi sfondo",()=>{if(confirm("Rimuovere lo sfondo di "+name+'?'))post('/avatar/reset',{id})});
    remove.className='text-action';back.append(remove);
   }
  }
  const remove=btn("Rimuovi personaggio",()=>{if(confirm("Rimuovere "+name+" dal dispositivo?"))post('/character/remove',{id})});
  remove.className='remove-character';entry.append(remove);return li;
 });
 if(library.contains(message))el('messageHome').append(message);
 library.replaceChildren(...rows);placeMessage(messageOwner);
 if(focusRow){
  const entry=rows.map(row=>row.firstElementChild).find(row=>row.dataset.character===focusRow);
  const destination=entry && (Array.from(entry.querySelectorAll('button')).find(b=>b.textContent===focusText)||entry.querySelector('summary'));
  destination?.focus({preventScroll:true});
 }
}
async function update(){const request=++requestNumber;try{const r=await requestSetup('/status',{cache:'no-store'});if(!r.ok)throw Error();const s=await r.json();if(stopped || request!==requestNumber)return;state=s;
for(const [id,,finished] of s.jobs){
 if(finished && !s.library.some(row=>row[2]===Number(id)))waitingPhotos.delete(Number(id));
}
for(const id of failedPhotos.keys())if(!s.library.some(row=>row[2]===id))failedPhotos.delete(id);
const artworkPending=artBusy || waitingPhotos.size>0 || !!root.querySelector("dialog[open]");
language.disabled=changingLanguage || artworkPending;
if(s.language && s.language!==lang && !language.disabled){reload(s.language);return}
el('localActions').hidden=s.localFiles!==1;el('add-panel').hidden=s.beyond===false;
el('add-panel').querySelector('summary').textContent=s.localFiles?"Importa da D&D Beyond":"Aggiungi personaggio";
el('wifi').dataset.online=String(!!s.online);
el('wifi').textContent=s.online?"Connessione a "+s.network:s.localFiles?"Dispositivo offline. I personaggi locali sono disponibili.":"Dispositivo offline. Scegli una rete per scaricare le schede.";
el('netmsg').textContent=s.networkMessage||'';if(first){el('network').open=!s.online && !s.localFiles;root.classList.toggle('needs-network',!s.online && !s.localFiles);
if(!s.online && !s.localFiles)root.insertBefore(root.querySelector('.setup-sidebar'),root.querySelector('.characters'));
el('add-panel').open=!s.library.length && !s.localFiles;first=false}
if(changed('pickerArt',s.pickerArt))el('pickerArt').value=s.pickerArt;
if(changed('library',[s.library,s.artworkRevision]))renderLibrary(s);
if(changed('jobs',s.jobs))el('jobs').replaceChildren(...s.jobs.map(([id,msg])=>make('li',id+' · '+msg)));
el('join').disabled=wifiBusy||s.enabled===false|| (!!s.connecting&&!s.automaticJoin);el('store').disabled=wifiBusy;
if(changed('saved',[s.saved,s.connecting||'',s.enabled,s.automaticJoin,wifiBusy]))el('saved').replaceChildren(...s.saved.map(ssid=>{const li=make('li',ssid);
const connect=btn("Usa rete salvata",()=>wifiPost('/wifi',{ssid,reuse:'1'}));
connect.disabled=wifiBusy||s.enabled===false|| (!!s.connecting&&!s.automaticJoin);
const forget=btn("Dimentica",()=>{
 const yes=btn("Dimentica rete",()=>wifiPost('/wifi/forget',{ssid}));
 const no=btn("Annulla",()=>li.replaceChildren(ssid,document.createElement('br'),connect,forget));
 li.replaceChildren(make('span',"Dimenticare "+ssid+" su questo dispositivo?"),document.createElement('br'),yes,no);
});
forget.disabled=wifiBusy;
li.append(document.createElement('br'),connect,forget);return li}));
if(changed('nearby',s.nearby)){const select=el('nearby'),prev=select.value;select.replaceChildren(new Option("Inserisci un'altra rete…",''),
...s.nearby.map(([name,signal,locked])=>new Option(name+(locked?'':" (aperta)"),name)));select.value=prev;el('manual').hidden=!!select.value}
el('scan').disabled=s.enabled===false||wifiBusy||s.scanning||!!s.connecting;el('scan').textContent=s.scanning?"Ricerca…":"Cerca reti vicine";
el('review').hidden=!s.review;if(s.review){el('before').textContent="Sul dispositivo: "+s.review.before;el('after').textContent="Da Beyond: "+s.review.after;el('revision').textContent=s.review.revision?"Ultimo aggiornamento: "+s.review.revision:''}
processArt(s);
}catch{
 if(stopped || request!==requestNumber)return;
 const status=el('wifi');status.dataset.online='false';status.textContent="Ricollegati al dispositivo e riprova.";
}}
async function wifiPost(path,fields={}){
 if(wifiBusy)return false;
 wifiBusy=true;++requestNumber;
 const feedback=el('wifiAction');feedback.textContent="Attendi…";
 for(const b of el('network').querySelectorAll('button'))b.disabled=true;
 try{
  const r=await requestSetup(path,{method:'POST',body:new URLSearchParams(fields)});
  feedback.textContent=await r.text();return r.ok;
 }catch{feedback.textContent="Ricollegati al dispositivo e riprova.";return false}
 finally{wifiBusy=false;delete last.saved;await update()}
}
const waitingPhotos=new Map(), failedPhotos=new Map(), tried=new Set();let photoTarget,artBusy=false;
function chooseArtwork(id,kind){photoTarget={id,kind};el('choosePhoto').value='';el('choosePhoto').click()}
async function loadImage(file){
 if(!file||file.size>16*1024*1024)throw Error("Scegli un'immagine di meno di 16 MiB.");
 const image=new Image(),url=URL.createObjectURL(file);
 try{image.src=url;await image.decode();return image}finally{URL.revokeObjectURL(url)}
}
function drawCrop(canvas,img,zoom,x,y){
 const side=canvas.width,span=Math.min(img.width,img.height)/zoom;
 const left=Math.max(0,Math.min(img.width-span,x-span/2)),top=Math.max(0,Math.min(img.height-span,y-span/2));
 const ctx=canvas.getContext('2d');ctx.fillStyle='#111521';ctx.fillRect(0,0,side,side);
 ctx.drawImage(img,left,top,span,span,0,0,side,side);
 return [left+span/2,top+span/2];
}
async function jpeg(canvas,limit){
 for(const quality of [.86,.76,.66,.54,.42,.30,.20,.12,.06]){
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',quality));if(blob&&blob.size<=limit)return blob}
 throw Error("L'immagine supera i limiti del dispositivo.");
}
async function cropArtwork(file,kind,host,saved=false){
 const frame=await prepareFrame(file,kind,saved);
 const img=await loadImage(frame.source),dialog=el('crop'),canvas=el('preview'),zoom=el('zoom');
 const portrait=kind==='portrait';
 canvas.width=canvas.height=portrait?128:360;
 el('cropTitle').textContent=portrait?"Ritaglia il ritratto":"Ritaglia lo sfondo";
 el('cropHint').textContent="Trascina per spostare l’immagine. Puoi modificare di nuovo l’inquadratura in seguito.";
 let x=img.width*frame.x,y=img.height*frame.y,prev=null;
 zoom.value=frame.zoom;function draw(){[x,y]=drawCrop(canvas,img,Number(zoom.value),x,y)}draw();
 zoom.oninput=draw;
 canvas.onkeydown=e=>{
  const directions={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  if(!directions[e.key])return;e.preventDefault();
  const step=Math.min(img.width,img.height)/Number(zoom.value)/32;
  x+=step*directions[e.key][0];y+=step*directions[e.key][1];draw();
 };
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);prev=[e.clientX,e.clientY]};
 canvas.onpointermove=e=>{if(!prev)return;const ratio=Math.min(img.width,img.height)/zoom.value/canvas.getBoundingClientRect().width;
 x+=(prev[0]-e.clientX)*ratio;y+=(prev[1]-e.clientY)*ratio;prev=[e.clientX,e.clientY];draw()};
 canvas.onpointerup=canvas.onpointercancel=()=>{prev=null};
 // Keep the editor and the crop in one native modal for touch and keyboard focus.
 const parent=dialog.parentNode;
 if(host){host.append(dialog);localForm.hidden=true;}
 let accepted;
 try{accepted=await new Promise(resolve=>{
 dialog.onclose=()=>resolve(dialog.returnValue==='save');
 el('useCrop').onclick=()=>dialog.close('save');el('cancelCrop').onclick=()=>dialog.close('cancel');
 dialog.returnValue='';
 if(host){dialog.show();canvas.focus();}else dialog.showModal();
 });}finally{
  if(host){parent.append(dialog);localForm.hidden=false;el(kind+'File').focus();}
 }
 if(!accepted)return null;
 return finishFrame(canvas,{source:frame.source,zoom:Number(zoom.value),x:x/img.width,y:y/img.height},kind);
}
async function sendArt(id,blob,kind,source=0){
 placeMessage(id);message.textContent="Salvataggio dell’immagine…";
 const body=new FormData();body.append('image',blob,kind+'.jpg');
 const r=await requestSetup('/avatar?id='+id+'&kind='+kind+'&source='+source,{method:'POST',body});
 if(!r.ok)throw Error(await r.text());
 if(kind==='background')failedPhotos.delete(id);
 delete last.library;el('message').textContent=kind==='portrait'?"Ritratto personalizzato salvato.":kind==='icon'?"Icona del profilo salvata.":"Sfondo salvato sul dispositivo.";
}
async function remoteArt(id,source){if(artBusy || stopped)return;setArtBusy(true);tried.add(id+'/'+source);placeMessage(id);el('message').textContent="Recupero dell’icona del profilo…";
 try{const base='/avatar/source?id='+id+'&source='+source;let size=0;for(let poll=0;poll<100 && !stopped;poll++){const r=await requestSetup(base,{cache:'no-store'});if(r.status===202){await new Promise(res=>setTimeout(res,600));continue}if(!r.ok)throw Error(await r.text());size=Number(await r.text());break}
 if(!size||size>4194304)throw Error("Icona del profilo non disponibile.");const parts=[];
 for(let offset=0;offset<size && !stopped;){const r=await requestSetup(base+'&offset='+offset,{cache:'no-store'});if(r.status!==200)throw Error("Trasferimento icona interrotto");const part=await r.blob();if(!part.size)throw Error("Trasferimento icona interrotto");parts.push(part);offset+=part.size}
 if(stopped)return;
 const frame=await prepareFrame(new Blob(parts),'portrait',false),img=await loadImage(frame.source);
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
 drawCrop(canvas,img,1,img.width/2,img.height/2);await sendArt(id,await finishFrame(canvas,frame,'portrait'),'icon',source);
 }catch(e){el('message').textContent=e.message}finally{setArtBusy(false)}}
async function processArt(s){if(stopped || !artwork || artBusy)return;for(const [name,detail,id,hasAvatar,background,cached,source,customPortrait] of s.library){
 if(waitingPhotos.has(id)){
  const blob=waitingPhotos.get(id);waitingPhotos.delete(id);setArtBusy(true);
  try{await sendArt(id,blob,'background');}
  catch(error){failedPhotos.set(id,blob);delete last.library;message.textContent=error.message;}
  finally{setArtBusy(false);}
  return;
 }
 if(s.beyond!==false&&!customPortrait&&s.online&&hasAvatar&&!cached&&!tried.has(id+'/'+source)){remoteArt(id,source);return;}}}
async function editArtwork(id,kind,getImage,saved=false){
 if(artBusy || stopped)return;
 placeMessage(id);setArtBusy(true);
 try{
  const file=await getImage();
  if(stopped)return;
  const blob=await cropArtwork(file,kind,null,saved);
  if(blob && !stopped)await sendArt(id,blob,kind);
 }catch(err){el('message').textContent=err.message}
 finally{setArtBusy(false);if(!stopped)await update()}
}
async function savedPicture(id,kind){
 const response=await requestSetup('/avatar/saved?id='+id+'&kind='+kind,{cache:'no-store'});
 if(!response.ok)throw Error("Immagine salvata non disponibile.");
 return response.blob();
}
function editSaved(id,kind,sourceKind=kind){
 return editArtwork(id,kind,()=>savedPicture(id,sourceKind),true);
}
el('choosePhoto').onchange=e=>{
 const file=e.target.files[0];if(file && photoTarget)editArtwork(photoTarget.id,photoTarget.kind,()=>file);
};
const language=el('language');let changingLanguage=false;
language.value=lang;
language.onchange=async ()=>{
 const wanted=language.value;changingLanguage=true;language.disabled=true;
 try{
  const response=await requestSetup('/language',{method:'POST',body:new URLSearchParams({language:wanted})});
  if(response.ok){reload(wanted);return}
  el('message').textContent=await response.text();
 }catch{el('message').textContent="Ricollegati al dispositivo e riprova."}
 language.value=lang;changingLanguage=false;language.disabled=false;
};
el('pickerArt').onchange=async e=>{if(!await post('/picker/art',{mode:e.target.value}))el('pickerArt').value=state.pickerArt};
let addBackground=null;
function setAddBackground(blob){
 const preview=el('addArtPreview');
 if(preview.hasAttribute('src'))URL.revokeObjectURL(preview.src);
 preview.removeAttribute('src');addBackground=blob;
 if(blob)preview.src=URL.createObjectURL(blob);
 el('addArtDraft').hidden=!blob;
}
el('clearAddArt').onclick=()=>setAddBackground(null);
async function frameAddBackground(file,saved){
 if(!file || artBusy || stopped)return;
 setArtBusy(true);el('addLinks').disabled=true;el('addPhoto').disabled=true;
 try{
  const crop=await cropArtwork(file,'background',null,saved);
  if(crop && !stopped)setAddBackground(crop);
 }catch(error){placeMessage();message.textContent=error.message}
 finally{setArtBusy(false);el('addLinks').disabled=false;el('addPhoto').disabled=false;}
}
el('addPhoto').onchange=e=>{
 const input=e.target,file=input.files[0];input.value='';
 return frameAddBackground(file,false);
};
el('addReframe').onclick=()=>frameAddBackground(addBackground,true);
el('add').onsubmit=async e=>{
 e.preventDefault();const link=e.target.elements.link.value.trim(),blob=addBackground;
 let id;
 if(blob){
  try{
   const u=new URL(link),match=u.pathname.match(/^\/characters\/(\d+)(?:\/[\w-]+)?\/?$/);
   if(!match || link.includes('\n') || u.protocol!=='https:' || !['www.dndbeyond.com','dndbeyond.com'].includes(u.host))throw Error();
   id=Number(match[1]);if(!id||id>4294967295)throw Error();
  }catch{placeMessage();message.textContent="Per aggiungere uno sfondo, inserisci un solo link alla volta.";return;}
 }
 const form=el('add');if(form.inert)return;form.inert=true;
 try{
  if(await post('/character',{link})){
   if(blob)waitingPhotos.set(id,blob);
   setAddBackground(null);form.reset();await update();
  }
 }finally{form.inert=false;}
};
el('edit').onsubmit=async e=>{e.preventDefault();if(await post('/character/edit',new FormData(e.target)))el('editor').close()};
el('cancel').onclick=()=>el('editor').close();el('scan').onclick=()=>wifiPost('/wifi/scan');
el('nearby').onchange=()=>{el('manual').hidden=!!el('nearby').value;el('password').value=''};
el('show').onchange=()=>el('password').type=el('show').checked?'text':'password';
async function submitNetwork(path){const ssid=el('nearby').value||el('ssid').value,pass=el('password').value;
if(!ssid){el('ssid').focus();return}
if(await wifiPost(path,{ssid,pass,reuse:!pass&&(state.saved||[]).includes(ssid)?'1':'0'})){el('password').value='';el('show').checked=false;el('password').type='password'}};
el('connect').onsubmit=e=>{e.preventDefault();submitNetwork('/wifi')};
el('store').onclick=()=>submitNetwork('/wifi/save');
const decide=apply=>{if(state.review)post('/review',{id:state.review.ticket,apply})};
el('apply').onclick=()=>decide('1');el('keep').onclick=()=>decide('0');el('addPhoto').parentElement.hidden=!artwork;
update();
const timer=setInterval(update,2000);
return ()=>{
 stopped=true;clearPreviews();clearInterval(timer);waitingPhotos.clear();failedPhotos.clear();setAddBackground(null);
 for(const dialog of root.querySelectorAll('dialog[open]'))dialog.close('cancel');
};
}
