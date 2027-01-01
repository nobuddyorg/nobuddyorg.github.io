import { createMetadata } from "../metadata";
import JsonLd, { type JsonLdData } from "../components/JsonLd";
import {
  SITE_URL,
  LEGAL_AUTHOR,
  LEGAL_STREET,
  LEGAL_CITY,
  AUTHOR_NAME,
} from "../constants";

const title = "About / Impressum";
const description =
  "Official About and Impressum page for The Buddy Compendium — legal information, contact details, and content responsibility by Matthias Eggert. A private, non-commercial web tools project.";
const slug = "/about";
const url = `${SITE_URL}${slug}`;

const metadata = createMetadata({
  title,
  description,
  slug,
});

const jsonLd: JsonLdData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: `${title} - legal information about nobuddy.org, required on german websites.`,
  description,
  url,
  author: {
    "@type": "Person",
    name: AUTHOR_NAME,
  },
};

export { metadata };

function Option({
  flag,
  testId,
  children,
}: {
  flag: string;
  testId?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="font-mono text-xs uppercase tracking-[0.06em] text-accent">
        {flag}
      </dt>
      <dd
        data-testid={testId}
        className="mt-1 leading-relaxed [overflow-wrap:break-word]"
      >
        {children}
      </dd>
    </div>
  );
}

function Panel({
  lang,
  usage,
  title,
  children,
}: {
  lang?: string;
  usage: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      lang={lang}
      className="flex min-w-0 flex-col gap-5 rounded-2xl border-2 border-line bg-surface p-5 sm:p-7"
    >
      <div className="flex flex-col gap-2">
        {/* The one place the old CLI voice stays: each language is a flag. */}
        <p
          data-testid="about-usage"
          className="font-mono text-[0.8125rem] text-muted [overflow-wrap:anywhere]"
        >
          <span className="text-accent">$</span> {usage}
        </p>
        <h2 className="font-display text-[1.625rem] font-extrabold leading-tight tracking-[-0.015em]">
          {title}
        </h2>
      </div>
      <dl className="flex flex-col gap-5">{children}</dl>
    </section>
  );
}

const contactLink =
  "font-semibold underline underline-offset-[3px] transition-colors [overflow-wrap:anywhere] hover:text-accent";

function EnglishSection() {
  return (
    <Panel usage="nobuddy about --lang=en" title="Legal notice">
      <Option flag="Responsible" testId="about-responsible">
        <address className="not-italic">
          {LEGAL_AUTHOR}
          <br />
          {LEGAL_STREET}
          <br />
          {LEGAL_CITY}
          <br />
          Germany
        </address>
      </Option>
      <Option flag="Contact" testId="about-contact">
        E-mail: info@nobuddy.org
        <br />
        Contact form:{" "}
        <a
          href="https://domaincontact.cloudflareregistrar.com/nobuddy.org"
          target="_blank"
          rel="noopener noreferrer"
          className={contactLink}
        >
          domaincontact.cloudflareregistrar.com
        </a>
      </Option>
      <Option flag="Purpose" testId="about-purpose">
        This project is purely private and does not pursue any commercial
        interests.
      </Option>
      <Option flag="Disclaimer" testId="about-disclaimer">
        The contents of this site have been created with the greatest care.
        However, we assume no liability for the accuracy, completeness or
        up-to-dateness of the content.
      </Option>
    </Panel>
  );
}

function GermanSection() {
  return (
    <Panel lang="de" usage="nobuddy about --lang=de" title="Impressum">
      <Option flag="Verantwortlich" testId="about-responsible">
        <address className="not-italic">
          {LEGAL_AUTHOR}
          <br />
          {LEGAL_STREET}
          <br />
          {LEGAL_CITY}
          <br />
          Deutschland
        </address>
      </Option>
      <Option flag="Kontakt" testId="about-contact">
        E-Mail: info@nobuddy.org
        <br />
        Kontaktformular:{" "}
        <a
          href="https://domaincontact.cloudflareregistrar.com/nobuddy.org"
          target="_blank"
          rel="noopener noreferrer"
          className={contactLink}
        >
          domaincontact.cloudflareregistrar.com
        </a>
      </Option>
      <Option flag="Zweck" testId="about-purpose">
        Dieses Projekt ist rein privat und verfolgt keine kommerziellen
        Interessen.
      </Option>
      <Option flag="Haftungsausschluss" testId="about-disclaimer">
        Die Inhalte dieser Seite wurden mit größter Sorgfalt erstellt. Für die
        Richtigkeit, Vollständigkeit und Aktualität der Inhalte übernehmen wir
        jedoch keine Gewähr.
      </Option>
    </Panel>
  );
}

export default function AboutPage() {
  return (
    <>
      <JsonLd id="jsonld-about" data={jsonLd} />
      <main>
        <div className="mx-auto max-w-[72.75rem] px-4 pb-14 pt-10 sm:px-8 sm:pb-[4.5rem] sm:pt-14">
          <p className="mb-4 font-mono text-[0.8125rem] uppercase tracking-[0.08em] text-accent">
            Who is behind this
          </p>
          <h1
            data-testid="about-heading"
            className="mb-4 font-display text-[clamp(1.875rem,8vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.025em]"
          >
            About &amp; Impressum
          </h1>
          <p className="mb-10 max-w-[38.75rem] text-[1.0625rem] leading-normal text-muted text-pretty sm:text-[1.1875rem]">
            nobuddy.org is a private hobby project: small open-source tools,
            built out of curiosity and shipped when they are ready.
          </p>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            <EnglishSection />
            <GermanSection />
          </div>
        </div>
      </main>
    </>
  );
}
