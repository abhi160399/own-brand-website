import Image from "next/image";
import Link from "next/link";
import { brand, footer, mapsHref, nav, servicePages } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Clock, Mail, MapPin, Phone, WhatsApp } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { TwoToneHeading } from "@/components/ui/TwoToneHeading";

type FooterProps = {
  /** `"/"` on pages other than home, so section links go back to the home page. */
  linkBase?: string;
  /** Page-specific closing call to action (service pages). */
  cta?: { lines: [string, string]; subject: string; service: string };
};

export function Footer({ linkBase = "", cta }: FooterProps) {
  const socials = footer.socials.filter((s) => s.href);
  const lines = cta ? [cta.lines[0], `**${cta.lines[1]}**`] : [footer.lineMuted, `**${footer.lineDark}**`];
  const subject = encodeURIComponent(cta?.subject ?? "New project enquiry");
  const whatsapp = cta
    ? `${brand.whatsappHref}?text=${encodeURIComponent(`Hi ${brand.name}, I’d like to know more about ${cta.service.toLowerCase()}.`)}`
    : brand.whatsappHref;

  return (
    <footer id="contact" className="grain relative mt-6 overflow-hidden rounded-t-slab bg-night text-white">
      {/* Logo-orange glow behind the closing CTA */}
      <div aria-hidden className="pointer-events-none absolute top-[8%] left-1/2 h-[560px] w-[min(1100px,140vw)] -translate-x-1/2">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgb(251_75_0/0.45),rgb(255_138_76/0.18)_55%,transparent)] blur-3xl" />
      </div>

      <div className="container-x relative pt-[clamp(110px,8rem+4vw,200px)]">
        <div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
          <TwoToneHeading as="h2" dark lines={lines} className="text-display" />
          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button href={`mailto:${brand.email}?subject=${subject}`} variant={cta ? "primary" : "outline-light"} magnetic>
              {cta ? "Email us" : footer.cta}
            </Button>
            {cta && (
              <Button href={whatsapp} variant="outline-light" external icon={false}>
                Chat on WhatsApp
              </Button>
            )}
          </Reveal>
          <Reveal
            delay={0.1}
            className="mt-8 flex flex-col items-center gap-3 text-small text-night-muted sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8"
          >
            <a href={brand.phoneHref} className="flex items-center gap-2 transition-colors hover:text-white">
              <Phone size={18} /> {brand.phone}
            </a>
            <a href={`mailto:${brand.email}`} className="flex items-center gap-2 transition-colors hover:text-white">
              <Mail size={18} /> {brand.email}
            </a>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <WhatsApp size={17} /> WhatsApp {brand.whatsapp}
            </a>
          </Reveal>
        </div>

        {/* Name, address and phone exactly as on Google Business Profile and the schema. */}
        <div className="mt-[clamp(80px,6rem+3vw,160px)] grid gap-8 border-t border-night-line pt-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <address className="text-small leading-relaxed text-night-muted not-italic">
            <span className="block font-medium text-white">{brand.legalName}</span>
            <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="mt-2 flex gap-2 transition-colors hover:text-white">
              <MapPin size={18} className="mt-0.5 shrink-0" />
              <span>
                {brand.address.street}, {brand.city} {brand.address.postalCode}, {brand.region}
              </span>
            </a>
            <span className="mt-2 flex items-center gap-2">
              <Clock size={18} className="shrink-0" /> {brand.hours.label}
            </span>
          </address>

          <nav aria-label="Services">
            <p className="label-mono text-white">Services</p>
            <ul className="mt-3 flex flex-col gap-2 text-small">
              {servicePages.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-night-muted transition-colors hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer">
            <p className="label-mono text-white">Studio</p>
            <ul className="mt-3 flex flex-col gap-2 text-small">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`${linkBase}#${n.id}`} className="text-night-muted transition-colors hover:text-white">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {socials.length > 0 && (
          <ul aria-label="Social links" className="label-mono mt-10 flex flex-wrap gap-x-6 gap-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-white transition-colors hover:text-accent-2">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-6 flex flex-col gap-1 text-small text-night-muted sm:flex-row sm:justify-between">
          <span>
            © {new Date().getFullYear()} {brand.legalName}. Made zone by zone in {brand.city} ({brand.cityAlt}).
          </span>
          <span>{brand.founder}, Founder</span>
        </p>
      </div>

      {/* Huge cropped logo, fading out towards the bottom edge */}
      <div aria-hidden className="relative mt-10 h-[clamp(44px,12vw,200px)] overflow-hidden select-none">
        <Image
          src="/itbizone-logo-white.webp"
          alt=""
          width={1561}
          height={274}
          sizes="90vw"
          className="absolute top-0 left-1/2 h-auto w-[min(90vw,1400px)] max-w-none -translate-x-1/2 [mask-image:linear-gradient(to_bottom,#000_20%,transparent)] opacity-[0.16]"
        />
      </div>
    </footer>
  );
}
