// 커뮤니티 탭 샘플 데이터 (서버 연동 전 화면 확인용). 모든 닉네임·글은 가상입니다.

// 지도 중심 및 현재 위치(고정 샘플) 좌표 - 단국대학교 죽전캠퍼스
export const CAMPUS_CENTER = {
  latitude: 37.322742,
  longitude: 127.127719,
};

export const MY_LOCATION_LABEL = '단국대학교 죽전캠퍼스';

const minutesAgo = (m) => new Date(Date.now() - m * 60 * 1000).toISOString();

// CAMPUS_CENTER에서 방위각(북=0°, 동=90°)·거리(km)만큼 떨어진 좌표.
// 글 핀을 중심 주변에 흩어 배치하는 데 쓴다.
const at = (bearingDeg, distanceKm) => {
  const rad = (bearingDeg * Math.PI) / 180;
  const dLat = (distanceKm * Math.cos(rad)) / 111.0;
  const dLng =
    (distanceKm * Math.sin(rad)) /
    (111.0 * Math.cos((CAMPUS_CENTER.latitude * Math.PI) / 180));
  return {
    latitude: Number((CAMPUS_CENTER.latitude + dLat).toFixed(5)),
    longitude: Number((CAMPUS_CENTER.longitude + dLng).toFixed(5)),
  };
};

// 최신 글이 위. location은 CAMPUS_CENTER 기준 반경 10km 안.
// 초기 화면(반경 약 1km)에 보이는 글: p1, p5, p9 / 나머지는 방향·거리를 나눠 배치.
// 지역 태그는 대략의 방향에 맞춘다 (죽전: 가까이, 수지구: 서·북서, 기흥구: 남·동, 분당: 북·북동).
export const SAMPLE_POSTS = [
  {
    id: 'p1',
    nickname: '책먹는고래',
    region: '죽전',
    createdAt: minutesAgo(12),
    title: '이번 주말 죽전에서 같이 읽기 모임 하실 분?',
    body: '토요일 오후 2시에 캠퍼스 근처 카페에서 소설 한 권을 같이 읽고 이야기 나눠요. 읽고 싶은 책이 있으면 댓글로 알려주세요!',
    location: at(330, 0.3),
  },
  {
    id: 'p10',
    nickname: '푸른책등',
    region: '수지구',
    createdAt: minutesAgo(35),
    title: '수지구청 근처 소설책 나눔 모임 열어요',
    body: '읽고 난 소설책을 돌려 읽는 작은 모임이에요. 한 권씩 가져와서 마음에 드는 책과 바꿔 가요.',
    location: at(315, 2.6),
  },
  {
    id: 'p2',
    nickname: '밤마다독서',
    region: '수지구',
    createdAt: minutesAgo(55),
    title: '수지구 동네 서점 추천해 주세요',
    body: '조용하게 앉아서 읽을 수 있는 독립서점을 찾고 있어요. 아시는 곳 있으면 공유 부탁드립니다.',
    location: at(285, 1.8),
  },
  {
    id: 'p11',
    nickname: '호수한권',
    region: '기흥구',
    createdAt: minutesAgo(90),
    title: '기흥호수 산책하며 낭독하는 모임',
    body: '주말 아침에 호수 둘레길을 걸으며 짧은 글을 돌아가며 소리 내어 읽어요. 편한 신발만 챙겨 오세요.',
    location: at(160, 8.2),
  },
  {
    id: 'p3',
    nickname: '낮은책장',
    region: '기흥구',
    createdAt: minutesAgo(130),
    title: '나눔합니다: 에세이 문고본 5권',
    body: '이사하면서 정리하는 책이에요. 상태 좋은 에세이 문고본 다섯 권, 필요하신 분 연락 주세요.',
    location: at(190, 3.2),
  },
  {
    id: 'p12',
    nickname: '한낮의문장',
    region: '분당',
    createdAt: minutesAgo(190),
    title: '판교 쪽 점심시간 독서 모임 멤버 구해요',
    body: '점심 먹고 남는 30분 동안 각자 책을 읽고 한 줄씩 공유하는 가벼운 모임이에요.',
    location: at(355, 5.2),
  },
  {
    id: 'p4',
    nickname: '종이냄새',
    region: '분당',
    createdAt: minutesAgo(260),
    title: '분당 쪽 평일 저녁 독서 모임 있나요?',
    body: '퇴근하고 한 시간 정도 조용히 읽고 짧게 이야기하는 모임을 찾고 있어요.',
    location: at(25, 7.5),
  },
  {
    id: 'p13',
    nickname: '서가산책',
    region: '수지구',
    createdAt: minutesAgo(600),
    title: '수지 도서관 신간 같이 빌려 읽어요',
    body: '신간은 대출 대기가 길어서, 각자 다른 책을 빌려 서로 돌려 읽으면 어떨까 해요.',
    location: at(270, 6.8),
  },
  {
    id: 'p5',
    nickname: '느린독자',
    region: '죽전',
    createdAt: minutesAgo(24 * 60),
    title: '도서관 열람실 자리 꿀팁 공유',
    body: '시험 기간 아니어도 오후엔 창가 자리가 금방 차더라고요. 오전 일찍이 제일 여유로워요.',
    location: at(60, 0.45),
  },
  {
    id: 'p6',
    nickname: '별빛서재',
    region: '수지구',
    createdAt: minutesAgo(30 * 60),
    title: '《데미안》 같이 읽으실 분 계신가요',
    body: '천천히 한 챕터씩 읽고 소감을 나누고 싶어요. 부담 없이 오세요.',
    location: at(245, 4.5),
  },
  {
    id: 'p14',
    nickname: '노을서재',
    region: '기흥구',
    createdAt: minutesAgo(40 * 60),
    title: '기흥역 근처 조용한 스터디 카페 추천',
    body: '책 읽기 좋은 조용한 스터디 카페를 찾았어요. 자리 간격이 넓고 대화 금지 구역이 따로 있어요.',
    location: at(95, 4.0),
  },
  {
    id: 'p7',
    nickname: '골목책방지기',
    region: '기흥구',
    createdAt: minutesAgo(2 * 24 * 60),
    title: '기흥 근처 북카페 후기',
    body: '음료도 괜찮고 좌석 간격이 넓어서 오래 앉아 있기 좋았어요. 콘센트도 많아요.',
    location: at(135, 6.0),
  },
  {
    id: 'p15',
    nickname: '연필과책',
    region: '기흥구',
    createdAt: minutesAgo(60 * 60),
    title: '독서 기록, 앱이 편하세요 손글씨가 편하세요?',
    body: '요즘 독서 기록을 어디에 남기시나요? 저는 앱과 노트를 번갈아 쓰다가 고민이 생겼어요.',
    location: at(225, 9.0),
  },
  {
    id: 'p8',
    nickname: '구름한줄',
    region: '분당',
    createdAt: minutesAgo(3 * 24 * 60),
    title: '다 읽은 책 교환해요',
    body: '소설 위주로 가지고 있어요. 비슷한 분량의 책과 바꾸고 싶습니다.',
    location: at(55, 9.0),
  },
  {
    id: 'p16',
    nickname: '골목산책자',
    region: '죽전',
    createdAt: minutesAgo(4 * 24 * 60),
    title: '죽전역 근처 헌책방 발견했어요',
    body: '골목 안쪽에 오래된 헌책방이 있더라고요. 절판된 문고본이 꽤 많아서 구경하기 좋아요.',
    location: at(200, 1.5),
  },
  {
    id: 'p9',
    nickname: '새벽필사',
    region: '죽전',
    createdAt: minutesAgo(5 * 24 * 60),
    title: '필사 모임 인원 모집 (소규모)',
    body: '좋아하는 문장을 필사하고 사진으로 공유하는 가벼운 모임이에요.',
    location: at(120, 0.7),
  },
];

// 게시글 id별 댓글 (댓글 수는 이 목록의 길이로 계산한다 - 숫자를 따로 적지 않는다)
// parentId가 있으면 그 댓글에 단 답글 (1단계만)
export const SAMPLE_COMMENTS = {
  p1: [
    { id: 'p1-c1', nickname: '잔잔한오후', createdAt: minutesAgo(9), content: '참여하고 싶어요! 가볍게 읽을 수 있는 책이면 좋겠어요.' },
    { id: 'p1-c2', parentId: 'p1-c1', nickname: '책먹는고래', createdAt: minutesAgo(8), content: '환영해요! 얇은 소설 위주로 골라볼게요.' },
    { id: 'p1-c3', nickname: '밤마다독서', createdAt: minutesAgo(7), content: '시간 괜찮네요. 장소 정해지면 알려주세요.' },
    { id: 'p1-c4', nickname: '작은책갈피', createdAt: minutesAgo(5), content: '단편집은 어떨까요?' },
  ],
  p2: [
    { id: 'p2-c1', nickname: '낮은책장', createdAt: minutesAgo(40), content: '골목 안쪽에 작은 서점이 하나 있어요. 분위기 차분합니다.' },
    { id: 'p2-c2', nickname: '느린독자', createdAt: minutesAgo(30), content: '저도 궁금했는데 같이 정보 모아봐요.' },
    { id: 'p2-c3', parentId: 'p2-c1', nickname: '밤마다독서', createdAt: minutesAgo(20), content: '오, 위치 조금만 더 알려주실 수 있나요?' },
  ],
  p3: [
    { id: 'p3-c1', nickname: '잔잔한오후', createdAt: minutesAgo(110), content: '혹시 아직 남아 있나요? 두 권 받고 싶어요.' },
    { id: 'p3-c2', parentId: 'p3-c1', nickname: '낮은책장', createdAt: minutesAgo(100), content: '네, 남아 있어요! 쪽지 드릴게요.' },
    { id: 'p3-c3', nickname: '별빛서재', createdAt: minutesAgo(90), content: '나눔 감사합니다. 좋은 마음이 전해져요.' },
  ],
  p4: [
    { id: 'p4-c1', nickname: '작은책갈피', createdAt: minutesAgo(240), content: '저도 평일 저녁 모임 찾고 있었어요.' },
    { id: 'p4-c2', nickname: '구름한줄', createdAt: minutesAgo(200), content: '요일은 화·목 중에 하나면 좋겠어요.' },
    { id: 'p4-c3', parentId: 'p4-c2', nickname: '종이냄새', createdAt: minutesAgo(180), content: '화요일 저녁으로 생각 중이에요.' },
  ],
  p5: [
    { id: 'p5-c1', nickname: '새벽필사', createdAt: minutesAgo(23 * 60), content: '창가 자리 정보 감사해요!' },
    { id: 'p5-c2', nickname: '별빛서재', createdAt: minutesAgo(22 * 60), content: '오전 일찍 가보니 정말 여유롭더라고요.' },
    { id: 'p5-c3', parentId: 'p5-c2', nickname: '느린독자', createdAt: minutesAgo(21 * 60), content: '맞아요, 콘센트 있는 자리도 오전엔 비어 있어요.' },
  ],
  p6: [
    { id: 'p6-c1', nickname: '잔잔한오후', createdAt: minutesAgo(29 * 60), content: '데미안 오랜만에 다시 읽고 싶었어요. 참여할게요.' },
    { id: 'p6-c2', nickname: '낮은책장', createdAt: minutesAgo(28 * 60), content: '첫 챕터는 언제까지 읽어올까요?' },
    { id: 'p6-c3', parentId: 'p6-c2', nickname: '별빛서재', createdAt: minutesAgo(27 * 60), content: '다음 주 이 시간쯤 어떠세요?' },
    { id: 'p6-c4', nickname: '작은책갈피', createdAt: minutesAgo(26 * 60), content: '저는 번역본이 달라서 구절이 다를 수 있겠네요.' },
    { id: 'p6-c5', parentId: 'p6-c4', nickname: '별빛서재', createdAt: minutesAgo(25 * 60), content: '오히려 비교해 보면 재미있을 것 같아요!' },
  ],
  p7: [
    { id: 'p7-c1', nickname: '느린독자', createdAt: minutesAgo(46 * 60), content: '후기 보고 가보고 싶어졌어요.' },
    { id: 'p7-c2', nickname: '밤마다독서', createdAt: minutesAgo(45 * 60), content: '주말엔 좀 붐비나요?' },
    { id: 'p7-c3', parentId: 'p7-c2', nickname: '골목책방지기', createdAt: minutesAgo(44 * 60), content: '일요일 오전은 한적한 편이에요.' },
  ],
  p8: [
    { id: 'p8-c1', nickname: '낮은책장', createdAt: minutesAgo(70 * 60), content: '어떤 소설들 있나요? 목록 알려주세요.' },
    { id: 'p8-c2', parentId: 'p8-c1', nickname: '구름한줄', createdAt: minutesAgo(69 * 60), content: '현대 한국 소설 위주예요. 쪽지로 보내드릴게요.' },
    { id: 'p8-c3', nickname: '잔잔한오후', createdAt: minutesAgo(68 * 60), content: '교환 좋은 아이디어네요.' },
  ],
  p9: [
    { id: 'p9-c1', nickname: '느린독자', createdAt: minutesAgo(5 * 24 * 60 - 120), content: '필사 노트는 어떤 걸 쓰시나요?' },
    { id: 'p9-c2', parentId: 'p9-c1', nickname: '새벽필사', createdAt: minutesAgo(5 * 24 * 60 - 100), content: '줄 간격 넓은 노트가 편해요.' },
    { id: 'p9-c3', nickname: '별빛서재', createdAt: minutesAgo(5 * 24 * 60 - 80), content: '소규모라 부담 없어서 좋아요. 신청합니다.' },
  ],
  p10: [
    { id: 'p10-c1', nickname: '잔잔한오후', createdAt: minutesAgo(30), content: '책 바꿔 읽는 모임 좋네요. 몇 권까지 가져가도 되나요?' },
    { id: 'p10-c2', parentId: 'p10-c1', nickname: '푸른책등', createdAt: minutesAgo(25), content: '한 번에 두 권까지 괜찮아요!' },
    { id: 'p10-c3', nickname: '서가산책', createdAt: minutesAgo(18), content: '저도 읽은 소설 몇 권 가져갈게요.' },
  ],
  p11: [
    { id: 'p11-c1', nickname: '노을서재', createdAt: minutesAgo(80), content: '호수에서 낭독이라니 분위기 좋을 것 같아요.' },
    { id: 'p11-c2', nickname: '연필과책', createdAt: minutesAgo(70), content: '비 오면 어떻게 하나요?' },
    { id: 'p11-c3', parentId: 'p11-c2', nickname: '호수한권', createdAt: minutesAgo(60), content: '우천 시에는 근처 카페로 옮겨요.' },
    { id: 'p11-c4', nickname: '느린독자', createdAt: minutesAgo(45), content: '다음 주 일정 올라오면 알려주세요!' },
  ],
  p12: [
    { id: 'p12-c1', nickname: '종이냄새', createdAt: minutesAgo(180), content: '점심시간 30분이면 부담 없겠네요.' },
    { id: 'p12-c2', parentId: 'p12-c1', nickname: '한낮의문장', createdAt: minutesAgo(170), content: '맞아요, 가볍게 시작해 보려고요.' },
    { id: 'p12-c3', nickname: '구름한줄', createdAt: minutesAgo(150), content: '장소는 어디로 생각하세요?' },
  ],
  p13: [
    { id: 'p13-c1', nickname: '푸른책등', createdAt: minutesAgo(590), content: '돌려 읽기 아이디어 좋아요. 참여할게요.' },
    { id: 'p13-c2', nickname: '낮은책장', createdAt: minutesAgo(560), content: '반납 기한은 어떻게 맞추죠?' },
    { id: 'p13-c3', parentId: 'p13-c2', nickname: '서가산책', createdAt: minutesAgo(540), content: '대출 기간 안에 서로 전달하는 걸로 해요.' },
  ],
  p14: [
    { id: 'p14-c1', nickname: '잔잔한오후', createdAt: minutesAgo(39 * 60), content: '이용 요금이 어느 정도예요?' },
    { id: 'p14-c2', parentId: 'p14-c1', nickname: '노을서재', createdAt: minutesAgo(38 * 60), content: '시간당 3천 원대였어요.' },
    { id: 'p14-c3', nickname: '별빛서재', createdAt: minutesAgo(37 * 60), content: '대화 금지 구역이 있다니 마음에 들어요.' },
  ],
  p15: [
    { id: 'p15-c1', nickname: '새벽필사', createdAt: minutesAgo(59 * 60), content: '저는 손글씨 쪽이에요. 손에 남는 느낌이 좋아서요.' },
    { id: 'p15-c2', nickname: '골목책방지기', createdAt: minutesAgo(58 * 60), content: '검색하기 편해서 앱을 써요.' },
    { id: 'p15-c3', parentId: 'p15-c2', nickname: '연필과책', createdAt: minutesAgo(57 * 60), content: '검색은 확실히 앱이 편하죠.' },
  ],
  p16: [
    { id: 'p16-c1', nickname: '느린독자', createdAt: minutesAgo(4 * 24 * 60 - 60), content: '위치가 어디쯤인가요? 가보고 싶어요.' },
    { id: 'p16-c2', parentId: 'p16-c1', nickname: '골목산책자', createdAt: minutesAgo(4 * 24 * 60 - 40), content: '역에서 도보 5분 정도, 작은 간판이 있어요.' },
    { id: 'p16-c3', nickname: '책먹는고래', createdAt: minutesAgo(4 * 24 * 60 - 20), content: '절판 문고본 찾는 중이었는데 기대되네요.' },
  ],
};

// 해당 글의 더미 댓글 (없으면 빈 목록)
export const getSampleComments = (postId) => SAMPLE_COMMENTS[postId] || [];
