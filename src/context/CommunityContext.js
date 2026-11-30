import React, { createContext, useCallback, useMemo, useState } from 'react';
import { SAMPLE_POSTS, getSampleComments } from '../mocks/communitySample';

// 커뮤니티 샘플 상태 (메모리에만 보관, 저장·서버 호출 없음)
// 댓글은 글마다 평평한 목록으로 보관한다. parentId가 있으면 그 댓글에 단 답글(1단계만).
// 댓글 수는 숫자를 따로 두지 않고 이 목록의 길이(댓글+답글)로 계산한다.
export const CommunityContext = createContext(null);

export function CommunityProvider({ children }) {
  const [posts, setPosts] = useState(SAMPLE_POSTS);
  const [commentsByPost, setCommentsByPost] = useState({});

  const addPost = useCallback((post) => {
    setPosts((prev) => [post, ...prev]);
  }, []);

  // 내가 쓴 글(isMine)은 더미 댓글 없이 0개로 시작하고, 초기 더미 글만 더미 댓글을 쓴다
  const baseComments = useCallback(
    (postId) => {
      const post = posts.find((p) => p.id === postId);
      return post?.isMine ? [] : getSampleComments(postId);
    },
    [posts]
  );

  const getComments = useCallback(
    (postId) => commentsByPost[postId] || baseComments(postId),
    [commentsByPost, baseComments]
  );

  const getCommentCount = useCallback((postId) => getComments(postId).length, [getComments]);

  // comment.parentId가 있으면 답글. 부모는 최상위 댓글이어야 한다(답글에 답글 불가).
  const addComment = useCallback(
    (postId, comment) => {
      const current = commentsByPost[postId] || baseComments(postId);
      if (comment.parentId) {
        const parent = current.find((c) => c.id === comment.parentId);
        if (!parent || parent.parentId) return;
      }
      setCommentsByPost((prev) => ({ ...prev, [postId]: [...current, comment] }));
    },
    [commentsByPost, baseComments]
  );

  // 내가 쓴 댓글/답글만 삭제. 댓글을 지우면 그 댓글의 답글도 함께 지운다.
  const deleteComment = useCallback(
    (postId, commentId) => {
      const current = commentsByPost[postId] || baseComments(postId);
      const target = current.find((c) => c.id === commentId);
      if (!target?.isMine) return;
      setCommentsByPost((prev) => ({
        ...prev,
        [postId]: current.filter((c) => c.id !== commentId && c.parentId !== commentId),
      }));
    },
    [commentsByPost, baseComments]
  );

  // 내가 쓴 글만 삭제할 수 있다 (더미 글은 무시)
  const deletePost = useCallback(
    (postId) => {
      const target = posts.find((p) => p.id === postId);
      if (!target?.isMine) return;
      setPosts((prev) => prev.filter((p) => p.id !== postId));
      setCommentsByPost((prev) => {
        const { [postId]: _removed, ...rest } = prev;
        return rest;
      });
    },
    [posts]
  );

  const value = useMemo(
    () => ({
      posts,
      addPost,
      getComments,
      getCommentCount,
      addComment,
      deleteComment,
      deletePost,
    }),
    [posts, addPost, getComments, getCommentCount, addComment, deleteComment, deletePost]
  );

  return <CommunityContext.Provider value={value}>{children}</CommunityContext.Provider>;
}
