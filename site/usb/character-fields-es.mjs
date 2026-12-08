export const messages = {"Skip to character sheet": "Ir a la ficha del personaje", "USB setup": "Configuración USB", "Character editor": "Editor de personajes", "Enter the values from your sheet, or open a character file to edit it. You can save the file before connecting your dial.": "Introduce los valores de tu ficha o abre un archivo de personaje para editarlo. Puedes guardar el archivo antes de conectar el dial.", "Your character": "Tu personaje", "Open character file": "Abrir archivo de personaje", "Download character file": "Descargar archivo de personaje", "Load it on your dial": "Carga el archivo en tu dial", "Open Your characters in USB Setup or Phone setup. Choose Import character file, review the sheet and select Save character.": "Abre Tus personajes en la configuración USB o desde el teléfono. Elige Importar archivo de personaje, revisa la ficha y selecciona Guardar personaje.", "To use a public D&D Beyond link instead, connect the dial to Wi-Fi and choose Import from D&D Beyond.": "Para usar un enlace público de D&D Beyond, conecta el dial a la Wi-Fi y elige Importar desde D&D Beyond.", "Open USB Setup": "Abrir configuración USB", "Replace your unsaved edits with this file?": "¿Reemplazar los cambios sin guardar con este archivo?", "Character file ready in your downloads.": "El archivo del personaje está en tus descargas.", "Choose a version 1 Questwheel character file.": "Elige un archivo de personaje Questwheel de la versión 1.", "Check the name, class, level and maximum HP.": "Revisa el nombre, la clase, el nivel y los PG máximos.", "Enter six ability scores from 1 to 30.": "Introduce seis puntuaciones de característica del 1 al 30.", "Check your skill, check and save modifiers.": "Revisa los modificadores de habilidades, pruebas y salvaciones.", "Check the attacks. Use damage dice such as 1d8+3.": "Revisa los ataques. Usa dados de daño como 1d8+3.", "Check spell names, levels and slot counts.": "Revisa los nombres de conjuros, los niveles y las cantidades de espacios.", "Each resource needs a name, a unique ID and a use count.": "Cada recurso necesita un nombre, un ID único y un número de usos.", "Shorten the file to fit the dial’s 3,500-byte limit.": "Reduce el archivo al límite de 3500 bytes del dial.", "Use fewer nested objects in the character file.": "Reduce los objetos anidados en el archivo de personaje."};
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

export {blankCharacter, characterFields, downloadCharacter, modifierNames, slug};
