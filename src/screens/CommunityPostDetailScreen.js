import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { COLORS } from '../constants/theme';
import { CommunityContext } from '../context/CommunityContext';
import useKeyboardPadding from '../hooks/useKeyboardPadding';
import { formatTimeAgo } from '../utils/timeAgo';

const COMMENT_MAX = 200;

export default function CommunityPostDetailScreen({ route }) {
  const { postId } = route.params;
  const { posts, getComments, addComment } = useContext(CommunityContext);
  const { padding, onLayout } = useKeyboardPadding();
  const [text, setText] = useState('');

  const post = posts.find((p) => p.id === postId);
  const comments = getComments(postId);

  if (!post) {
    return (
      <View style={styles.center}>
        <Text style={styles.meta}>게시글을 찾을 수 없어요.</Text>
      </View>
    );
  }

  const submitComment = () => {
    const content = text.trim();
    if (!content) return;
    // 화면에만 추가 (저장·서버 호출 없음)
    addComment(postId, {
      id: `nc-${Date.now()}`,
      nickname: '나(샘플)',
      createdAt: new Date().toISOString(),
      content,
    });
    setText('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={[styles.flex, { paddingBottom: padding }]} onLayout={onLayout}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.metaRow}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{post.region}</Text>
            </View>
            <Text style={styles.meta}>
              {post.nickname} · {formatTimeAgo(post.createdAt)}
            </Text>
          </View>
          <Text style={styles.title}>{post.title}</Text>
          <Text style={styles.body}>{post.body}</Text>

          <Text style={styles.commentHeader}>댓글 {comments.length}</Text>
          {comments.map((c) => (
            <View key={c.id} style={styles.comment}>
              <Text style={styles.commentNick}>
                {c.nickname} <Text style={styles.meta}>· {formatTimeAgo(c.createdAt)}</Text>
              </Text>
              <Text style={styles.commentBody}>{c.content}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder="댓글을 입력하세요"
            placeholderTextColor={COLORS.textSecondary}
            maxLength={COMMENT_MAX}
          />
          <TouchableOpacity style={styles.send} onPress={submitComment}>
            <Text style={styles.sendText}>등록</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.count}>
          {text.length}/{COMMENT_MAX}
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.background },
  content: { padding: 16 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  tag: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tagText: { fontSize: 11, color: COLORS.secondary },
  meta: { fontSize: 12, color: COLORS.textSecondary },
  title: { fontSize: 19, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 12 },
  body: { fontSize: 15, lineHeight: 23, color: COLORS.textPrimary },
  commentHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: 24,
    marginBottom: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  comment: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    marginBottom: 8,
  },
  commentNick: { fontSize: 13, fontWeight: '600', color: COLORS.secondary, marginBottom: 4 },
  commentBody: { fontSize: 14, lineHeight: 20, color: COLORS.textPrimary },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.cardBackground,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: COLORS.textPrimary,
    backgroundColor: COLORS.background,
  },
  send: {
    marginLeft: 8,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  sendText: { color: '#FFFFFF', fontWeight: '600' },
  count: {
    textAlign: 'right',
    fontSize: 11,
    color: COLORS.textSecondary,
    paddingHorizontal: 12,
    paddingBottom: 6,
    backgroundColor: COLORS.cardBackground,
  },
});
