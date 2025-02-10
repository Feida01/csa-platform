import {
  AvatarIcon,
  CalendarIcon,
  IdCardIcon,
  PersonIcon,
  PieChartIcon,
} from "@radix-ui/react-icons";
import Navigation, {
  NavigationItem,
} from "@/components/organisms/Navigation.tsx";

const AdminNavigation = () => {
  const items: NavigationItem[] = [
    {
      key: "admin-metrics",
      to: "/dashboard/metrics",
      label: "Metrics",
      icon: PieChartIcon,
    },
    {
      key: "admin-members",
      to: "/dashboard/members",
      label: "Members",
      icon: IdCardIcon,
    },
    {
      key: "admin-events",
      to: "/dashboard/events",
      label: "Events",
      icon: CalendarIcon,
    },
    {
      key: "admin-partners",
      to: "/dashboard/partners",
      label: "Partners",
      icon: PersonIcon,
    },
    {
      key: "admin-account",
      to: "/dashboard/account",
      label: "Account",
      icon: AvatarIcon,
    },
  ];

  return <Navigation badge="Admin" items={items} />;
};

export default AdminNavigation;
