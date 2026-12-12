import { SAEC } from "./alt-npcdata.js"
import { convertAbility } from "./conversions.js"

export async function setRacialAbilities(actor, templateData) {
  console.log("Set Racial Abilities:", actor, templateData);
  // get species data
  const speciesItem = actor.items.find(i => i.type === "race");
  if (!speciesItem) {
    console.warn("No species item found on actor; skipping racial ability rolls.");
    return {};
  }
  //  console.log("Species Item Found:", speciesItem.flags);
  const abilityRanges = speciesItem.getFlag("sf-alternity", "species.abilityRanges");
  if (!abilityRanges || typeof abilityRanges !== "object") {
    console.warn("No ability ranges found on species item; skipping racial ability rolls.");
    return {};
  }



  // console.log("Ability Ranges:", abilityRanges);
  // if (abilityRanges) {
  //   await actor.setFlag("sf-alternity", "species.abilityRanges", templateData.abilityRanges);
  // }
  const abilityModifier = {};
  const actorAbilityScores = foundry.utils.duplicate(actor.system.abilities);
  // console.log("Actor Ability Scores Before Update:", actorAbilityScores);
  const conversionFormula = game.settings.get("sf-alternity", "abilityConversion");


  for (const [ability, range] of Object.entries(abilityRanges)) {
    if (!range?.formula) continue;

    // Foundry v14: evaluate is async and returns Promise<Roll>.
    const min = Number(range.min);
    const max = Number(range.max);
    let abilityRoll = null;

    for (let attempt = 1; attempt <= 10; attempt++) {
      const roll = await Roll.create(String(range.formula)).evaluate({ allowInteractive: false });
      abilityRoll = roll;
      if (!Number.isFinite(min) || !Number.isFinite(max)) break;
      if (roll.total > min && roll.total < max) break;
    }
    if (!abilityRoll) continue;

    const conversionRoll = await Roll.create(String(conversionFormula), {
      abilityValue: abilityRoll.total
    }).evaluate({ allowInteractive: false });

    const newAbilityBase = Number(abilityRoll.total + conversionRoll.total);
    //   console.log("Conversion Roll", conversionRoll, newAbilityBase);

    actorAbilityScores[convertAbility(ability)].base = newAbilityBase;

    //   console.log(`Rolling for ${ability}: ${abilityRoll.total}`, abilityRoll, range, ability);
    //   console.log(actorAbilityScores[convertAbility(ability)]);
    abilityModifier[ability] = {};
    abilityModifier[ability].roll = abilityRoll.total;
    abilityModifier[ability].sfrpg = newAbilityBase;
    abilityModifier[ability].modifier = Math.floor((abilityModifier[ability].sfrpg - 10) / 2);

    actorAbilityScores[convertAbility(ability)].value = abilityModifier[ability].sfrpg;
    actorAbilityScores[convertAbility(ability)].base = abilityModifier[ability].modifier;
    actorAbilityScores[convertAbility(ability)].mod = abilityModifier[ability].modifier;
  }

  // console.log("Ability Modifiers:", abilityModifier, actorAbilityScores);
  await actor.update({ "system.abilities": actorAbilityScores,
    "system.details.type": speciesItem?.name || "Unknown Species",

   });

  // console.log("Actor Ability Scores After Update:", actor.system.abilities);
  return actorAbilityScores;
}

/**
 * 
 * @param {*} actor 
 * @param {*} templateData 
 * @returns 
 */

export async function setProfessionAbilities(actor, templateData) {

  const conversionFormula = game.settings.get("sf-alternity", "abilityConversion");
  let abilityRanges = null;
  // get species data
  const speciesItem = actor.items.find(i => i.type === "race");
  if (!speciesItem) {
    console.warn("No species item found on actor; using default species abilities.");
    abilityRanges = SAEC.defaultSpeciesAbilities.abilityRanges;
  } else {
    //console.log("Species Item Found:", speciesItem.flags);
    abilityRanges = speciesItem.getFlag("sf-alternity", "species.abilityRanges");
    if (!abilityRanges || typeof abilityRanges !== "object") {
      console.warn("No ability ranges found on species item; using default species abilities.");
      abilityRanges = SAEC.defaultSpeciesAbilities.abilityRanges;
    }
  }




  // Implement the logic for setting profession abilities here
  const actorAbilityScores = foundry.utils.duplicate(actor.system.abilities);
  const className = templateData.classSelect;
  const classAbilityModifiers = SAEC.classAbilities[className];
  // console.log("Ability Modifiers:", actorAbilityScores, templateData, classAbilityModifiers);


  for (const [ability, value] of Object.entries(actorAbilityScores)) {
  //  console.log("ability, value", ability, value);
  //  console.log(convertAbility(ability), ability);
  //  console.log(classAbilityModifiers[convertAbility(ability)]);

    // Foundry v14: evaluate is async and returns Promise<Roll>.
    const min = Number(abilityRanges[convertAbility(ability)].min);
    const max = Number(abilityRanges[convertAbility(ability)].max);
    let abilityRoll = null;

    for (let attempt = 1; attempt <= 10; attempt++) {
      const roll = await Roll.create(classAbilityModifiers[convertAbility(ability)]).evaluate({ allowInteractive: false });
      abilityRoll = roll;
      if (!Number.isFinite(min) || !Number.isFinite(max)) break;
      if (roll.total > min && roll.total < max) break;
    }
    if (!abilityRoll) continue;


    const conversionRoll = await Roll.create(String(conversionFormula), {
      abilityValue: abilityRoll.total
    }).evaluate({ allowInteractive: false });

    const newAbilityBase = Number(abilityRoll.total + conversionRoll.total);
    const newbilityModifier = Math.floor((newAbilityBase - 10) / 2);
   // console.log("coreRoll", abilityRoll, conversionRoll, newAbilityBase);

    value.value = newAbilityBase
    value.base = newbilityModifier
    value.mod = newbilityModifier



  }

  await actor.update({ "system.abilities": actorAbilityScores,
    "system.details.type": SAEC.classes[className] || "Unknown"
   },

  );

  // console.log("Actor Ability Scores After Update:", actor.system.abilities);
  return actorAbilityScores;
}

export async function setNPCCrewSkills(actor) {
  console.log("Setting NPC Crew Skills:", actor);

  const crewQualities = SAEC.npcCrewQuality ?? {};
  const defaultQualityKey = crewQualities[actor.system.crew?.crewQuality] ? actor.system.crew.crewQuality : "military";

  const options = Object.entries(crewQualities).map(([key, value]) => {
    const selected = key === defaultQualityKey ? " selected" : "";
    const label = `${key.charAt(0).toUpperCase()}${key.slice(1)} (+${value.mod}, ${value.ranks} ranks)`;
    return `<option value="${key}"${selected}>${label}</option>`;
  }).join("");

  const content = `
    <form>
      <div class="form-group">
        <label for="saec-crew-quality">Crew Quality</label>
        <select id="saec-crew-quality" name="crewQuality">${options}</select>
      </div>
    </form>
  `;

  const selectedQualityKey = await Dialog.prompt({
    title: "Set NPC Crew Quality",
    content,
    label: "Apply",
    callback: (html) => html[0].querySelector('[name="crewQuality"]')?.value ?? defaultQualityKey
  });

  if (!selectedQualityKey) return;

  const selectedQuality = crewQualities[selectedQualityKey] ?? crewQualities[defaultQualityKey];
  if (!selectedQuality) {
    ui.notifications.error("No NPC crew quality data is configured.");
    return;
  }

  const newnpcData = foundry.utils.duplicate(SAEC.npcCrewSkills);

  for (const crewRole of Object.values(newnpcData)) {
    crewRole.numberOfUses = 1;

    for (const skill of Object.values(crewRole.skills ?? {})) {
      skill.ranks = selectedQuality.ranks;
      skill.mod = selectedQuality.mod;
    }
  }

  await actor.update({
    //"system.crew.crewQuality": selectedQualityKey,
    "system.crew.npcData": newnpcData
  });

  ui.notifications.info(`NPC crew quality set to ${selectedQualityKey}.`, { permanent: true, localize: true });
}





/**
 * 
 * @param {*} actor 
 * @param {*} templateData 
 * @returns 
 * 
 * 
 */




export async function setNPCSkills(actor, templateData) {

  const SkillRankCostsBySkill = CONFIG.SFRPG.alternity.settings.defaultSkillRankCostsBySkill
  console.log("Skills:", actor, templateData);
  console.log("Skills:", templateData.professionSelect);
  const skills = foundry.utils.duplicate(actor.system.skills);
  const skillData = SAEC.professionskills[templateData.professionSelect]
  // initialise skills to 0 and disabled 
  let skillpointsUsed = 0;
  // const skillPointsMax = actor.flags["sf-alternity"]?.skillPoints.available || 0;
  const skillPointSettings = getSkillPointSettings();
  const skillPointsBase = skillPointSettings.startingSkillPointsBase
  const skillPointsInt = (actor.system.abilities.int.value * skillPointSettings.intelligenceMultiplier)
  const skillPointsLevel = (actor.system.details.level.value - 1) * 5 + triangularNumber(actor.system.details.level.value - 1)
  const skillPointsMax = skillPointsBase + skillPointsInt + skillPointsLevel
  console.log("Setting NPC Skills:", skillPointsBase, skillPointsInt, skillPointsLevel, skillPointsMax, skillPointSettings);
  console.log("skillData:", skillData);
  const skillRanksMax = game.settings.get("sf-alternity", "skillRankLimitOffset") + (actor.system.details.level.value || actor.system.details.cr || 1);
  for (const [skillkey, skill] of Object.entries(skillData)) {
    console.log("Initializing skill:", skillkey, skill, skills[skillkey]);
    skills[skillkey].ranks = 0
    skills[skillkey].enabled = false
    // console.log("Setting NPC Skills:", skillkey, skill);
  }

const basicskill = ["acr", "per", "pro970", "pro990", "pro991"]

for (const skillkey of basicskill) {
  skills[skillkey].ranks = actor.system.abilities[skills[skillkey].ability].mod
  skills[skillkey].enabled = true
  // console.log("Setting NPC Skills:", skillkey, skill);
}



  // test a skill roll for each skill and enable it if the roll is less than the skill chance
  for (let A = 0; A < 100; A++) {
    for (const [skillkey, skill] of Object.entries(skillData)) {
      const skillCost = SkillRankCostsBySkill[skillkey];
      const weapskill = skillkey.startsWith("pro9xx") ? true : false;

      const skillChance = skill
      const myroll = Math.random() * 200
      //     console.log("Setting NPC Skills:", skillkey, myroll, skillChance, skillCost);
      if ((myroll < skillChance) && (skills[skillkey].ranks - (weapskill ? 0 : actor.system.abilities[skills[skillkey].ability].mod)) < skillRanksMax) {
        if (skills[skillkey].ranks === 0) {
          skillpointsUsed += skillCost.basecost
          skills[skillkey].enabled = true
          skills[skillkey].ranks = weapskill ? 0 : actor.system.abilities[skills[skillkey].ability].mod
        }
        skillpointsUsed += skillCost.rankcost + skills[skillkey].ranks - (weapskill ? 0 : actor.system.abilities[skills[skillkey].ability].mod);

        skills[skillkey].ranks += 1
        break
      }



      // console.log("Setting NPC Skills:", skillkey, skillRankCost);


    };
    if ((skillpointsUsed + 0) > skillPointsMax) {
      //console.log("-----POINT BREAK-----Setting NPC Skills:")

      break
    }
  }
  console.log("Setting NPC Skills:", skills, skillpointsUsed, skillPointsMax, skillRanksMax);

  return skills
}



function getSkillPointSettings() {
  const MODULE_ID = "sf-alternity";
  const SETTING_KEYS = {
    startingSkillPointsBase: "startingSkillPointsBase",
    intelligenceMultiplier: "intelligenceMultiplier",
    levelSkillPointBase: "levelSkillPointBase",
    levelSkillPointIncrement: "levelSkillPointIncrement",
    specialtySkillRule2C: "specialtySkillRule2C"
  };

  return {
    startingSkillPointsBase: Number(game.settings.get(MODULE_ID, SETTING_KEYS.startingSkillPointsBase) ?? 20) || 20,
    intelligenceMultiplier: Number(game.settings.get(MODULE_ID, SETTING_KEYS.intelligenceMultiplier) ?? 2.5) || 2.5,
    levelSkillPointBase: Number(game.settings.get(MODULE_ID, SETTING_KEYS.levelSkillPointBase) ?? 4) || 4,
    levelSkillPointIncrement: Number(game.settings.get(MODULE_ID, SETTING_KEYS.levelSkillPointIncrement) ?? 1) || 1,
    specialtySkillRule2C: game.settings.get(MODULE_ID, SETTING_KEYS.specialtySkillRule2C) === true
  };
}

function triangularNumber(value) {
  return (value * (value + 1)) / 2;
}