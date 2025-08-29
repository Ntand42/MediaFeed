import React, { useCallback, useEffect, useRef, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    RefreshControl,
    View,
    Text,
    Pressable,
    StyleSheet,
} from "react-native";
import { Image } from "expo-image";
import { ALL_POSTS, Post } from "../data/posts";
import { PostCard } from "./PostCard";

const PAGE_SIZE = 10;

export type Page = { items: Post[]; nextPage: number | null };


const fetchPosts = async (page: number): Promise<Page> => {
    // Simulate API delay
    await new Promise((res) => setTimeout(res, 500));

    const start = (page - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE;
    const slice = ALL_POSTS.slice(start, end);

    return {
        items: slice,
      
        nextPage: end < ALL_POSTS.length ? page + 1 : null,
    };
};

export const PostList: React.FC<{
    onOpen?: (post: Post) => void;
}> = ({ onOpen }) => {
    const [posts, setPosts] = useState<Post[]>([]);
    const [page, setPage] = useState(1);
    const [nextPage, setNextPage] = useState<number | null>(1);
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [lastError, setLastError] = useState<string | null>(null);

    const loadingMoreRef = useRef(false);

    const prefetchImages = useCallback(async (list: Post[]) => {
        for (const p of list) {
            if (p.imageUrl) {
                try {
                    await Image.prefetch(p.imageUrl);
                } catch {}
            }
        }
    }, []);

    const mergeUnique = (prev: Post[], next: Post[]) => {
        const map = new Map<string, Post>();
        [...prev, ...next].forEach((p) => map.set(p.id, p));
        return Array.from(map.values());
    };

    const loadPage = useCallback(
        async (p: number, mode: "append" | "replace" = "append") => {
            if (loadingMoreRef.current) {
                return;
            }

            setLoading(true);
            setLastError(null);
            loadingMoreRef.current = true;

            try {
                const { items, nextPage } = await fetchPosts(p);
                setNextPage(nextPage);
                setPosts((prev) =>
                    mode === "replace" ? items : mergeUnique(prev, items)
                );
                setPage(p);
                if (items.length) prefetchImages(items);
            } catch (e: any) {
                setLastError(e?.message || "Failed to load");
            } finally {
                setLoading(false);
                loadingMoreRef.current = false;
            }
        },
        [prefetchImages]
    );

    useEffect(() => {
        loadPage(1, "replace");
    }, [loadPage]);

    const onEndReached = useCallback(() => {
        if (!loadingMoreRef.current && nextPage) {
            loadPage(nextPage, "append");
        }
    }, [nextPage, loadPage]);

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await loadPage(1, "replace");
        setRefreshing(false);
    }, [loadPage]);

    const renderFooter = () => {
        if (lastError) {
            return (
                <View style={styles.footer}>
                    <Text style={{ color: "crimson" }}>{lastError}</Text>
                    <Pressable
                        onPress={() => {
                            if (nextPage && !loading) loadPage(nextPage, "append");
                        }}
                        style={styles.retryBtn}
                    >
                        <Text style={styles.retryTxt}>Retry</Text>
                    </Pressable>
                </View>
            );
        }

        if (loading) {
            return (
                <View style={styles.footer}>
                    <ActivityIndicator />
                </View>
            );
        }

       
        if (!nextPage) {
            return (
                <View style={styles.footer}>
                    <Text style={{ color: "#666" }}>🎉 You’ve reached the end</Text>
                </View>
            );
        }

        return null;
    };

    return (
        <FlatList
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 24, paddingTop: 8 }}
            data={posts}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <PostCard post={item} onOpen={onOpen} />}
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            ListFooterComponent={renderFooter}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.4}
            extraData={[loading, nextPage]}
        />
    );
};

const styles = StyleSheet.create({
    footer: { padding: 16, alignItems: "center", gap: 8 },
    retryBtn: {
        backgroundColor: "#43b0a1",
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 8,
    },
    retryTxt: { color: "#fff", fontWeight: "600" },
});