export const SAEC = {};

SAEC.xprofessions = {
   combat: {
      name: "Combat",
      description: "Combat-focused NPCs, such as soldiers, mercenaries, and pirates."
   }
}

SAEC.npcCrewQuality = {
   green: {
      base: 14, mod: 3, ranks: 1
   },
   trained: {
      base: 18, mod: 6, ranks: 2
   },
   military: {
      base: 20, mod: 9, ranks: 4
   },
   veteran: {
      base: 22, mod: 12, ranks: 6
   },
   crack: {
      base: 24, mod: 15, ranks: 8
   },
   elite: {
      base: 26, mod: 18, ranks: 10
   }
};

SAEC.npcCrewSkills = {
   captain: {
      "numberOfUses": 0,
      "skills": {
         "pro960": {
            "ranks": 0,
            "mod": 0
         },
         "dip": {
            "ranks": 0,
            "mod": 0
         },
         "int": {
            "ranks": 0,
            "mod": 0
         }
      },
      "abilities": {}
   },
   engineer: {
      "numberOfUses": 0,
      "skills": {
         "eng": {
            "ranks": 0,
            "mod": 0
         }
      },
      "abilities": {}
   },
   gunner: {
      "numberOfUses": 0,
      "skills": {
         "gun": {
            "ranks": 0,
            "mod": 0
         }
      },
      "abilities": {}
   },
   pilot: {
      "numberOfUses": 0,
      "skills": {
         "pil": {
            "ranks": 0,
            "mod": 0
         }
      },
      "abilities": {}
   },
   scienceOfficer: {
      "numberOfUses": 0,
      "skills": {
         "com": {
            "ranks": 0,
            "mod": 0
         }
      },
      "abilities": {}
   },
   chiefMate: {
      "numberOfUses": 0,
      "skills": {
         "eng": {
            "ranks": 0,
            "mod": 0
         }
      },
      "abilities": {}
   }
}



SAEC.classes = {
   combat: "Combat Spec",
   diplomat: "Diplomat",
   free: "Free Agent",
   tech: "Tech Op",
   mind: "Mindwalker"
}

SAEC.classAbilities = {
   combat: {
      str: "10+d4",
      dex: "8+d4",
      con: "8+d6",
      int: "4+d8",
      wil: "6+d6",
      per: "4+d8",

   },
   diplomat: {
      str: "4+d8",
      dex: "4+d8",
      con: "4+d8",
      int: "8+d6",
      wil: "8+d6",
      per: "10+d4",

   },
   free: {
      str: "6+d6",
      dex: "10+d4",
      con: "6+d6",
      int: "8+d6",
      wil: "6+d6",
      per: "6+d6",

   },
   tech: {
      str: "4+d6",
      dex: "8+d6",
      con: "4+d6",
      int: "10+d4",
      wil: "8+d6",
      per: "6+d6",

   },
   mind: {
      str: "4+d6",
      dex: "4+d8",
      con: "8+d6",
      int: "8+d6",
      wil: "10+d4",
      per: "6+d6",

   }



}

SAEC.defaultSpeciesAbilities = {
   "abilityRanges": {
      "str": {
         "min": 4,
         "max": 14,
         "formula": "2d6+2"
      },
      "dex": {
         "min": 4,
         "max": 14,
         "formula": "2d6+2"
      },
      "con": {
         "min": 4,
         "max": 14,
         "formula": "2d6+2"
      },
      "int": {
         "min": 4,
         "max": 14,
         "formula": "2d6+2"
      },
      "wil": {
         "min": 4,
         "max": 14,
         "formula": "2d6+2"
      },
      "per": {
         "min": 4,
         "max": 14,
         "formula": "2d6+2"
      }
   },
   "maxSkillPointsAdjustment": 0
},


   SAEC.professions = {
      melee: "Melee Combatant",
      advancedM: "Adv. Melee Combatant",
      scout: "Scout",
      officer: "Officer",
      grunt: "Grunt",
      heavy: "Heavy Weapons Specialist",
      sniper: "Sniper",
      grenadier: "Grenadier",
      demolitions: "Demolitions Expert",
      ranged: "Ranged Combatant",
      spell: "Spellcaster",
      pilot: "Pilot",
      navigator: "Navigator",
      medic: "Medic",
      engineer: "Engineer",
      gunner: "Gunner",
   }

SAEC.professionskills = {
   melee: {
      pro970: 100,
      //pro976: 90,
      per: 80,
      pro972: 80,
      sur: 80,
      pro977: 70,
      ste: 70,
      acr: 60,
      acr: 30,
      pro990: 70,
      pro991: 31,
      ath: 60,
      int: 60,
      med: 60,
      pro971: 60,
      pro973: 60,
      pro974: 40,
      pro975: 40,
      blu: 20,
      eng: 20,
      lsc: 20,
      phs: 20,
      com: 10,
      cul: 10,
      dis: 10,
      pil: 10,
      dip: 5,
      mys: 5,
      pro: 0,
      pro978: 0,
      sen: 0,
      sle: 0,
   },

   advancedM: {
      pro971: 100,
      per: 80,
      pro970: 80,
      sur: 80,
      ste: 70,
      acr: 30,
      pro990: 60,
      pro991: 31,
      ath: 60,
      int: 60,
      med: 60,
      pro972: 60,
      //pro976: 60,
      pro977: 60,
      pro973: 50,
      pro974: 40,
      pro975: 40,
      blu: 20,
      eng: 20,
      lsc: 20,
      phs: 20,
      com: 10,
      cul: 10,
      dis: 10,
      pil: 10,
      dip: 5,
      mys: 5,
      pro: 0,
      pro978: 0,
      sen: 0,
      sle: 0,
   },
   scout: {
      per: 50,
      ste: 50,
      pro972: 100,
      sur: 80,
      med: 80,
      //pro976: 80,
      pro973: 70,
      acr: 50,
      pro970: 40,
      acr: 60,
      pro990: 60,
      pro991: 31,
      ath: 40,
      int: 40,
      pro975: 40,
      dis: 40,
      sen: 40,
      pro974: 30,
      pro977: 20,
      blu: 20,
      eng: 20,
      lsc: 20,
      phs: 20,
      pro971: 10,
      com: 10,
      cul: 10,
      pil: 10,
      dip: 5,
      mys: 5,
      pro: 0,
      pro978: 0,
      sle: 0,
   },
   officer: {
      dip: 60,
      pro972: 80,
      per: 80,
      sur: 80,
      dis: 60,
      pro973: 60,
      //pro976: 60,
      med: 55,
      acr: 50,
      acr: 30,
      pro990: 30,
      pro991: 91,
      ath: 40,
      int: 40,
      sen: 40,
      ste: 30,
      blu: 20,
      eng: 20,
      lsc: 20,
      phs: 20,
      pro970: 20,
      pro974: 20,
      pro975: 20,
      com: 10,
      cul: 10,
      pil: 10,
      pro971: 10,
      pro977: 10,
      mys: 5,
      pro: 0,
      pro978: 0,
      sle: 0,
   },
   grunt: {
      pro973: 97,
      pro972: 80,
      //pro976: 78,
      acr: 30,
      pro990: 80,
      pro991: 31,
      ath: 70,
      int: 70,
      per: 70,
      med: 60,
      pro974: 60,
      sur: 60,
      acr: 50,
      pro970: 40,
      pro975: 40,
      sen: 40,
      ste: 30,
      blu: 20,
      eng: 20,
      lsc: 20,
      phs: 20,
      dip: 12,
      dis: 12,
      com: 10,
      cul: 10,
      pil: 10,
      pro971: 10,
      pro977: 10,
      mys: 5,
      pro: 0,
      pro978: 0,
      sle: 0,
   },
   heavy: {
      pro974: 97,
      //pro976: 78,
      pro972: 77,
      pro973: 76,
      acr: 30,
      pro990: 90,
      pro991: 31,
      ath: 70,
      int: 70,
      per: 70,
      med: 60,
      sur: 60,
      acr: 50,
      pro970: 40,
      pro975: 40,
      sen: 40,
      ste: 30,
      blu: 20,
      eng: 20,
      lsc: 20,
      phs: 20,
      dip: 12,
      dis: 12,
      com: 10,
      cul: 10,
      pil: 10,
      pro971: 10,
      pro977: 10,
      mys: 5,
      pro: 0,
      pro978: 0,
      sle: 0,
   },
   sniper: {
      pro975: 97,
      pro972: 77,
      pro973: 76,
      acr: 30,
      pro990: 30,
      pro991: 51,
      ath: 70,
      int: 70,
      per: 70,
      //pro976: 62,
      med: 60,
      sur: 60,
      acr: 50,
      pro974: 40,
      pro970: 40,
      sen: 40,
      ste: 30,
      blu: 20,
      eng: 20,
      lsc: 20,
      phs: 20,
      dip: 12,
      dis: 12,
      com: 10,
      cul: 10,
      pil: 10,
      pro971: 10,
      pro977: 10,
      mys: 5,
      pro: 0,
      pro978: 0,
      sle: 0,
   },
   grenadier: {
      pro974: 97,
      //pro976: 78,
      pro972: 77,
      pro973: 76,
      acr: 50,
      pro990: 30,
      pro991: 31,
      ath: 70,
      int: 70,
      per: 70,
      med: 60,
      sur: 60,
      acr: 50,
      pro970: 40,
      pro975: 40,
      sen: 40,
      ste: 30,
      blu: 20,
      eng: 20,
      lsc: 20,
      phs: 20,
      dip: 12,
      dis: 12,
      com: 10,
      cul: 10,
      pil: 10,
      pro971: 10,
      pro977: 10,
      mys: 5,
      pro: 0,
      pro978: 0,
      sle: 0,
   },
   demolitions: {
      eng: 98,
      pro972: 77,
      acr: 30,
      pro990: 30,
      pro991: 71,
      ath: 70,
      int: 70,
      per: 70,
      //pro976: 62,
      pro975: 60,
      pro973: 60,
      med: 60,
      sur: 60,
      acr: 50,
      pro970: 40,
      pro974: 40,
      sen: 40,
      ste: 30,
      blu: 20,
      lsc: 20,
      phs: 20,
      dip: 12,
      dis: 12,
      com: 10,
      cul: 10,
      pil: 10,
      pro971: 10,
      pro977: 10,
      mys: 5,
      pro: 0,
      pro978: 0,
      sle: 0,
   },
   ranged: {
      pro977: 97,
      acr: 30,
      pro990: 30,
      pro991: 31,
      ath: 70,
      per: 70,
      pro972: 67,
      //pro976: 62,
      pro975: 60,
      pro973: 60,
      med: 60,
      sur: 60,
      acr: 80,
      pro970: 40,
      pro974: 40,
      sen: 40,
      pro971: 40,
      int: 30,
      ste: 30,
      eng: 20,
      blu: 20,
      lsc: 20,
      phs: 20,
      dip: 12,
      dis: 12,
      com: 10,
      cul: 10,
      pil: 10,
      mys: 5,
      pro: 0,
      pro978: 0,
      sle: 0,
   },
   spell: {
      mys: 78,
      pro972: 76,
      med: 75,
      phs: 75,
      com: 75,
      per: 70,
      eng: 67,
      ste: 60,
      sen: 56,
      acr: 46,
      pro973: 40,
      pro970: 40,
      acr: 30,
      pro990: 30,
      pro991: 91,
      ath: 34,
      sur: 32,
      pro977: 24,
      //pro976: 24,
      blu: 20,
      lsc: 20,
      int: 15,
      pro975: 13,
      pro971: 13,
      pro974: 12,
      dip: 12,
      dis: 12,
      cul: 10,
      pil: 10,
      pro: 0,
      pro978: 0,
      sle: 0,
   },
   pilot: {
      pil: 87,
      per: 86,
      pro972: 76,
      com: 75,
      eng: 67,
      phs: 64,
      ste: 60,
      sen: 56,
      acr: 76,
      pro973: 40,
      pro970: 40,
      mys: 34,
      acr: 30,
      pro990: 30,
      pro991: 31,
      ath: 34,
      sur: 32,
      pro977: 24,
      //pro976: 24,
      blu: 20,
      lsc: 20,
      med: 15,
      int: 15,
      pro975: 13,
      pro971: 13,
      pro974: 12,
      dip: 12,
      dis: 12,
      cul: 10,
      pro: 0,
      pro978: 0,
      sle: 0,
   },
   navigator: {
      eng: 87,
      per: 86,
      pro972: 76,
      com: 75,
      pil: 68,
      phs: 64,
      ste: 60,
      sen: 56,
      acr: 46,
      pro973: 40,
      pro970: 40,
      mys: 34,
      acr: 30,
      pro990: 30,
      pro991: 31,
      ath: 34,
      sur: 32,
      pro977: 24,
      //pro976: 24,
      blu: 20,
      lsc: 20,
      med: 15,
      int: 15,
      pro975: 13,
      pro971: 13,
      pro974: 12,
      dip: 12,
      dis: 12,
      cul: 10,
      pro: 0,
      pro978: 0,
      sle: 0,
   },
   medic: {
      med: 87,
      lsc: 86,
      per: 79,
      pro972: 76,
      eng: 72,
      phs: 64,
      com: 63,
      ste: 60,
      sen: 56,
      pil: 54,
      acr: 46,
      pro973: 40,
      pro970: 40,
      mys: 34,
      acr: 30,
      pro990: 30,
      pro991: 61,
      ath: 34,
      sur: 32,
      pro977: 24,
      //pro976: 24,
      blu: 20,
      int: 15,
      pro975: 13,
      pro971: 13,
      pro974: 12,
      dip: 12,
      dis: 12,
      cul: 10,
      pro: 0,
      pro978: 0,
      sle: 0,
   },
   engineer: {
      eng: 88,
      com: 86,
      pro972: 76,
      med: 72,
      pil: 68,
      phs: 64,
      per: 62,
      lsc: 61,
      ste: 60,
      sen: 56,
      acr: 46,
      pro973: 40,
      pro970: 40,
      mys: 34,
      acr: 30,
      pro990: 30,
      pro991: 31,
      ath: 34,
      sur: 32,
      pro977: 24,
      //pro976: 24,
      blu: 20,
      int: 15,
      pro975: 13,
      pro971: 13,
      pro974: 12,
      dip: 12,
      dis: 12,
      cul: 10,
      pro: 0,
      pro978: 0,
      sle: 0,
   },
   pil: {
      eng: 88,
      com: 86,
      pro972: 76,
      med: 72,
      phs: 93,
      per: 62,
      lsc: 61,
      ste: 60,
      sen: 56,
      acr: 46,
      pro973: 40,
      pro970: 40,
      mys: 34,
      acr: 30,
      pro990: 30,
      pro991: 31,
      ath: 34,
      sur: 32,
      pro977: 24,
      //pro976: 24,
      blu: 20,
      int: 15,
      pro975: 13,
      pro971: 13,
      pro974: 12,
      dip: 12,
      dis: 12,
      cul: 10,
      pro: 0,
      pro978: 0,
      sle: 0,
      sle: 0,
   }
















}


SAEC.supportingCast = {
   npcType: {
      "administrator": "Administrator",
      "bartender": "Bartender",
      "brawler": "Brawler",
      "corporate": "Corporate Executive",
      "doctor": "Doctor",
      "laborer": "Laborer",
      "military-off": "Military Officer",
      "law-enforcer": "Law Enforcer",
      "reporter": "Reporter",
      "scientist": "Scientist",
      "soldier": "Soldier",
      "spacehand": "Spacehand",
      "spy": "Spy",
      "trader": "Trader"
   },

   abilityBasis: {
      "administrator": { "str": 2, "dex": 5, "con": 2, "int": 6, "wil": 14, "per": 15 },
      "bartender": { "str": 6, "dex": 2, "con": 5, "int": 2, "wil": 14, "per": 15 },
      "brawler": { "str": 15, "dex": 6, "con": 14, "int": 2, "wil": 6, "per": 5 },
      "corporate": { "str": 2, "dex": 6, "con": 5, "int": 14, "wil": 15, "per": 2 },
      "doctor": { "str": 2, "dex": 14, "con": 2, "int": 15, "wil": 6, "per": 5 },
      "laborer": { "str": 14, "dex": 5, "con": 15, "int": 2, "wil": 6, "per": 2 },
      "military-off": { "str": 6, "dex": 4, "con": 5, "int": 6, "wil": 13, "per": 7 },
      "law-enforcer": { "str": 6, "dex": 14, "con": 6, "int": 6, "wil": 3, "per": 5 },
      "reporter": { "str": 1, "dex": 5, "con": 2, "int": 8, "wil": 15, "per": 8 },
      "scientist": { "str": 2, "dex": 9, "con": 2, "int": 15, "wil": 10, "per": 6 },
      "soldier": { "str": 6, "dex": 14, "con": 14, "int": 2, "wil": 6, "per": 2 },
      "spacehand": { "str": 14, "dex": 6, "con": 8, "int": 5, "wil": 6, "per": 2 },
      "spy": { "str": 2, "dex": 6, "con": 2, "int": 12, "wil": 14, "per": 10 },
      "trader": { "str": 2, "dex": 5, "con": 2, "int": 6, "wil": 14, "per": 15 }
   },
   npcQuality: {
      marginal: "Marginal",
      ordinary: "Ordinary",
      good: "Good",
      amazing: "Amazing"
   },
   abilityArray: [
      [9, 9, 9, 9],
      [8, 9, 10, 10],
      [8, 9, 10, 11],
      [8, 9, 10, 12],
      [9, 10, 10, 11],
      [9, 10, 11, 11],
      [9, 10, 11, 12],
      [8, 10, 12, 13],
      [9, 10, 11, 13],
      [9, 10, 12, 12],
      [10, 10, 11, 12],
      [10, 11, 11, 12],
      [9, 11, 12, 13],
      [10, 11, 11, 13],
      [10, 11, 12, 13],
      [10, 11, 12, 14],
      [10, 10, 11, 12]
   ],
   skills: {
      "administrator": {
         "marginal": {
            "cul": 1,
            "dip": 1
         },
         "ordinary": {
            "cul": 1,
            "blu": 1,
            "dip": 2
         },
         "good": {
            "cul": 1,
            "law": 1,
            "dip": 3,
            "blu": 1
         },
         "amazing": {
            "cul": 1,
            "law": 1,
            "pro": 4,
            "com": 1,
            "dip": 4,
            "blu": 1
         }
      },
      "bartender": {
         "marginal": {
            "blu": 1,
            "dip": 1,
            "pil": 1,
            "pro970": 1
         },
         "ordinary": {
            "blu": 1,
            "dip": 1,
            "pil": 1,
            "pro970": 1
         },
         "good": {
            "blu": 2,
            "cul": 1,
            "dip": 3,
            "int": 1,
            "pil": 1,
            "pro970": 2
         },
         "amazing": {
            "blu": 3,
            "cul": 1,
            "dip": 6,
            "int": 2,
            "med": 1,
            "pil": 1,
            "pro970": 2
         }
      },
      "brawler": {
         "marginal": {
            "ath": 1,
            "blu": 1,
            "dip": 1,
            "pil": 1,
            "pro970": 1,
            "pro972": 1
         },
         "ordinary": {
            "ath": 1,
            "blu": 1,
            "dip": 1,
            "int": 1,
            "pil": 1,
            "pro970": 2,
            "pro972": 2
         },
         "good": {
            "ath": 1,
            "blu": 1,
            "dip": 1,
            "int": 1,
            "med": 1,
            "pil": 1,
            "pro970": 4,
            "pro972": 2
         },
         "amazing": {
            "ath": 1,
            "blu": 1,
            "dip": 2,
            "int": 1,
            "med": 1,
            "pil": 1,
            "pro970": 4,
            "pro971": 2,
            "pro972": 4,
            "ste": 1,
            "tacti": 1
         }
      },
      "corporate": {
         "marginal": {
            "blu": 1,
            "com": 1,
            "dip": 1
         },
         "ordinary": {
            "blu": 1,
            "com": 1,
            "dip": 2,
            "int": 1,
            "pro972": 1
         },
         "good": {
            "blu": 2,
            "com": 1,
            "dip": 4,
            "int": 1,
            "pil": 1,
            "pro972": 1
         },
         "amazing": {
            "blu": 4,
            "com": 1,
            "dip": 4,
            "int": 3,
            "pil": 1,
            "pro972": 1
         }
      },
      "doctor": {
         "marginal": {
            "com": 1,
            "lsc": 1,
            "med": 1,
            "phs": 1
         },
         "ordinary": {
            "com": 1,
            "dip": 1,
            "lsc": 1,
            "med": 2,
            "phs": 1,
            "pil": 1
         },
         "good": {
            "burea": 1,
            "com": 1,
            "dip": 1,
            "eng": 1,
            "lsc": 1,
            "med": 4,
            "phs": 1,
            "pil": 1
         },
         "amazing": {
            "burea": 1,
            "com": 1,
            "dip": 1,
            "eng": 1,
            "lsc": 1,
            "med": 8,
            "phs": 1,
            "pil": 1
         }
      },
      "laborer": {
         "marginal": {
            "ath": 1,
            "blu": 1,
            "pro970": 1
         },
         "ordinary": {
            "ath": 1,
            "blu": 1,
            "pil": 1,
            "pro970": 1
         },
         "good": {
            "ath": 1,
            "blu": 1,
            "dip": 1,
            "eng": 1,
            "pil": 1,
            "pro970": 3
         },
         "amazing": {
            "ath": 1,
            "blu": 1,
            "dip": 4,
            "eng": 1,
            "med": 1,
            "pil": 1,
            "pro970": 3
         }
      },
      "military": {
         "marginal": {
            "dip": 1,
            "eng": 1,
            "pil": 1,
            "pro972": 1,
            "tacti": 1
         },
         "ordinary": {
            "com": 1,
            "dip": 1,
            "eng": 1,
            "int": 1,
            "med": 1,
            "pil": 1,
            "pro972": 1,
            "pro973": 1,
            "tacti": 1
         },
         "good": {
            "com": 1,
            "dip": 2,
            "eng": 1,
            "infan": 1,
            "int": 1,
            "med": 1,
            "pil": 1,
            "pro971": 1,
            "pro972": 2,
            "pro973": 2,
            "tacti": 1
         },
         "amazing": {
            "com": 1,
            "dip": 6,
            "eng": 1,
            "infan": 1,
            "int": 1,
            "med": 1,
            "pil": 1,
            "pro971": 1,
            "pro972": 2,
            "pro973": 2,
            "tacti": 1
         }
      },
      "law-enforcer": {
         "marginal": {
            "pil": 1,
            "pro970": 1,
            "pro972": 1
         },
         "ordinary": {
            "blu": 1,
            "dip": 1,
            "int": 1,
            "med": 1,
            "pil": 1,
            "pro970": 1,
            "pro972": 1
         },
         "good": {
            "blu": 1,
            "dip": 1,
            "int": 2,
            "med": 1,
            "per": 1,
            "pil": 1,
            "pro970": 2,
            "pro971": 1,
            "pro972": 3,
            "pro973": 1,
            "sur": 1
         },
         "amazing": {
            "blu": 1,
            "dip": 1,
            "eng": 3,
            "int": 2,
            "med": 1,
            "per": 1,
            "pil": 1,
            "pro970": 2,
            "pro971": 1,
            "pro972": 6,
            "pro973": 1,
            "sur": 1
         }
      },
      "reporter": {
         "marginal": {
            "blu": 1,
            "dip": 1
         },
         "ordinary": {
            "blu": 1,
            "dip": 1,
            "per": 1,
            "pil": 1,
            "ste": 1,
            "sur": 1
         },
         "good": {
            "blu": 1,
            "dip": 1,
            "eng": 1,
            "per": 1,
            "pil": 1,
            "ste": 1,
            "sur": 1
         },
         "amazing": {
            "blu": 1,
            "com": 1,
            "dip": 4,
            "eng": 1,
            "per": 3,
            "pil": 1,
            "pro972": 1,
            "ste": 3,
            "sur": 3
         }
      },
      "scientist": {
         "marginal": {
            "com": 1,
            "eng": 1,
            "knowl": 1,
            "lsc": 1,
            "phs": 1
         },
         "ordinary": {
            "com": 2,
            "dip": 1,
            "eng": 2,
            "knowl": 1,
            "lsc": 1,
            "med": 2,
            "phs": 2,
            "pil": 1
         },
         "good": {
            "com": 3,
            "dip": 1,
            "eng": 3,
            "knowl": 1,
            "lsc": 1,
            "med": 3,
            "phs": 3,
            "pil": 1,
            "pro972": 1
         },
         "amazing": {
            "com": 5,
            "dip": 1,
            "eng": 5,
            "knowl": 1,
            "lsc": 1,
            "med": 5,
            "phs": 5,
            "pil": 1,
            "pro972": 1
         }
      },
      "soldier": {
         "marginal": {
            "ath": 1,
            "pil": 1,
            "pro970": 1,
            "pro972": 1
         },
         "ordinary": {
            "ath": 1,
            "dip": 1,
            "med": 1,
            "pil": 1,
            "pro970": 1,
            "pro972": 1,
            "pro973": 2,
            "pro974": 1
         },
         "good": {
            "ath": 1,
            "dip": 1,
            "med": 1,
            "pil": 1,
            "pro970": 1,
            "pro972": 2,
            "pro973": 3,
            "pro974": 1,
            "sur": 1
         },
         "amazing": {
            "ath": 1,
            "dip": 3,
            "med": 1,
            "pil": 1,
            "pro970": 1,
            "pro971": 3,
            "pro972": 3,
            "pro973": 5,
            "pro974": 1,
            "sur": 1
         }
      },
      "spacehand": {
         "marginal": {
            "eng": 1,
            "pro970": 1
         },
         "ordinary": {
            "ath": 1,
            "com": 1,
            "dip": 1,
            "eng": 1,
            "pil": 1,
            "pro970": 1,
            "pro972": 1
         },
         "good": {
            "ath": 1,
            "blu": 1,
            "com": 2,
            "dip": 3,
            "eng": 2,
            "pil": 2,
            "pro970": 3,
            "pro972": 1
         },
         "amazing": {
            "ath": 1,
            "blu": 1,
            "com": 4,
            "dip": 1,
            "eng": 4,
            "int": 1,
            "med": 1,
            "pil": 4,
            "pro970": 3,
            "pro972": 1
         }
      },
      "spy": {
         "marginal": {
            "blu": 1,
            "dip": 1,
            "eng": 1,
            "pro972": 1,
            "ste": 1
         },
         "ordinary": {
            "blu": 1,
            "defenma": 1,
            "dip": 1,
            "dodge": 1,
            "eng": 1,
            "manip": 1,
            "pil": 1,
            "pro972": 1,
            "ste": 1
         },
         "good": {
            "blu": 1,
            "dared": 1,
            "defenma": 1,
            "dip": 1,
            "dodge": 1,
            "eng": 1,
            "manip": 1,
            "pil": 1,
            "pro972": 2,
            "ste": 1
         },
         "amazing": {
            "blu": 1,
            "dared": 1,
            "defenma": 1,
            "dip": 3,
            "dodge": 1,
            "eng": 1,
            "manip": 1,
            "per": 2,
            "pil": 1,
            "pro972": 3,
            "pro973": 1,
            "ste": 3
         }
      },
      "trader": {
         "marginal": {
            "com": 1,
            "cul": 1,
            "dip": 1,
            "pil": 1
         },
         "ordinary": {
            "blu": 1,
            "com": 1,
            "cul": 1,
            "dip": 3,
            "eng": 1,
            "int": 1,
            "pil": 1,
            "sle": 1
         },
         "good": {
            "blu": 2,
            "com": 1,
            "cul": 1,
            "dip": 3,
            "eng": 1,
            "int": 1,
            "law": 1,
            "pil": 1,
            "sle": 1
         },
         "amazing": {
            "blu": 4,
            "com": 1,
            "cul": 1,
            "dip": 6,
            "eng": 1,
            "int": 1,
            "law": 1,
            "pil": 1,
            "sle": 1
         }
      }
   }
}