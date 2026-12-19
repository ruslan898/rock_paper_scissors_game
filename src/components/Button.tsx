import { Link } from "react-router-dom";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

type BaseButtonProps = {
  children: React.ReactNode;
  variant: "filled" | "outline";
  className?: string;
};

type ButtonProps =
  | ({
      type: "button";
    } & BaseButtonProps &
      React.ButtonHTMLAttributes<HTMLButtonElement>)
  | ({
      type: "link";
      href: string;
    } & BaseButtonProps);

export default function Button({
  type,
  children,
  variant,
  className,
  ...props
}: ButtonProps) {
  const classes = twMerge(
    clsx(
      {
        "py-1.5 px-3 flex justify-center gap-1 text-md text-primary rounded-[10px] max-w-37.5 items-center cursor-pointer hover:bg-accent-soft-hover disabled:text-secondary disabled:pointer-events-none": true,
        "bg-blue-800": variant === "filled",
        "border border-line": variant === "outline",
      },
      className,
    ),
  );

  if (type === "link") {
    return (
      <Link to={(props as { href: string }).href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
