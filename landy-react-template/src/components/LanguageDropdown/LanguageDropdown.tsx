import React, { useState, useRef, useLayoutEffect, useEffect } from "react";
import { createPortal } from "react-dom";
import i18n from "i18next";
import * as S from "./style";

const DROPDOWN_PADDING = 8;

const LanguageDropdown: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number; width: number } | null>(null);
  const globeRef = useRef<HTMLImageElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setOpen(false);
  };


  const measure = () => {
    const el = globeRef.current;
    if (!el) return setCoords(null);
    const rect = el.getBoundingClientRect();
    setCoords({
      top: rect.bottom + window.scrollY + DROPDOWN_PADDING,
      left: rect.left + window.scrollX,
      width: rect.width,
    });
  };

  useLayoutEffect(() => {
    if (open) measure();
  }, [open]);


  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const node = wrapperRef.current;
      const globe = globeRef.current;
      if (node && !node.contains(e.target as Node) && globe && !globe.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);

    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  
  useEffect(() => {
    if (!open) return;
    const handle = () => measure();
    window.addEventListener("scroll", handle, { passive: true });
    window.addEventListener("resize", handle);

    return () => {
      window.removeEventListener("scroll", handle);
      window.removeEventListener("resize", handle);
    };
  }, [open]);

  const menu = coords ? (
    <S.MenuContainer
      ref={wrapperRef}
      style={{
        top: coords.top,
        left: coords.left,
      }}
      open={open}
    >
      <S.MenuButton onClick={() => changeLanguage("en")}>
        <img src="/img/svg/united-states.svg" alt="English" width={20} height={20} />
        <span>English</span>
      </S.MenuButton>
      <S.MenuButton onClick={() => changeLanguage("es")}>
        <img src="/img/svg/spain.svg" alt="Español" width={20} height={20} />
        <span>Español</span>
      </S.MenuButton>
    </S.MenuContainer>
  ) : null;

  return (
    <>
      <S.GlobeWrapper>
        <img
          ref={globeRef}
          src="/img/svg/globe.svg"
          alt="Language"
          width={28}
          height={28}
          onClick={() => setOpen((v) => !v)}
          style={{
            cursor: "pointer",
            userSelect: "none",
            transition: "transform 150ms ease",
            transform: open ? "rotate(20deg)" : "none",
          }}
        />
      </S.GlobeWrapper>

      {open && typeof document !== "undefined" ? createPortal(menu, document.body) : null}
    </>
  );
};

export default LanguageDropdown;