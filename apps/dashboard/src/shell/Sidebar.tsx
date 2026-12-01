import { NavLink } from "react-router";
import { pages } from "../app/pages";
import { Brand } from "./Brand";
import { SidebarToggle } from "./SidebarToggle";
import styles from "./Sidebar.module.css";

type SidebarProps = {
  collapsed: boolean;
  drawer: boolean;
  drawerOpen: boolean;
  onToggle: () => void;
  onNavigate: () => void;
};

export function Sidebar({ collapsed, drawer, drawerOpen, onToggle, onNavigate }: SidebarProps) {
  const classes = [
    styles.sidebar,
    collapsed ? styles.collapsed : "",
    drawer ? styles.drawer : "",
    drawer && drawerOpen ? styles.drawerOpen : "",
  ].join(" ");
  const showToggle = !drawer || drawerOpen;

  return (
    <nav className={classes} aria-label="القائمة الرئيسية" data-testid="sidebar">
      <div className={styles.head}>
        {!collapsed && <Brand />}
        {showToggle && <SidebarToggle open={!collapsed} onToggle={onToggle} />}
      </div>
      <ul className={styles.list}>
        {pages.map(({ path, name, icon: Icon }) => (
          <li key={path}>
            <NavLink
              to={path}
              onClick={onNavigate}
              title={collapsed ? name : undefined}
              aria-label={name}
              className={({ isActive }) => [styles.link, isActive ? styles.active : ""].join(" ")}
            >
              <Icon size="1.25rem" strokeWidth={1.75} aria-hidden="true" className={styles.icon} />
              {!collapsed && <span className={styles.label}>{name}</span>}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
