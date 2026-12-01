import type { ReactElement } from "react";
import type { LucideIcon } from "lucide-react";
import { ClipboardList } from "lucide-react";
import { OrdersPage } from "../pages/orders/OrdersPage";

export type Page = {
  path: string;
  name: string;
  icon: LucideIcon;
  element: ReactElement;
};

export const pages: readonly Page[] = [
  { path: "/orders", name: "إدارة الطلبات", icon: ClipboardList, element: <OrdersPage /> },
];

export function findPage(pathname: string): Page | undefined {
  return pages.find((page) => pathname === page.path || pathname.startsWith(`${page.path}/`));
}
