import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { applyTheme, currentTheme, saveTheme, type Theme } from "../app/theme";
import { IconButton } from "../ui/IconButton";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(currentTheme);
  const isDark = theme === "dark";

  return (
    <IconButton
      icon={isDark ? Sun : Moon}
      label={isDark ? "الوضع الفاتح" : "الوضع الداكن"}
      onClick={() => {
        const next: Theme = isDark ? "light" : "dark";
        applyTheme(next);
        saveTheme(next);
        setTheme(next);
      }}
    />
  );
}
