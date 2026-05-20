import Explore from "@/assets/icons/compass.svg";
import Booking from "@/assets/icons/document.svg";
import Favorite from "@/assets/icons/heart.svg";
import Home from "@/assets/icons/home.svg";
import Profile from "@/assets/icons/profile.svg";
import { Colors, TextStyles } from "@/constants/Tokens";
import { HeaderProps } from "@/constants/types/navigation";
import { SvgProps } from "react-native-svg";

export type TabConfig = {
  name: string;
  title: string;
  icon: React.FC<SvgProps>;
  header: HeaderProps | null;
};

export const TAB_CONFIG: TabConfig[] = [
  {
    name: "home",
    title: "Home",
    icon: Home,
    header: {
      variant: "home",
    },
  },
  {
    name: "explore",
    title: "Explore",
    icon: Explore,
    header: { title: "Explore" },
  },
  {
    name: "favorite",
    title: "Favorite",
    icon: Favorite,
    header: { title: "Favorite" },
  },
  {
    name: "booking",
    title: "My Booking",
    icon: Booking,
    header: { title: "My Booking" },
  },
  {
    name: "profile",
    title: "Profile",
    icon: Profile,
    header: { title: "Profile" },
  },
];

export const TAB_BAR_STYLES = {
  // Colors
  activeTintColor: Colors.primary[700], // indigo — swap to your brand color
  inactiveTintColor: Colors.grayNeutral[400], // gray-400
  backgroundColor: "#FFFFFF",

  // Bar container
  tabBarStyle: {
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    height: 80,
    paddingBottom: 12,
    paddingTop: 8,
  },

  // Label
  tabBarLabelStyle: {
    ...TextStyles.label5Medium,
  },

  // Icon size (used in screenOptions)
  iconSize: 22,
};
