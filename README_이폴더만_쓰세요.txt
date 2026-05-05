================================================================================
  yuseon-q2-web-final   ← GitHub / Vercel 은 이 폴더만 사용하세요 (겹침 방지)
================================================================================

예전 program 폴더와 섞이지 않도록, "웹 사이트 최종본" 은 여기에만 모아 두었습니다.

포함 내용
  • index.html          등록 화면
  • admin.html          관리자
  • api/                Vercel 서버리스 (Supabase 연동)
  • public/             정적 파일
  • vercel.json, package.json
  • DEPLOY_GUIDE.md    Supabase 테이블 SQL 포함

GitHub 에 올리는 방법 (이 폴더를 저장소 루트로 사용)
  1) GitHub 에 새 저장소를 만들거나, 기존 program 저장소 대신 새 이름으로 만들기를 권장합니다.
  2) 이 폴더(yuseon-q2-web-final)를 연 뒤:
       git init
       git add .
       git commit -m "yuseon q2 web final"
       git branch -M main
       git remote add origin https://github.com/본인아이디/저장소이름.git
       git push -u origin main

  또는 GitHub Desktop 에서 이 폴더를 새 리포지토리로 추가한 뒤 Publish.

Vercel
  • Import 할 때 방금 저장소 선택
  • Root Directory 비워 두기 (이 폴더가 레포 루트일 때)
  • 환경 변수: DEPLOY_GUIDE.md 및 기존 안내 참고

데스크톱 프로그램(HTA , Python 등)은 원래 폴더 yuseon-geunyuiham 에 있습니다.
웹 수정은 이 폴더 또는 상위 폴도를 맞춰 한 곳만 유지하는 것이 좋습니다.

================================================================================
