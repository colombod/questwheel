export const messages = {"Artwork saved": "Imagen guardada", "Artwork transfer expired.": "La transferencia de la imagen ha caducado.", "Background removed.": "Fondo eliminado.", "Character editor": "Editor de personajes", "Character removed.": "Personaje eliminado.", "Check the code on the dial.": "Comprueba el código en el dial.", "Checking the replacement link.": "Comprobando el nuevo enlace.", "Choose USB port": "Elegir puerto USB", "Choose dial": "Elegir dial", "Choose the code shown on your dial.": "Elige el código que aparece en tu dial.", "Connect once to manage Wi-Fi, characters and artwork. On 0.1.8, open Phone setup on the dial.": "Conecta el dial para gestionar redes Wi-Fi, personajes e imágenes. Con la versión 0.1.8, abre la configuración por teléfono en el dial.", "Connect your dial": "Conecta tu dial", "Connected dial": "Dial conectado", "Connecting to the selected network.": "Conectando a la red elegida.", "Decision saved.": "Decisión guardada.", "Dial": "Dial", "Dial disconnected.": "Dial desconectado.", "Disconnect": "Desconectar", "Empty character library": "Sin personajes", "Export or import over USB": "Exportar o importar por USB", "Find dials": "Buscar diales", "Find previously connected dials, or choose a USB port for a new dial.": "Busca diales conectados anteriormente o elige un puerto USB para un dial nuevo.", "Firmware 0.1.8 uses phone setup.": "El firmware 0.1.8 se configura por teléfono.", "Icon transfer interrupted": "Transferencia del icono interrumpida", "Image could not fit the dial.": "La imagen supera el límite del dial.", "Inventory changes stay on the dial. Accepting a Beyond refresh can remove items and their local edits.": "Los cambios del inventario se guardan en el dispositivo. Aceptar una actualización de Beyond puede eliminar objetos y sus cambios locales.", "Is this your dial?": "¿Es este tu dial?", "Links queued on the dial.": "Enlaces en cola en el dial.", "Looking for dials…": "Buscando diales…", "Manage your characters, artwork and table Wi-Fi.": "Gestiona tus personajes, imágenes y red Wi-Fi de la mesa.", "Network forgotten.": "Red olvidada.", "Network saved": "Red guardada", "No available dials found. Choose a USB port or close other serial tools and try again.": "No hay diales disponibles. Elige un puerto USB o cierra los programas que usen el puerto e inténtalo de nuevo.", "No port selected.": "No se ha seleccionado ningún puerto.", "Open this page in desktop Chrome or Edge.": "Abre esta página en Chrome o Edge desde el ordenador.", "Picker appearance saved.": "Aspecto del selector guardado.", "Player data": "Datos del jugador", "Player guide": "Guía del jugador", "Portrait reset to default.": "Retrato predeterminado restablecido.", "Profile icon unavailable.": "Icono del perfil no disponible.", "Pulse sent. Did you feel it on your dial?": "Pulso enviado. ¿Has sentido vibrar el dial?", "Pulse this dial": "Hacer vibrar el dial", "Saved artwork unavailable.": "La imagen guardada no está disponible.", "Scanning nearby networks.": "Buscando redes cercanas.", "Select the dial’s USB port. If the names match, select the row that reappears when you reconnect it.": "Elige el puerto USB del dial. Si los nombres coinciden, selecciona la fila que reaparece al volver a conectarlo.", "Set up your dial": "Configura tu dial", "Setup by phone": "Configuración por teléfono", "Tap the dial’s top status arc to see its USB code. You can also identify it by touch with Pulse this dial.": "Toca el arco de estado superior para ver el código USB. También puedes identificar el dial haciéndolo vibrar.", "The dial changed. Find dials again.": "El dial ha cambiado. Vuelve a buscarlo.", "USB installer": "Instalación USB", "Update the dial firmware for USB artwork.": "Actualiza el firmware para gestionar las imágenes por USB.", "Update the dial firmware to edit portraits.": "Actualiza el firmware del dial para editar retratos.", "Use this dial": "Usar este dial", "save": "salvación"};
export const markup = "<p id=\"wifi\" class=\"connection-state\">Comprobando la conexión…</p>\n<section id=\"review\" hidden><h2>Revisa la actualización de la ficha</h2><p>Los cambios del inventario se guardan en el dispositivo. Aplicar una actualización de la ficha puede eliminar objetos y sus cambios locales.</p><p id=\"before\"></p><p id=\"after\"></p><small id=\"revision\"></small><p>\n<button id=\"apply\">Aplicar actualización</button><button class=\"alt\" id=\"keep\">Conservar ficha actual</button></p></section>\n<section class=\"characters\"><h2>Tus personajes</h2><ul id=\"library\"></ul>\n<div id=\"localActions\" hidden><button type=\"button\" id=\"newLocal\">Crear personaje</button><button type=\"button\" class=\"alt\" id=\"importLocal\">Importar archivo de personaje</button></div>\n<p id=\"localImportStatus\" role=\"status\" tabindex=\"-1\" hidden></p>\n<dialog id=\"localEditor\" aria-labelledby=\"localTitle\"><form id=\"localForm\"><h2 id=\"localTitle\"></h2><fieldset id=\"localArt\">\n<legend>Imágenes del personaje</legend>\n<div class=\"local-art-inputs\">\n<div><label>Retrato<img id=\"portraitPreview\" alt=\"\" hidden><input id=\"portraitFile\" type=\"file\" accept=\"image/*\"></label><button type=\"button\" class=\"alt\" id=\"portraitReframe\" hidden>Reencuadrar retrato</button></div>\n<div><label>Fondo<img id=\"backgroundPreview\" alt=\"\" hidden><input id=\"backgroundFile\" type=\"file\" accept=\"image/*\"></label><button type=\"button\" class=\"alt\" id=\"backgroundReframe\" hidden>Reencuadrar fondo</button></div>\n</div></fieldset><div id=\"localFields\"></div><p id=\"localError\" role=\"alert\"></p><button type=\"submit\" id=\"localSave\">Guardar personaje</button><button type=\"button\" class=\"alt\" id=\"replaceFile\">Cargar archivo de personaje</button><button type=\"button\" class=\"alt\" id=\"localCancel\">Cancelar</button></form></dialog>\n<input id=\"localUpload\" type=\"file\" accept=\"application/json,.json\" hidden>\n<details id=\"add-panel\"><summary>Añadir personaje</summary><p><small>Usa enlaces a fichas individuales que se abran sin iniciar sesión. <a href=\"https://www.dndbeyond.com/characters\" rel=\"noopener noreferrer\" target=\"_blank\">Abrir mis personajes en D&amp;D Beyond</a></small></p><form id=\"add\"><label>Enlaces de D&amp;D Beyond<textarea name=\"link\" rows=\"3\" required maxlength=\"3000\" placeholder=\"Pega un enlace de personaje por línea\"></textarea></label><label>Fondo alternativo para un personaje (opcional)<input type=\"file\" accept=\"image/*\" id=\"addPhoto\"></label><div id=\"addArtDraft\" hidden><img id=\"addArtPreview\" alt=\"Fondo\"><button type=\"button\" class=\"alt\" id=\"addReframe\">Reencuadrar fondo</button><button type=\"button\" class=\"text-action\" id=\"clearAddArt\">Quitar fondo</button></div><button id=\"addLinks\">Añadir al dial</button></form></details><ul id=\"jobs\" aria-live=\"polite\"></ul><div id=\"messageHome\"><p id=\"message\" role=\"status\"></p></div></section>\n<div class=\"setup-sidebar\"><section class=\"network\"><details id=\"network\"><summary>Wi-Fi de la mesa</summary><p id=\"netmsg\" role=\"status\"></p><p id=\"wifiAction\" role=\"status\"></p>\n<ul id=\"saved\"></ul><button class=\"alt\" id=\"scan\">Buscar redes cercanas</button>\n<form id=\"connect\"><label>Redes Wi-Fi cercanas<select id=\"nearby\"><option value=\"\">Introduce otra red…</option></select></label>\n<label id=\"manual\">Nombre de la red<input name=\"ssid\" maxlength=\"32\" id=\"ssid\"></label>\n<label>Contraseña<input type=\"password\" name=\"pass\" maxlength=\"64\" id=\"password\" autocomplete=\"off\"></label>\n<label class=\"inline\"><input type=\"checkbox\" id=\"show\"> Mostrar contraseña</label><button id=\"join\">Conectar el dial</button><button class=\"alt\" type=\"button\" id=\"store\">Guardar red</button></form></details></section>\n<section class=\"appearance\"><details id=\"preferences\"><summary>Preferencias del dial</summary><label>Idioma<select id=\"language\"><option value=\"en\" lang=\"en\">English</option><option value=\"it\" lang=\"it\">Italiano</option><option value=\"es\" lang=\"es\">Español</option></select></label>\n<label>Mostrar en el selector<select id=\"pickerArt\"><option value=\"both\">Fondo e icono</option><option value=\"icon\">Solo icono</option><option value=\"background\">Solo fondo</option></select></label></details></section>\n</div>\n<dialog id=\"crop\" aria-labelledby=\"cropTitle\"><h2 id=\"cropTitle\">Recorta el fondo</h2><canvas tabindex=\"0\" id=\"preview\" width=\"360\" height=\"360\" aria-label=\"Vista previa del recorte circular\"></canvas><p><small id=\"cropHint\">Arrastra para mover la imagen. Puedes volver a ajustar el encuadre más adelante.</small></p><label>Ampliación<input id=\"zoom\" type=\"range\" min=\"1\" max=\"4\" value=\"1\" step=\"0.02\"></label><button id=\"useCrop\">Usar recorte</button><button id=\"cancelCrop\" class=\"alt\">Cancelar</button></dialog>\n<input type=\"file\" id=\"choosePhoto\" accept=\"image/*\" hidden><dialog id=\"editor\"><form id=\"edit\"><h2>Editar enlace del personaje</h2><label id=\"editName\" for=\"editURL\"></label><input id=\"editURL\" name=\"link\" type=\"url\" required><input type=\"hidden\" name=\"id\" id=\"editId\">\n<button>Comprobar enlace</button><button type=\"button\" class=\"alt\" id=\"cancel\">Cancelar</button></form></dialog>\n";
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
el('message').textContent=await r.text();await update();return r.ok}catch{el('message').textContent="Vuelve a conectar el dial e inténtalo de nuevo.";return false}}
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
    return "Elige un archivo de personaje Questwheel de la versión 1.";
  if (!label(file.name, 63) || ("class" in file && !label(file.class, 96)) ||
      !integer(file.level, 1, 20) || !integer(file.maxHP, 1, 9999))
    return "Revisa el nombre, la clase, el nivel y los PG máximos.";
  if (!Array.isArray(file.scores) || file.scores.length !== 6 || !file.scores.every(n => integer(n, 1, 30)))
    return "Introduce seis puntuaciones de característica del 1 al 30.";
  if ("modifiers" in file && (!object(file.modifiers) ||
      !Object.entries(file.modifiers).every(([key,n]) => modifierKeys.has(key) && integer(n, -100, 100))))
    return "Revisa los modificadores de habilidades, pruebas y salvaciones.";
  function validList(key, max, valid) {
    return !(key in file) || (Array.isArray(file[key]) && file[key].length <= max && file[key].every(valid));
  }
  if (!validList("attacks", 12, a => object(a) && label(a.name, 60) && integer(a.toHit, -100, 100) && attackDice(a.damage)))
    return "Revisa los ataques. Usa dados de daño como 1d8+3.";
  if (!validList("slots", 9, n => integer(n, 0, 99)) ||
      !validList("spells", 24, s => object(s) && label(s.name, 60) && integer(s.level, 0, 9)))
    return "Revisa los nombres de conjuros, los niveles y las cantidades de espacios.";
  if (!validList("resources", 10, r => object(r) && label(r.name, 60) && integer(r.id, 1, 65535) && integer(r.uses, 0, 9999)) ||
      (file.resources && new Set(file.resources.map(r => r.id)).size !== file.resources.length))
    return "Cada recurso necesita un nombre, un ID único y un número de usos.";
  if (utf8.encode(JSON.stringify(file)).length > 3500) return "Reduce el archivo al límite de 3500 bytes del dial.";
  // USB wraps the file in a request object. Leave room in the firmware JSON reader's nesting budget.
  let level = [file];
  for (let depth = 1; level.length; ++depth) {
    if (depth > 9) return "Reduce los objetos anidados en el archivo de personaje.";
    level = level.flatMap(Object.values).filter(v => v !== null && typeof v === "object");
  }
  return "";
}

const abilityNames=['Strength','Dexterity','Constitution','Intelligence','Wisdom','Charisma'];
const skillNames=['Acrobatics','Animal Handling','Arcana','Athletics','Deception','History','Insight','Intimidation','Investigation','Medicine','Nature','Perception','Performance','Persuasion','Religion','Sleight of Hand','Stealth','Survival'];
const modifierNames=[...skillNames,...abilityNames.map(a=>a+' check'),...abilityNames.map(a=>a+' save')];
const abilityLabels=["Fuerza","Destreza","Constitución","Inteligencia","Sabiduría","Carisma"];
const modifierLabels=["Acrobacias","Trato con animales","Conocimiento arcano","Atletismo","Engaño","Historia","Perspicacia","Intimidación","Investigación","Medicina","Naturaleza","Percepción","Interpretación","Persuasión","Religión","Juego de manos","Sigilo","Supervivencia",...abilityLabels.map(a=>a+' · '+"Pruebas"),...abilityLabels.map(a=>a+' · '+"Salvac.")];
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
   row.append(btn("Eliminar",()=>{row.remove();readers.delete(row)}));
   // A resource ID identifies the same counter even after its row moves or its name changes.
   let id=original.id;
   if(key==='resources' && !id){do{id=crypto.getRandomValues(new Uint16Array(1))[0]}while(!id||reserved.has(id));reserved.add(id);}
   readers.set(row,()=>{const next={...original};columns.forEach(([k,t,min],i)=>next[k]=min===undefined?fields[i].value.trim():fields[i].valueAsNumber);
    if(key==='resources')next.id=id;return next;});
  }
  group.append(btn("Añadir entrada",()=>add()));
  const values=file[key]??[];
  if(!Array.isArray(values) || values.length>limit)throw Error("Revisa el archivo del personaje.");
  for(const item of values)add(item);
  return ()=>Array.from(readers.values(),read=>read());
 }
 const name=input(fieldsRoot,"Nombre del personaje",file.name,'text',{required:true,maxLength:63});
 const cls=input(fieldsRoot,"Clase",file.class,'text',{maxLength:96});
 const level=input(fieldsRoot,"Nivel",file.level,'number',{required:true,min:1,max:20});
 const hp=input(fieldsRoot,"PG máximos",file.maxHP,'number',{required:true,min:1,max:9999});
 const scores=document.createElement('fieldset');scores.append(make('legend',"Puntuaciones de característica"));fieldsRoot.append(scores);
 const abilities=abilityLabels.map((a,i)=>input(scores,a,file.scores[i],'number',{required:true,min:1,max:30}));
 const adjustments=document.createElement('details');adjustments.append(make('summary',"Bonificadores de pruebas y salvaciones"),make('p',"Deja el campo vacío para usar el modificador de característica."));fieldsRoot.append(adjustments);
 const overrides=modifierNames.map((n,i)=>input(adjustments,modifierLabels[i],file.modifiers?.[slug(n)],'number',{min:-100,max:100}));
 const attacks=listFields('attacks',"Ataques",[['name',"Nombre"],['toHit',"Bonificador de ataque",-100,100],['damage',"Dados de daño"]],12);
 const spells=listFields('spells',"Conjuros",[['name',"Nombre"],['level',"Nivel de conjuro",0,9]],24);
 const slotGroup=document.createElement('details');slotGroup.append(make('summary',"Espacios de conjuro máximos"));fieldsRoot.append(slotGroup);
 const slots=Array.from({length:9},(_,i)=>input(slotGroup,"Nivel"+' '+(i+1),file.slots?.[i]??0,'number',{required:true,min:0,max:99}));
 const resources=listFields('resources',"Recursos de uso limitado en la mochila",[['name',"Nombre"],['uses',"Usos iniciales",0,9999]],10);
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
 if(at<0 || at>=display.size || frame.source.size+frameHeaderBytes-2>65535)throw Error("La imagen supera el límite del dial.");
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
  if(side<=32)throw Error("La imagen supera el límite del dial.");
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
 if(file?.format!=='questwheel.character'||file.version!==1 || !Array.isArray(file.scores)||file.scores.length!==6)throw Error("Revisa el archivo del personaje.");
 if(file.modifiers!==undefined && (!file.modifiers || typeof file.modifiers!=='object' || Array.isArray(file.modifiers)))throw Error("Revisa el archivo del personaje.");
 if(file.slots!==undefined && (!Array.isArray(file.slots)||file.slots.length>9))throw Error("Revisa el archivo del personaje.");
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
 el('localTitle').textContent=revision?"Editar personaje":"Crear personaje";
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
 feedback.textContent="Leyendo el archivo del personaje…";
 try{
  if(attachment.size>16384)throw Error("Revisa el archivo del personaje.");
  let text;
  try{
   text=await new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=reader.onabort=()=>reject(Error());
    reader.readAsText(attachment);
   });
  }catch{throw Error("Guarda el archivo en este teléfono u ordenador y vuelve a seleccionarlo.")}
  let file;
  try{file=JSON.parse(text.replace(/^\uFEFF/,''))}
  catch{throw Error("Elige un archivo JSON de personaje de Questwheel.")}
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
 if(stagedArt.size && artBusy){localError.textContent="Termina primero de editar la imagen actual.";return;}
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
  if(receipt.id!==id || !receipt.revision)throw Error("Vuelve a conectar el dial e inténtalo de nuevo.");
  editingRevision=receipt.revision;committed=true;
  for(const [kind,blob] of stagedArt){
   await sendArt(id,blob,kind);stagedArt.delete(kind);
  }
  localDialog.close();
  await update();
  const entry=root.querySelector('details[data-character="'+id+'"]');
  if(entry){entry.open=true;entry.querySelector('summary').focus();}
  placeMessage(id);message.textContent="Personaje guardado.";
 }catch(error){
  const detail=error instanceof TypeError?"Vuelve a conectar el dial e inténtalo de nuevo.":error.message;
  localError.textContent=committed?"Personaje guardado. Selecciona Guardar personaje de nuevo para reintentar guardar las imágenes pendientes."+' '+detail:detail;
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
   const hint=make('span',"Editar imágenes");hint.className='art-hint';heading.append(hint);
  }
  summary.append(seal,heading);entry.append(summary);
  const retry=btn("Reintentar la vista previa",()=>previews());
  retry.className='text-action';retry.hidden=true;entry.append(retry);
  const hint=heading.querySelector('.art-hint');
  const showResult=()=>{
   const failed=!!(portrait.dataset.failed || backdrop.dataset.failed);
   retry.hidden=!failed;
   if(hint)hint.textContent=failed?"Vista previa no disponible":"Editar imágenes";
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
  const manage=btn("Editar enlace",()=>edit(id,name));
  const check=btn("Buscar actualizaciones de la ficha",()=>post('/character',{link:'https://www.dndbeyond.com/characters/'+id},id));
  if(isLocal)actions.append(btn("Editar personaje",()=>editLocal(id)),btn("Exportar archivo de personaje",()=>exportLocal(id)));
  else if(s.beyond!==false)actions.append(check,manage);
  entry.append(actions);
  if(artwork){
   const layers=make('div','');layers.className='art-layers';entry.append(layers);
   const group=(title,sourceLabel)=>{
    const field=document.createElement('fieldset');field.append(make('legend',title));
    if(sourceLabel)field.append(make('small',sourceLabel));layers.append(field);return field;
   };
   const portraitTools=group("Retrato",customPortrait?"Retrato personalizado":hasAvatar?"Retrato de D&D Beyond":"Inicial del personaje");
   artworkImage(portraitTools,'portrait-sample');
   if(portraitEditing){
    portraitTools.append(artButton(customPortrait?"Reemplazar retrato":"Subir retrato",()=>chooseArtwork(id,'portrait')));
    if(customPortrait || (hasAvatar && cached))
     portraitTools.append(artButton("Reencuadrar retrato",()=>editSaved(id,'portrait',customPortrait?'portrait':'icon')));
    if(customPortrait){
     const reset=artButton(hasAvatar?"Usar retrato de D&D Beyond":"Usar inicial del personaje",()=>{
      if(confirm("¿Quitar el retrato personalizado de "+name+'?')){
       tried.delete(id+'/'+source);post('/avatar/restore-portrait',{id});
      }
     });reset.className='text-action';portraitTools.append(reset);
    }
   }
   if(s.beyond!==false && hasAvatar && !customPortrait)portraitTools.append(artButton("Actualizar icono del perfil",()=>remoteArt(id,source)));
   const back=group("Fondo",background?"Fondo personalizado":"Ilustración del dial");
   artworkImage(back,'background-sample');
   if(failedPhotos.has(id))back.append(artButton("Reintentar subir el fondo",()=>{
    waitingPhotos.set(id,failedPhotos.get(id));failedPhotos.delete(id);processArt(state);
   }));
   back.append(artButton(background?"Cambiar fondo":"Subir fondo",()=>chooseArtwork(id,'background')));
   if(background){
    if(portraitEditing)back.append(artButton("Reencuadrar fondo",()=>editSaved(id,'background')));
    const remove=artButton("Quitar fondo",()=>{if(confirm("¿Quitar el fondo de "+name+'?'))post('/avatar/reset',{id})});
    remove.className='text-action';back.append(remove);
   }
  }
  const remove=btn("Quitar personaje",()=>{if(confirm("¿Quitar a "+name+" de este dial?"))post('/character/remove',{id})});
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
el('add-panel').querySelector('summary').textContent=s.localFiles?"Importar desde D&D Beyond":"Añadir personaje";
el('wifi').dataset.online=String(!!s.online);
el('wifi').textContent=s.online?"Conectado a "+s.network:s.localFiles?"Dial sin conexión. Los personajes locales están disponibles.":"Dial sin conexión. Elige una red para descargar las fichas.";
el('netmsg').textContent=s.networkMessage||'';if(first){el('network').open=!s.online && !s.localFiles;root.classList.toggle('needs-network',!s.online && !s.localFiles);
if(!s.online && !s.localFiles)root.insertBefore(root.querySelector('.setup-sidebar'),root.querySelector('.characters'));
el('add-panel').open=!s.library.length && !s.localFiles;first=false}
if(changed('pickerArt',s.pickerArt))el('pickerArt').value=s.pickerArt;
if(changed('library',[s.library,s.artworkRevision]))renderLibrary(s);
if(changed('jobs',s.jobs))el('jobs').replaceChildren(...s.jobs.map(([id,msg])=>make('li',id+' · '+msg)));
el('join').disabled=wifiBusy||s.enabled===false|| (!!s.connecting&&!s.automaticJoin);el('store').disabled=wifiBusy;
if(changed('saved',[s.saved,s.connecting||'',s.enabled,s.automaticJoin,wifiBusy]))el('saved').replaceChildren(...s.saved.map(ssid=>{const li=make('li',ssid);
const connect=btn("Usar red guardada",()=>wifiPost('/wifi',{ssid,reuse:'1'}));
connect.disabled=wifiBusy||s.enabled===false|| (!!s.connecting&&!s.automaticJoin);
const forget=btn("Olvidar",()=>{
 const yes=btn("Olvidar red",()=>wifiPost('/wifi/forget',{ssid}));
 const no=btn("Cancelar",()=>li.replaceChildren(ssid,document.createElement('br'),connect,forget));
 li.replaceChildren(make('span',"¿Olvidar "+ssid+" en este dial?"),document.createElement('br'),yes,no);
});
forget.disabled=wifiBusy;
li.append(document.createElement('br'),connect,forget);return li}));
if(changed('nearby',s.nearby)){const select=el('nearby'),prev=select.value;select.replaceChildren(new Option("Introduce otra red…",''),
...s.nearby.map(([name,signal,locked])=>new Option(name+(locked?'':" (abierta)"),name)));select.value=prev;el('manual').hidden=!!select.value}
el('scan').disabled=s.enabled===false||wifiBusy||s.scanning||!!s.connecting;el('scan').textContent=s.scanning?"Buscando…":"Buscar redes cercanas";
el('review').hidden=!s.review;if(s.review){el('before').textContent="En tu dial: "+s.review.before;el('after').textContent="Desde Beyond: "+s.review.after;el('revision').textContent=s.review.revision?"Fuente actualizada: "+s.review.revision:''}
processArt(s);
}catch{
 if(stopped || request!==requestNumber)return;
 const status=el('wifi');status.dataset.online='false';status.textContent="Vuelve a conectar el dial e inténtalo de nuevo.";
}}
async function wifiPost(path,fields={}){
 if(wifiBusy)return false;
 wifiBusy=true;++requestNumber;
 const feedback=el('wifiAction');feedback.textContent="Un momento…";
 for(const b of el('network').querySelectorAll('button'))b.disabled=true;
 try{
  const r=await requestSetup(path,{method:'POST',body:new URLSearchParams(fields)});
  feedback.textContent=await r.text();return r.ok;
 }catch{feedback.textContent="Vuelve a conectar el dial e inténtalo de nuevo.";return false}
 finally{wifiBusy=false;delete last.saved;await update()}
}
const waitingPhotos=new Map(), failedPhotos=new Map(), tried=new Set();let photoTarget,artBusy=false;
function chooseArtwork(id,kind){photoTarget={id,kind};el('choosePhoto').value='';el('choosePhoto').click()}
async function loadImage(file){
 if(!file||file.size>16*1024*1024)throw Error("Elige una imagen de menos de 16 MiB.");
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
 throw Error("La imagen supera el límite del dial.");
}
async function cropArtwork(file,kind,host,saved=false){
 const frame=await prepareFrame(file,kind,saved);
 const img=await loadImage(frame.source),dialog=el('crop'),canvas=el('preview'),zoom=el('zoom');
 const portrait=kind==='portrait';
 canvas.width=canvas.height=portrait?128:360;
 el('cropTitle').textContent=portrait?"Recortar retrato":"Recorta el fondo";
 el('cropHint').textContent="Arrastra para mover la imagen. Puedes volver a ajustar el encuadre más adelante.";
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
 placeMessage(id);message.textContent="Guardando la imagen…";
 const body=new FormData();body.append('image',blob,kind+'.jpg');
 const r=await requestSetup('/avatar?id='+id+'&kind='+kind+'&source='+source,{method:'POST',body});
 if(!r.ok)throw Error(await r.text());
 if(kind==='background')failedPhotos.delete(id);
 delete last.library;el('message').textContent=kind==='portrait'?"Retrato personalizado guardado.":kind==='icon'?"Icono del perfil guardado.":"Fondo guardado en el dial.";
}
async function remoteArt(id,source){if(artBusy || stopped)return;setArtBusy(true);tried.add(id+'/'+source);placeMessage(id);el('message').textContent="Obteniendo el icono del perfil…";
 try{const base='/avatar/source?id='+id+'&source='+source;let size=0;for(let poll=0;poll<100 && !stopped;poll++){const r=await requestSetup(base,{cache:'no-store'});if(r.status===202){await new Promise(res=>setTimeout(res,600));continue}if(!r.ok)throw Error(await r.text());size=Number(await r.text());break}
 if(!size||size>4194304)throw Error("Icono del perfil no disponible.");const parts=[];
 for(let offset=0;offset<size && !stopped;){const r=await requestSetup(base+'&offset='+offset,{cache:'no-store'});if(r.status!==200)throw Error("Transferencia del icono interrumpida");const part=await r.blob();if(!part.size)throw Error("Transferencia del icono interrumpida");parts.push(part);offset+=part.size}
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
 if(!response.ok)throw Error("La imagen guardada no está disponible.");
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
 }catch{el('message').textContent="Vuelve a conectar el dial e inténtalo de nuevo."}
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
  }catch{placeMessage();message.textContent="Para añadir un fondo, introduce un solo enlace cada vez.";return;}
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
