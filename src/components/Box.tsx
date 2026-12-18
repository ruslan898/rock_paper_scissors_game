import clsx from "clsx";
import { twMerge } from "tailwind-merge";

type BoxProps = {
  className?: string;
  children: React.ReactNode;
};

export default function Box({ className, children }: BoxProps) {
  return (
    <div
      className={twMerge(
        clsx(
          "bg-panel shadow-panel border-line w-full rounded-[20px] border p-4",
          className,
        ),
      )}
    >
      {children}
    </div>
  );
}
