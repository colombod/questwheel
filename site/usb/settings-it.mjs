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
// These are the v1 limits accepted by localchar::convert on the dial.
const utf8 = new TextEncoder();
const object = value => value !== null && typeof value === "object" && !Array.isArray(value);
const integer = (value, min, max) => Number.isInteger(value) && value >= min && value <= max;
const label = (value, max) => typeof value === "string" && value.trim().length > 0 &&
  !/[\u0000-\u001f\u007f]/.test(value) && utf8.encode(value).length <= max;

function attackDice(text) {
  if (!label(text, 24)) return false;
  const match = /^ *\+?(\d+)[dD] *\+?(\d+) *(?:[+-] *(\d+) *)?$/.exec(text);
  return !!match && integer(Number(match[1]), 1, 100) && integer(Number(match[2]), 2, 100) &&
    Number(match[3] || 0) <= 1000;
}

function characterProblem(file, modifierKeys) {
  if (!object(file) || file.format !== "questwheel.character" || file.version !== 1)
    return "Scegli un file personaggio Questwheel di versione 1.";
  if (!label(file.name, 63) || ("class" in file && !label(file.class, 96)) ||
      !integer(file.level, 1, 20) || !integer(file.maxHP, 1, 9999))
    return "Controlla nome, classe, livello e PF massimi.";
  if (!Array.isArray(file.scores) || file.scores.length !== 6 || !file.scores.every(n => integer(n, 1, 30)))
    return "Inserisci sei punteggi di caratteristica da 1 a 30.";
  if ("modifiers" in file && (!object(file.modifiers) ||
      !Object.entries(file.modifiers).every(([key,n]) => modifierKeys.has(key) && integer(n, -100, 100))))
    return "Controlla i modificatori di abilità, prove e tiri salvezza.";
  function validList(key, max, valid) {
    return !(key in file) || (Array.isArray(file[key]) && file[key].length <= max && file[key].every(valid));
  }
  if (!validList("attacks", 12, a => object(a) && label(a.name, 60) && integer(a.toHit, -100, 100) && attackDice(a.damage)))
    return "Controlla gli attacchi. Usa dadi di danno come 1d8+3.";
  if (!validList("slots", 9, n => integer(n, 0, 99)) ||
      !validList("spells", 24, s => object(s) && label(s.name, 60) && integer(s.level, 0, 9)))
    return "Controlla nomi degli incantesimi, livelli e numero di slot.";
  if (!validList("resources", 10, r => object(r) && label(r.name, 60) && integer(r.id, 1, 65535) && integer(r.uses, 0, 9999)) ||
      (file.resources && new Set(file.resources.map(r => r.id)).size !== file.resources.length))
    return "Ogni risorsa richiede un nome, un ID univoco e un numero di utilizzi.";
  if (utf8.encode(JSON.stringify(file)).length > 3500) return "Riduci il file al limite di 3.500 byte del dispositivo.";
  // USB wraps the file in a request object. Leave room in the firmware JSON reader's nesting budget.
  let level = [file];
  for (let depth = 1; level.length; ++depth) {
    if (depth > 9) return "Riduci gli oggetti annidati nel file del personaggio.";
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
 if(file?.format!=='questwheel.character'||file.version!==1 || !Array.isArray(file.scores)||file.scores.length!==6)throw Error("Controlla il file del personaggio.");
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
