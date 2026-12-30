import { IArticle } from '../component/article/IArticle';

const article: IArticle.Payload = {
  disable: false,
  list: [
    {
      content: "[전자신문] 투모로로보틱스, 피지컬 AI 통합 개발 플랫폼 '하빌리스 콘솔' 공개 (2026.12.16)",
      href: 'https://etnews.com/20261216000216',
      descriptions: [{ content: 'Dataset Manager 초기 개발 및 기획 담당' }],
    },
    {
      content: '[로봇신문] 투모로 로보틱스, AWS 피지컬 AI 프론티어 1기 선정 (2026.08.21)',
      href: 'https://www.irobotnews.com/news/articleView.html?idxno=48036',
      descriptions: [{ content: 'Data Foundry 구축·운영 총괄' }],
    },
    {
      content: "[로봇신문] 투모로 로보틱스, 산업 현장 특화 로봇 AI 모델 '하빌리스 베타' 공개 (2026.03.04)",
      href: 'https://www.irobotnews.com/news/articleView.html?idxno=45184',
      descriptions: [{ content: '데이터 수집·curation 및 학습 dataset 구성 담당' }],
    },
    {
      content: "[단국대학교] 공과대학 재학생팀, '미래형자동차 자율주행 SW경진대회' 동상 수상 (2024.08.23)",
      href:
        'https://www.dankook.ac.kr/web/kor/dku-today?p_p_id=dku_bbs_web_BbsPortlet&p_p_lifecycle=0&_dku_bbs_web_BbsPortlet_action=view_message&_dku_bbs_web_BbsPortlet_bbsMessageId=19406',
      descriptions: [{ content: '팀장으로 참가, 수상 소감 인터뷰' }],
    },
  ],
};

export default article;
