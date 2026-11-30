import React, { useContext, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { COLORS } from '../constants/theme';
import { CommunityContext } from '../context/CommunityContext';
import { AuthContext } from '../context/AuthContext';
import useKeyboardPadding from '../hooks/useKeyboardPadding';
import { formatTimeAgo } from '../utils/timeAgo';

const COMMENT_MAX = 200;

export default function CommunityPostDetailScreen({ route, navigation }) {
  const { postId } = route.params;
  const { posts, getComments, addComment, deleteComment, deletePost } = useContext(CommunityContext);
  const { user } = useContext(AuthContext);
  const { padding, onLayout } = useKeyboardPadding();
  const [text, setText] = useState('');
  // 답글 모드: { id, nickname } (최상위 댓글만 대상)
  const [replyTarget, setReplyTarget] = useState(null);
  const inputRef = useRef(null);

  const post = posts.find((p) => p.id === postId);
  const comments = getComments(postId);

  // 최상위 댓글 아래에 그 답글을 붙여 순서대로 나열 (답글은 1단계만)
  const ordered = useMemo(() => {
    const top = comments.filter((c) => !c.parentId);
    const replies = comments.filter((c) => c.parentId);
    return top.flatMap((c) => [c, ...replies.filter((r) => r.parentId === c.id)]);
  }, [comments]);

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
      nickname: user?.nickname?.trim() || '나',
      createdAt: new Date().toISOString(),
      content,
      isMine: true,
      ...(replyTarget ? { parentId: replyTarget.id } : {}),
    });
    setText('');
    setReplyTarget(null);
  };

  const startReply = (c) => {
    setReplyTarget({ id: c.id, nickname: c.nickname });
    inputRef.current?.focus();
  };

  const confirmDeleteComment = (c) => {
    const isReply = !!c.parentId;
    Alert.alert(
      isReply ? '답글 삭제' : '댓글 삭제',
      isReply ? '이 답글을 삭제할까요?' : '이 댓글을 삭제할까요? 달린 답글도 함께 삭제돼요.',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '삭제',
          style: 'destructive',
          onPress: () => {
            if (replyTarget?.id === c.id) setReplyTarget(null);
            deleteComment(postId, c.id);
          },
        },
      ]
    );
  };

  const confirmDelete = () => {
    Alert.alert('글 삭제', '이 글을 삭제할까요?', [
      { text: '취소', style: 'cancel' },
      {
        text: '삭제',
        style: 'destructive',
        onPress: () => {
          navigation.goBack();
          deletePost(postId);
        },
      },
    ]);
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
            {!!post.region && (
              <View style={styles.tag}>
                <Text style={styles.tagText}>{post.region}</Text>
              </View>
            )}
            <Text style={styles.meta}>
              {post.nickname} · {formatTimeAgo(post.createdAt)}
            </Text>
            {post.isMine && (
              <TouchableOpacity style={styles.deleteBtn} onPress={confirmDelete}>
                <Text style={styles.deleteText}>삭제</Text>
              </TouchableOpacity>
            )}
          </View>
          <Text style={styles.title}>{post.title}</Text>
          <Text style={styles.body}>{post.body}</Text>

          <Text style={styles.commentHeader}>댓글 {comments.length}</Text>
          {ordered.map((c) => (
            <View key={c.id} style={[styles.comment, c.parentId && styles.reply]}>
              <Text style={styles.commentNick}>
                {c.nickname} <Text style={styles.meta}>· {formatTimeAgo(c.createdAt)}</Text>
              </Text>
              <Text style={styles.commentBody}>{c.content}</Text>
              <View style={styles.actions}>
                {!c.parentId && (
                  <TouchableOpacity onPress={() => startReply(c)}>
                    <Text style={styles.actionText}>답글</Text>
                  </TouchableOpacity>
                )}
                {c.isMine && (
                  <TouchableOpacity onPress={() => confirmDeleteComment(c)}>
                    <Text style={[styles.actionText, styles.actionDelete]}>삭제</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))}
        </ScrollView>

        {replyTarget && (
          <View style={styles.replyBar}>
            <Text style={styles.replyBarText} numberOfLines={1}>
              @{replyTarget.nickname}에게 답글
            </Text>
            <TouchableOpacity onPress={() => setReplyTarget(null)}>
              <Text style={styles.replyCancel}>취소</Text>
            </TouchableOpacity>
          </View>
        )}
        <View style={styles.inputRow}>
          <TextInput
            ref={inputRef}
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder={replyTarget ? '답글을 입력하세요' : '댓글을 입력하세요'}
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
  deleteBtn: { marginLeft: 'auto', paddingHorizontal: 10, paddingVertical: 4 },
  deleteText: { fontSize: 13, color: COLORS.accent, fontWeight: '600' },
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
  reply: { marginLeft: 24, backgroundColor: COLORS.background },
  actions: { flexDirection: 'row', marginTop: 6 },
  actionText: { fontSize: 12, color: COLORS.textSecondary, marginRight: 14, fontWeight: '600' },
  actionDelete: { color: COLORS.accent },
  replyBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  replyBarText: { flex: 1, fontSize: 13, color: COLORS.secondary, fontWeight: '600' },
  replyCancel: { fontSize: 13, color: COLORS.textSecondary, paddingLeft: 12 },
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
