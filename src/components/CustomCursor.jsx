import React, { useEffect, useRef } from "react";

/**
 * Same custom cursor behaviour as Home.jsx — wire refs to the outer ring and inner dot.
 * Mount once per route (not on Home.jsx, which owns its own instance).
 */
export function CustomCursor() {
  const customCursorRef = useRef(null);
  const customCursorDotRef = useRef(null);

  useEffect(() => {
    const cursor = customCursorRef.current;
    const cursorDot = customCursorDotRef.current;
    if (!cursor || !cursorDot) return;
    if (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches) {
      cursor.style.display = "none";
      cursorDot.style.display = "none";
      return () => {
        cursor.style.removeProperty("display");
        cursorDot.style.removeProperty("display");
      };
    }

    const onMove = (e) => {
      cursor.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`;
      cursorDot.style.left = `${e.clientX}px`;
      cursorDot.style.top = `${e.clientY}px`;

      const hit = document.elementFromPoint(e.clientX, e.clientY);
      if (hit?.closest("a")) {
        cursor.classList.add("custom-cursor__hover");
      } else {
        cursor.classList.remove("custom-cursor__hover");
      }
    };

    const onDown = () => {
      cursor.classList.add("click");
      cursorDot.classList.add("custom-cursor__innerhover");
    };

    const onUp = () => {
      cursor.classList.remove("click");
      cursorDot.classList.remove("custom-cursor__innerhover");
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <>
      <div ref={customCursorRef} className="custom-cursor__cursor" />
      <div ref={customCursorDotRef} className="custom-cursor__cursor-two" />
    </>
  );
}
