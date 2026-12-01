import { Download, Plus, Upload } from "lucide-react";
import { Button } from "../../ui/Button";
import { IconButton } from "../../ui/IconButton";
import { SearchField } from "../../ui/SearchField";
import styles from "./OrdersToolbar.module.css";

export function OrdersToolbar() {
  return (
    <div className={styles.toolbar} role="toolbar" aria-label="أدوات الطلبات">
      <form role="search" className={styles.search} onSubmit={(event) => event.preventDefault()}>
        <SearchField label="بحث في الطلبات" />
      </form>
      <div className={styles.actions}>
        <IconButton icon={Download} label="تصدير الطلبات" />
        <IconButton icon={Upload} label="استيراد الطلبات" />
        <Button icon={Plus}>إضافة طلب</Button>
      </div>
    </div>
  );
}
