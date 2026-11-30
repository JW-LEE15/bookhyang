// 커뮤니티 탭 샘플 데이터 (서버 연동 전 화면 확인용). 모든 닉네임·글은 가상입니다.

// 지도 중심 및 현재 위치(고정 샘플) 좌표 - 단국대학교 죽전캠퍼스
export const CAMPUS_CENTER = {
  latitude: 37.322742,
  longitude: 127.127719,
};

export const MY_LOCATION_LABEL = '단국대학교 죽전캠퍼스';

export const REGIONS = ['죽전', '수지구', '기흥구', '분당'];
export const REGION_FILTERS = ['전체', ...REGIONS];

const minutesAgo = (m) => new Date(Date.now() - m * 60 * 1000).toISOString();

// location: 중심(CAMPUS_CENTER) 주변에 흩어 배치한 글 위치 핀
export const SAMPLE_POSTS = [
  {
    id: 'p1',
    nickname: '책먹는고래',
    region: '죽전',
    createdAt: minutesAgo(12),
    title: '이번 주말 죽전에서 같이 읽기 모임 하실 분?',
    body: '토요일 오후 2시에 캠퍼스 근처 카페에서 소설 한 권을 같이 읽고 이야기 나눠요. 읽고 싶은 책이 있으면 댓글로 알려주세요!',
    commentCount: 4,
    location: { latitude: 37.3241, longitude: 127.1262 },
  },
  {
    id: 'p2',
    nickname: '밤마다독서',
    region: '수지구',
    createdAt: minutesAgo(55),
    title: '수지구 동네 서점 추천해 주세요',
    body: '조용하게 앉아서 읽을 수 있는 독립서점을 찾고 있어요. 아시는 곳 있으면 공유 부탁드립니다.',
    commentCount: 3,
    location: { latitude: 37.3205, longitude: 127.1311 },
  },
  {
    id: 'p3',
    nickname: '낮은책장',
    region: '기흥구',
    createdAt: minutesAgo(130),
    title: '나눔합니다: 에세이 문고본 5권',
    body: '이사하면서 정리하는 책이에요. 상태 좋은 에세이 문고본 다섯 권, 필요하신 분 연락 주세요.',
    commentCount: 5,
    location: { latitude: 37.3178, longitude: 127.1239 },
  },
  {
    id: 'p4',
    nickname: '종이냄새',
    region: '분당',
    createdAt: minutesAgo(260),
    title: '분당 쪽 평일 저녁 독서 모임 있나요?',
    body: '퇴근하고 한 시간 정도 조용히 읽고 짧게 이야기하는 모임을 찾고 있어요.',
    commentCount: 2,
    location: { latitude: 37.3269, longitude: 127.1325 },
  },
  {
    id: 'p5',
    nickname: '느린독자',
    region: '죽전',
    createdAt: minutesAgo(24 * 60),
    title: '도서관 열람실 자리 꿀팁 공유',
    body: '시험 기간 아니어도 오후엔 창가 자리가 금방 차더라고요. 오전 일찍이 제일 여유로워요.',
    commentCount: 1,
    location: { latitude: 37.3252, longitude: 127.1293 },
  },
  {
    id: 'p6',
    nickname: '별빛서재',
    region: '수지구',
    createdAt: minutesAgo(30 * 60),
    title: '《데미안》 같이 읽으실 분 계신가요',
    body: '천천히 한 챕터씩 읽고 소감을 나누고 싶어요. 부담 없이 오세요.',
    commentCount: 6,
    location: { latitude: 37.3219, longitude: 127.1214 },
  },
  {
    id: 'p7',
    nickname: '골목책방지기',
    region: '기흥구',
    createdAt: minutesAgo(2 * 24 * 60),
    title: '기흥 근처 북카페 후기',
    body: '음료도 괜찮고 좌석 간격이 넓어서 오래 앉아 있기 좋았어요. 콘센트도 많아요.',
    commentCount: 2,
    location: { latitude: 37.3157, longitude: 127.1281 },
  },
  {
    id: 'p8',
    nickname: '구름한줄',
    region: '분당',
    createdAt: minutesAgo(3 * 24 * 60),
    title: '다 읽은 책 교환해요',
    body: '소설 위주로 가지고 있어요. 비슷한 분량의 책과 바꾸고 싶습니다.',
    commentCount: 3,
    location: { latitude: 37.3296, longitude: 127.1348 },
  },
  {
    id: 'p9',
    nickname: '새벽필사',
    region: '죽전',
    createdAt: minutesAgo(5 * 24 * 60),
    title: '필사 모임 인원 모집 (소규모)',
    body: '좋아하는 문장을 필사하고 사진으로 공유하는 가벼운 모임이에요.',
    commentCount: 4,
    location: { latitude: 37.3231, longitude: 127.1302 },
  },
];

// 게시글 id별 댓글
export const SAMPLE_COMMENTS = {
  p1: [
    { id: 'c1', nickname: '잔잔한오후', createdAt: minutesAgo(9), content: '참여하고 싶어요! 가볍게 읽을 수 있는 책이면 좋겠어요.' },
    { id: 'c2', nickname: '밤마다독서', createdAt: minutesAgo(7), content: '시간 괜찮네요. 장소 정해지면 알려주세요.' },
    { id: 'c3', nickname: '작은책갈피', createdAt: minutesAgo(5), content: '단편집은 어떨까요?' },
    { id: 'c4', nickname: '책먹는고래', createdAt: minutesAgo(2), content: '좋아요, 단편집으로 후보 정리해서 올릴게요.' },
  ],
  p2: [
    { id: 'c1', nickname: '낮은책장', createdAt: minutesAgo(40), content: '골목 안쪽에 작은 서점이 하나 있어요. 분위기 차분합니다.' },
    { id: 'c2', nickname: '느린독자', createdAt: minutesAgo(30), content: '저도 궁금했는데 같이 정보 모아봐요.' },
    { id: 'c3', nickname: '구름한줄', createdAt: minutesAgo(10), content: '주말엔 사람이 적어서 추천해요.' },
  ],
};

// 샘플이 없는 글에 쓰는 기본 댓글 (3~5개 기준 충족용)
export const DEFAULT_COMMENTS = [
  { id: 'd1', nickname: '잔잔한오후', createdAt: minutesAgo(180), content: '좋은 글 감사해요. 저도 관심 있어요.' },
  { id: 'd2', nickname: '작은책갈피', createdAt: minutesAgo(120), content: '다음에 비슷한 글 또 올려주세요!' },
  { id: 'd3', nickname: '별빛서재', createdAt: minutesAgo(60), content: '공감합니다. 같이 이야기 나누면 좋겠네요.' },
];

export const getSampleComments = (postId) => SAMPLE_COMMENTS[postId] || DEFAULT_COMMENTS;
