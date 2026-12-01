import { Package, PanelRightClose, PanelRightOpen } from "lucide-react";
import styles from "./TopBar.module.css";

type TopBarProps = {
  pageName: string;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
};

export function TopBar({ pageName, sidebarOpen, onToggleSidebar }: TopBarProps) {
  const ToggleIcon = sidebarOpen ? PanelRightClose : PanelRightOpen;

  return (
    <header className={styles.topbar}>
      <div className={styles.brand}>
        <span className={styles.logo} aria-hidden="true">
          <Package size={20} strokeWidth={2} />
        </span>
        <span className={styles.brandName}>Coco Orders</span>
      </div>
      <button
        type="button"
        className={styles.toggle}
        onClick={onToggleSidebar}
        aria-label={sidebarOpen ? "إغلاق القائمة" : "فتح القائمة"}
        aria-expanded={sidebarOpen}
      >
        <ToggleIcon size={20} strokeWidth={1.75} aria-hidden="true" />
      </button>
      <h1 className={styles.pageName}>{pageName}</h1>
    </header>
  );
}
