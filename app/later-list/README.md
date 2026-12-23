# 나중에 받는 함수 목록(app/later.txt) 다시 고르기
1. 빌드한 저장소를 8765 포트로 열고 `cov.py` 실행 → 홈 첫 화면에서 쓴 함수 이름 /tmp/au/used.json
   (later.txt 를 비우고 빌드한 상태에서 재야 모든 함수가 app-code.js 에 있음)
2. `node pick.js`(acorn 필요) → 처음에 바로 실행되는 문장에서 닿지 않는 것만 /tmp/au/later.json
3. later.txt 에 붙여 넣고 빌드 → `compare.py` 로 예전 빌드(8766)와 홈 화면 글이 똑같은지, 첫 그리기에 기다림이 0인지 확인
- 새 함수를 만들 때는 아무것도 안 해도 됨(목록에 없으면 앞 파일에 남아 안전). 이름을 바꾸면 빌드가 「목록에 있는데 없는 이름」으로 알려 줌
- 자료 쪽은 app/build.py `_LATER_D`
