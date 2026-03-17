import clsx from "clsx";

function escapeAriaLabel(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export default function LogoIcon(props: React.ComponentProps<"svg">) {
  const label = escapeAriaLabel(`${process.env.SITE_NAME ?? ""} logo`);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      aria-label={label || undefined}
      viewBox="0 0 32 28"
      {...props}
      className={clsx("h-4 w-4 fill-black", props.className)}
    >
      <path d="M21.5758 9.75769L16 0L0 28H11.6255L21.5758 9.75769Z" />
      <path d="M26.2381 17.9167L20.7382 28H32L26.2381 17.9167Z" />
    </svg>
  );
}
