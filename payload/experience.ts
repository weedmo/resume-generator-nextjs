import { IExperience } from '../component/experience/IExperience';

const experience: IExperience.Payload = {
  disable: false,
  disableTotalPeriod: false,
  list: [
    {
      title: 'Tommoro Robotics',
      position: 'Data Engineer · 데이터팀 팀장 (2026.10 ~ 현재)',
      startedAt: '2025-11',
      descriptions: [
        {
          projectName: '',
          projectDetail: [
            '<b>사내 로봇 학습 데이터 전략 수립 주도</b> — 수집 Task 설계, Data Recipe(데이터 구성·품질 기준) 정의, 확장 로드맵 수립',
            '<b>Habilis Brain 1.0 pre-train 데이터셋 구축 (수천 시간 규모)</b> — 데이터 구성 설계, 포맷 표준화, 학습 데이터 streaming 파이프라인 구성 (2026.11 ~ 현재)',
            '<b>베트남 Data Foundry 구축·운영 총괄</b> — 수천 시간 규모의 로봇 학습 데이터 수집',
            '<b>클라우드 학습 데이터 처리·학습 환경 구축 및 Hugging Face 연동</b> — 수집 데이터를 클라우드에서 바로 처리·학습할 수 있도록 구성 (2026.09 ~ 현재)',
            '<b>Habilis Console Dataset Manager 개발</b> — 제품으로 출시된 Habilis Console의 Dataset Manager 초기 개발 담당 (진행 중)',
            '데이터 수집 운영·관리 프로세스 체계화',
          ],
        },
      ],
    },
    {
      title: 'ALCHERA',
      position: 'VLA Data Factory Supervisor (계약직)',
      startedAt: '2025-07',
      endedAt: '2025-10',
      descriptions: [
        {
          projectName: 'VLA 학습용 로봇 팔 조작 데이터베이스 구축 — 수십 명 규모 수집 현장',
          projectDetail: [
            'Episode 관리: 로봇 팔 DB 수집을 위한 Episode 정의 및 상세 설계',
            'S/W 관리: Ubuntu 기반 로봇 팔 조작 코드 오류 대응 및 유지보수',
            'H/W 관리: 로봇 팔 고장 시 정비·수리',
            '작업자 관리: 수집(조작) 작업자 근태 및 업무 범위 관리',
          ],
        },
      ],
    },
  ],
};

export default experience;
