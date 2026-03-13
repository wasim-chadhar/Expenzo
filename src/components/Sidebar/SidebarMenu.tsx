import SidebarItem from "./SidebarItem";
import { sidebarMenu } from "./sidebarData";

export default function SidebarMenu() {
  return (
    <>
      {sidebarMenu.map((item) => (
        <SidebarItem key={item.path} item={item} />
      ))}
    </>
  );
}