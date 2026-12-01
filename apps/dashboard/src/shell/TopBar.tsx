import { Package, PanelRightClose, PanelRightOpen } from "lucide-react";
import { IconButton } from "../ui/IconButton";
import { NotificationsButton } from "./NotificationsButton";
import { SearchBox } from "./SearchBox";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./TopBar.module.css";

type TopBarProps = {
  pageName: string;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
};

export function TopBar({ pageName, sidebarOpen, onToggleSidebar }: TopBarProps) {
  return (
    <header className={styles.topbar}>
      <div className={styles.brand}>
        <span className={styles.logo} aria-hidden="true">
          <Package size={20} strokeWidth={2} />
        </span>
        <span className={styles.brandName}>Coco Orders</span>
      </div>
      <IconButton
        icon={sidebarOpen ? PanelRightClose : PanelRightOpen}
        label={sidebarOpen ? "إغلاق القائمة" : "فتح القائمة"}
        aria-expanded={sidebarOpen}
        onClick={onToggleSidebar}
      />
      <h1 className={styles.pageName}>{pageName}</h1>
      <SearchBox />
      <ThemeToggle />
      <NotificationsButton />
    </header>
  );
}
