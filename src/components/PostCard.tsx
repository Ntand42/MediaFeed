import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from "react-native";
import { Image } from "expo-image";
import { Post } from "../data/posts";
import { isDueWithin24h } from "../utils/time";
import { formatZar } from "../utils/money";
import {
  requestNotifPermissions,
  scheduleReminder,
} from "../utils/notifications";


type Props = {
  post: Post;
  onOpen?: (post: Post) => void;
};

export const PostCard: React.FC<Props> = ({ post, onOpen }) => {
  const [loaded, setLoaded] = useState(false);
  const [reminding, setReminding] = useState(false);

  // Prefetch image for smoother experience
  useEffect(() => {
    if (post.imageUrl) {
      Image.prefetch(post.imageUrl).catch(() => {});
    }
  }, [post.imageUrl]);

  const handleRemindMe = async () => {
    if (reminding) return; // prevent double taps
    setReminding(true);

    try {
      const granted = await requestNotifPermissions();
      if (!granted) {
        Alert.alert(
          "Permission denied",
          "Cannot schedule notifications without permission"
        );
        return;
      }

      if (!post.dueAt) {
        Alert.alert(
          "No due date",
          "This post does not have a due date to set a reminder."
        );
        return;
      }

      const fireDate = new Date(post.dueAt);
      const now = new Date();

      if (fireDate <= now) {
        Alert.alert("Cannot set reminder", "The due date has already passed.");
        return;
      }

      const diffHours =
        (fireDate.getTime() - now.getTime()) / (1000 * 60 * 60);
      if (diffHours > 24) {
        Alert.alert(
          "Reminder too far",
          "Please set a reminder within 24 hours for reliability."
        );
        return;
      }

      await scheduleReminder(post.id, post.title, fireDate);

      Alert.alert(
        "Reminder set! ✅",
        `You will be notified at ${fireDate.toLocaleTimeString(undefined, {
          hour: "2-digit",
          minute: "2-digit",
        })}.`
      );
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Failed to schedule reminder.");
    } finally {
      setReminding(false);
    }
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open ${post.title}`}
      onPress={() => onOpen?.(post)}
      style={({ pressed }) => [
        styles.card,
        { opacity: pressed ? 0.95 : 1 },
      ]}
    >
      <View style={styles.imageWrap}>
        {!loaded && (
          <View style={styles.placeholder}>
            <ActivityIndicator />
          </View>
        )}
        {post.imageUrl && (
          <Image
            style={styles.image}
            source={{ uri: post.imageUrl }}
            placeholder={{ uri: post.thumbnailUrl }}
            transition={250}
            cachePolicy="disk"
            onLoad={() => setLoaded(true)}
            contentFit="cover"
          />
        )}
      </View>
      <View style={styles.meta}>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.sub}>
          {post.supplier} {formatZar(post.amountZar)}
        </Text>

        {post.dueAt && isDueWithin24h(post.dueAt) && (
          <Pressable
            onPress={handleRemindMe}
            accessibilityRole="button"
            accessibilityLabel={`Remind me for ${post.title}`}
            style={({ pressed }) => [
              styles.remindBtn,
              { opacity: pressed || reminding ? 0.7 : 1 },
            ]}
            disabled={reminding}
          >
            {reminding ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.remindTxt}>Remind me</Text>
            )}
          </Pressable>
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#fff",
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  imageWrap: { width: "100%", aspectRatio: 16 / 9, backgroundColor: "#eee" },
  placeholder: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },
  image: { width: "100%", height: "100%" },
  meta: { padding: 12, gap: 6 },
  title: { fontSize: 16, fontWeight: "600" },
  sub: { color: "#666" },
  remindBtn: {
    marginTop: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#43b0a1",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  remindTxt: { color: "#fff", fontWeight: "600" },
});
