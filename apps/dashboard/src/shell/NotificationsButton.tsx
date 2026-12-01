import { useCallback, useRef, useState } from "react";
import { Bell } from "lucide-react";
import { IconButton } from "../ui/IconButton";
import { useDismiss } from "./useDismiss";
import styles from "./NotificationsButton.module.css";

export function NotificationsButton() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(wrapRef, open, close);

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <IconButton
        icon={Bell}
        label="الإشعارات"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((was) => !was)}
      />
      {open && (
        <div role="dialog" aria-label="الإشعارات" className={styles.panel}>
          <p className={styles.title}>الإشعارات</p>
          <p className={styles.empty}>لا توجد إشعارات جديدة.</p>
        </div>
      )}
    </div>
  );
}
