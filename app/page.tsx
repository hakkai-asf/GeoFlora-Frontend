import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import QRCode from "qrcode";
import { Header } from "./header";
import { Hero } from "./hero";
import { Features } from "./landing-features";
import { Disclosure } from "./disclosure";
import { Motion } from "./motion";
import { LandingScroll } from "./landing-scroll";
import { destinations, faqs, steps, supportedPlantCount } from "./landing-content";
import { ScanDemo } from "./scan-demo";
import { WoodlandChapter } from "./woodland-chapter";

function HowItWorks() {
  return (
    <section className="how" aria-labelledby="how-title">
      <div className="container how-inner">
        <p className="section-label">How it works</p>
        <h2 id="how-title" aria-label="It starts with one leaf.">It starts with one <a className="woodland-pill" href="#scan-demo" aria-label="Open the woodland scene"><Image src="/images/scanner-woodland.webp" alt="" fill sizes="235px" unoptimized /></a> leaf.</h2>
        <ol className="steps">
          {steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

function Audience() {
  return (
    <section className="audience" data-header-tone="dark" aria-labelledby="audience-title">
      <picture className="audience-art">
        <source media="(max-width: 760px)" srcSet="/images/garden-foliage-mobile.webp" />
        <img src="/images/garden-foliage.webp" alt="" loading="lazy" decoding="async" width={1600} height={900} />
      </picture>
      <div className="container audience-inner" data-reveal>
        <p className="section-label">Who it’s for</p>
        <h2 id="audience-title">Know what you’re looking for.</h2>
        <p>Start with a leaf in your garden, a local plant name, or a question about a traditional use. GeoFlora is for plantitos, home growers, and anyone researching Philippine medicinal plants, with sources, safety information, and records from Luzon.</p>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="section faq" data-header-tone="light" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div className="section-intro" data-reveal>
          <p className="section-label">FAQ</p>
          <h2 id="faq-title">Using<br />GeoFlora.</h2>
        </div>
        <div className="faq-items">
          {faqs.map(({question, answer}) => <Disclosure key={question} title={question}>
            <p className="disclosure-body">{answer}</p>
          </Disclosure>)}
        </div>
      </div>
    </section>
  );
}

async function Download() {
  const platforms = [["Android", destinations.android], ["iOS", destinations.ios]].filter((platform): platform is [string,string] => Boolean(platform[1]));
  const qr = await Promise.all(platforms.map(async ([name, url]) => ({
    name, url, svg: await QRCode.toString(url, { type: "svg", margin: 2, color: { dark: "#15291c", light: "#f5f7eb" } }),
  })));
  return (
    <section id="download" className="section download" data-header-tone="light" aria-labelledby="download-title">
      <div className="container download-inner" data-reveal>
        <Image src="/images/mark-black.png" width={34} height={51} alt="" />
        <h2 id="download-title">Take GeoFlora <em>outside.</em></h2>
        <p>{qr.length ? `Choose your platform and explore ${supportedPlantCount} Philippine medicinal plant species.` : "GeoFlora is preparing for its public release. Download links will appear here when the app is available."}</p>
        {qr.length > 0 && <div className="platforms">{qr.map(({name, url, svg}) =>
          <div key={name}>
            <a className="button button-dark" href={url}>Download for {name} <ArrowUpRight size={17} aria-hidden="true" /></a>
            <div className="download-qr" aria-hidden="true" dangerouslySetInnerHTML={{__html: svg}} />
          </div>
        )}</div>}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" data-header-tone="dark">
      <div className="container">
        <div className="footer-grid">
          <div id="about-geoflora">
            <span className="brand footer-brand" translate="no"><Image src="/images/mark-white.png" width={21} height={31} alt="" />GeoFlora</span>
            <p>A capstone project by Syncra to document and preserve knowledge of Philippine medicinal plants through reviewed profiles and sourced distribution records.</p>
          </div>
          <nav aria-label="Footer navigation">
            <a href="#about-geoflora">About</a><a href="#how-it-works">How it works</a><a href="#features">Features</a><a href="#faq">FAQ</a><a href="#download">Download GeoFlora</a>
          </nav>
          <div className="footer-info">
            <Disclosure title="Sources and credits"><p className="disclosure-body">PhilMedic defines the project’s {supportedPlantCount}-species scope. The public map preview credits GBIF datasets by province and uses Natural Earth boundaries. Plant artwork on this page is illustrative.</p></Disclosure>
            {destinations.review ? <a href={destinations.review}>Review process</a> :
              <Disclosure title="Review process"><p className="disclosure-body">In the project’s review workflow, administrators prepare plant profiles and cited records, qualified verifiers check the evidence and safety wording, and approved entries are published. An automated leaf match remains a suggestion.</p></Disclosure>}
            {destinations.privacy ? <a href={destinations.privacy}>Privacy policy</a> :
              <Disclosure title="Website privacy"><p className="disclosure-body">You can browse this landing page and its map preview without an account or location permission. The leaf scan preview uses artwork and does not access your device camera.</p></Disclosure>}
            <Disclosure title="Future"><p className="disclosure-body">Follow the Download section for the public release and platform availability.</p></Disclosure>
            {destinations.support && <a href={destinations.support}>Support and feedback <ArrowUpRight size={14} aria-hidden="true" /></a>}
          </div>
        </div>
        <div className="footer-bottom"><span>Made by <strong translate="no">Syncra</strong></span><span>For education only.</span></div>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div id="top" />
      <Header mapHref={destinations.map ?? "#distribution-map"} catalogHref={destinations.catalog ?? "#plant-catalog"} />
      <main id="main">
        <Hero />
        <WoodlandChapter intro={<HowItWorks />}>
          <ScanDemo />
        </WoodlandChapter>
        <Features />
        <Audience />
        <FAQ />
        <Download />
      </main>
      <Footer />
      <LandingScroll />
      <Motion />
    </>
  );
}
