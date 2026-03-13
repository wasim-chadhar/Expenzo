import type { SidebarItemType } from "./sidebarData";

interface Props {
  item: SidebarItemType;
}

export default function SidebarItem({ item }: Props) {
  return (
    <div
      className={`sidebar-item ${
        item.label === "Settings" ? "sidebar-item-bottom" : ""
      }`}
    >
      {item.label}
    </div>
  );
}