export const content = {
  brand: '나란히',
  title: '나란히 - 시술 후 관리',
  skipToContent: '본문으로 이동',
  theme: {
    lightLabel: '라이트 모드로 전환',
    darkLabel: '다크 모드로 전환',
  },
  nav: [
    { label: '어려움', href: '#challenges' },
    { label: '나란히가 돕는 방법', href: '#solutions' },
    { label: '이용 흐름', href: '#flow' },
    { label: '자주 묻는 질문', href: '#faq' },
  ],
  hero: {
    title: '낯선 곳에서 받은 시술, 집에서도 이어지는 관리',
    description: '시술 후 가이드를 확인하고 경과를 기록하며, 병원과 채팅으로 소통해보세요.',
    cta: '대기자 등록하기',
  },
  challenges: {
    id: 'challenges',
    title: '시술 후에도 관리가 필요하지만, 다시 방문하기는 쉽지 않으니까요',
    items: [
      {
        title: '재방문이 어려워요',
        description: '병원과 거리가 멀어 시술 후 관리를 위해 다시 찾아가기 어렵습니다.',
      },
      {
        title: '사후관리를 받고 싶어요',
        description: '재방문이 어려운 상황에서도 시술 후 관리를 이어가고 싶습니다.',
      },
    ],
  },
  solutions: {
    id: 'solutions',
    title: '시술 후 관리, 나란히 이어가요',
    description: '병원의 사후관리 가이드와 내 경과 기록, 채팅을 한곳에서 이용해보세요.',
    cards: [
      {
        title: '병원 사후관리 가이드',
        description: '병원에서 안내한 시술 후 관리 가이드를 확인하세요.',
        icon: 'guide',
      },
      {
        title: '시술 후 경과 기록',
        description: '시술 후 진행 결과를 기록해두세요.',
        icon: 'record',
      },
      {
        title: '채팅',
        description: '궁금한 점은 채팅으로 남겨보세요.',
        icon: 'chat',
      },
    ],
  },
  flow: {
    id: 'flow',
    title: '필요한 관리 정보를 차근차근 확인해요',
    steps: [
      {
        title: '가이드 확인하기',
        description: '병원의 사후관리 가이드를 확인합니다.',
      },
      {
        title: '경과 기록하기',
        description: '시술 후 진행 결과를 기록합니다.',
      },
      {
        title: '채팅으로 소통하기',
        description: '궁금한 점을 채팅으로 남깁니다.',
      },
    ],
  },
  faq: {
    id: 'faq',
    title: '자주 묻는 질문',
    items: [
      {
        question: '나란히는 어떤 서비스를 제공하나요?',
        answer: '병원의 사후관리 가이드 확인, 시술 후 경과 기록, 병원과의 채팅을 한곳에서 이용할 수 있도록 돕는 서비스입니다.',
      },
      {
        question: '병원에 다시 방문하지 않아도 이용할 수 있나요?',
        answer: '네. 가이드 확인과 경과 기록, 채팅을 통해 재방문이 어려운 상황에서도 시술 후 관리를 이어갈 수 있습니다.',
      },
      {
        question: '시술 후 기록은 어디에 저장되나요?',
        answer: '나란히에 등록된 내 경과 기록은 서비스에서 관리할 수 있도록 준비 중입니다.',
      },
    ],
  },
  waitlist: {
    id: 'waitlist',
    title: '나란히의 소식을 가장 먼저 받아보세요',
    description: '출시 소식을 받아보고 싶다면 이메일을 등록해주세요.',
    inputLabel: '이메일 주소',
    buttonLabel: '등록하기',
    error: '올바른 이메일 주소를 입력해주세요.',
    done: '대기자 등록이 완료되었습니다.',
    countPrefix: '이 브라우저에서 등록된 대기자:',
    countSuffix: '명',
  },
  footer: {
    copyright: '나란히',
  },
}
