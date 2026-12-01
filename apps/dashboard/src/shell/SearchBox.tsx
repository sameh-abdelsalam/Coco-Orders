import { useCallback, useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { IconButton } from "../ui/IconButton";
import { SearchField } from "../ui/SearchField";
import { useDismiss } from "./useDismiss";
import styles from "./SearchBox.module.css";

export function SearchBox() {
  const [phoneOpen, setPhoneOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const close = useCallback(() => setPhoneOpen(false), []);
  useDismiss(formRef, phoneOpen, close);

  useEffect(() => {
    if (phoneOpen) inputRef.current?.focus();
  }, [phoneOpen]);

  return (
    <>
      <IconButton
        icon={Search}
        label="فتح البحث"
        className={styles.phoneOpener}
        onClick={() => setPhoneOpen(true)}
      />
      <form
        ref={formRef}
        role="search"
        className={[styles.box, phoneOpen ? styles.phoneOpen : ""].join(" ")}
        onSubmit={(event) => event.preventDefault()}
      >
        <SearchField ref={inputRef} label="بحث عام" className={styles.field} />
        <IconButton icon={X} label="إغلاق البحث" className={styles.phoneCloser} onClick={close} />
      </form>
    </>
  );
}
