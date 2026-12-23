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

export function characterProblem(file, modifierKeys) {
  if (!object(file) || file.format !== "questwheel.character" || ![1,2].includes(file.version))
    return "Choose a version 1 or 2 Questwheel character file.";
  if (!label(file.name, 63) || ("class" in file && !label(file.class, 96)) ||
      !integer(file.level, 1, 20) || !integer(file.maxHP, 1, 9999))
    return "Check the name, class, level and maximum HP.";
  if (!Array.isArray(file.scores) || file.scores.length !== 6 || !file.scores.every(n => integer(n, 1, 30)))
    return "Enter six ability scores from 1 to 30.";
  if ("rollFlags" in file && (file.version!==2 || !object(file.rollFlags) ||
      !Object.keys(file.rollFlags).length ||
      !Object.entries(file.rollFlags).every(([key,n])=>modifierKeys.has(key) && integer(n,1,15))))
    return "Check your skill, check and save modifiers.";
  if ("modifiers" in file && (!object(file.modifiers) ||
      !Object.entries(file.modifiers).every(([key,n]) => modifierKeys.has(key) && integer(n, -100, 100))))
    return "Check your skill, check and save modifiers.";
  if ("invocations" in file && (file.version!==2 || !Array.isArray(file.invocations) ||
      file.invocations.length!==1 || file.invocations[0]!=="wow24.curseOfCorruption" ||
      file.castingRules===2014 || !(classRanks(file,"Warlock").get("Warlock")>=2)))
    return "Check Warlock invocation and class level.";
  if ("monkInitiative" in file) {
    const m=file.monkInitiative, rank=classRanks(file,"Monk").get("Monk");
    const modern=m?.grant==="phb24.monk";
    if(file.version!==2 || !object(m) || !(m.perfect===true || m.metabolism===true) ||
       Object.keys(m).length!==1+Number(m.perfect===true)+Number(m.metabolism===true) ||
       (!modern && (m.grant!=="phb14.monk" || m.metabolism || "monkFocus" in file || "mysticBrew" in file)) ||
       ("monkSave" in file && modern!==(file.monkSave==="phb24.disciplinedSurvivor")) ||
       !(rank>=(m.perfect?(modern?15:20):2)) ||
       (Array.isArray(file.passives) && file.passives.some(p=>["phb14.fighter","phb24.fighter"].includes(p?.grant) &&
        p.level+rank>file.level))) return "Check Monk Focus and class level.";
  }
  if ("monkSave" in file) {
    const rank=classRanks(file,"Monk").get("Monk");
    if (file.version!==2 || !(rank>=14) || (file.monkSave!=="phb24.disciplinedSurvivor" &&
        (file.monkSave!=="phb14.diamondSoul" || "monkFocus" in file || "mysticBrew" in file)) ||
        (Array.isArray(file.passives) && file.passives.some(p=>["phb14.fighter","phb24.fighter"].includes(p?.grant) &&
         p.level+rank>file.level))) return "Check Monk Focus and class level.";
  }
  if ("monkFocus" in file) {
    const m=file.monkFocus;
    if (file.version!==2 || !object(m) || m.grant!=="phb24.monk" ||
        !integer(m.level,2,file.level) || classRanks(file,"Monk").get("Monk")!==m.level ||
        (m.heightened===true && m.level<10) || (m.deflect===true && m.level<3) ||
        Object.keys(m).length!==2+Number(m.deflect===true)+Number(m.heightened===true)+Number(typeof m.arts==="boolean"))
      return "Check Monk Focus and class level.";
  }
  if ("species" in file) {
    const s=file.species;
    if (file.version!==2 || !object(s) || !label(s.name,48) ||
        Object.keys(s).some(k=>!["name","lineage","speed","dark","resists","languages"].includes(k)) ||
        ("lineage" in s && !label(s.lineage,48)) ||
        ["speed","dark"].some(k=>k in s && !integer(s[k],0,999)) ||
        ["resists","languages"].some(k=>k in s && (!Array.isArray(s[k]) || s[k].length>16 ||
          s[k].some(x=>!label(x,32))))) return "Check species traits.";
  }
  if ("circleMagic" in file && (file.version!==2 || file.circleMagic!=="frhof.lead"))
    return "Check passive features and class levels.";
  if ("clockwork" in file && (file.version!==2 || file.clockwork!=="phb24.rockGnome" ||
      "dragonborn" in file || "originAction" in file || "originRest" in file)) return "Check species traits.";
  if ("tinkersMagic" in file && (file.castingRules===2014 || file.version!==2 || file.tinkersMagic!=="forge.artificer" ||
      !classRanks(file,"Artificer").get("Artificer")))
    return "Check passive features and class levels.";
  if ("replicaPlans" in file) {
    const plans=file.replicaPlans;
    if (!file.tinkersMagic || !(classRanks(file,"Artificer").get("Artificer")>=2) ||
        !Array.isArray(plans) || !plans.length ||
        !plans.every(p=>object(p) && Object.keys(p).length===2 &&
          integer(p.id,1,4294967295) && label(p.name,60)) ||
        new Set(plans.map(p=>p.id)).size!==plans.length)
      return "Check passive features and class levels.";
  }
  if ("innateSorcery" in file && (file.version!==2 || file.innateSorcery!=="phb24.sorcerer" ||
      !classRanks(file,"Sorcerer").get("Sorcerer") || file.castingRules===2014))
    return "Check passive features and class levels.";
  if ("portalStep" in file && (file.version!==2 || file.portalStep!=="portalJumper"))
    return "Check passive features and class levels.";
  if ("dragonborn" in file) {
    const d=file.dragonborn, modern=d?.grant==="phb24.dragonborn", flight=d?.flight===true;
    const choices=modern?["Acid","Lightning","Fire","Cold","Poison"]:
      ["Black","Copper","Blue","Bronze","Brass","Gold","Red","Silver","White","Green"];
    if (file.version!==2 || (!modern && d?.grant!=="phb14.dragonborn") ||
        !choices.includes(d.breath) || Object.keys(d).length!==2+Number(flight) ||
        (flight && (!modern || file.level<5))) return "Check passive features and class levels.";
  }
  if ("valor" in file) {
    const modern=file.valor==="phb24.valor";
    if(file.version!==2 || (!modern && file.valor!=="phb14.valor") ||
       !(classRanks(file,"Bard").get("Bard")>=6) ||
       (file.bardicInspiration && file.bardicInspiration.grant!==(modern?"phb24.bard":"phb14.bard")))
      return "Check College of Valor and Bard level.";
  }
  if ("bardicInspiration" in file) {
    const song=file.bardicInspiration, modern=song?.grant==="phb24.bard", font=song?.font===true;
    const rank=classRanks(file,"Bard").get("Bard");
    if (file.version!==2 || !rank || (!modern && song?.grant!=="phb14.bard") ||
        Object.keys(song).length!==1+Number(font) || (font && (!modern || rank<5)))
      return "Check passive features and class levels.";
  }
  if ("divineSmite" in file) {
    const modern=file.divineSmite==="phb24.paladin";
    if(file.version!==2 || !(classRanks(file,"Paladin").get("Paladin")>=2) ||
       (!modern && file.divineSmite!=="phb14.paladin") ||
       (file.paladinPool && modern===(file.paladinPool.grant==="phb14.layOnHands")) ||
       (Array.isArray(file.spells) && file.spells.some(s=>s?.spellId===3415624)))
      return "Check Smite grant and Paladin level.";
  }
  if ("paladinPool" in file) {
    const p=file.paladinPool, legacy=p?.grant==="phb14.layOnHands", coil=p?.grant==="wow24.deathCoil";
    const improved=p?.[coil?"improvedDeathCoil":"infusionOfLight"]===true;
    const rank=classRanks(file,"Paladin").get("Paladin");
    if (file.version!==2 || !rank || (!legacy && !coil && p?.grant!=="phb24.layOnHands") ||
        Object.keys(p).length!==1+Number(improved) || (improved && (legacy || rank<(coil?14:15))))
      return "Check passive features and class levels.";
  }
  if ("originFeats" in file) {
    const feats=file.originFeats;
    if (file.version!==2 || !Array.isArray(feats) || !feats.length ||
        new Set(feats).size!==feats.length ||
        !feats.every(n=>["phb24.lucky","phb24.healer","phb24.savageAttacker"].includes(n)))
      return "Check origin feats.";
  }
  const typedStock=Array.isArray(file.resources) && file.resources.some(r=>r?.kind);
  if ("arcanaFeats" in file) {
    const feats=file.arcanaFeats;
    const names=["Arcane Artist","Arcane Eloquence","Arcane Omens","Arcane Overload","Arcane Undertaker","Transmuted Anatomy"];
    if (file.level>=4) names.push("Spell Resistant","Divination Adept");
    if (file.version!==2 || !Array.isArray(feats) || !feats.length ||
        new Set(feats).size!==feats.length || !feats.every(n=>names.includes(n)))
      return "Check passive features and class levels.";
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
        })) return "Check passive features and class levels.";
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
        })) return "Check attunement items and class limits.";
  }
  if ("flashOfGenius" in file) {
    const f=file.flashOfGenius, original=f?.grant==="rising.flashOfGenius", advanced=f?.advanced===true;
    const soul=f?.soul===true, rank=classRanks(file,"Artificer").get("Artificer");
    if (file.version!==2 || (!original && f?.grant!=="forge.flashOfGenius") ||
        !(rank>=(advanced?14:7)) || (soul && (!advanced || rank!==20)) ||
        (file.attunement?.edition && original!==(file.attunement.edition==="rising")) ||
        (original && advanced) || Object.keys(f).length!==1+Number(advanced)+Number(soul))
      return "Check passive features and class levels.";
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
        })) return "Check Artificer list.";
  }
  if ("restRules" in file && (![2014,2024].includes(file.restRules) ||
      (file.restRules===2024 && "castingRules" in file))) return "Check casting rules.";
  if ("originRest" in file && (file.version!==2 ||
      !["wow24.trollHealing","wow24.innerPeace","wow24.quietContemplation"].includes(file.originRest) ||
      ("originAction" in file && !(file.originRest==="wow24.quietContemplation" && file.originAction==="wow24.azeriteSurge"))))
    return "Check passive features and class levels.";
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
    if (file.version!==2 || "dragonborn" in file || !known) return "Check species traits.";
  }
  if ("mysticBrew" in file) {
    const b=file.mysticBrew;
    if (file.version!==2 || !object(b) || b.grant!=="wow24.warriorOfMysticBrews" ||
        !integer(b.level,6,file.level) || classRanks(file,"Monk").get("Monk")!==b.level ||
        (b.wizened===true && b.level<11) || (b.master===true && b.level<17) ||
        Object.keys(b).length!==2+Number(b.focus===true)+Number(b.wizened===true)+Number(b.master===true))
      return "Check Mystic Brew and Monk level.";
  }
  if (file.version!==2 && Array.isArray(file.passives) && file.passives.some(p=>p?.grant==="forge.artillerist" || (object(p) && ("elixir" in p || "sneakAttack" in p))))
    return "Check passive features and class levels.";
  if ("armorTrained" in file && (typeof file.armorTrained!=="boolean" || !file.armorModel))return "Check Armor Model.";
  if ("armorModel" in file && (file.version!==2 || file.armorModel!=="forge.armorer" ||
      !(classRanks(file,"Artificer").get("Artificer")>=3) ||
      (Array.isArray(file.companions) && file.companions.some(a=>["forge.defender","rising.defender"].includes(a?.grant)))))
    return "Check Armor Model.";
  if ("wizardStudy" in file) {
    const w=file.wizardStudy;
    if (file.version!==2 || !object(w) || !["phb14.wizard","phb24.wizard"].includes(w.grant) ||
        !integer(w.level,1,file.level) || classRanks(file,"Wizard").get("Wizard")!==w.level ||
        (w.recovery!==true && w.memorize!==true) ||
        (w.memorize===true && (w.level<5 || w.grant!=="phb24.wizard")) ||
        Object.keys(w).length!==2+Number(w.recovery===true)+Number(w.memorize===true))
      return "Check Wizard features and class level.";
  }
  for(const key of ["fontOfMagic","quickenedSpell","distantSpell","twinnedSpell"]) if (key in file) {
    const old=file[key]==="phb14.sorcerer";
    if (file.version!==2 || (!old && file[key]!=="phb24.sorcerer") ||
        old!==(file.castingRules===2014) || !(classRanks(file,"Sorcerer").get("Sorcerer")>=(old && key!=="fontOfMagic"?3:2)))
      return "Check casting rules.";
  }
  if (Array.isArray(file.spells) && file.spells.some(s=>object(s) && "oneAction" in s &&
      ((!file.quickenedSpell && !file.valor) || s.oneAction!==true || "castAs" in s || (file.valor && ("castUnit" in s || s.homebrew===true))))) return "Check casting rules.";
  if (Array.isArray(file.spells)) for(const s of file.spells) if(object(s)){
    if ("initiate" in s && (file.version!==2 || file.castingRules===2014 ||
        !["Cleric","Druid"].includes(s.initiate) || ![2619079,2619143].includes(s.spellId) ||
        !integer(s.ability,4,6) || s.prepared!==true || s.druidSpell ||
        ["grant","prepareAs","ritualAs","sorcererRoll"].some(k=>k in s) ||
        file.spells.filter(x=>x?.initiate===s.initiate).length!==1))return "Check casting rules.";
    if ("sorcererRoll" in s && (file.innateSorcery!=="phb24.sorcerer" ||
        !(s.sorcererRoll==="attack" || integer(s.sorcererRoll,1,6)) ||
        s.homebrew || s.druidSpell || "grant" in s || "prepareAs" in s || "ritualAs" in s ||
        ("ability" in s && s.ability!==6) || 2*s.level-1>classRanks(file,"Sorcerer").get("Sorcerer")))
      return "Check casting rules.";
    if ("rangeFeet" in s && (!(file.distantSpell || file.twinnedSpell) || !integer(s.rangeFeet,1,65535) ||
        s.touchAction || s.selfOnly || s.castSelfOnly || s.spellId===2247 || s.spellId===2619019)) return "Check casting rules.";
    if(file.twinnedSpell && [2025,2618964,2147,2619153,2226].includes(s.spellId)){
      const [name,level]=s.spellId===2226?["Ray of Frost",0]:[2147,2619153].includes(s.spellId)?["Hold Person",2]:["Charm Person",1];
      if(!s.rangeFeet || s.homebrew || s.name!==name || s.level!==level)return "Check casting rules.";
    }
  }
  if ("castingRules" in file && (file.castingRules!==2014 || (Array.isArray(file.spells) &&
      file.spells.some(s=>s?.castEdition===2024 || (s?.prepareAs && s.prepareAs!=="Artificer") || s?.grant?.startsWith?.("wow24.")))))
    return "Check casting rules.";
  const componentFields=s=>object(s) && ("material" in s || "druidSpell" in s)?2:0;
  if (Array.isArray(file.spells) && file.spells.some(s=>componentFields(s) &&
      (file.version!==2 || !Array.isArray(file.passives) ||
       !file.passives.some(p=>p?.beastSpells===true && p.wildShape===true && ["phb14.druid","phb24.druid"].includes(p.grant)) ||
       !["none","ordinary","restricted"].includes(s.material) || typeof s.druidSpell!=="boolean" ||
       ["prepareAs","ritualAs"].some(k=>k in s && (s[k]==="Druid")!==s.druidSpell) ||
       s.homebrew===true || ("grant" in s && (s.grant==="phb24.druid")!==s.druidSpell)))) return "Check casting rules.";
  const shadows=s=>s?.grant==="invocation.armorOfShadows";
  if (Array.isArray(file.spells)) {
    const grants=file.spells.filter(shadows);
    if (grants.length>1 || grants.some(s=>file.version!==2 || ![2172,2619006].includes(s.spellId) ||
        Object.keys(s).length!==componentFields(s)+6 || s.name!=="Mage Armor" || s.level!==1 || s.prepared!==true || s.selfOnly!==true))
      return "Check touch spell.";
  }
  if ("defense" in file && (file.version!==2 || !("armorClass" in file) || !object(file.defense) ||
      typeof file.defense.armored!=="boolean" || (file.defense.armored ? "mageAC" in file.defense : !integer(file.defense.mageAC,1,99))))
    return "Check armor class.";
  if ("armorClass" in file && !integer(file.armorClass,1,99)) return "Check armor class.";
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
        return "Check spell preparation and class level.";
      fireGrants|=bit|(guided?4:0);
    }
    const bardWisp=s?.grant==="phb24.bard" && s.spellId===2618840;
    if (!bardWisp && ["phb14.bard","phb24.bard"].includes(s?.grant) &&
        (!file.valor || !s.oneAction || s.grant!==(file.valor==="phb24.valor"?"phb24.bard":"phb14.bard") ||
         "prepareAs" in s)) return "Check Bard spell grant.";
    if (bardWisp || s?.grant==="phb24.cleric" || s?.grant==="phb24.druid") {
      const cleric=s.grant==="phb24.cleric", cls=bardWisp?"Bard":cleric?"Cleric":"Druid";
      if (file.version!==2 || !classRanks(file,cls).get(cls) || (bardWisp && file.valor==="phb14.valor") ||
          Object.keys(s).length!==componentFields(s)+5 || s.level!==0 || s.ability!==(bardWisp?6:5) ||
          s.spellId!==(cleric?2618967:2618840) || s.name!==(cleric?"Sacred Flame":"Starry Wisp"))
        return "Check spell preparation and class level.";
    }
    if (s?.grant==="phb24.moon") {
      const row=Array.isArray(file.passives) && file.passives.find(p=>p?.grant==="phb24.druid" && p.moon===true);
      const spells=[[2618840,"Starry Wisp"],[2619079,"Cure Wounds"],[2619134,"Moonbeam"],
        [2619044,"Conjure Animals"],[2618835,"Fount of Moonlight"],[2619026,"Mass Cure Wounds"]];
      if (file.version!==2 || !row || !integer(s.level,0,5) || row.level<Math.max(3,2*s.level-1) ||
          Object.keys(s).length!==componentFields(s)+5 || s.ability!==5 || s.spellId!==spells[s.level][0] ||
          s.name!==spells[s.level][1]) return "Check spell preparation and class level.";
    }
    const shield=s?.spellId===2619019 || s?.spellId===2247;
    const frost=s?.spellId===2618870;
    const word=s?.spellId===2619143 || s?.spellId===2140;
    if(word && (s.name!=="Healing Word" || s.level!==1 || !integer(s.ability,1,6) ||
      s.castAs!=="bonus" || "castSelfOnly" in s || s.selfOnly===true || s.concentration===true ||
      ("rangeFeet" in s && s.rangeFeet!==60) || (s.timing!=null && s.timing.kind!=="instant")))
      return "Check Healing Word and its casting ability.";
    if (object(s) && (shield || frost || "castAs" in s || "castEdition" in s || "castSelfOnly" in s)) {
      if (file.version!==2 || !["bonus","reaction"].includes(s.castAs) || typeof s.prepared!=="boolean" ||
          s.homebrew===true || ("castSelfOnly" in s && s.castSelfOnly!==true) || ("castEdition" in s && s.castEdition!==2024) || (!shield && !frost && !word && "spellId" in s) ||
          ["grant","counter","max","used","ritualAs","touchAction","castUnit","castCount"].some(k=>k in s) ||
          (frost && (s.castAs!=="bonus" || s.level!==1 || s.name!=="Armor of Agathys" || s.castSelfOnly!==true ||
            s.castEdition!==2024 || s.concentration===true || "timing" in s)) ||
          (shield && (s.castAs!=="reaction" || s.level!==1 || s.name!=="Shield" || s.concentration===true || "timing" in s)))
        return "Check spell activation.";
    }
    if (s?.spellId===2619032 && (file.version!==2 || !["Melf's Acid Arrow","Melf’s Acid Arrow"].includes(s.name) ||
        s.level!==2 || !integer(s.ability,1,6) || "grant" in s || s.concentration===true ||
        (s.timing!=null && s.timing.kind!=="instant"))) return "Check spell identity, concentration and casting ability.";
    if (s?.spellId===2618841 || s?.grant==="forge.cauldron") {
      if (file.version!==2 || s.spellId!==2618841 || s.level!==6 || !integer(s.ability,1,6) ||
          !["Tasha’s Bubbling Cauldron","Tasha's Bubbling Cauldron"].includes(s.name) ||
          s.concentration===true || s.prepared===false || ["timing","used","counter","max"].some(k=>k in s) ||
          ("grant" in s && (cauldron || !alchemistRank(s.classLevel) || s.grant!=="forge.cauldron" || !integer(s.classLevel,15,file.level) || s.ability!==4)))
        return "Check spell identity, concentration and casting ability.";
      if ("grant" in s) cauldron=true;
    }
    const familiar=s?.spellId===2618877;
    if (familiar && (s.name!=="Find Familiar" || s.level!==1 || s.castUnit!=="hour" || s.castCount!==1 ||
        s.selfOnly || s.concentration || s.touchAction || s.oneAction || (s.timing && s.timing.kind!=="instant")))
      return "Check Find Familiar.";
    if ((s?.prepareAs==="rising.artificer" || s?.ritualAs==="rising.artificer") &&
        ("tinkersMagic" in file || file.castingRules===2014)) return "Check casting rules.";
    if (object(s) && !shadows(s) && ["ritualAs","castUnit","castCount","selfOnly"].some(k=>k in s)) {
      const tome=s.ritualAs==="phb24.tome", inscribed=s.ritualAs==="phb14.ancientBook";
      const ancient=inscribed || s.ritualAs==="phb14.ancientKnown";
      const rising=s.ritualAs==="rising.artificer";
      const cls=tome || ancient?"Warlock":rising?"Artificer":s.ritualAs, stride=["Artificer","Paladin","Ranger"].includes(cls)?4:2;
      if (tome || ancient) {
        if ((file.castingRules===2014)!==ancient || s.prepared!==true || "prepareAs" in s || "spellId" in s ||
            (ancient && !(classRanks(file,cls).get(cls)>=3)) ||
            (tome && (s.level!==1 || ++tomeRituals>2))) return "Check casting rules.";
      } else if (file.castingRules===2014 && (!["Artificer","Bard","Cleric","Druid","Wizard"].includes(cls) ||
          (cls==="Bard" && s.prepared!==true) || (cls!=="Artificer" && "prepareAs" in s) || "spellId" in s)) return "Check casting rules.";
      if (file.version!==2 || ("selfOnly" in s && s.selfOnly!==true) || !["Artificer","Bard","Cleric","Druid","Paladin","Ranger","Sorcerer","Warlock","Wizard"].includes(cls) ||
          (cls==="Artificer" && !rising && file.castingRules!==2014 && file.tinkersMagic!=="forge.artificer") ||
          !["action","minute","hour"].includes(s.castUnit) || !integer(s.castCount,1,s.castUnit==="action"?1:999) ||
          typeof s.prepared!=="boolean" || !integer(s.level,1,cls==="Warlock" && !inscribed?5:9) || s.homebrew===true ||
          ("spellId" in s && (!familiar || rising)) || ["grant","counter","max","used"].some(k=>k in s) || ("prepareAs" in s && s.prepareAs!==s.ritualAs) ||
          !(classRanks(file,cls).get(cls)>=1+stride*(s.level-1))) return "Check spell preparation and class level.";
    }
    if (s?.spellId!==2619016 && s?.grant!=="forge.reagents") continue;
    if (file.version!==2 || s.spellId!==2619016 || s.name!=="Lesser Restoration" || s.level!==2 ||
        s.concentration===true || (s.timing!=null && s.timing.kind!=="instant") ||
        "used" in s || "counter" in s || "max" in s) return "Check Lesser Restoration.";
    if ("grant" in s) {
      if (reagents || !alchemistRank(s.classLevel) || s.grant!=="forge.reagents" || !integer(s.classLevel,9,file.level)) return "Check Reagents grant.";
      reagents=true;
    }
  }
  if (fireGrants && (cauldron || reagents || "armorModel" in file || file.castingRules===2014 ||
      (Array.isArray(file.companions) && file.companions.some(a=>["forge.defender","rising.defender"].includes(a?.grant)))))
    return "Check spell preparation and class level.";
  function validList(key, max, valid) {
    return !(key in file) || (Array.isArray(file[key]) && file[key].length <= max && file[key].every(valid));
  }
  if (file.version!==2 && "soulFragments" in file) return "Soul Fragments needs a version 2 file.";
  if (file.version === 2) {
    if (!validList("pactSlots",9,n => integer(n,0,4)) ||
        ("attacksPerAction" in file && !integer(file.attacksPerAction,1,4))) return "Check Pact slots and attacks.";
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
    }) || ("passives" in file && !passives.size)) return "Check passive features and class levels.";
    if ("training" in file && (!reliable || !object(file.training) ||
        Object.entries(file.training).some(([k,v])=>!integer(v,2,3) || !modifierKeys.has(k) ||
          /-(save|check)$/.test(k) || !Object.hasOwn(file.modifiers??{},k))))
      return "Check trained skills and their final totals.";
    const hasPact=file.pactSlots?.some(n=>n>0);
    if ("magicalCunning" in file) {
      const rite=file.magicalCunning;
      if (!object(rite) || rite.grant!=="phb24.warlock" || !integer(rite.level,2,file.level) ||
          file.castingRules===2014 || ("class" in file && classRanks(file,"Warlock").get("Warlock")!==rite.level))
        return "Check Magical Cunning and Pact slots.";
    }
    if (file.magicalCunning || (hasPact && file.class)) {
      const level=file.magicalCunning?.level ?? classRanks(file,"Warlock").get("Warlock");
      if (!level) return "Match Pact slots to your Warlock level.";
      const rank=Math.min(5,Math.ceil(level/2));
      const cap=1+Number(level>=2)+Number(level>=11)+Number(level>=17);
      for(let i=1;i<=9;i++)
        if ((file.pactSlots?.[i-1]??0)!==(i===rank?cap:0)) return "Match Pact slots to your Warlock level.";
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
          return "Check spell preparation and class level.";
        spellGrant=true;
      }
      if ((s?.spellId>=3415617 && s.spellId<=3415683) || String(s?.grant).startsWith("wow24.")) {
        if (!wowSpell(file,s,grants)) return "Check Warcraft spell, class level and preparation.";
        spellGrant=true;
      }
      if (s?.grant && [2618840,2618967].includes(s.spellId)) spellGrant=true;
      if (s?.spellId===2619032 || [2056,2140,2619079,2619143].includes(s?.spellId) || s?.spellId===2618841 || s?.spellId===2619016) spellGrant=true;
      if (!ongoing.has(s?.spellId)) continue;
      const focus=s.spellId!==2618845 && s.spellId!==2619203;
      if (s.name!==ongoing.get(s.spellId) || s.level!==(focus?1:2) ||
          (s.concentration!=null && s.concentration!==focus) ||
          (s.name==="Heroism" && !integer(s.ability,1,6))) return "Check spell identity, concentration and casting ability.";
      spellGrant=true;
    }
    const fragments=file.soulFragments==="wow24.DemonHunter" && classRanks(file,"Ranger").get("Ranger")>=3;
    if (fragments) spellGrant=true;
    if ("soulFragments" in file && !fragments && (file.soulFragments!==true || !grants.hunter))
      return "Check the Demon Hunter grant and Ranger level (3 or higher).";
    if ("runicStrikes" in file && (file.runicStrikes!==true || !(grants.smite>=11)))
      return "Check Warcraft spell, class level and preparation.";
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
    })) return "Check companion grants, IDs and levels. Keep play state in the save.";
    if (!families.has("phb24") && Array.isArray(file.spells) && file.spells.some(s=>s?.spellId===2618877))
      return "Find Familiar needs a familiar companion.";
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
    return "Check the attacks. Use damage dice such as 1d8+3.";
  const touchHours=new Map([[2619004,["Longstrider",1]],[2172,["Mage Armor",8]],[2619006,["Mage Armor",8]]]);
  if (Array.isArray(file.spells) && file.spells.some(s=>!shadows(s) && touchHours.has(s?.spellId) &&
      (s.touchAction!==true || s.name!==touchHours.get(s.spellId)[0] || s.level!==1 || s.concentration===true || "ritualAs" in s ||
       s.timing?.kind!=="span" || s.timing.unit!=="hour" || s.timing.amount!==touchHours.get(s.spellId)[1] || s.timing.confirmed!==true)))
    return "Check touch spell.";
  if (Array.isArray(file.spells) && file.spells.some(s=>object(s) && "touchAction" in s &&
      (file.version!==2 || s.touchAction!==true || typeof s.prepared!=="boolean" || !integer(s.level,0,9) || (s.level===0 && !s.prepared) ||
       s.homebrew===true || ("ritualAs" in s && s.castUnit!=="action") ||
       ("spellId" in s && !touchHours.has(s.spellId)) ||
       ("grant" in s && !["phb14.bard","phb24.bard"].includes(s.grant)) ||
       ["counter","max","used","selfOnly"].some(k=>k in s))))
    return "Check touch spell.";
  if (Array.isArray(file.spells) && file.spells.some(s=>s?.timing!=null && !spellTime(s.timing)))
    return "Check the spell duration and confirm its timing.";
  if (!validList("slots", 9, n => integer(n, 0, 99)) ||
      !validList("spells", 24, s => object(s) && label(s.name, 60) && integer(s.level, 0, 9)))
    return "Check spell names, levels and slot counts.";
  if (file.version===2 && file.spells?.some(s => s.spellId===3107729 && (s.name!=="Homunculus Servant" ||
      s.level!==2 || typeof s.prepared!=="boolean" || s.concentration===true || (s.timing!=null && s.timing.kind!=="instant"))))
    return "Check Homunculus Servant and its preparation.";
  if (file.version===2 && file.spells?.some(s => [2056,2619079].includes(s.spellId) && (s.homebrew===true || s.name!=="Cure Wounds" || s.level!==1 || !integer(s.ability,1,6) || s.concentration===true || (s.timing!=null && s.timing.kind!=="instant"))))
    return "Check Cure Wounds and its casting ability.";
  if (!validList("resources", 10, r => object(r) && label(r.name, 60) && integer(r.id, 1, 65535) && integer(r.uses, 0, 9999) &&
      (!("kind" in r) || (file.version===2 && ["healersKit","phb24.acid","phb24.alchemistsFire",
          "phb24.holyWater","phb24.net","phb24.oil","phb24.caltrops","phb24.antitoxin",
          "potion.healing","potion.greater","potion.superior","potion.supreme","scroll","phb24.basicScroll"].includes(r.kind)))) ||
      (file.resources && new Set(file.resources.map(r => r.id)).size !== file.resources.length))
    return "Each resource needs a name, a unique ID and a use count.";
  if (utf8.encode(JSON.stringify(file)).length > 3500) return "Shorten the file to fit the dial’s 3,500-byte limit.";
  // USB wraps the file in a request object. Leave room in the firmware JSON reader's nesting budget.
  let level = [file];
  for (let depth = 1; level.length; ++depth) {
    if (depth > 9) return "Use fewer nested objects in the character file.";
    for (const row of level)
      for (const [key,value] of Object.entries(row))
        if (/(description$|^(snippet|timingText|brief|rulesText|text)$)/i.test(key) &&
            value != null && value !== "") return "Remove rule descriptions from the character file.";
    level = level.flatMap(Object.values).filter(v => v !== null && typeof v === "object");
  }
  return "";
}
