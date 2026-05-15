
# 프로젝트 생성 지침

## Node.js 초기화
```bash
npm init -y
```

## 필수 패키지 설치
```bash
npm install express cors dotenv openai @supabase/supabase-js
```

## 개발 패키지 설치
```bash
npm install nodemon --save-dev
```

---

# 서버 실행 스크립트

```json
"scripts": {
  "start": "node server/server.js",
  "dev": "nodemon server/server.js"
}
```

---

# 환경 변수

```env
OPENAI_API_KEY=YOUR_KEY
SUPABASE_URL=YOUR_URL
SUPABASE_ANON_KEY=YOUR_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_KEY
```

---

# 완료 기준
- npm install 오류 없음
- 서버 정상 실행
- localhost 접속 가능
