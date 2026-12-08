export const messages = {"Skip to character sheet": "Vai alla scheda del personaggio", "USB setup": "Configurazione USB", "Character editor": "Editor del personaggio", "Enter the values from your sheet, or open a character file to edit it. You can save the file before connecting your dial.": "Inserisci i valori della tua scheda o apri un file personaggio per modificarlo. Puoi salvare il file prima di collegare il dispositivo.", "Your character": "Il tuo personaggio", "Open character file": "Apri file personaggio", "Download character file": "Scarica file personaggio", "Load it on your dial": "Carica il file sul dispositivo", "Open Your characters in USB Setup or Phone setup. Choose Import character file, review the sheet and select Save character.": "Apri I tuoi personaggi nella configurazione USB o da telefono. Scegli Importa file personaggio, controlla la scheda e seleziona Salva personaggio.", "To use a public D&D Beyond link instead, connect the dial to Wi-Fi and choose Import from D&D Beyond.": "Per usare un link pubblico di D&D Beyond, collega il dispositivo al Wi-Fi e scegli Importa da D&D Beyond.", "Open USB Setup": "Apri configurazione USB", "Replace your unsaved edits with this file?": "Sostituire le modifiche non salvate con questo file?", "Character file ready in your downloads.": "Il file del personaggio è pronto nei download.", "Choose a version 1 Questwheel character file.": "Scegli un file personaggio Questwheel di versione 1.", "Check the name, class, level and maximum HP.": "Controlla nome, classe, livello e PF massimi.", "Enter six ability scores from 1 to 30.": "Inserisci sei punteggi di caratteristica da 1 a 30.", "Check your skill, check and save modifiers.": "Controlla i modificatori di abilità, prove e tiri salvezza.", "Check the attacks. Use damage dice such as 1d8+3.": "Controlla gli attacchi. Usa dadi di danno come 1d8+3.", "Check spell names, levels and slot counts.": "Controlla nomi degli incantesimi, livelli e numero di slot.", "Each resource needs a name, a unique ID and a use count.": "Ogni risorsa richiede un nome, un ID univoco e un numero di utilizzi.", "Shorten the file to fit the dial’s 3,500-byte limit.": "Riduci il file al limite di 3.500 byte del dispositivo.", "Use fewer nested objects in the character file.": "Riduci gli oggetti annidati nel file del personaggio."};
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

export {blankCharacter, characterFields, downloadCharacter, modifierNames, slug};
