
# Supabase DB 설계

## 테이블 이름
diary_entries

---

# 컬럼 구조

| 컬럼명 | 타입 | 설명 |
|---|---|---|
| id | uuid | 기본키 |
| content | text | 일기 내용 |
| emotion_data | jsonb | 감정 분석 데이터 |
| summary | text | 하루 요약 |
| comfort_message | text | 위로 메시지 |
| keywords | text[] | 키워드 배열 |
| created_at | timestamp | 생성일 |

---

# 완료 기준
- insert 성공
- select 성공
- 최근 데이터 조회 가능

---

# 검증 기준
- null 데이터 저장 방지
- created_at 자동 생성
