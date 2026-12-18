# 🆕 새 소식 적는 법

앱을 열면 아직 안 본 소식이 카드로 **한 번** 뜨고, 맨 아래 「🆕 새 소식」 단추로 지난 소식을 다시 봐요.
소식은 `data/news.json` 한 파일에만 적어요. 배포할 때 한 줄 넣어 주세요.

## 한 줄 넣기

오늘 날짜 묶음이 맨 위에 있으면 그 `items`에, 없으면 맨 위(`posts`의 첫 칸)에 새 묶음을 만들어 넣어요.

```json
{"id": "2026-12-18", "title": "공개 준비", "items": [
 {"icon": "🧰", "kind": "fix", "title": "(예) 가방 칸 고침", "text": "(예) 가방이 비어 보이던 것을 고쳤어요", "go": "gear:bag"}
]},
```

| 칸 | 적는 것 |
|---|---|
| `id` | 묶음 날짜 `YYYY-MM-DD` (KST). 같은 날 둘째 묶음은 `2026-12-18-2` |
| `title` | 묶음 이름, 짧게 (`·`로 나눔) |
| `icon` | 이모지 하나 (카드 왼쪽 그림) |
| `kind` | `new` 새 기능 · `fix` 고침 · `data` 자료(Method·도감 등) |
| `title` | 줄 이름, 15자 안쪽 |
| `text` | 한 줄 설명, 50자 안쪽. 사용자 말투로 (「~해요」) |
| `go` | 누르면 갈 칸. 없으면 `""` |

`go` 값: `home` · `gear` · `quest` · `dungeon` · `class`(특성) · `prof`(전문기술) · `ah`(경매장) · `srch`(🔎 전체 검색 창 열기).
뒤에 `:칸`을 붙이면 그 안 칸으로 가요 — 장비 `gear:up` `gear:rm`(로드맵) `gear:bag` `gear:cmp` `gear:fr`(친구) `gear:raid` `gear:ench`,
던전 `dungeon:route` `dungeon:loot`(템) `dungeon:quest`, 홈 `home:칸`, 전문기술 `prof:칸`, 경매장 `ah:칸`, 퀘스트 `quest:칸`.

## 알아 둘 것

- 사용자가 본 소식은 줄마다(`묶음 id|줄 title`) 기억해요. 이미 본 묶음에 줄을 더해도 **새 줄만** 다시 떠요.
- 줄 `title`이나 묶음 `id`를 고치면 그 줄은 새 소식처럼 다시 떠요. 오타만 고칠 땐 `text`를 고쳐요.
- 처음 쓰는 사람(캐릭터 없음)에겐 안 뜨고, 그때까지 소식은 본 것으로 쳐요.
- 묶음은 최근 10개쯤만 두고 오래된 건 지워도 돼요.
- `python3 app/build.py`가 이 파일을 `index.html`에 넣어요(무거운 `app-data.js`는 안 바뀜). 틀린 JSON·모르는 `kind`·`go`면 빌드가 멈춰요.
- 시험: `?qa`(시험용 칸)는 본 기록이 따로라 열 때마다 확인하기 좋아요. 다시 띄우려면 콘솔에서 `localStorage.removeItem('qa_wfh_news')`.
