"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type RailMode = "auto" | "open" | "closed";

type RailState = {
  mode: RailMode;
  ready: boolean;
  interacted: boolean;
  transitioning: boolean;
  setOpen: (open: boolean) => void;
  consumeInitialEntrance: (desktop: boolean) => boolean;
};

const ChapterRailContext = createContext<RailState | null>(null);

function subscribeViewport(callback: () => void) {
  const query = window.matchMedia("(min-width: 768px)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getViewportMode(): RailMode {
  return window.matchMedia("(min-width: 768px)").matches ? "open" : "closed";
}

function getServerViewportMode(): RailMode {
  return "auto";
}

export function ChapterRailState({
  children,
}: {
  children: ReactNode;
}) {
  const viewportMode = useSyncExternalStore(
    subscribeViewport,
    getViewportMode,
    getServerViewportMode,
  );
  const [manualMode, setManualMode] = useState<"open" | "closed" | null>(null);
  const mode = manualMode ?? viewportMode;
  const ready = viewportMode !== "auto";
  const [interacted, setInteracted] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const initialEntrancePending = useRef<boolean | null>(null);
  const transitionTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (transitionTimer.current !== null) {
        window.clearTimeout(transitionTimer.current);
      }
    },
    [],
  );

  const setOpen = useCallback((open: boolean) => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (transitionTimer.current !== null) {
      window.clearTimeout(transitionTimer.current);
      transitionTimer.current = null;
    }

    setManualMode(open ? "open" : "closed");
    setInteracted(true);
    setTransitioning(!reducedMotion);

    if (!reducedMotion) {
      transitionTimer.current = window.setTimeout(
        () => setTransitioning(false),
        open ? 380 : 260,
      );
    }
  }, []);

  const consumeInitialEntrance = useCallback((desktop: boolean) => {
    if (initialEntrancePending.current === null) {
      initialEntrancePending.current =
        desktop &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    const shouldAnimate = initialEntrancePending.current;
    initialEntrancePending.current = false;
    return shouldAnimate;
  }, []);

  const value = useMemo(
    () => ({
      mode,
      ready,
      interacted,
      transitioning,
      setOpen,
      consumeInitialEntrance,
    }),
    [consumeInitialEntrance, interacted, mode, ready, setOpen, transitioning],
  );

  return (
    <ChapterRailContext.Provider value={value}>
      {children}
    </ChapterRailContext.Provider>
  );
}

function useChapterRailState() {
  const state = useContext(ChapterRailContext);
  if (!state) {
    throw new Error("ChapterRailToggle must be inside ChapterRailState.");
  }
  return state;
}

function centerActiveChapter(listId: string) {
  const list = document.getElementById(listId);
  const activeItem = list
    ?.querySelector('[aria-current="page"]')
    ?.closest<HTMLElement>(".collection-chapter-item");

  if (!list || !activeItem) return;

  const left =
    list.scrollLeft +
    activeItem.getBoundingClientRect().left -
    list.getBoundingClientRect().left -
    (list.clientWidth - activeItem.offsetWidth) / 2;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  list.scrollTo({
    left: Math.max(0, left),
    behavior: reducedMotion ? "auto" : "smooth",
  });
}

export function ChapterRailToggle({
  activeSlug,
  listId,
}: {
  activeSlug: string;
  listId: string;
}) {
  const {
    mode,
    ready,
    interacted,
    transitioning,
    setOpen,
    consumeInitialEntrance,
  } = useChapterRailState();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const mountedRef = useRef(false);
  const pendingMobileOpen = useRef(false);
  const [initialEntrance, setInitialEntrance] = useState(false);
  const isOpen = mode === "auto" || mode === "open";

  useLayoutEffect(() => {
    const list = document.getElementById(listId);
    if (!list || !ready) return;

    list.toggleAttribute("inert", !isOpen);
  }, [isOpen, listId, ready]);

  useEffect(() => {
    if (
      !ready ||
      !isOpen ||
      !consumeInitialEntrance(
        window.matchMedia("(min-width: 768px)").matches,
      )
    ) {
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      setInitialEntrance(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [consumeInitialEntrance, isOpen, ready]);

  useEffect(() => {
    if (!initialEntrance) return;
    const timeout = window.setTimeout(() => setInitialEntrance(false), 400);
    return () => window.clearTimeout(timeout);
  }, [initialEntrance]);

  useEffect(() => {
    if (!ready || !isOpen || !window.matchMedia("(max-width: 767px)").matches) {
      mountedRef.current = true;
      return;
    }

    if (!pendingMobileOpen.current) {
      if (mountedRef.current) {
        window.requestAnimationFrame(() => centerActiveChapter(listId));
      }
      mountedRef.current = true;
      return;
    }

    pendingMobileOpen.current = false;
    mountedRef.current = true;

    const list = document.getElementById(listId);
    const lastItem = list?.querySelector(
      ".collection-chapter-item:last-child",
    );
    if (!lastItem) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      window.requestAnimationFrame(() => centerActiveChapter(listId));
      return;
    }

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      centerActiveChapter(listId);
    };
    const onTransitionEnd = (event: Event) => {
      const transitionEvent = event as TransitionEvent;
      if (
        transitionEvent.target === lastItem &&
        transitionEvent.propertyName === "opacity"
      ) {
        finish();
        lastItem.removeEventListener("transitionend", onTransitionEnd);
      }
    };
    lastItem.addEventListener("transitionend", onTransitionEnd);
    const timeout = window.setTimeout(() => {
      finish();
      lastItem.removeEventListener("transitionend", onTransitionEnd);
    }, 400);
    return () => {
      window.clearTimeout(timeout);
      lastItem.removeEventListener("transitionend", onTransitionEnd);
    };
  }, [activeSlug, isOpen, listId, ready]);

  const handleClick = () => {
    const nextOpen = !isOpen;
    const list = document.getElementById(listId);

    if (!nextOpen && list?.contains(document.activeElement)) {
      buttonRef.current?.focus();
    }
    list?.toggleAttribute("inert", !nextOpen);

    pendingMobileOpen.current =
      nextOpen && window.matchMedia("(max-width: 767px)").matches;
    setOpen(nextOpen);
  };

  return (
    <button
      aria-controls={listId}
      aria-expanded={isOpen}
      aria-label={isOpen ? "Lipat daftar bab" : "Buka daftar bab"}
      className="collection-chapter-toggle"
      data-entry={initialEntrance ? "true" : undefined}
      data-interacted={interacted}
      data-ready={ready}
      data-state={mode}
      data-transitioning={transitioning}
      onClick={handleClick}
      ref={buttonRef}
      type="button"
    >
      <span className="collection-chapter-toggle__desktop">
        {isOpen ? "lipat" : "buka"}
      </span>
      <span className="collection-chapter-toggle__mobile">
        {isOpen ? "tutup" : "lihat semua"}
      </span>
      <svg
        aria-hidden="true"
        className="collection-chapter-toggle__chevron"
        fill="none"
        focusable="false"
        viewBox="0 0 16 16"
      >
        <path
          d="m3.5 6 4.5 4.5L12.5 6"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    </button>
  );
}
