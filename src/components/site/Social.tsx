import { Facebook, Instagram, Youtube } from "lucide-react";
import { site } from "@/content/site";

function TikTok({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.6c.27 0 .53.04.77.12V9.77a5.7 5.7 0 1 0 4.91 5.63V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.24-1.48Z" />
    </svg>
  );
}

export function Social({ className = "" }: { className?: string }) {
  const items = [
    { href: site.social.instagram, label: "Instagram", Icon: Instagram },
    { href: site.social.tiktok, label: "TikTok", Icon: TikTok },
    { href: site.social.facebook, label: "Facebook", Icon: Facebook },
    { href: site.social.youtube, label: "YouTube", Icon: Youtube },
  ];
  return (
    <ul className={`flex gap-3 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer me" aria-label={`${site.name} en ${label}`}
            className="grid size-10 place-items-center rounded-full border border-current/30 transition-colors hover:bg-accent hover:text-accent-foreground">
            <Icon className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
