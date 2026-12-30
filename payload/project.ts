import { IProject } from '../component/project/IProject';

const project: IProject.Payload = {
  // 프로젝트 내용은 experience.ts 의 회사 항목 안으로 옮김
  disable: true,
  list: [
    {
      title: 'Habilis Brain 1.0 pre-train dataset 및 pipeline 구축',
      where: 'Tommoro Robotics · Data Strategy & Pipeline',
      startedAt: '2026-11',
      descriptions: [
        {
          content: 'Overview',
          weight: 'BOLD',
          descriptions: [
            { content: 'Cross-embodiment 문제를 풀기 위한 WAM(World Action Model)인 Habilis Brain 1.0의 pre-train dataset과 data pipeline 구축' },
            { content: 'Open dataset과 자체 수집 데이터를 통합한 수천 시간 규모 dataset 구성', weight: 'BOLD' },
          ],
        },
        {
          content: 'Data Recipe',
          weight: 'BOLD',
          descriptions: [
            { content: '모델 목적에 맞는 데이터 선정 기준과 구성 비율을 정의하고, 학습팀과 협의해 dataset 구성 확정', weight: 'BOLD' },
            { content: 'Recipe를 코드 수정 없이 변경하고 같은 구성을 재현할 수 있는 실험 환경 구축' },
          ],
        },
        {
          content: 'Dataset 표준화',
          weight: 'BOLD',
          descriptions: [
            { content: '서로 다른 로봇과 출처의 데이터를 하나의 LeRobot Dataset 표준으로 통합' },
            { content: 'Dataset 자체를 수정할 영역과 dataloader에서 처리할 영역을 구분해 팀 간 작업 기준 수립', weight: 'BOLD' },
          ],
        },
        {
          content: 'Streaming Dataloader',
          weight: 'BOLD',
          descriptions: [
            { content: 'LeRobot v0.7 기반 thin wrapper로 구현해 upstream 호환성을 유지하면서 필요한 기능만 확장', weight: 'BOLD' },
            { content: '대용량 dataset을 전체 다운로드하지 않고 Hugging Face Hub에서 바로 읽어 학습하는 구조 개발' },
            { content: '분산 학습과 중단 후 재개를 고려해 설계, 원본 데이터와 대조해 출력 검증' },
          ],
        },
        {
          content: 'Tech Stack',
          weight: 'BOLD',
          descriptions: [
            { content: 'Python · PyTorch · LeRobot · Hugging Face Hub' },
          ],
        },
      ],
    },
    {
      title: '베트남 Data Foundry 구축·운영',
      where: 'Tommoro Robotics · 프로젝트 총괄',
      startedAt: '2026-04',
      descriptions: [
        {
          content: '개요',
          weight: 'BOLD',
          descriptions: [
            { content: 'UMI 기반 데이터 수집 장비를 활용하는 다중 Cell 규모 로봇 학습 데이터 수집 거점을 베트남에 구축·운영' },
            { content: '파이프라인·인프라·플랫폼·수집 운영까지 데이터 전 주기를 직접 설계·구현' },
            { content: '수천 시간 규모 데이터 수집', weight: 'BOLD' },
          ],
        },
        {
          content: '파이프라인',
          weight: 'BOLD',
          descriptions: [
            { content: 'Ingest → Curation → Conversion → S3 Upload → Clean 5단계 파이프라인 설계' },
            { content: 'Raw 데이터는 MinIO에 적재, 최종 결과물은 LeRobot Dataset으로 변환·업로드' },
            { content: '데이터 상태를 PostgreSQL 단일 정본(single source of truth)으로 관리' },
            {
              content:
                'Grafana·Prometheus·Loki 기반 전 계층(컨테이너·호스트·DB·GPU·네트워크·디스크·파이프라인) 모니터링 구축, 대시보드·알림 설정을 코드로 관리',
            },
          ],
        },
        {
          content: '인프라',
          weight: 'BOLD',
          descriptions: [
            { content: 'MikroTik 스위치·라우터로 현장 네트워크 설계 — 수집·큐레이션 단말은 Cell별 트래픽 버퍼를 두고, 워크스테이션은 고대역폭으로 분리 연결' },
            { content: 'AWS Direct Connect 메인·백업 회선 이중화' },
            { content: '베트남 현지 설치 직접 수행' },
          ],
        },
        {
          content: '운영·플랫폼',
          weight: 'BOLD',
          descriptions: [
            { content: '작업자가 가이드를 정확히 이해하고 스스로 동기를 갖고 수집하도록 KPI 체계, 계층별 작업 가이드, 큐레이션 리뷰 시스템을 기획해 플랫폼으로 구현' },
            { content: '큐레이션 통과 데이터를 월 단위로 안정적으로 생산하는 체계 구축', weight: 'BOLD' },
          ],
        },
        {
          content: 'Tech Stack',
          weight: 'BOLD',
          descriptions: [
            { content: 'Python · PostgreSQL · MinIO · AWS S3 / Direct Connect · LeRobot Dataset · Grafana · Prometheus · Loki · MikroTik' },
          ],
        },
      ],
    },
    {
      title: 'Habilis-β (On-Device VLA 모델)',
      where: 'Tommoro Robotics · 데이터 담당',
      startedAt: '2025-11',
      endedAt: '2026-03',
      descriptions: [
        { content: '데이터 수집 및 curation 전략 수립', weight: 'BOLD' },
        { content: '데이터 수집·curation·전처리 pipeline 구축', weight: 'BOLD' },
        { content: '학습 dataset 구성', weight: 'BOLD' },
        {
          content: 'Habilis-β 논문(arXiv:2602.18813) 기여',
          postHref: 'https://arxiv.org/abs/2602.18813',
        },
      ],
    },
  ],
};

export default project;
