import { PanelRightClose, PanelRightOpen } from "lucide-react";
import { IconButton } from "../ui/IconButton";

type SidebarToggleProps = {
  open: boolean;
  onToggle: () => void;
};

export function SidebarToggle({ open, onToggle }: SidebarToggleProps) {
  return (
    <IconButton
      icon={open ? PanelRightClose : PanelRightOpen}
      label={open ? "إغلاق القائمة" : "فتح القائمة"}
      aria-expanded={open}
      onClick={onToggle}
    />
  );
}
