import { FlatList, StyleSheet, View } from "react-native";
import VideoItem from "../components/VideoItem";
import { videos } from "../data/videos";

export default function FollowingScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={videos}
        renderItem={({ item }) => <VideoItem item={item} />}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 60, // 👈 chiều cao tab bar
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
});
