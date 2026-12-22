import { useState } from "react";
import { useGameContext } from "../context/GameContext";
import { verifyFairness } from "../util";
import Button from "./Button";
import clsx from "clsx";

type VerificationResult = {
  isValid: boolean;
  originalCommitment: string;
  calculatedHash: string;
};

export default function VerifyFairnessSection() {
  const {
    gameInfo: { commitment },
    revealData,
  } = useGameContext();

  const [data, setData] = useState<VerificationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!commitment || !revealData) return;

  async function handleClick() {
    if (!commitment || !revealData) return;

    setLoading(true);
    setError(null);

    try {
      const fairnessData = await verifyFairness(commitment, revealData);
      setData(fairnessData);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to verify");
    } finally {
      setLoading(false);
    }
  }

  let buttonText = "Verify Fairness";

  if (loading) {
    buttonText = "Loading";
  }

  if (error) {
    buttonText = "Try again";
  }

  console.log(revealData);

  const { isValid, originalCommitment, calculatedHash } = data || {};

  const {
    secretKey,
    payload: { gameId, computerMoveIndex, moves },
  } = revealData;

  return (
    <section className="flex flex-col items-center">
      {!data && (
        <Button
          type="button"
          variant="filled"
          disabled={loading}
          onClick={handleClick}
        >
          {buttonText}
        </Button>
      )}

      {data && (
        <div className="mt-5 flex flex-col gap-2">
          <h3
            className={clsx({
              "text-center text-lg font-bold": true,
              "text-green-600": isValid,
              "text-red-600": !isValid,
            })}
          >
            {isValid ? "Verification successful" : "Verification failed"}
          </h3>
          <ul className="list-disc p-3 break-all">
            <li>
              <span className="mr-2 font-bold text-indigo-300">
                Original hash:
              </span>
              {originalCommitment}
            </li>
            <li>
              <span className="mr-2 font-bold text-indigo-300">
                Calculated hash:
              </span>
              {calculatedHash}
            </li>
          </ul>

          <hr />

          <h3 className="text-center text-lg font-bold">Payload:</h3>
          <ul className="list-disc p-3 break-all">
            <li>
              <span className="mr-2 font-bold text-indigo-300">
                Secret key:
              </span>
              {secretKey}
            </li>
            <li>
              <span className="mr-2 font-bold text-indigo-300">Game ID</span>
              {gameId}
            </li>
            <li>
              <span className="mr-2 font-bold text-indigo-300">
                Computer move index:
              </span>
              {computerMoveIndex}
            </li>
            <li>
              <span className="mr-2 font-bold text-indigo-300">
                Game moves:
              </span>
              {moves.join(", ")}
            </li>
          </ul>
        </div>
      )}
    </section>
  );
}
