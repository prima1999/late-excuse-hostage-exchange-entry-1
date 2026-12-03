import { mkdirSync, writeFileSync } from "node:fs";

const toddlerStandoff =
  "Sorry I'm late — my toddler hid my shoes, then herself, so I had to negotiate a hostage exchange to get both back.";
const catOnLaptop =
  "Sorry I'm late; my cat occupied my laptop and would not budge until I read her the terms and conditions.";
const smartLockRevolt =
  "Sorry I'm late — my smart lock updated overnight and now insists I do not live at my own address.";
const dogBuriedKeys =
  "Sorry I'm late; my dog buried my car keys in the garden, then sat there proud, like he had planted a tree.";
const liftFarewellTour =
  "Sorry I'm late — the lift stopped at all nine floors for nobody, like it was on a farewell tour.";
const coffeeMachineTherapy =
  "Sorry I'm late; my coffee machine needed an update, a password reset, and emotional support before it would brew.";
const satnavConfidence =
  "Sorry I'm late — my satnav led me into a car park, then announced, 'You have arrived,' with total confidence.";
const lyingRooster =
  "Sorry I'm late; I trusted the neighbour's rooster crowing at five, and he has apparently lied for weeks.";

const chosenExcuse = toddlerStandoff;
const unusedDrafts = [
  catOnLaptop,
  smartLockRevolt,
  dogBuriedKeys,
  liftFarewellTour,
  coffeeMachineTherapy,
  satnavConfidence,
  lyingRooster,
];
void unusedDrafts;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", chosenExcuse, "utf8");
