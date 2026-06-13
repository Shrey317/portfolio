import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { siteConfig } from "@/lib/data";

const socialLinks = [
  {
    href: siteConfig.links.github,
    label: "GitHub",
    icon: Github,
  },
  {
    href: siteConfig.links.linkedin,
    label: "LinkedIn",
    icon: Linkedin,
  },
  {
    href: `mailto:${siteConfig.links.email}`,
    label: "Email",
    icon: Mail,
  },
  {
    href: siteConfig.links.twitter,
    label: "Twitter",
    icon: Twitter,
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <p className="text-sm text-muted-foreground order-2 sm:order-1">
          © {year}{" "}
          <span className="text-foreground font-medium">{siteConfig.name}</span>
          . Built with Next.js &amp; Tailwind.
        </p>

        {/* Socials */}
        <div className="flex items-center gap-4 order-1 sm:order-2">
          {socialLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label={label}
            >
              <Icon size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
