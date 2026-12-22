import {
  uniqueNamesGenerator,
  colors,
  names,
  type Config,
} from "unique-names-generator";
import type { RevealData } from "../context/GameContext";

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

const API_URL = "https://rock-paper-scissors-api-kx9v.onrender.com";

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

export async function verifyFairness(originalCommitment: string, revealData: RevealData) {
  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(revealData.secretKey),
    {
      name: "HMAC",
      hash: "SHA-256",
    },
    false,
    ["sign"],
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(JSON.stringify(revealData.payload)),
  );

  const calculatedHash = Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

  const isValid =
    calculatedHash === originalCommitment &&
    revealData.commitment === originalCommitment;

  return {
    isValid,
    originalCommitment,
    calculatedHash,
  };
}
