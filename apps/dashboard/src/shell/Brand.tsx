import { Package } from "lucide-react";
import styles from "./Brand.module.css";

type BrandProps = {
  withName?: boolean;
};

export function Brand({ withName = true }: BrandProps) {
  return (
    <div className={styles.brand}>
      <span className={styles.logo} aria-hidden="true">
        <Package size="1.25rem" strokeWidth={2} />
      </span>
      {withName && <span className={styles.name}>Coco Orders</span>}
    </div>
  );
}
