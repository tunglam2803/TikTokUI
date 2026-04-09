import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import {
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { height, width } = Dimensions.get("window");

export default function VideoItem({ item }) {
  const navigation = useNavigation();

  return (
    <View style={{ width, height }}>
      <ImageBackground source={{ uri: item.video }} style={styles.video}>
        {/* Right actions */}
        <View style={styles.actions}>
          <TouchableOpacity>
            <Ionicons name="heart" size={35} color="white" />
            <Text style={styles.count}>120K</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("Comments")}>
            <Ionicons name="chatbubble-outline" size={35} color="white" />
            <Text style={styles.count}>1K</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Ionicons name="share-social-outline" size={35} color="white" />
          </TouchableOpacity>
        </View>

        {/* Bottom info */}
        <View style={styles.info}>
          <Text style={styles.username}>@{item.user}</Text>
          <Text style={styles.desc}>{item.desc}</Text>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  video: {
    flex: 1,
    justifyContent: "flex-end",
  },

  actions: {
    position: "absolute",
    right: 10,
    bottom: 120,
    alignItems: "center",
    gap: 20,
  },

  count: {
    color: "white",
    textAlign: "center",
  },

  info: {
    padding: 15,
  },

  username: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  desc: {
    color: "white",
  },
});
