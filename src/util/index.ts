import {
  uniqueNamesGenerator,
  colors,
  names,
  type Config,
} from "unique-names-generator";

export function generateMoveName() {
  const config: Config = {
    dictionaries: [colors, names],
    separator: " ",
    style: "capital",
    length: 2,
  };

  const randomName = uniqueNamesGenerator(config);

  return randomName;
}

export function chooseRandomNumber(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
