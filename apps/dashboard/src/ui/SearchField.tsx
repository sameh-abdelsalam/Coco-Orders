import type { InputHTMLAttributes, Ref } from "react";
import { Search } from "lucide-react";
import styles from "./SearchField.module.css";

type SearchFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
  ref?: Ref<HTMLInputElement>;
};

export function SearchField({ label, className, ref, ...rest }: SearchFieldProps) {
  return (
    <div className={[styles.field, className ?? ""].join(" ")}>
      <Search size="1.125rem" strokeWidth={1.75} aria-hidden="true" className={styles.icon} />
      <input
        ref={ref}
        type="search"
        aria-label={label}
        placeholder="بحث"
        className={styles.input}
        {...rest}
      />
    </div>
  );
}
