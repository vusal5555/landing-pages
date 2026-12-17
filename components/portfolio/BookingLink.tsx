import { site } from "@/lib/site";
import { Icon } from "./Icon";

export default function BookingLink({ children, variant = "primary", onClick }: {
  children: string;
  variant?: "primary" | "secondary" | "nav";
  onClick?: () => void;
}) {
  return (
    <a className={`pf-button pf-button-${variant}`} href={site.bookingUrl} target="_blank" rel="noopener noreferrer" onClick={onClick}>
      {children} <Icon name="external" size={16} />
    </a>
  );
}
