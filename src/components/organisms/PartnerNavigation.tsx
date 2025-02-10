import { AvatarIcon, PieChartIcon, TokensIcon } from "@radix-ui/react-icons";
import Navigation, {
  NavigationItem,
} from "@/components/organisms/Navigation.tsx";

const PartnerNavigation = () => {
  const items: NavigationItem[] = [
    {
      key: "partner-metrics",
      to: "/dashboard/metrics",
      label: "Metrics",
      icon: PieChartIcon,
    },
    {
      key: "partner-my-qr",
      to: "/dashboard/my-qr",
      label: "My QR",
      icon: TokensIcon,
    },
    {
      key: "partner-account",
      to: "/dashboard/account",
      label: "Account",
      icon: AvatarIcon,
    },
  ];

  return <Navigation badge="Partner" items={items} />;
};

export default PartnerNavigation;
