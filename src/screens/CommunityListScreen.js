import React, { useContext, useMemo, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import { CommunityContext } from '../context/CommunityContext';
import CommunityMap from '../components/CommunityMap';
import { MY_LOCATION_LABEL, REGION_FILTERS } from '../mocks/communitySample';
import { formatTimeAgo } from '../utils/timeAgo';

export default function CommunityListScreen({ navigation }) {
  const { posts } = useContext(CommunityContext);
  const [region, setRegion] = useState('전체');

  const filtered = useMemo(
    () => (region === '전체' ? posts : posts.filter((p) => p.region === region)),
    [posts, region]
  );

  // 지도 핀은 위치가 있는 글만 (새로 쓴 글은 위치 없음)
  const pins = useMemo(
    () =>
      filtered
        .filter((p) => p.location)
        .map((p) => ({
          id: p.id,
          title: p.title,
          latitude: p.location.latitude,
          longitude: p.location.longitude,
        })),
    [filtered]
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => navigation.navigate('CommunityPostDetail', { postId: item.id })}
    >
      <View style={styles.metaRow}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{item.region}</Text>
        </View>
        <Text style={styles.meta}>
          {item.nickname} · {formatTimeAgo(item.createdAt)}
        </Text>
      </View>
      <Text style={styles.title} numberOfLines={2}>
        {item.title}
      </Text>
      <View style={styles.commentRow}>
        <Ionicons name="chatbubble-outline" size={14} color={COLORS.textSecondary} />
        <Text style={styles.meta}> {item.commentCount}</Text>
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
        {REGION_FILTERS.map((r) => (
          <TouchableOpacity
            key={r}
            style={[styles.chip, region === r && styles.chipActive]}
            onPress={() => setRegion(r)}
          >
            <Text style={[styles.chipText, region === r && styles.chipTextActive]}>{r}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>이 지역에는 아직 글이 없어요.</Text>}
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
  tag: {
    backgroundColor: COLORS.background,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tagText: { fontSize: 11, color: COLORS.secondary },
  meta: { fontSize: 12, color: COLORS.textSecondary },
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
