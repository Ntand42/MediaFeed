import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from "react-native";
import { Post } from "./src/data/posts";
import { PostList } from "./src/components/PostList";
import { requestNotifPermissions, addResponseListener } from "./src/utils/notifications";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openedId, setOpenedId] = useState<string | null>(null);

  useEffect(() => {
    requestNotifPermissions().catch(() => {});
    const sub = addResponseListener((postId) => setOpenedId(postId));
    return () => sub.remove();
  }, []);

  const onOpen = useCallback((post: Post) => {
    setOpenedId(post.id);
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f6f8fa" }}>
  
      <View style={styles.header}>
        <Text style={styles.title}>Media Feed</Text>
      </View>

    
      <View style={styles.searchWrap}>
        <TextInput
          placeholder="🔍 Search posts..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
        />
      </View>

   
      <View style={{ flex: 1 }}>
        <PostList onOpen={onOpen} />
      </View>

     
      {openedId && (
        <View style={styles.detail}>
          <Text style={{ fontWeight: "700", fontSize: 16 }}>{openedId}</Text>
          <Pressable onPress={() => setOpenedId(null)} style={{ marginTop: 10 }}>
            <Text style={{ color: "#43b0a1", fontWeight: "600" }}>Close</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 4,
  },
  title: { fontSize: 18, fontWeight: "700" },
  searchWrap: { paddingHorizontal: 12, marginBottom: 8 },
  searchInput: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  detail: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    elevation: 10,
  },
});
