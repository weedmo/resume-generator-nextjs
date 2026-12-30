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
          projectName: 'Habilis Brain 1.0 pre-train dataset 및 pipeline 구축',
          period: '2026.11 ~ 현재',
          summary:
            'Cross-embodiment 문제를 풀기 위한 WAM(World Action Model)의 pre-train dataset과 data pipeline 구축',
          projectDetail: [
            {
              label: 'Dataset',
              texts: [
                'Open dataset과 자체 수집 데이터를 통합한 수천 시간 규모 dataset 구성',
                '서로 다른 로봇과 출처의 데이터를 하나의 LeRobot Dataset 표준으로 통합',
                'Dataset 자체를 수정할 부분과 dataloader에서 처리할 부분을 분리해 적용',
              ],
            },
            {
              label: 'Data Recipe',
              texts: [
                '모델 목적에 맞는 데이터 선정 기준과 구성 비율을 정의하고, 학습팀과 협의해 구성 확정',
                'Recipe를 코드 수정 없이 변경하고 같은 구성을 재현할 수 있는 실험 환경 구축',
              ],
            },
            {
              label: 'Dataloader',
              texts: [
                'LeRobot v0.7 기반 thin wrapper로 구현해 upstream 호환성을 유지하면서 필요한 기능만 확장',
                '전체 다운로드 없이 Hugging Face Hub에서 바로 읽는 streaming 구조 개발',
                '분산 학습과 중단 후 재개를 고려해 설계, 원본 데이터와 대조해 출력 검증',
              ],
            },
          ],
        },
        {
          projectName: '베트남 Data Foundry 구축·운영 총괄',
          period: '2026.04 ~ 현재',
          summary:
            'UMI 기반 수집 장비를 활용하는 다중 Cell 규모 데이터 수집 거점을 구축·운영해 수천 시간 규모 데이터 수집. 파이프라인·인프라·플랫폼·수집 운영까지 데이터 전 주기를 직접 설계·구현',
          projectDetail: [
            {
              label: 'Pipeline',
              texts: [
                'Ingest → Curation → Conversion → S3 Upload → Clean 5단계 파이프라인 설계',
                'Raw 데이터는 MinIO에 적재, 최종 결과물은 LeRobot Dataset으로 변환·업로드',
                '데이터 상태를 PostgreSQL 단일 정본(single source of truth)으로 관리',
                '수집 데이터를 클라우드에서 전처리해 Hugging Face에 등록하는 pipeline 구축',
              ],
            },
            {
              label: 'Infra',
              texts: [
                'MikroTik 스위치·라우터로 현장 네트워크 설계 — 수집·큐레이션 단말은 Cell별 트래픽 버퍼를 두고, 워크스테이션은 고대역폭으로 분리 연결',
                'AWS Direct Connect 메인·백업 회선 이중화, 베트남 현지 설치 직접 수행',
                'Grafana·Prometheus·Loki 기반 전 계층(컨테이너·호스트·DB·GPU·네트워크·디스크·파이프라인) 모니터링 구축, 대시보드·알림 설정을 코드로 관리',
              ],
            },
            {
              label: 'Operation',
              texts: [
                '작업자가 가이드를 정확히 이해하고 스스로 동기를 갖고 수집하도록 KPI 체계, 계층별 작업 가이드, 큐레이션 리뷰 시스템을 기획해 플랫폼으로 구현',
                '큐레이션 통과 데이터를 월 단위로 안정적으로 생산하는 체계 구축',
              ],
            },
          ],
        },
        {
          projectName: 'Habilis-β (On-Device VLA 모델)',
          period: '2025.11 ~ 2026.03',
          projectDetail: [
            '데이터 수집 및 curation 전략 수립, 학습 dataset 구성',
            '데이터 수집·curation·전처리 pipeline 구축',
            '<a href="https://arxiv.org/abs/2602.18813" target="_blank" rel="noopener noreferrer">arXiv:2602.18813</a>',
          ],
        },
        {
          projectName: 'Habilis Console Dataset Manager',
          period: '2025.11 ~ 현재',
          summary:
            '출시 제품 Habilis Console에서 로봇 데이터의 수집·변환·curation을 담당하는 Dataset Manager를 초기 개발하고, 현재 기획 담당',
          projectDetail: [
            'ROS 2 기반으로 녹화 → 저장 → 변환 → curation → 재생까지 데이터 관리 기능 전반 개발',
            'Rosbag을 LeRobot Dataset으로 바꾸는 병렬 변환 pipeline 개발, 카메라 주기·topic 누락을 변환 단계에서 자동 검증',
            'Episode 삭제·병합·분할 등 curation 기능과 DuckDB 기반 metadata 조회 구조 개발',
            '개발 중 발견한 LeRobot 비디오 timestamp 오차를 제품에서 보정하고, upstream에 Issue·PR 제출',
          ],
        },
        {
          projectName: '기타',
          projectDetail: [
            '사내 로봇 학습 데이터 전략 수립 주도 — 수집 Task 설계, Data Recipe 정의, 확장 로드맵 수립',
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
