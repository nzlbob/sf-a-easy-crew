

export function convertAbility(ability,alt2sf = true) {
if (!alt2sf) {
  switch (ability) {
    case "cha":
      return "per";
    case "wis":
      return "wil";
    default:
      return ability;
  }
} else {    

  switch (ability) {
    case "per":
      return "cha";
    case "wil":
      return "wis";
    default:
      return ability;
  }
}
}