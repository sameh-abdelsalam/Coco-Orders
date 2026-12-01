import { Brand } from "./Brand";
import { NotificationsButton } from "./NotificationsButton";
import { SearchBox } from "./SearchBox";
import { SidebarToggle } from "./SidebarToggle";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./TopBar.module.css";

type TopBarProps = {
  pageName: string;
  phoneMenuClosed: boolean;
  onToggleSidebar: () => void;
};

export function TopBar({ pageName, phoneMenuClosed, onToggleSidebar }: TopBarProps) {
  return (
    <header className={styles.topbar}>
      {phoneMenuClosed && (
        <>
          <Brand withName={false} />
          <SidebarToggle open={false} onToggle={onToggleSidebar} />
        </>
      )}
      <h1 className={styles.pageName}>{pageName}</h1>
      <SearchBox />
      <ThemeToggle />
      <NotificationsButton />
    </header>
  );
}
