import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet, TouchableOpacity, View } from "react-native";

// Screens
import CommentsScreen from "../screens/CommentsScreen";
import TopTabs from "./TopTabs";

const Tab = createBottomTabNavigator();

// 👉 Nút + custom ở giữa
function CreateButton({ children, onPress }) {
  return (
    <TouchableOpacity style={styles.createBtnContainer} onPress={onPress}>
      <View style={styles.createBtn}>{children}</View>
    </TouchableOpacity>
  );
}

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: "white",
        tabBarInactiveTintColor: "gray",
      }}
    >
      {/* HOME */}
      <Tab.Screen
        name="Home"
        component={TopTabs}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={24} color={color} />
          ),
        }}
      />

      {/* DISCOVER */}
      <Tab.Screen
        name="Discover"
        component={CommentsScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="search" size={24} color={color} />
          ),
        }}
      />

      {/* CREATE (+) */}
      <Tab.Screen
        name="Create"
        component={CommentsScreen}
        options={{
          tabBarIcon: () => <Ionicons name="add" size={28} color="black" />,
          tabBarButton: (props) => <CreateButton {...props} />,
        }}
      />

      {/* INBOX */}
      <Tab.Screen
        name="Inbox"
        component={CommentsScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={24}
              color={color}
            />
          ),
        }}
      />

      {/* PROFILE (ME) */}
      <Tab.Screen
        name="Me"
        component={CommentsScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-outline" size={24} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "black",
    borderTopWidth: 0,
    height: 60,
  },

  createBtnContainer: {
    top: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  createBtn: {
    width: 50,
    height: 35,
    borderRadius: 10,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",

    // fake TikTok gradient style
    shadowColor: "#ff0050",
    shadowOffset: { width: -2, height: 0 },
    shadowOpacity: 0.5,

    elevation: 5,
  },
});
