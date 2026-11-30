import React, { useContext, useMemo, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import { CommunityContext } from '../context/CommunityContext';
import CommunityMap from '../components/CommunityMap';
import { CAMPUS_CENTER, MY_LOCATION_LABEL } from '../mocks/communitySample';
import { formatTimeAgo } from '../utils/timeAgo';
import { haversineKm, formatDistance } from '../utils/distance';

const SORTS = ['가까운순', '댓글많은순', '최신순'];

const byNewest = (a, b) => new Date(b.createdAt) - new Date(a.createdAt);

export default function CommunityListScreen({ navigation }) {
  const { posts, getCommentCount } = useContext(CommunityContext);
  const [sort, setSort] = useState('가까운순');

  // 글별 거리(km). 좌표가 없는 내 글은 null
  const distances = useMemo(() => {
    const map = {};
    posts.forEach((p) => {
      map[p.id] = p.location ? haversineKm(CAMPUS_CENTER, p.location) : null;
    });
    return map;
  }, [posts]);

  const sorted = useMemo(() => {
    const list = [...posts];
    if (sort === '가까운순') {
      // 좌표 없는 내 글은 맨 위(그 안에서는 최신 우선), 나머지는 가까운 순
      return list.sort((a, b) => {
        const da = distances[a.id];
        const db = distances[b.id];
        if (da == null && db == null) return byNewest(a, b);
        if (da == null) return -1;
        if (db == null) return 1;
        return da - db;
      });
    }
    if (sort === '댓글많은순') {
      return list.sort(
        (a, b) => getCommentCount(b.id) - getCommentCount(a.id) || byNewest(a, b)
      );
    }
    return list.sort(byNewest);
  }, [posts, sort, distances, getCommentCount]);

  // 지도 핀은 정렬과 무관하게 위치가 있는 전체 글 (새로 쓴 글은 위치 없음)
  const pins = useMemo(
    () =>
      posts
        .filter((p) => p.location)
        .map((p) => ({
          id: p.id,
          title: p.title,
          latitude: p.location.latitude,
          longitude: p.location.longitude,
        })),
    [posts]
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => navigation.navigate('CommunityPostDetail', { postId: item.id })}
    >
      <View style={styles.metaRow}>
        <Text style={styles.meta}>
          {item.nickname} · {formatTimeAgo(item.createdAt)}
        </Text>
      </View>
      <Text style={styles.title} numberOfLines={2}>
        {item.title}
      </Text>
      <View style={styles.commentRow}>
        <Ionicons name="chatbubble-outline" size={14} color={COLORS.textSecondary} />
        <Text style={styles.meta}> {getCommentCount(item.id)}</Text>
        {distances[item.id] != null && (
          <Text style={styles.distance}>{formatDistance(distances[item.id])}</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Ionicons name="location" size={16} color={COLORS.accent} />
        <Text style={styles.headerText}>내 위치: {MY_LOCATION_LABEL}</Text>
      </View>

      <CommunityMap pins={pins} />

      <View style={styles.chips}>
        {SORTS.map((s) => (
          <TouchableOpacity
            key={s}
            style={[styles.chip, sort === s && styles.chipActive]}
            onPress={() => setSort(s)}
          >
            <Text style={[styles.chipText, sort === s && styles.chipTextActive]}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>아직 글이 없어요.</Text>}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CommunityWrite')}
        accessibilityLabel="글쓰기"
      >
        <Ionicons name="pencil" size={22} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerText: { marginLeft: 6, fontSize: 15, fontWeight: '600', color: COLORS.textPrimary },
  chips: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, paddingTop: 10 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.cardBackground,
    marginRight: 8,
    marginBottom: 6,
  },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: 13, color: COLORS.textSecondary },
  chipTextActive: { color: '#FFFFFF', fontWeight: '600' },
  list: { padding: 12, paddingBottom: 90 },
  card: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    marginBottom: 10,
  },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  meta: { fontSize: 12, color: COLORS.textSecondary },
  distance: { marginLeft: 'auto', fontSize: 11, color: COLORS.textSecondary },
  title: { fontSize: 15, fontWeight: '600', color: COLORS.textPrimary, lineHeight: 21 },
  commentRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  empty: { textAlign: 'center', color: COLORS.textSecondary, marginTop: 40 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
});
