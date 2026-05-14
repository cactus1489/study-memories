import { Subject, Note } from '@/types';

export const ADSP_SUBJECTS: Subject[] = [
  {
    id: '1',
    name: '1과목 데이터 이해',
    subtopics: ['데이터의 이해', '데이터 가치와 미래', '데이터베이스 이해']
  },
  {
    id: '2',
    name: '2과목 데이터 분석 기획',
    subtopics: ['분석 기획 방향', '분석 방법론', '프로젝트 기획']
  },
  {
    id: '3',
    name: '3과목 데이터 분석',
    subtopics: ['통계분석', '데이터마이닝', '머신러닝', '모델 평가', '데이터 전처리']
  }
];

export const SAMPLE_NOTES: Note[] = [
  {
    id: 's1',
    subject_id: '1',
    subtopic: '데이터의 이해',
    title: '데이터와 정보의 차이 (DIKW 피라미드)',
    content: 'Data(데이터): 가공 전 순수한 수치/기호\nInformation(정보): 상호 관계 속 의미 부여\nKnowledge(지식): 정보를 구조화하여 유용한 가치 창출\nWisdom(지혜): 지식에 유연한 아이디어 부여',
    importance: 'high',
    created_at: new Date().toISOString(),
    tags: ['필수암기', 'DIKW']
  },
  {
    id: 's2',
    subject_id: '3',
    subtopic: '머신러닝',
    title: '앙상블 기법 정리',
    content: '배깅(Bagging): 병렬적, 랜덤포레스트\n부스팅(Boosting): 순차적, 오답에 가중치, XGBoost/LGBM\n스태킹(Stacking): 여러 모델 예측값을 다시 입력으로 사용',
    importance: 'high',
    created_at: new Date().toISOString(),
    tags: ['빈출', '앙상블']
  }
];
