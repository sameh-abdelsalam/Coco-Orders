import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { findPage } from "../app/pages";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { useSidebar } from "./useSidebar";
import styles from "./Shell.module.css";

export function Shell() {
  const sidebar = useSidebar();
  const page = findPage(useLocation().pathname);
  const pageName = page?.name ?? "";

  useEffect(() => {
    document.title = pageName ? `${pageName} | Coco Orders` : "Coco Orders";
  }, [pageName]);

  const layout = [styles.shell, !sidebar.isPhone && sidebar.collapsed ? styles.collapsed : ""].join(
    " ",
  );

  return (
    <div className={layout}>
      <TopBar
        pageName={pageName}
        phoneMenuClosed={sidebar.isPhone && !sidebar.drawerOpen}
        onToggleSidebar={sidebar.toggle}
      />
      <Sidebar
        collapsed={!sidebar.isPhone && sidebar.collapsed}
        drawer={sidebar.isPhone}
        drawerOpen={sidebar.drawerOpen}
        onToggle={sidebar.toggle}
        onNavigate={sidebar.closeDrawer}
      />
      {sidebar.isPhone && sidebar.drawerOpen && (
        <div className={styles.backdrop} data-testid="backdrop" onClick={sidebar.closeDrawer} />
      )}
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
