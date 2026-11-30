import React, { createContext, useCallback, useMemo, useState } from 'react';
import { SAMPLE_POSTS, getSampleComments } from '../mocks/communitySample';

// 커뮤니티 샘플 상태 (메모리에만 보관, 저장·서버 호출 없음)
export const CommunityContext = createContext(null);

export function CommunityProvider({ children }) {
  const [posts, setPosts] = useState(SAMPLE_POSTS);
  const [commentsByPost, setCommentsByPost] = useState({});

  const addPost = useCallback((post) => {
    setPosts((prev) => [post, ...prev]);
  }, []);

  const getComments = useCallback(
    (postId) => commentsByPost[postId] || getSampleComments(postId),
    [commentsByPost]
  );

  const addComment = useCallback((postId, comment) => {
    setCommentsByPost((prev) => ({
      ...prev,
      [postId]: [...(prev[postId] || getSampleComments(postId)), comment],
    }));
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, commentCount: p.commentCount + 1 } : p))
    );
  }, []);

  const value = useMemo(
    () => ({ posts, addPost, getComments, addComment }),
    [posts, addPost, getComments, addComment]
  );

  return <CommunityContext.Provider value={value}>{children}</CommunityContext.Provider>;
}
