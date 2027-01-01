export const profile = {
  name: '백남헌',
  role: '로보틱스 소프트웨어 엔지니어',
  email: 'namhundred@naver.com',
  github: 'github.com/codevilot',
  linkedin: 'linkedin.com/in/codevilot',
  blog: 'codevilot.github.io',
  summary: [
    '로봇 제어와 실시간 통신, AI 학습·추론을 위한 백엔드 및 시스템 소프트웨어 개발',
    '하드웨어부터 운영체제, 네트워크, 애플리케이션까지 장애 원인 추적 및 해결',
  ],
}

export const experience = [
  {
    company: '투모로로보틱스', role: '플랫폼팀 · 소프트웨어 엔지니어', period: '2025.06 – 현재',
    items: [
      ['플랫폼', '웹 기반 HABILIS Console 설계·개발 주도 및 고객사 프로젝트·CES 시연 적용'],
      ['런타임', 'NVIDIA Jetson 환경 구축 및 호스트 Docker와 독립된 컨테이너 런타임 설계'],
      ['실시간 통신', 'C++ 멀티스레드 기반 ROS 2–WebSocket 브리지(TachyBridge) 개발'],
      ['로봇 제어', 'RB-Y1·AI Worker 제어 확장팩 공동 개발, Unitree G1·NAU-S2 연동'],
      ['시연 수집', 'WebXR 원격조작·녹화 기능 개발 및 Isaac Sim 복제 환경에서 시연 데이터 병렬 수집'],
      ['Data Foundry', '로봇 상태·다중 카메라 영상 수집·검수 시스템 개발 및 LeRobot v3 변환 통합'],
      ['영상 처리', 'Rust 런처에 NAS 구간 재생 구현 · NVENC 병렬화로 AV1 변환 성능 10배 향상'],
      ['분산 학습', '다중 GPU 학습(DDP) 및 체크포인트 복원을 통한 장비 간 학습 재개 구현'],
      ['빌드·업데이트', 'ARM64·AMD64 빌드 체계 및 확장팩별 버전 관리·업데이트 시스템 구축'],
      ['배포 자동화', '확장팩 8종 이상 패키징 자동화로 팀별 배포 시간 단축(회당 3시간 이상 → 10분 이하)'],
    ],
  },
  {
    company: '메셔', role: '소프트웨어 엔지니어', period: '2023.03 – 2024.02',
    items: [
      ['포토부스', 'Electron 키오스크 설계 및 카드 단말기·지폐 식별기·리모컨·프린터 연동'],
      ['사진 편집', 'React Native 기반 AI 이미지 생성 앱 설계 및 Canvas 편집·얼굴 인식 기능 구현'],
      ['블록체인', '멀티체인 브리지 API 설계 및 비동기 트랜잭션 처리'],
    ],
  },
  {
    company: 'SceneNumber', role: 'Frontend Lead', period: '2021.02 – 2021.10',
    items: [
      ['NFT 마켓플레이스', 'React·Web3.js 기반 경매 기능 개발 및 OAuth 지갑 로그인 간소화'],
    ],
  },
  {
    company: '라베리타', role: '개발 전담', period: '2018.09 – 2022.01',
    items: [],
  },
] as const

type Section = {title:string, rows:[label:string, description:string, url?:string][]}
export const sections:Section[] = [
  {title:'논문 및 디자인등록', rows:[
    ['2026.02 · arXiv','Habilis-β: A Fast-Motion and Long-Lasting On-Device Vision-Language-Action Model 공동저자','https://arxiv.org/abs/2602.18813'],
    ['2025.11 · 디자인','로봇 관절 제어·포즈 관리 인터페이스 공동창작 · 디자인등록 제30-1336713호'],
  ]},
  {title:'오픈소스 및 개인 프로젝트', rows:[
    ['ros2_helper','터미널용 센서 시각화 도구 개발 및 ROS 2 Jazzy 공식 배포판 등록','https://github.com/ros/rosdistro/pull/52675'],
    ['ROS4D','ROS 2 설치 없이 Linux에서 Jazzy C++ 노드를 실행하는 배포 도구 개발','https://github.com/codevilot/ros4d'],
    ['HARD','로봇별 관절 순서와 동작 한계를 정의하는 선언형 언어 및 Rust 런타임 개발','https://github.com/codevilot/hard'],
    ['USBteroid','Linux USB 장치의 연결 속도 저하와 허브·케이블 병목을 진단하는 도구 개발','https://github.com/codevilot/usbteroid'],
    ['LeRobot Viewer','VS Code와 브라우저에서 학습 데이터의 영상·관절 신호·궤적 동기화 재생','https://github.com/codevilot/vscode-lerobot-viewer'],
    ['MCAP Viewer','ROS 2 영상과 관절 상태·명령을 시점별로 비교하는 VS Code 확장 개발','https://github.com/codevilot/vscode-mcap-viewer'],
  ]},
  {title:'기술', rows:[
    ['로봇·시뮬레이션','C++, Rust, ROS 2, Cyclone DDS, URDF, MuJoCo, Isaac Sim, WebXR'],
    ['웹·서버','React, TypeScript, Node.js, Express, Python, Kotlin, PostgreSQL'],
    ['테스트·배포','Playwright, Docker, GitHub Actions, Ubuntu'],
  ]},
  {title:'학력·교육 및 수상', rows:[
    ['2025.01 – 2025.03','애드인에듀 아카데미 · 재난 대응 로봇 및 아이스크림 제조 로봇 개발 (349시간)'],
    ['2015.03 – 2019.08','한양대학교 기계공학과 학사 · 종합설계 경진대회 장려상 수상(2016.05)'],
  ]},
]
