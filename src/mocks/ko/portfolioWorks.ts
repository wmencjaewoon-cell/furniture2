import type { PortfolioWork } from '@/pages/portfolio/types';

export const koPortfolioWorks: PortfolioWork[] = [
  {
    id: 'hannam-walnut-table', category: 'dining', title: '한남 월넛 다이닝', location: '서울 한남동', year: '2026',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1400&q=85'],
    story: ['세 세대가 한 식탁에 모이는 가족을 위해 길이 2.8미터의 월넛 테이블을 설계했습니다. 양 끝의 시야가 막히지 않도록 다리의 각도와 위치를 수차례 조정했습니다.', '북미산 블랙 월넛의 짙은 결을 한 장처럼 이어 붙이고, 손이 자주 닿는 모서리는 완만한 곡면으로 다듬었습니다. 시간이 갈수록 빛이 깊어지는 천연 오일 마감입니다.'],
    info: { location: '서울 용산구 한남동', year: '2026', designer: '우명건축' }
  },
  {
    id: 'seongsu-oak-lounge', category: 'living', title: '성수 오크 라운지', location: '서울 성수동', year: '2026',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1400&q=85'],
    story: ['낮은 창으로 들어오는 빛과 한강 조망을 가리지 않는 거실을 만들었습니다. 수납장은 벽의 수평선에 맞춰 낮게 두고, 소파 프레임은 바닥에서 살짝 떠 보이도록 설계했습니다.', '화이트 오크의 밝은 톤과 리넨 패브릭을 조합해 계절의 변화가 자연스럽게 드러나는 차분한 라운지를 완성했습니다.'],
    info: { location: '서울 성동구 성수동', year: '2026', designer: '우명건축' }
  },
  {
    id: 'yangpyeong-quiet-bedroom', category: 'bedroom', title: '양평 고요의 침실', location: '경기 양평', year: '2025',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=1400&q=85'],
    story: ['숲을 마주한 침실이 온전히 쉬는 공간이 되도록 시각적 요소를 최소화했습니다. 침대와 협탁, 헤드보드를 하나의 연속된 선으로 연결했습니다.', '국내산 참나무의 옹이와 색 차이를 숨기지 않고 배치해 창밖 풍경과 자연스럽게 이어지도록 했습니다.'],
    info: { location: '경기 양평군 서종면', year: '2025', designer: '우명건축' }
  },
  {
    id: 'pangyo-founder-office', category: 'office', title: '판교 파운더스 룸', location: '경기 판교', year: '2025',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=85'],
    story: ['집중과 대화가 함께 일어나는 창업자의 방을 위해 업무 테이블과 미팅 테이블의 기능을 하나로 통합했습니다.', '케이블과 전원 장치를 상판 내부에 숨기고, 서류 수납은 손을 뻗는 범위 안에 정돈했습니다. 월넛과 가죽의 절제된 조합이 공간에 신뢰감을 더합니다.'],
    info: { location: '경기 성남시 판교', year: '2025', designer: '우명건축' }
  },
  {
    id: 'bukchon-tea-room', category: 'hospitality', title: '북촌 차경', location: '서울 북촌', year: '2025',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1578898887932-dce23a595ad4?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1545048702-79362596cdc9?auto=format&fit=crop&w=1400&q=85'],
    story: ['한옥의 낮은 처마와 마당을 바라보며 차를 마시는 경험을 중심에 두었습니다. 기존 기둥 사이에 가구를 끼워 넣듯 배치해 오래된 건축을 해치지 않았습니다.', '느티나무의 선명한 결은 얇은 차탁과 수납장의 단정한 선으로 풀어냈습니다.'],
    info: { location: '서울 종로구 가회동', year: '2025', designer: '우명건축' }
  },
  {
    id: 'jeju-stay-bench', category: 'hospitality', title: '제주 바람의 스테이', location: '제주 애월', year: '2024',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=85'],
    story: ['돌담과 바다가 보이는 작은 숙소에 여행자의 짐과 몸이 편히 머물 수 있는 가구를 만들었습니다.', '습도 변화가 큰 제주의 환경을 고려해 안정적인 화이트 오크를 선택하고, 관리가 쉬운 천연 오일로 마감했습니다.'],
    info: { location: '제주 제주시 애월읍', year: '2024', designer: '우명건축' }
  },
  {
    id: 'banpo-round-table', category: 'dining', title: '반포 원형의 식탁', location: '서울 반포동', year: '2024',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1617098591651-dd95032bc8bb?auto=format&fit=crop&w=1400&q=85'],
    story: ['대화의 거리가 가까운 식탁을 원한 가족을 위해 6인이 넉넉히 앉는 원형 테이블을 만들었습니다.', '중앙의 조형적인 기둥 다리는 어느 자리에서도 다리가 부딪히지 않으며, 체리 원목은 햇빛과 함께 붉고 깊게 익어갑니다.'],
    info: { location: '서울 서초구 반포동', year: '2024', designer: '우명건축' }
  },
  {
    id: 'haeundae-library-wall', category: 'living', title: '해운대 라이브러리 월', location: '부산 해운대', year: '2024',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1400&q=85'],
    story: ['책과 오브제가 함께 호흡하는 거실 벽면을 위해 7미터 길이의 라이브러리를 제작했습니다.', '열린 칸과 닫힌 수납의 비율을 조절하고 바다를 향한 창가에는 낮은 독서 벤치를 이어 가족의 작은 서재를 완성했습니다.'],
    info: { location: '부산 해운대구 중동', year: '2024', designer: '우명건축' }
  },
  {
    id: 'gwanghwamun-boardroom', category: 'office', title: '광화문 보드룸', location: '서울 광화문', year: '2023',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1400&q=85'],
    story: ['열여섯 명이 마주 앉는 이사회실의 중심을 잡는 긴 테이블입니다. 화면과 카메라를 가리지 않도록 상판 높이와 시야각을 세밀하게 조정했습니다.', '조용한 존재감을 위해 곧은 결의 월넛을 선별하고, 모든 통신 장비는 중앙 덕트 안에 정리했습니다.'],
    info: { location: '서울 종로구 광화문', year: '2023', designer: '우명건축' }
  }
];
