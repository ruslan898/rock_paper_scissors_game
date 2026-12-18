import clsx from "clsx";
import { twMerge } from "tailwind-merge";

type FooterProps = {
  className?: string;
};

export default function Footer({ className }: FooterProps) {
  return (
    <footer
      className={twMerge(
        clsx(
          "text-secondary flex justify-center gap-4 text-xs uppercase",
          className,
        ),
      )}
    >
      NO ACCOUNT · NO TRACKING · JUST THE GAME
    </footer>
  );
}
