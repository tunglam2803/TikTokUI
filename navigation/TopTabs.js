import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import FollowingScreen from "../screens/FollowingScreen";
import ForYouScreen from "../screens/ForYouScreen";

const Tab = createMaterialTopTabNavigator();

export default function TopTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: "transparent",
          position: "absolute",
          top: 44,
          width: 414,
        },
        tabBarIndicatorStyle: { backgroundColor: "white" },
        tabBarLabelStyle: { fontSize: 14, fontWeight: "bold" },
        tabBarActiveTintColor: "white",
        tabBarInactiveTintColor: "gray",
      }}
    >
      <Tab.Screen name="Following" component={FollowingScreen} />
      <Tab.Screen name="For You" component={ForYouScreen} />
    </Tab.Navigator>
  );
}
