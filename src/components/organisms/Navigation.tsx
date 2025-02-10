import React from "react";
import Layout from "@/layouts/Layout.tsx";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu.tsx";
import { NavLink } from "react-router";

export type NavigationProps = {
  badge: string;
  items: NavigationItem[];
};

export type NavigationItem = {
  key: string;
  to: string;
  label: string;
  icon: React.ElementType;
};

const Navigation: React.FC<NavigationProps> = ({ items, badge }) => {
  const menuItems = items.map(({ key, to, label, icon: Icon }) => (
    <NavigationMenuItem>
      <NavLink to={to} key={key}>
        <NavigationMenuLink className={navigationMenuTriggerStyle()}>
          <span className="flex items-center gap-2 font-semibold">
            <Icon className="text-inherit" />
            {label}
          </span>
        </NavigationMenuLink>
      </NavLink>
    </NavigationMenuItem>
  ));

  return (
    <div className="border-b sticky top-0 bg-white z-40">
      <Layout className="flex items-center gap-4">
        <div className="flex shrink-0 items-center gap-2">
          <img className="h-8 rounded-xs" src="/logo.png" />
          <div>
            <h1 className="font-bold text-sm text-[#d73937]">Dashboard</h1>
            <p className="text-xs text-[#d73937]">{badge}</p>
          </div>
        </div>
        <NavigationMenu>
          <NavigationMenuList>{menuItems}</NavigationMenuList>
        </NavigationMenu>
      </Layout>
    </div>
  );
};

export default Navigation;
