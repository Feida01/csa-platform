import { AvatarIcon, CalendarIcon, PaddingIcon } from "@radix-ui/react-icons";
import Navigation, {
  NavigationItem,
} from "@/components/organisms/Navigation.tsx";

const MemberNavigation = () => {
  const items: NavigationItem[] = [
    {
      key: "member-events",
      to: "/dashboard/events",
      label: "Events",
      icon: CalendarIcon,
    },
    {
      key: "member-scan-qr",
      to: "/dashboard/scan-qr",
      label: "Scan QR",
      icon: PaddingIcon,
    },
    {
      key: "member-account",
      to: "/dashboard/account",
      label: "Account",
      icon: AvatarIcon,
    },
  ];

  return <Navigation badge="Member" items={items} />;
};

export default MemberNavigation;
