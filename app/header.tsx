"use client";

import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { HeaderGlass } from "./header-glass";

export function Header({ mapHref, catalogHref }: { mapHref: string; catalogHref: string }) {
  const links = [
    ["How it works", "#how-it-works"], ["Features", "#features"], ["FAQ", "#faq"],
    ["Map", mapHref], ["Catalog", catalogHref],
  ];
  const [glass, setGlass] = useState({ compact: false, dark: true });
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const regions = [...document.querySelectorAll<HTMLElement>("[data-header-tone]")];
    let pending = 0;
    const measure = () => {
      pending = 0;
      const sampleY = (header.current?.getBoundingClientRect().bottom ?? 64) - 20;
      const region = regions.findLast((element) => {
        if (element.dataset.headerInactive) return false;
        const rect = element.getBoundingClientRect();
        return rect.top <= sampleY && rect.bottom > sampleY;
      });
      const next = { compact: scrollY > 52, dark: region?.dataset.headerTone !== "light" };
      setGlass((current) => current.compact === next.compact && current.dark === next.dark ? current : next);
    };
    const queue = () => { if (!pending) pending = requestAnimationFrame(measure); };
    const desktop = matchMedia("(min-width: 761px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    measure();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      desktop.removeEventListener("change", closeOnDesktop);
      cancelAnimationFrame(pending);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    addEventListener("keydown", close);
    addEventListener("pointerdown", closeOutside);
    return () => {
      removeEventListener("keydown", close);
      removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header" data-compact={glass.compact} data-tone={glass.compact && !glass.dark ? "light" : "dark"}>
      <nav className="nav-bar" aria-label="Main navigation">
        <HeaderGlass compact={glass.compact} />
        <div className="desktop-nav">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
        <button ref={menuButton} type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={17} /> : <Menu size={17} />}<span>{open ? "Close" : "Menu"}</span>
        </button>
        <a href="#top" className="brand" onClick={() => setOpen(false)} aria-label="GeoFlora, return to top">
          <Image className="brand-white" src="/images/mark-white.png" width={20} height={29} alt="" />
          <Image className="brand-black" src="/images/mark-black.png" width={20} height={29} alt="" />
          <span translate="no">GeoFlora</span>
        </a>
        <a className="nav-download" href="#download" aria-label="Download GeoFlora" onClick={() => setOpen(false)}>Download <ArrowUpRight size={15} aria-hidden="true" /></a>
      </nav>
      <div className="mobile-nav" data-open={open} inert={!open} id="mobile-nav">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={16} aria-hidden="true" /></a>)}
      </div>
    </header>
  );
}
