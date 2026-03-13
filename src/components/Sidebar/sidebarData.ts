export interface SidebarItemType {
  label: string;
  path: string;
}

export const sidebarMenu: SidebarItemType[] = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Inventory", path: "/inventory" },
  { label: "Orders", path: "/orders" },
  { label: "Logistics", path: "/logistics" },
  { label: "Suppliers", path: "/suppliers" },
  { label: "Marketing", path: "/marketing" },
  { label: "Reports", path: "/reports" },
  { label: "Billing", path: "/billing" },
  { label: "Settings", path: "/settings" }
];