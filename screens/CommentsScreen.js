import { FlatList, StyleSheet, Text, View } from "react-native";

const comments = [
  { id: "1", user: "user1", text: "Hay quá!" },
  { id: "2", user: "user2", text: "Đỉnh 🔥" },
  { id: "3", user: "user3", text: "Like liền!" },
];

export default function CommentsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Comments</Text>

      <FlatList
        data={comments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.comment}>
            {item.user}: {item.text}
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  comment: {
    marginBottom: 10,
  },
});
