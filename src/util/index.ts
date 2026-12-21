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

const API_URL = 'https://rock-paper-scissors-api-kx9v.onrender.com';

export async function postData<T>(data: T, endpoint = "/api/game/start") {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const body = await res.json().catch(() => null);

    if (!res.ok) {
      throw new Error(body?.error ?? `HTTP ${res.status}`);
    }

    return body;
  }
