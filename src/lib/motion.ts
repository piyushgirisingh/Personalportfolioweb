/** Progressive enhancement: content stays visible if motion is unsupported. */
export function setupPortfolioMotion(root: HTMLElement) {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const targets = Array.from(
    root.querySelectorAll<HTMLElement>("[data-reveal]"),
  );
  const cards = Array.from(
    root.querySelectorAll<HTMLElement>("[data-hover-card]"),
  );
  let observer: IntersectionObserver | undefined;
  const revealed = new Set<HTMLElement>();

  const show = (element: HTMLElement) => {
    element.dataset.revealState = "visible";
    revealed.add(element);
    observer?.unobserve(element);
  };

  const configure = () => {
    observer?.disconnect();
    if (preference.matches || !("IntersectionObserver" in window)) {
      targets.forEach(show);
      return;
    }
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) show(entry.target as HTMLElement);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    );
    targets.forEach((element) => {
      if (revealed.has(element)) return;
      const delay = Math.min(Number(element.dataset.revealDelay) || 0, 300);
      element.style.setProperty("--reveal-delay", `${delay}ms`);
      // Don't hide anything until the observer has been successfully created.
      element.dataset.revealState = "pending";
      observer!.observe(element);
    });
  };

  // Keyboard navigation must never land on an invisible link or button.
  const onFocus = (event: FocusEvent) => {
    if (!(event.target instanceof Node)) return;
    targets.forEach((element) => {
      if (element.contains(event.target as Node)) {
        element.style.setProperty("--reveal-delay", "0ms");
        show(element);
      }
    });
  };

  const removeCardListeners = cards.map((card) => {
    let frame = 0;
    const move = (event: PointerEvent) => {
      if (preference.matches || !finePointer.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
        card.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
      });
    };
    const leave = () => cancelAnimationFrame(frame);
    card.addEventListener("pointermove", move, { passive: true });
    card.addEventListener("pointerleave", leave);
    return () => {
      leave();
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", leave);
      card.style.removeProperty("--pointer-x");
      card.style.removeProperty("--pointer-y");
    };
  });

  configure();
  preference.addEventListener("change", configure);
  root.addEventListener("focusin", onFocus);
  return () => {
    observer?.disconnect();
    preference.removeEventListener("change", configure);
    root.removeEventListener("focusin", onFocus);
    removeCardListeners.forEach((remove) => remove());
    targets.forEach((element) => {
      delete element.dataset.revealState;
      element.style.removeProperty("--reveal-delay");
    });
  };
}
