import { Download, Plus, Upload } from "lucide-react";
import { Button } from "../../ui/Button";
import { SearchField } from "../../ui/SearchField";
import styles from "./OrdersToolbar.module.css";

export function OrdersToolbar() {
  return (
    <div className={styles.toolbar} role="toolbar" aria-label="أدوات الطلبات">
      <form role="search" className={styles.search} onSubmit={(event) => event.preventDefault()}>
        <SearchField label="بحث في الطلبات" />
      </form>
      <div className={styles.actions}>
        <Button variant="secondary" icon={Download}>
          تصدير
        </Button>
        <Button variant="secondary" icon={Upload}>
          استيراد
        </Button>
        <Button icon={Plus}>إضافة طلب</Button>
      </div>
    </div>
  );
}
