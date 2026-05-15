
# 배포 가이드

## Vercel 배포

### 설치
```bash
npm install -g vercel
```

### 로그인
```bash
vercel login
```

### 배포
```bash
vercel
```

---

# 환경 변수 설정
Vercel Dashboard에서 아래 값 등록

- OPENAI_API_KEY
- SUPABASE_URL
- SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY

---

# 배포 완료 기준
- HTTPS 접속 가능
- API 정상 응답
- 모바일 접속 가능

---

# 검증 기준
- 새로고침 오류 없음
- CORS 오류 없음
- 환경 변수 정상 적용
