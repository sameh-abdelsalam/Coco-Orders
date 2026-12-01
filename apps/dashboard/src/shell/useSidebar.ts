import { useCallback, useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "coco.sidebar";
const PHONE_QUERY = "(max-width: 767px)";

function readCollapsed(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "closed";
  } catch {
    return false;
  }
}

function saveCollapsed(collapsed: boolean): void {
  try {
    localStorage.setItem(STORAGE_KEY, collapsed ? "closed" : "open");
  } catch {
    // Storage blocked (private window): the choice lasts for this visit only.
  }
}

function subscribePhone(onChange: () => void): () => void {
  const query = window.matchMedia(PHONE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function isPhoneNow(): boolean {
  return window.matchMedia(PHONE_QUERY).matches;
}

export type SidebarState = {
  isPhone: boolean;
  collapsed: boolean;
  drawerOpen: boolean;
  isOpen: boolean;
  toggle: () => void;
  closeDrawer: () => void;
};

export function useSidebar(): SidebarState {
  const isPhone = useSyncExternalStore(subscribePhone, isPhoneNow);
  const [collapsed, setCollapsed] = useState(readCollapsed);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggle = useCallback(() => {
    if (isPhone) {
      setDrawerOpen((open) => !open);
      return;
    }
    setCollapsed((was) => {
      saveCollapsed(!was);
      return !was;
    });
  }, [isPhone]);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  return {
    isPhone,
    collapsed,
    drawerOpen,
    isOpen: isPhone ? drawerOpen : !collapsed,
    toggle,
    closeDrawer,
  };
}
