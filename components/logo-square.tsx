import clsx from "clsx";

const SITE_NAME = process.env.SITE_NAME ?? "Logo";

export default function LogoSquare({
  size,
  variant = "light",
}: Readonly<{ size?: "sm"; variant?: "light" | "dark" }>) {
  return (
    <div
      className={clsx(
        "flex flex-none items-center justify-center border",
        variant === "dark"
          ? "border-white/40 bg-white"
          : "border-neutral-200 bg-white",
        {
          "h-[40px] w-[40px] rounded-xl": !size,
          "h-[30px] w-[30px] rounded-lg": size === "sm",
        },
      )}
    >
      <img
        src="/logo.png"
        alt={SITE_NAME}
        className={clsx("object-contain", {
          "h-[16px] w-[16px]": !size,
          "h-[10px] w-[10px]": size === "sm",
        })}
      />
    </div>
  );
}
