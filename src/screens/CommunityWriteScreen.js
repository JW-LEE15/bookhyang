import React, { useContext, useState } from 'react';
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

const REGION_MAX = 20;
const TITLE_MAX = 50;
const BODY_MAX = 1000;

export default function CommunityWriteScreen({ navigation }) {
  const { addPost } = useContext(CommunityContext);
  const { user } = useContext(AuthContext);
  const { padding, onLayout } = useKeyboardPadding();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [region, setRegion] = useState('');

  const submit = () => {
    if (!title.trim() || !body.trim()) {
      Alert.alert('입력 확인', '제목과 내용을 입력해 주세요.');
      return;
    }
    // 저장하지 않는 샘플: 화면 목록에만 추가
    addPost({
      id: `new-${Date.now()}`,
      nickname: user?.nickname?.trim() || '나',
      isMine: true,
      region: region.trim(), // 비어 있으면 상세에서 지역 줄을 숨긴다
      createdAt: new Date().toISOString(),
      title: title.trim(),
      body: body.trim(),
    });
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={[styles.flex, { paddingBottom: padding }]} onLayout={onLayout}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.label}>지역 (선택)</Text>
          <TextInput
            style={styles.input}
            value={region}
            onChangeText={setRegion}
            placeholder="예: 죽전동, 수지구청 근처"
            placeholderTextColor={COLORS.textSecondary}
            maxLength={REGION_MAX}
          />
          <Text style={styles.count}>
            {region.length}/{REGION_MAX}
          </Text>

          <Text style={styles.label}>제목</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="제목을 입력하세요"
            placeholderTextColor={COLORS.textSecondary}
            maxLength={TITLE_MAX}
          />
          <Text style={styles.count}>
            {title.length}/{TITLE_MAX}
          </Text>

          <Text style={styles.label}>내용</Text>
          <TextInput
            style={[styles.input, styles.bodyInput]}
            value={body}
            onChangeText={setBody}
            placeholder="내용을 입력하세요"
            placeholderTextColor={COLORS.textSecondary}
            maxLength={BODY_MAX}
            multiline
            textAlignVertical="top"
          />
          <Text style={styles.count}>
            {body.length}/{BODY_MAX}
          </Text>
        </ScrollView>

        <TouchableOpacity style={styles.submit} onPress={submit}>
          <Text style={styles.submitText}>등록</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 16 },
  label: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 8, marginTop: 8 },
  input: {
    backgroundColor: COLORS.cardBackground,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  bodyInput: { minHeight: 180 },
  count: { alignSelf: 'flex-end', fontSize: 12, color: COLORS.textSecondary, marginTop: 4 },
  submit: {
    backgroundColor: COLORS.primary,
    margin: 16,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
