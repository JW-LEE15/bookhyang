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
import { REGIONS } from '../mocks/communitySample';
import useKeyboardPadding from '../hooks/useKeyboardPadding';

const TITLE_MAX = 50;
const BODY_MAX = 1000;

export default function CommunityWriteScreen({ navigation }) {
  const { addPost } = useContext(CommunityContext);
  const { padding, onLayout } = useKeyboardPadding();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [region, setRegion] = useState(REGIONS[0]);

  const submit = () => {
    if (!title.trim() || !body.trim()) {
      Alert.alert('입력 확인', '제목과 내용을 입력해 주세요.');
      return;
    }
    // 저장하지 않는 샘플: 화면 목록에만 추가
    addPost({
      id: `new-${Date.now()}`,
      nickname: '나(샘플)',
      region,
      createdAt: new Date().toISOString(),
      title: title.trim(),
      body: body.trim(),
      commentCount: 0,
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
          <Text style={styles.label}>지역</Text>
          <View style={styles.chips}>
            {REGIONS.map((r) => (
              <TouchableOpacity
                key={r}
                style={[styles.chip, region === r && styles.chipActive]}
                onPress={() => setRegion(r)}
              >
                <Text style={[styles.chipText, region === r && styles.chipTextActive]}>{r}</Text>
              </TouchableOpacity>
            ))}
          </View>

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
  chips: { flexDirection: 'row', flexWrap: 'wrap' },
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
