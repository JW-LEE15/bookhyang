import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CommunityProvider } from '../context/CommunityContext';
import CommunityListScreen from './CommunityListScreen';
import CommunityWriteScreen from './CommunityWriteScreen';
import CommunityPostDetailScreen from './CommunityPostDetailScreen';

const Stack = createNativeStackNavigator();

// 커뮤니티 탭: 목록 → 글쓰기 / 상세 (샘플 데이터, 메모리에만 보관)
export default function CommunityScreen() {
  return (
    <CommunityProvider>
      <Stack.Navigator>
        <Stack.Screen
          name="CommunityList"
          component={CommunityListScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="CommunityWrite"
          component={CommunityWriteScreen}
          options={{ title: '글쓰기' }}
        />
        <Stack.Screen
          name="CommunityPostDetail"
          component={CommunityPostDetailScreen}
          options={{ title: '게시글' }}
        />
      </Stack.Navigator>
    </CommunityProvider>
  );
}
