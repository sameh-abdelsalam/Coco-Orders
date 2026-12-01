import { NavLink } from "react-router";
import { pages } from "../app/pages";
import styles from "./Sidebar.module.css";

type SidebarProps = {
  collapsed: boolean;
  drawer: boolean;
  drawerOpen: boolean;
  onNavigate: () => void;
};

export function Sidebar({ collapsed, drawer, drawerOpen, onNavigate }: SidebarProps) {
  const classes = [
    styles.sidebar,
    collapsed ? styles.collapsed : "",
    drawer ? styles.drawer : "",
    drawer && drawerOpen ? styles.drawerOpen : "",
  ].join(" ");

  return (
    <nav className={classes} aria-label="القائمة الرئيسية" data-testid="sidebar">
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
              <Icon size={20} strokeWidth={1.75} aria-hidden="true" className={styles.icon} />
              {!collapsed && <span className={styles.label}>{name}</span>}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
