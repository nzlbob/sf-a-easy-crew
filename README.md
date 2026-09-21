# SF-Alternity Easy NPC Crew

![Foundry v14](https://img.shields.io/badge/Foundry_VTT-v14-green)
![Starfinder](https://img.shields.io/badge/System-SFRPG-blue)

SF-Alternity Easy NPC Crew adds practical GM tools for running NPC starships, creating NPCs, and preparing starship chases in the Starfinder system for Foundry VTT.

## Features

### NPC Starship Crews

- Generate NPC crew skill modifiers from the starship's tier.
- Apply optional Envoy Captain and Operative Pilot bonuses.
- Add a Tactics label to the NPC crew skill list.

Open a starship actor that has **Use NPC Crew** enabled, then select **Set NPC Skills** from its crew controls.

### Starship Controls

- **Repair Ship** restores hull points, shields, and ship systems while the ship is outside combat.
- Shield arc **+** and **-** controls divert shield power directly from the starship sheet.
- Starship weapon names display their range when one is available.

### NPC Creation Tools

NPC and NPC2 actor sheets gain three actions beneath the skill list:

- **Create NPC** applies abilities, hit points, skills, defenses, and other statistics using the selected character type.
- **Update Attributes** recalculates hit points, armor classes, and initiative from the actor's abilities and equipped armor.
- **Copy NPC Image** applies the actor image to its prototype token and matching tokens in the current scene.

### Starship Chase Generator

Scene Configuration gains a **Starship Chase** tab where a GM can:

- Set the party's APL and the number of chase rounds.
- Select environmental effects that adjust checks or outcomes.
- Generate randomized obstacles and chase actions without consecutive action duplicates.
- Roll average or hard checks from the generated journal, including a situational modifier.
- Post a final outcome summary to chat based on the chase length and total successes.

Generated chases are saved as journals in the **SEC Chases** folder. The module also creates editable source journals in the **SEC Chase** folder:

- **SEC Chase: Obstacles**
- **SEC Chase: Environmental Effects**

Use **Manage Lists** in the Starship Chase tab to add, remove, and save entries. The source journals are created automatically for a GM when the world is ready.

## Requirements

- Foundry Virtual Tabletop v14
- Starfinder (SFRPG) system
- [SF-Alternity](https://github.com/nzlbob/sf-alternity) module v0.14.0 or later

## Installation

Install the module with this manifest URL:

```text
https://raw.githubusercontent.com/nzlbob/sf-a-easy-crew/refs/heads/main/module.json
```

Enable **SF-Alternity Easy NPC Crew** and its required modules in your world.

## Configuration

The following world settings are available under **Configure Settings > Module Settings**:

- **Envoy Captains** adds +1 to Bluff, Diplomacy, and Intimidate checks made by an NPC Captain.
- **Operative Pilots** adds +2 to Piloting checks made by an NPC Pilot.

## Usage

1. Open a starship actor and enable **Use NPC Crew** to generate tier-appropriate crew skills.
2. Use the controls on starship and NPC actor sheets for common preparation and maintenance tasks.
3. Open a scene's configuration and select **Starship Chase** to prepare a chase journal.

## Notes

- Chase generation is GM-only because it creates and updates world journals.
- Chase resolution remains GM-driven; generated actions, checks, and outcome summaries are aids rather than automated combat.
- NPC and ship tools update actor data. Back up your world before using them in an established campaign.

## License

See the repository for licensing information.
