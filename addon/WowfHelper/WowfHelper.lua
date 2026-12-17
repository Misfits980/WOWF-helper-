-- 와포 도우미 (WowfHelper) v4.0
-- 이 캐릭터 정보를 글자 코드로 만들어 줘요:
--   끝낸 퀘스트 · 지금 퀘스트 목록(+ 목표 진행도) · 끼고 있는 장비 · 전문기술 숙련도 · 특성 포인트 · 경험치
--   사냥 기록(시간당 경험치) · 가방·은행 아이템 · 골드 · 평판 · 이 컴퓨터의 부캐
-- 앱에서 만든 「추천 코드」를 /wfh 추천 으로 넣으면 아이템 툴팁에 앱 추천이 붙어요.
-- 보스를 대상으로 잡으면 앱의 보스 공략 요약이 작은 창으로 떠요. (/wfh 공략 으로 켜고 끄기)
-- 게임 안에서 /wfh 를 치면 창이 뜨고, Ctrl+C 로 복사해서 앱의
-- 「내 캐릭터 → 게임에서 불러오기」에 붙여 넣으면 돼요.
-- 인터넷으로 보내는 건 없어요. 게임 밖으로 나가는 건 직접 복사한 글자뿐이에요.
--
-- /wfh        코드 창 열기
-- /wfh 점검   (또는 /wfh test) 코드에 무엇이 몇 개 담겼는지 채팅창에 보여 주기
-- /wfh 추천   앱의 추천 코드 붙여 넣기 (아이템 툴팁에 표시)
-- /wfh 공략   보스 공략 창 켜기/끄기
-- /wfh 알림   레벨업·반납 알림과 접속 인사 켜기/끄기
-- /wfh 추천 지우기   넣어 둔 툴팁 추천 지우기
-- /wfh 설정   지금 켜고 끈 상태 보기
-- /wfh 입구   기억한 동굴·광산 입구 보기
-- /wfh 길     게임 안 길 안내 창 켜기/끄기 (/wfh 길 다음 · 이전 · 처음)
-- /wfh 아이템 앱 장비 목록을 게임에서 천천히 읽어 두기 (ItemScan.lua)
-- /wfh 풀     던전 풀 따라가기 창 (Pull.lua · 앱 풀 짜기 루트를 WFP1 코드로)
-- v4.0: 던전 풀 따라가기(Pull.lua) — 앱에서 짠 풀을 화면에 띄우고, 몹이 다 죽으면 다음 풀로 · 정한 표식 달기.
-- v4.1.0: 이중 특성 — 코드에 Z 구간(지금 쓰는 특성 번호~다른 특성 트리별 점수~다른 특성 하나하나). 앱이 특성 1·2 페이지에 나눠 넣음.
-- v4.1.1: 포에버는 공격대 표식 달기(SetRaidTarget)도 블리자드 기본 화면만 쓰게 막아, 풀 창이 몹에 표식을 달 때 같은 「기능이 차단되었습니다」 창이 떴음
--         → 새 엔진에선 표식을 달지 않고 풀 창에 「이 몹 표식」만 알려 줌. 이제 애드온이 부르는 보호 함수는 없음.
-- v4.0.2: 포에버는 전투 기록을 애드온에 막아 「기능이 차단되었습니다」 창이 떴음 → 새 엔진에선 전투 기록을 안 씀(풀은 > 버튼·/wfh 풀 다음).
-- v3.4: 게임이 알려 주는 퀘스트 위치(목표·반납·길안내 다음 지점), 동굴 입구, 퀘스트 받은/반납한 자리도 코드에 담아요.
-- v3.5: 끼고 있는 장비의 실제 능력치(게임이 읽은 값)와 무작위 옵션 이름(「산적의 ○○」)도 담아요.
-- v3.7: 게임 안 길 안내(Nav.lua) — 앱 레벨업 단계를 화면에 화살표로, 퀘스트를 받거나 반납하면 다음 단계로.
--       접속을 끝내거나 /reload 하면 앱 코드를 저장 파일에 남겨요(PC 앱의 「📂 PC에서 바로 불러오기」가 읽음).
-- v3.8: 퀘스트를 받을 수 있었던 레벨(NPC가 퀘스트를 보여 주거나 받을 때)과 목표 진행도가 오른 자리(몹을 잡거나 물건을 주운 곳)도 담아요.
--       앱이 「몇 레벨부터」·「어디서 하나」 자료가 빈 퀘스트를 채우는 데 써요.
-- v3.9: 포에버(새 게임 엔진) 방식으로도 전문기술(GetProfessions)·평판(C_Reputation)을 읽어요. 옛 방식이 있으면 옛 방식 먼저.
-- v3.6.2: /wfh 아이템 이 효과 글을 1.5초·4초 뒤 한 번 더 읽음, /wfh 아이템 다시 추가.
-- v3.6.1: GetItemInfo·GetItemStats가 C_Item 안에 있는 클라이언트도 지원(끼고 있는 장비 능력치도 이제 담김).
-- v3.6: /wfh 아이템 — 앱 장비 목록의 한글 이름·착용 효과·무기 공격력을 게임에서 읽어 저장 파일에 남겨요.

local B36 = "0123456789abcdefghijklmnopqrstuvwxyz"
local PRE = "|cffe8c06a[와포 도우미]|r "

local function b36(n)
  n = math.floor(tonumber(n) or 0)
  if n <= 0 then return "0" end
  local s = ""
  while n > 0 do
    local r = n % 36
    s = B36:sub(r + 1, r + 1) .. s
    n = math.floor(n / 36)
  end
  return s
end

local function say(msg) DEFAULT_CHAT_FRAME:AddMessage(PRE .. msg) end

-- 1) 끝낸 퀘스트 번호 (새 방식 → 옛 방식 순서로 시도)
local function completedIDs()
  local ids = {}
  if C_QuestLog and C_QuestLog.GetAllCompletedQuestIDs then
    local ok, list = pcall(C_QuestLog.GetAllCompletedQuestIDs)
    if ok and type(list) == "table" then
      for _, id in ipairs(list) do ids[#ids + 1] = id end
    end
  end
  if #ids == 0 and GetQuestsCompleted then
    local t = {}
    local ok = pcall(GetQuestsCompleted, t)
    if ok then
      if next(t) == nil then
        local ok2, r = pcall(GetQuestsCompleted)
        if ok2 and type(r) == "table" then t = r end
      end
      for id in pairs(t) do ids[#ids + 1] = id end
    end
  end
  table.sort(ids)
  return ids
end

-- 목표 진행도 "3/8" → {3, 8}
local function objFromText(text)
  local a, b = tostring(text or ""):match("(%d+)%s*/%s*(%d+)")
  if a then return tonumber(a), tonumber(b) end
  return nil
end

local function objectivesByID(questID)
  local out = {}
  if C_QuestLog and C_QuestLog.GetQuestObjectives then
    local ok, objs = pcall(C_QuestLog.GetQuestObjectives, questID)
    if ok and type(objs) == "table" then
      for _, o in ipairs(objs) do
        local have, need = o.numFulfilled, o.numRequired
        if not need or need == 0 then have, need = objFromText(o.text) end
        if need and need > 0 then out[#out + 1] = { have or 0, need }
        elseif o.finished ~= nil then out[#out + 1] = { o.finished and 1 or 0, 1 } end
      end
    end
  end
  return out
end

local function objectivesByIndex(logIndex)
  local out = {}
  if GetNumQuestLeaderBoards and GetQuestLogLeaderBoard then
    local n = GetNumQuestLeaderBoards(logIndex) or 0
    for j = 1, n do
      local text, _, finished = GetQuestLogLeaderBoard(j, logIndex)
      local have, need = objFromText(text)
      if need then out[#out + 1] = { have, need }
      else out[#out + 1] = { finished and 1 or 0, 1 } end
    end
  end
  return out
end

-- 2) 지금 퀘스트 목록: 번호 · 다 했는지 · 목표 진행도
local function questLog()
  local out = {}
  if C_QuestLog and C_QuestLog.GetNumQuestLogEntries and C_QuestLog.GetInfo then
    local n = C_QuestLog.GetNumQuestLogEntries()
    for i = 1, n do
      local info = C_QuestLog.GetInfo(i)
      if info and not info.isHeader and info.questID and info.questID > 0 then
        local done = C_QuestLog.IsComplete and C_QuestLog.IsComplete(info.questID)
        local objs = objectivesByID(info.questID)
        if #objs == 0 then objs = objectivesByIndex(i) end
        out[#out + 1] = { info.questID, done and true or false, objs }
      end
    end
  elseif GetNumQuestLogEntries and GetQuestLogTitle then
    local n = GetNumQuestLogEntries()
    for i = 1, n do
      local _, _, _, isHeader, _, isComplete, _, questID = GetQuestLogTitle(i)
      if not isHeader and questID and questID > 0 then
        out[#out + 1] = { questID, isComplete == 1 or isComplete == true, objectivesByIndex(i) }
      end
    end
  end
  return out
end

-- 3) 끼고 있는 장비 (슬롯 번호 → 아이템 번호). 셔츠(4)·휘장(19)은 빼요.
local function equipment()
  local out = {}
  if not GetInventoryItemID then return out end
  for slot = 1, 18 do
    if slot ~= 4 then
      local ok, id = pcall(GetInventoryItemID, "player", slot)
      if ok and id and id > 0 then out[#out + 1] = { slot, id } end
    end
  end
  return out
end

-- 4) 전문기술 숙련도 (한국어·영어 게임 모두)
local PROF = {
  ["연금술"] = "연금술", ["대장기술"] = "대장기술", ["마법부여"] = "마법부여", ["기계공학"] = "기계공학",
  ["가죽세공"] = "가죽세공", ["재봉술"] = "재봉술", ["약초채집"] = "약초채집", ["채광"] = "채광",
  ["무두질"] = "무두질", ["요리"] = "요리", ["응급치료"] = "응급치료", ["낚시"] = "낚시",
  ["Alchemy"] = "연금술", ["Blacksmithing"] = "대장기술", ["Enchanting"] = "마법부여", ["Engineering"] = "기계공학",
  ["Leatherworking"] = "가죽세공", ["Tailoring"] = "재봉술", ["Herbalism"] = "약초채집", ["Mining"] = "채광",
  ["Skinning"] = "무두질", ["Cooking"] = "요리", ["First Aid"] = "응급치료", ["Fishing"] = "낚시",
}
-- 전문기술 번호(skillLine) → 이름: 새 엔진의 GetProfessionInfo는 이름 말고 번호도 줘서 언어와 상관없이 맞출 수 있음
local PROF_LINE = { [171] = "연금술", [164] = "대장기술", [333] = "마법부여", [202] = "기계공학", [165] = "가죽세공", [197] = "재봉술",
  [182] = "약초채집", [186] = "채광", [393] = "무두질", [185] = "요리", [129] = "응급치료", [356] = "낚시" }
local function professions()
  local out = {}
  if GetNumSkillLines and GetSkillLineInfo then
    local n = GetNumSkillLines() or 0
    for i = 1, n do
      local name, isHeader, _, rank, _, _, maxRank = GetSkillLineInfo(i)
      if not isHeader and name and PROF[name] and rank then
        out[#out + 1] = { PROF[name], rank, maxRank or 0 }
      end
    end
  end
  -- v3.9: 포에버는 리테일 방식(GetProfessions → GetProfessionInfo: 이름·아이콘·숙련도·최대·…·skillLine)
  if #out == 0 and GetProfessions and GetProfessionInfo then
    local slots = { GetProfessions() }
    local seen = {}
    for i = 1, select("#", GetProfessions()) do
      local idx = slots[i]
      if type(idx) == "number" and idx > 0 then
        local ok, name, _, rank, maxRank, _, _, line = pcall(GetProfessionInfo, idx)
        local ko = ok and (PROF_LINE[tonumber(line) or 0] or (name and PROF[name]))
        if ko and not seen[ko] and tonumber(rank) then
          seen[ko] = true
          out[#out + 1] = { ko, tonumber(rank), tonumber(maxRank) or 0 }
        end
      end
    end
  end
  return out
end

-- 4-1) 무기 숙련: 「무기 기술」 칸 아래 이름-숙련도-최대 (포에버: 도적 한손 도끼 등 배운 것만 나와요)
local function weaponSkills()
  local out = {}
  if not (GetNumSkillLines and GetSkillLineInfo) then return out end
  local inW = false
  for i = 1, (GetNumSkillLines() or 0) do
    local name, isHeader, _, rank, _, _, maxRank = GetSkillLineInfo(i)
    if isHeader then
      inW = (name and (name:find("무기") or name:find("Weapon"))) and true or false
    elseif inW and name and rank then
      out[#out + 1] = { (name:gsub("[,:;%.]", "")), rank, maxRank or 0 }
    end
  end
  return out
end

-- 5) 특성 포인트 (특성 칸 순서대로)
local function talents()
  local out = {}
  if not (GetNumTalentTabs and GetTalentTabInfo) then return out end
  local n = GetNumTalentTabs() or 0
  for i = 1, n do
    local r = { GetTalentTabInfo(i) }
    local pts
    -- 클래식: 이름, 아이콘, 찍은 포인트, ... / 다른 버전: 번호, 이름, 설명, 아이콘, 찍은 포인트
    if type(r[3]) == "number" then pts = r[3] elseif type(r[5]) == "number" then pts = r[5] end
    out[#out + 1] = pts or 0
  end
  return out
end

-- 5-2) 찍은 특성 하나하나: 트리-줄-칸-랭크-아이콘 (앱이 가이드 칸과 맞춰 「내 특성」으로 보여 줌)
local function talentRanks(group)
  local out = {}
  if not (GetNumTalentTabs and GetNumTalents and GetTalentInfo) then return out end
  for t = 1, (GetNumTalentTabs() or 0) do
    for i = 1, (GetNumTalents(t) or 0) do
      local _, icon, tier, col, rank
      if group then _, icon, tier, col, rank = GetTalentInfo(t, i, false, false, group) else _, icon, tier, col, rank = GetTalentInfo(t, i) end
      if rank and rank > 0 and tier and col then
        local ic = type(icon) == "number" and b36(icon) or "0"
        out[#out + 1] = t .. "-" .. tier .. "-" .. col .. "-" .. rank .. "-" .. ic
      end
    end
  end
  return out
end

-- 5-3) 이중 특성(포에버 40레벨~): 지금 쓰는 특성 번호 + 다른 특성의 트리별 점수·하나하나.
--   함수가 없거나 특성이 하나뿐이거나, 게임이 번호를 무시해서 지금 특성과 똑같이 나오면 빈 칸(앱은 예전처럼 한 페이지만)
local function talentGroups()
  if not (GetActiveTalentGroup and GetNumTalentGroups and GetTalentTabInfo) then return "" end
  local ok1, act = pcall(GetActiveTalentGroup, false, false)
  local ok2, n = pcall(GetNumTalentGroups, false, false)
  if not (ok1 and ok2 and type(act) == "number" and type(n) == "number" and n >= 2) then return "" end
  local other = (act == 1) and 2 or 1
  local pts = {}
  for t = 1, (GetNumTalentTabs() or 0) do
    local r = { pcall(GetTalentTabInfo, t, false, false, other) }
    if not r[1] then return "" end
    local p
    if type(r[4]) == "number" then p = r[4] elseif type(r[6]) == "number" then p = r[6] end
    pts[#pts + 1] = p or 0
  end
  local okr, rk = pcall(talentRanks, other)
  if not okr then return "" end
  local a, b = table.concat(rk, "."), table.concat(talentRanks(), ".")
  if a == b then return "" end
  return act .. "~" .. table.concat(pts, "-") .. "~" .. a
end


-- 6) 사냥 기록: 이번 접속에서 얻은 경험치 · 시간 (+ 최근 접속 5번 합)
local sess = { xp = 0, t0 = 0, last = 0, lastMax = 0 }
local function xpTick()
  local cur, mx = UnitXP("player") or 0, UnitXPMax("player") or 0
  if sess.lastMax > 0 then
    if cur >= sess.last then sess.xp = sess.xp + (cur - sess.last)
    else sess.xp = sess.xp + (sess.lastMax - sess.last) + cur end
  end
  sess.last, sess.lastMax = cur, mx
end
-- v3.8.1: 게임에 다 들어오기 전(로딩 중 끊김 등)에는 t0가 0 → 이때 시간을 재면 1970년부터 센 값이 됨. 접속 시작을 못 봤으면 0초로 둠
local SESS_MAX = 3 * 86400
local function sessStart()
  if sess.t0 and sess.t0 > 0 then return end
  sess.t0 = time and time() or 0; sess.xp = 0; sess.last = UnitXP("player") or 0; sess.lastMax = UnitXPMax("player") or 0
  -- 예전 버전이 남긴 말이 안 되는 기록(3일 넘는 한 번 접속)은 지움
  local h = WowfHelperDB and WowfHelperDB.hist
  if type(h) == "table" then
    for i = #h, 1, -1 do
      local s = type(h[i]) == "table" and tonumber(h[i][2]) or nil
      if not s or s <= 0 or s > SESS_MAX then table.remove(h, i) end
    end
  end
end
local function sessNow()
  local secs = (sess.t0 and sess.t0 > 0) and ((time and time() or 0) - sess.t0) or 0
  if secs < 0 or secs > SESS_MAX then secs = 0 end
  local hx, hs = sess.xp, secs
  for _, h in ipairs((WowfHelperDB and WowfHelperDB.hist) or {}) do hx = hx + (h[1] or 0); hs = hs + (h[2] or 0) end
  return sess.xp, secs, hx, hs
end

-- 7) 가방 · 은행 (아이템 번호 → 개수)
local function bagSlots(bag)
  if C_Container and C_Container.GetContainerNumSlots then return C_Container.GetContainerNumSlots(bag) or 0 end
  if GetContainerNumSlots then return GetContainerNumSlots(bag) or 0 end
  return 0
end
local function bagItem(bag, slot)
  if C_Container and C_Container.GetContainerItemInfo then
    local info = C_Container.GetContainerItemInfo(bag, slot)
    if info then return info.itemID, info.stackCount end
    return nil
  end
  if GetContainerItemID and GetContainerItemInfo then
    local id = GetContainerItemID(bag, slot)
    local _, count = GetContainerItemInfo(bag, slot)
    return id, count
  end
end
local function scanBags(list)
  local t = {}
  for _, bag in ipairs(list) do
    for slot = 1, bagSlots(bag) do
      local id, n = bagItem(bag, slot)
      if id and id > 0 then t[id] = (t[id] or 0) + (n or 1) end
    end
  end
  return t
end
local function bagsNow() return scanBags({ 0, 1, 2, 3, 4 }) end
local function scanBank()
  WowfHelperDB = WowfHelperDB or {}
  WowfHelperDB.bank = scanBags({ -1, 5, 6, 7, 8, 9, 10 })
  WowfHelperDB.bankAt = time and time() or 0
end

-- 8) 평판 (번호 · 등급 · 값 · 이름)
local function reps()
  local out = {}
  local function add(name, standing, value, fid)
    local nm = name:gsub("[%s]", "_"):gsub("[;%.:,~%-%*]", "")
    out[#out + 1] = (fid or 0) .. "-" .. standing .. "-" .. (value or 0) .. "-" .. nm
  end
  if GetNumFactions and GetFactionInfo then
    for i = 1, GetNumFactions() or 0 do
      local name, _, standing, _, _, value, _, _, isHeader, _, hasRep, _, _, fid = GetFactionInfo(i)
      if name and (not isHeader or hasRep) and standing then add(name, standing, value, fid) end
    end
  elseif C_Reputation and C_Reputation.GetNumFactions and C_Reputation.GetFactionDataByIndex then
    -- v3.9: 포에버(새 엔진)는 C_Reputation 표(이름·reaction 등급·currentStanding 값·factionID)
    for i = 1, C_Reputation.GetNumFactions() or 0 do
      local ok, d = pcall(C_Reputation.GetFactionDataByIndex, i)
      if ok and type(d) == "table" and d.name and (not d.isHeader or d.isHeaderWithRep) and d.reaction then
        add(d.name, d.reaction, d.currentStanding, d.factionID)
      end
    end
  end
  return out
end

-- 9) 이 컴퓨터의 부캐 (같은 서버, 접속할 때마다 기록)
local function rememberMe()
  WowfHelperAcc = WowfHelperAcc or {}
  local realm = GetRealmName and GetRealmName() or "?"
  WowfHelperAcc[realm] = WowfHelperAcc[realm] or {}
  local _, cls = UnitClass("player")
  local _, race = UnitRace("player")
  WowfHelperAcc[realm][UnitName("player") or "?"] = { cls = cls, lv = UnitLevel("player"), race = race, t = time and time() or 0 }
end
local function alts()
  local out = {}
  local realm = GetRealmName and GetRealmName() or "?"
  local me = UnitName("player")
  for name, a in pairs((WowfHelperAcc and WowfHelperAcc[realm]) or {}) do
    if name ~= me and a.cls then out[#out + 1] = name .. "-" .. a.cls .. "-" .. (a.lv or 1) .. "-" .. (a.race or "") end
  end
  return out
end

-- ===== v3.4 게임이 알려 주는 퀘스트 위치 · 동굴 입구 · 받은/반납한 자리 =====
-- 좌표는 「지역 지도 기준 천분율」(412 = 41.2%). 동굴·건물 안 작은 지도면 그 지역 지도 좌표로 바꿔서 담아요.
local MAPN = {}
local function num(v) return type(v) == "number" and v == v end
local function clean(s)
  s = tostring(s or ""):gsub("|c%x%x%x%x%x%x%x%x", ""):gsub("|r", ""):gsub("[;%.,:%^%-|=]", " "):gsub("%s+", "_")
  return s:sub(1, 60)
end
local function mapName(m)
  if not MAPN[m] then
    local ok, info = pcall(C_Map.GetMapInfo, m)
    MAPN[m] = clean(ok and info and info.name or tostring(m))
  end
  return MAPN[m]
end
-- Enum.UIMapType: 2 대륙 · 3 지역 · 4 던전 · 5 작은 지도(동굴·건물)
local function toZone(m, x, y)
  if not (C_Map and C_Map.GetMapInfo and num(m) and num(x) and num(y)) then return nil end
  for _ = 1, 4 do
    local ok, info = pcall(C_Map.GetMapInfo, m)
    if not ok or not info then return nil end
    local t, parent = info.mapType, info.parentMapID
    if t == 3 then return m, x, y end
    if not t or t < 3 or not parent or parent == 0 or not C_Map.GetWorldPosFromMapPos or not CreateVector2D then return nil end
    local ok1, cont, wp = pcall(C_Map.GetWorldPosFromMapPos, m, CreateVector2D(x, y))
    if not ok1 or not wp then return nil end
    local ok2, _, pos = pcall(C_Map.GetMapPosFromWorldPos, cont, wp, parent)
    if not ok2 or not pos or not num(pos.x) then return nil end
    m, x, y = parent, pos.x, pos.y
  end
  return nil
end
local function pt(m, x, y)
  m, x, y = toZone(m, x, y)
  if not m or x <= 0 or x >= 1 or y <= 0 or y >= 1 then return nil end
  mapName(m)
  return m .. "," .. math.floor(x * 1000 + .5) .. "," .. math.floor(y * 1000 + .5)
end
local function playerPt()
  if not (C_Map and C_Map.GetBestMapForUnit) then return nil end
  local ok, m = pcall(C_Map.GetBestMapForUnit, "player")
  if not ok or not num(m) then return nil end
  local ok2, pos = pcall(C_Map.GetPlayerMapPosition, m, "player")
  if not ok2 or not pos then return nil end
  local ok3, x, y = pcall(pos.GetXY, pos)
  if not ok3 or not num(x) then return nil end
  return m, x, y
end

-- 퀘스트 목록의 퀘스트마다: 지도 위 퀘스트 표시(목표 구역 가운데·반납 표시) + 게임 길안내의 다음 지점
-- 번호36-o(목표)/t(반납)-지도,x,y-지도,x,y-안내글
local function questPlaces(log)
  local out = {}
  if not C_QuestLog then return out end
  for _, q in ipairs(log) do
    local id = q[1]
    local o, w, txt
    local ok, um = pcall(GetQuestUiMapID or function() return nil end, id)
    if ok and num(um) and um > 0 and C_QuestLog.GetQuestsOnMap then
      local ok2, list = pcall(C_QuestLog.GetQuestsOnMap, um)
      if ok2 and type(list) == "table" then
        for _, p in ipairs(list) do
          if type(p) == "table" and p.questID == id and not p.isQuestStart and num(p.x) then o = pt(um, p.x, p.y); break end
        end
      end
    end
    if C_QuestLog.GetNextWaypoint then
      local ok3, wm, wx, wy = pcall(C_QuestLog.GetNextWaypoint, id)
      if ok3 and num(wm) then w = pt(wm, wx, wy) end
      if w and C_QuestLog.GetNextWaypointText then
        local ok4, t = pcall(C_QuestLog.GetNextWaypointText, id)
        if ok4 and type(t) == "string" and t ~= "" then txt = clean(t) end
      end
    end
    if o or w then out[#out + 1] = b36(id) .. "-" .. (q[2] and "t" or "o") .. "-" .. (o or "") .. "-" .. (w or "") .. (txt and ("-" .. txt) or "") end
  end
  return out
end

-- 동굴·광산 입구: 1초마다 위치를 보다가 바깥 → 실내로 바뀌는 순간, 바로 전 바깥 자리를 입구로 기억 (계정 공용, 최대 300곳)
local entLast
local function entTick()
  if IsInInstance and IsInInstance() then entLast = nil; return end
  local m, x, y = playerPt()
  if not m then return end
  local indoor = IsIndoors and IsIndoors() and true or false
  if indoor and entLast and not entLast.indoor then
    local p = pt(entLast.m, entLast.x, entLast.y)
    local sub = clean(GetSubZoneText and GetSubZoneText() or "")
    if p and sub ~= "" then
      WowfHelperAcc = WowfHelperAcc or {}
      local E = WowfHelperAcc.ent or {}; WowfHelperAcc.ent = E
      local key = p:match("^(%d+)") .. ":" .. sub
      if E[key] then E[key].c = (E[key].c or 1) + 1
      else
        local n = 0; for _ in pairs(E) do n = n + 1 end
        if n < 300 then E[key] = { p = p, s = sub, c = 1, m = mapName(tonumber(p:match("^(%d+)"))) } end
      end
    end
  end
  entLast = { m = m, x = x, y = y, indoor = indoor }
end
if C_Timer and C_Timer.NewTicker then C_Timer.NewTicker(1, function() pcall(entTick) end) end

-- 퀘스트 받은 자리(NPC와 대화해서 받았을 때만)·반납한 자리 (계정 공용, 최근 200개)
local function observe(id, kind)
  if not num(id) then return end
  local m, x, y = playerPt()
  local p = m and pt(m, x, y)
  if not p then return end
  WowfHelperAcc = WowfHelperAcc or {}
  local O = WowfHelperAcc.obs or {}; WowfHelperAcc.obs = O
  table.insert(O, b36(id) .. "-" .. kind .. "-" .. p)
  while #O > 200 do table.remove(O, 1) end
end

-- v3.8: 퀘스트를 받을 수 있었던 레벨 (NPC가 퀘스트 창을 보여 줄 때·받을 때). 계정 공용, 퀘스트마다 가장 낮은 레벨, 최대 400개
local function seenLevel(id)
  if not num(id) or id <= 0 then return end
  local lv = UnitLevel and UnitLevel("player")
  if not num(lv) or lv <= 0 then return end
  WowfHelperAcc = WowfHelperAcc or {}
  local Y = WowfHelperAcc.qlv or {}; WowfHelperAcc.qlv = Y
  if Y[id] then
    if lv < Y[id] then Y[id] = lv end
    return
  end
  local n = 0
  for _ in pairs(Y) do n = n + 1 end
  if n < 400 then Y[id] = lv end
end

-- v3.8: 목표 진행도가 오른 순간의 내 자리 (몹을 잡은 곳·물건을 주운 곳). 계정 공용, 퀘스트 목표마다 최근 3곳, 최대 300개
-- 접속 직후 첫 확인은 기준만 잡고 기록하지 않음. 던전 안처럼 위치를 못 읽는 곳은 건너뜀
local objSnap = nil
local function objTick()
  local ok, log = pcall(questLog)
  if not ok or type(log) ~= "table" then return end
  local first = objSnap == nil
  local snap = {}
  local p = nil
  for _, q in ipairs(log) do
    local id = q[1]
    for j, o in ipairs(q[3] or {}) do
      local key = id .. ":" .. j
      local have = tonumber(o[1]) or 0
      snap[key] = have
      local before = objSnap and objSnap[key]
      if not first and before and have > before then
        if p == nil then
          local m, x, y = playerPt()
          p = (m and pt(m, x, y)) or false
        end
        if p then
          WowfHelperAcc = WowfHelperAcc or {}
          local J = WowfHelperAcc.qop or {}; WowfHelperAcc.qop = J
          local L = J[key]
          if not L then
            local n = 0
            for _ in pairs(J) do n = n + 1 end
            if n < 300 then L = {}; J[key] = L end
          end
          if L and L[1] ~= p then
            table.insert(L, 1, p)
            while #L > 3 do table.remove(L) end
          end
        end
      end
    end
  end
  objSnap = snap
end
local objWait = false
local function objSoon()
  if objWait then return end
  objWait = true
  if C_Timer and C_Timer.After then
    C_Timer.After(0.7, function() objWait = false; pcall(objTick) end)
  else
    objWait = false; pcall(objTick)
  end
end

-- 코드 만들기
-- WFH2;이름;서버;직업;레벨;종족;진영;D:끝낸 퀘스트;L:퀘스트 목록;E:장비;P:전문기술;T:특성;U:찍은 특성;X:경험치
-- … ;Q:게임 퀘스트 위치;N:동굴 입구;O:받은·반납한 자리;M:지도 번호=이름
-- v3.5 끼고 있는 장비를 게임이 읽은 능력치 그대로: 「슬롯~번호~이름~능력치:값×10,…」
--   무작위 옵션 장비(「산적의 궁수 장화」처럼 앞에 붙는 이름)는 번호만으론 능력치를 알 수 없고,
--   포에버에서 능력치가 바뀐 장비도 있어서 사이트가 이 값을 우선해요. 이름은 무작위 옵션일 때만.
local GSTAT_KEEP = {
  STRENGTH = true, AGILITY = true, STAMINA = true, INTELLECT = true, SPIRIT = true,
  ATTACK_POWER = true, RANGED_ATTACK_POWER = true, SPELL_POWER = true, SPELL_DAMAGE_DONE = true,
  SPELL_HEALING_DONE = true, MANA_REGENERATION = true, POWER_REGEN0 = true,
  DEFENSE_SKILL_RATING = true, BLOCK_VALUE = true, DAMAGE_PER_SECOND = true,
}
local GII = GetItemInfo or (C_Item and C_Item.GetItemInfo)
local GIS = GetItemStats or (C_Item and C_Item.GetItemStats)
local function equipStats()
  local out = {}
  if not (GetInventoryItemLink and GIS) then return out end
  for slot = 1, 18 do
    if slot ~= 4 then
      local ok, link = pcall(GetInventoryItemLink, "player", slot)
      if ok and type(link) == "string" then
        local id, suf = link:match("item:(%d+):[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:(%-?%d*)")
        id = tonumber(id)
        if id then
          local parts = {}
          local okS, st = pcall(GIS, link)
          if okS and type(st) == "table" then
            for k, v in pairs(st) do
              local key = tostring(k):gsub("^ITEM_MOD_", ""):gsub("_SHORT$", "")
              v = tonumber(v)
              if GSTAT_KEEP[key] and v and v ~= 0 then parts[#parts + 1] = key .. ":" .. math.floor(v * 10 + 0.5) end
            end
          end
          table.sort(parts)
          local nm = ""
          if suf and suf ~= "" and suf ~= "0" and GII then
            local okN, n = pcall(GII, link)
            if okN and type(n) == "string" then nm = n:gsub("[;%.~,:%^]", ""):gsub("%s+", "_") end
          end
          if #parts > 0 or nm ~= "" then out[#out + 1] = slot .. "~" .. b36(id) .. "~" .. nm .. "~" .. table.concat(parts, ",") end
        end
      end
    end
  end
  return out
end

local function makeCode()
  local name = UnitName("player") or ""
  local realm = GetRealmName and GetRealmName() or ""
  local _, cls = UnitClass("player")
  local _, race = UnitRace("player")
  local faction = UnitFactionGroup and UnitFactionGroup("player") or ""
  local lv = UnitLevel("player") or 0

  -- 끝낸 퀘스트: 작은 번호부터, 앞 번호와의 차이를 36진수로. 차이 1이 이어지면 ~개수 로 줄임
  local ids, parts, prev, ones = completedIDs(), {}, 0, 0
  local function flush()
    if ones == 1 then parts[#parts + 1] = "1" elseif ones > 1 then parts[#parts + 1] = "~" .. b36(ones) end
    ones = 0
  end
  for _, id in ipairs(ids) do
    local d = id - prev
    if d == 1 then ones = ones + 1 else flush(); parts[#parts + 1] = b36(d) end
    prev = id
  end
  flush()

  -- 퀘스트 목록: 번호[*다 함][:가진수-필요수,가진수-필요수]
  local log, nObj = {}, 0
  local QL = questLog()
  for _, q in ipairs(QL) do
    local s = b36(q[1]) .. (q[2] and "*" or "")
    if q[3] and #q[3] > 0 then
      local o = {}
      for _, x in ipairs(q[3]) do o[#o + 1] = (x[1] or 0) .. "-" .. (x[2] or 0); nObj = nObj + 1 end
      s = s .. ":" .. table.concat(o, ",")
    end
    log[#log + 1] = s
  end

  local eq = {}
  for _, e in ipairs(equipment()) do eq[#eq + 1] = e[1] .. "-" .. b36(e[2]) end
  local pf = {}
  for _, p in ipairs(professions()) do pf[#pf + 1] = p[1] .. "-" .. p[2] .. "-" .. p[3] end
  local ws = {}
  for _, w in ipairs(weaponSkills()) do ws[#ws + 1] = w[1] .. ":" .. w[2] .. ":" .. w[3] end
  local tl = talents()
  local xp, xpMax, rest = UnitXP and UnitXP("player") or 0, UnitXPMax and UnitXPMax("player") or 0, GetXPExhaustion and GetXPExhaustion() or 0

  local sx, ss, hx, hs = sessNow()
  local bag, nb = {}, 0
  for id, c in pairs(bagsNow()) do bag[#bag + 1] = b36(id) .. "-" .. c; nb = nb + 1 end
  local bank, nk = {}, 0
  for id, c in pairs((WowfHelperDB and WowfHelperDB.bank) or {}) do bank[#bank + 1] = b36(id) .. "-" .. c; nk = nk + 1 end
  local rp, al = reps(), alts()
  local tx, nt = {}, 0
  for nm in pairs((WowfHelperDB and WowfHelperDB.taxi) or {}) do tx[#tx + 1] = (nm:gsub("[;%^]", " ")); nt = nt + 1 end
  local okz, zs = pcall(talentGroups)
  local code = table.concat({ "WFH2", name, realm, cls or "", tostring(lv), race or "", faction,
    "D:" .. table.concat(parts, "."), "L:" .. table.concat(log, "."),
    "E:" .. table.concat(eq, "."), "P:" .. table.concat(pf, "."),
    "T:" .. table.concat(tl, "-"), "U:" .. table.concat(talentRanks(), "."), "Z:" .. ((okz and zs) or ""), "X:" .. xp .. "-" .. xpMax .. "-" .. (rest or 0),
    "S:" .. sx .. "-" .. ss .. "-" .. hx .. "-" .. hs, "G:" .. (GetMoney and GetMoney() or 0),
    "B:" .. table.concat(bag, "."), "K:" .. table.concat(bank, "."),
    "R:" .. table.concat(rp, "."), "A:" .. table.concat(al, "."), "W:" .. table.concat(ws, ","), "F:" .. table.concat(tx, "^") }, ";")
  -- v3.4: 게임 퀘스트 위치 · 동굴 입구 · 받은/반납한 자리 · 지도 이름
  local okq, qp = pcall(questPlaces, QL)
  if not okq then qp = {} end
  local en, used = {}, {}
  for _, e in pairs((WowfHelperAcc and WowfHelperAcc.ent) or {}) do
    if type(e) == "table" and e.p then en[#en + 1] = e.p .. "," .. (e.c or 1) .. "-" .. (e.s or ""); used[tonumber(e.p:match("^(%d+)")) or 0] = true end
  end
  local ob = {}
  for _, x in ipairs((WowfHelperAcc and WowfHelperAcc.obs) or {}) do ob[#ob + 1] = x; used[tonumber(x:match("%-[gr]%-(%d+),")) or 0] = true end
  for _, x in ipairs(qp) do for m in x:gmatch("%-(%d+),%d+,%d+") do used[tonumber(m)] = true end end
  -- v3.8: Y = 퀘스트를 받을 수 있었던 레벨(번호36-레벨) · J = 목표 진행도가 오른 자리(번호36-목표순서-지도,x,y-…)
  local yl, jp = {}, {}
  for id, lv in pairs((WowfHelperAcc and WowfHelperAcc.qlv) or {}) do
    if num(id) and num(lv) then yl[#yl + 1] = b36(id) .. "-" .. lv end
  end
  for key, L in pairs((WowfHelperAcc and WowfHelperAcc.qop) or {}) do
    local qid, j = tostring(key):match("^(%d+):(%d+)$")
    if qid and type(L) == "table" and #L > 0 then
      jp[#jp + 1] = b36(tonumber(qid)) .. "-" .. j .. "-" .. table.concat(L, "-")
      for _, pp in ipairs(L) do
        local mm = tonumber(tostring(pp):match("^(%d+),"))
        if mm then used[mm] = true end
      end
    end
  end
  local mn = {}
  for m in pairs(used) do if m > 0 then mn[#mn + 1] = m .. "=" .. mapName(m) end end
  code = code .. ";Q:" .. table.concat(qp, ".") .. ";N:" .. table.concat(en, ".") .. ";O:" .. table.concat(ob, ".") .. ";M:" .. table.concat(mn, "^")
  local okv, ev = pcall(equipStats)
  if not okv then ev = {} end
  code = code .. ";V:" .. table.concat(ev, ".") .. ";Y:" .. table.concat(yl, ".") .. ";J:" .. table.concat(jp, ".")
  return code, { done = #ids, log = #log, obj = nObj, eq = #eq, prof = #pf, tal = table.concat(tl, "/"), xp = xp, xpMax = xpMax,
    bag = nb, bank = nk, rep = #rp, alt = #al, sxp = sx, ssec = ss, wsk = #ws, taxi = nt, qpos = #qp, ent = #en, obs = #ob, eqv = #ev, qlv = #yl, qop = #jp }
end

-- 창
local frame
local function showFrame()
  local code, n = makeCode()
  if not frame then
    frame = CreateFrame("Frame", "WowfHelperFrame", UIParent)
    frame:SetSize(480, 320)
    frame:SetPoint("CENTER")
    frame:SetFrameStrata("DIALOG")
    frame:EnableMouse(true)
    frame:SetMovable(true)
    frame:RegisterForDrag("LeftButton")
    frame:SetScript("OnDragStart", frame.StartMoving)
    frame:SetScript("OnDragStop", frame.StopMovingOrSizing)
    local bg = frame:CreateTexture(nil, "BACKGROUND")
    bg:SetAllPoints()
    bg:SetColorTexture(0.08, 0.07, 0.05, 0.95)
    local edge = frame:CreateTexture(nil, "BORDER")
    edge:SetPoint("TOPLEFT", -2, 2); edge:SetPoint("BOTTOMRIGHT", 2, -2)
    edge:SetColorTexture(0.72, 0.57, 0.24, 1)
    edge:SetDrawLayer("BACKGROUND", -1)

    frame.title = frame:CreateFontString(nil, "OVERLAY", "GameFontNormalLarge")
    frame.title:SetPoint("TOPLEFT", 14, -12)
    frame.title:SetText("와포 도우미 · 앱으로 옮기기")

    frame.info = frame:CreateFontString(nil, "OVERLAY", "GameFontHighlightSmall")
    frame.info:SetPoint("TOPLEFT", 14, -36)
    frame.info:SetPoint("RIGHT", -30, 0)
    frame.info:SetJustifyH("LEFT")

    local close = CreateFrame("Button", nil, frame, "UIPanelCloseButton")
    close:SetPoint("TOPRIGHT", 2, 2)

    local scroll = CreateFrame("ScrollFrame", "WowfHelperScroll", frame, "UIPanelScrollFrameTemplate")
    scroll:SetPoint("TOPLEFT", 14, -84)
    scroll:SetPoint("BOTTOMRIGHT", -32, 58)
    local box = CreateFrame("EditBox", nil, scroll)
    box:SetMultiLine(true)
    box:SetFontObject(ChatFontNormal)
    box:SetWidth(420)
    box:SetAutoFocus(false)
    box:SetScript("OnEscapePressed", function() frame:Hide() end)
    -- 글자를 고치지 못하게: 바뀌면 다시 코드로
    box:SetScript("OnTextChanged", function(self, user) if user then self:SetText(frame.code or ""); self:HighlightText() end end)
    box:SetScript("OnMouseUp", function(self) self:HighlightText() end)
    scroll:SetScrollChild(box)
    frame.box = box

    frame.help = frame:CreateFontString(nil, "OVERLAY", "GameFontNormalSmall")
    frame.help:SetPoint("BOTTOMLEFT", 14, 32)
    frame.help:SetText("Ctrl+C 로 복사 → 앱 「내 캐릭터 → 게임에서 불러오기」에 붙여 넣기")
    frame.off = frame:CreateFontString(nil, "OVERLAY", "GameFontDisableSmall")
    frame.off:SetPoint("BOTTOMLEFT", 14, 12)
    frame.off:SetText("명령어 모두 보기: /wfh 도움 · 다음 갈 곳: /wfh 다음")
  end
  frame.code = code
  frame.info:SetText(("퀘스트 · 끝냄 %d · 퀘스트창 %d (목표 %d) · 게임 위치 %d · 동굴 입구 %d곳\n캐릭터 · 장비 %d칸 · 특성 %s · 전문기술 %d · 무기 숙련 %d\n그 밖 · 가방 %d종 · 은행 %d종 · 평판 %d · 부캐 %d · 비행 경로 %d · 이번 접속 경험치 %d"):format(n.done, n.log, n.obj, n.qpos or 0, n.ent or 0, n.eq, n.tal ~= "" and n.tal or "-", n.prof, n.wsk or 0, n.bag, n.bank, n.rep, n.alt, n.taxi or 0, n.sxp or 0))
  frame.box:SetText(code)
  frame:Show()
  frame.box:SetFocus()
  frame.box:HighlightText()
  WowfHelperDB = WowfHelperDB or {}
  WowfHelperDB.last = code
  WowfHelperDB.changed = false
end

-- /wfh 점검: 코드에 담긴 것 개수를 채팅창에 (친구가 테스트할 때 이 줄만 캡처해 주면 돼요)
local function selfTest()
  local ok, code, n = pcall(makeCode)
  if not ok then say("|cffff6060코드를 만들다 오류가 났어요:|r " .. tostring(code)); return end
  say(("점검 · 끝낸 퀘스트 %d · 목록 %d · 목표 %d · 장비 %d · 전문기술 %d · 특성 %s · 경험치 %d/%d"):format(
    n.done, n.log, n.obj, n.eq, n.prof, n.tal ~= "" and n.tal or "-", n.xp or 0, n.xpMax or 0))
  say(("점검 · 가방 %d종 · 은행 %d종%s · 평판 %d · 부캐 %d · 이번 접속 %d분 경험치 %d · 추천 %d개 · 보스 공략 %s · 글자 %d자"):format(
    n.bag, n.bank, (WowfHelperDB and WowfHelperDB.bankAt) and "" or "(은행을 한 번 열어 주세요)", n.rep, n.alt, math.floor((n.ssec or 0) / 60), n.sxp or 0,
    (WowfHelperDB and WowfHelperDB.recN) or 0, WowfHelperBoss and "있음" or "없음", #code))
  say(("점검 · 게임이 알려 준 퀘스트 위치 %d개 · 기억한 동굴 입구 %d곳 · 받은/반납한 자리 %d개 · 받을 수 있었던 레벨 %d개 · 목표 자리 %d개"):format(n.qpos or 0, n.ent or 0, n.obs or 0, n.qlv or 0, n.qop or 0))
  if not (C_QuestLog and C_QuestLog.GetNextWaypoint) then say("이 게임에서 못 읽는 것: 게임 길안내 다음 지점") end
  local apis = {}
  if not (C_QuestLog and C_QuestLog.GetQuestObjectives) and not GetQuestLogLeaderBoard then apis[#apis + 1] = "목표 진행도" end
  if not GetInventoryItemID then apis[#apis + 1] = "장비" end
  if not (GetSkillLineInfo or (GetProfessions and GetProfessionInfo)) then apis[#apis + 1] = "전문기술" end
  if not GetSkillLineInfo then apis[#apis + 1] = "무기 숙련" end
  if not GetTalentTabInfo then apis[#apis + 1] = "특성(앱은 전투정보실로 맞춰요)" end
  if not (C_Container or GetContainerNumSlots) then apis[#apis + 1] = "가방" end
  if not (GetFactionInfo or (C_Reputation and C_Reputation.GetFactionDataByIndex)) then apis[#apis + 1] = "평판" end
  if #apis > 0 then say("이 게임에서 못 읽는 것: " .. table.concat(apis, ", ")) end
end

SLASH_WOWFHELPER1 = "/wfh"
SLASH_WOWFHELPER2 = "/와포"
SlashCmdList["WOWFHELPER"] = function(msg)
  msg = (msg or ""):lower():gsub("^%s+", ""):gsub("%s+$", "")
  WowfHelperDB = WowfHelperDB or {}
  local D = WowfHelperDB
  if msg == "점검" or msg == "test" or msg == "check" then selfTest()
  elseif msg == "추천 지우기" or msg == "추천끄기" or msg == "추천 끄기" or msg == "rec off" then
    D.rec = nil; D.recN = 0; say("툴팁 추천을 지웠어요. (다시 넣으려면 /wfh 추천)")
  elseif msg == "알림" or msg == "note" then
    D.noteOff = not D.noteOff
    say(D.noteOff and "레벨업·반납 알림과 접속 인사를 껐어요. (/wfh 알림 으로 다시 켜기)" or "알림을 켰어요.")
  elseif msg == "설정" or msg == "status" then
    say(("설정 · 보스 공략 창 %s · 알림 %s · 툴팁 추천 %s"):format(D.bossOff and "|cffff6060꺼짐|r" or "|cff40ff40켜짐|r",
      D.noteOff and "|cffff6060꺼짐|r" or "|cff40ff40켜짐|r", (D.recN or 0) > 0 and ("|cff40ff40" .. D.recN .. "개|r") or "없음"))
    local np, nt = 0, 0
    for _ in pairs((D.rec and D.rec.p) or {}) do np = np + 1 end
    for _ in pairs(D.taxi or {}) do nt = nt + 1 end
    say(("담긴 것 · 보상 고르기 %d개 · 다음 갈 곳 %d곳 · 기억한 비행 경로 %d곳"):format(np, (D.rec and D.rec.n) and #D.rec.n or 0, nt))
    if D.pull and D.pull.p then say(("던전 풀 · %s %d / %d풀 · 표식 달기 %s (/wfh 풀)"):format(D.pull.n or "", D.pull.i or 1, #D.pull.p, D.pull.off and "|cffff6060꺼짐|r" or "|cff40ff40켜짐|r")) end
    say("끄고 켜기: /wfh 공략 · /wfh 알림 · /wfh 추천 지우기 · 애드온 전체는 캐릭터 고르는 화면의 「애드온」에서")
  elseif msg == "도움" or msg == "help" or msg == "?" then
    say("명령어 · |cffffd100/wfh|r 앱으로 옮길 코드 · |cffffd100/wfh 다음|r 다음 갈 곳 · |cffffd100/wfh 추천|r 앱 추천 코드 넣기")
    say("|cffffd100/wfh 점검|r 담긴 개수 · |cffffd100/wfh 설정|r 켜고 끈 상태 · |cffffd100/wfh 공략|r 보스 창 · |cffffd100/wfh 알림|r 알림 · |cffffd100/wfh 입구|r 기억한 동굴 입구 · |cffffd100/wfh 추천 지우기|r")
    say("|cffffd100/wfh 길|r 게임 안 길 안내 창 (|cffffd100/wfh 길 다음|r · 이전 · 처음)")
    say("|cffffd100/wfh 아이템|r 앱 장비 목록을 게임에서 읽어 두기 (멈춤 · 처음 · 다시 · 지우기)")
    say("|cffffd100/wfh 풀|r 던전 풀 따라가기 창 (|cffffd100/wfh 풀 넣기|r · 다음 · 이전 · 처음 · 표식 · 지우기)")
  elseif msg == "길" or msg == "nav" or msg:find("^길 ") or msg:find("^nav ") then
    if WowfHelper_NavCmd then WowfHelper_NavCmd((msg:gsub("^길", ""):gsub("^nav", ""))) end
  elseif msg == "풀" or msg == "pull" or msg:find("^풀 ") or msg:find("^pull ") then
    if WowfHelper_PullCmd then WowfHelper_PullCmd((msg:gsub("^풀", ""):gsub("^pull", "")))
    else say("풀 따라가기 파일(Pull.lua)이 없어요. 애드온을 새로 받아 주세요.") end
  elseif msg == "다음" or msg == "next" then
    local L = D.rec and D.rec.n
    if not L or #L == 0 then say("앱 동선이 없어요. 앱 「장비 → 게임 툴팁에 추천 넣기」 코드를 /wfh 추천 으로 넣어 주세요.")
    else
      for i = 1, math.min(3, #L) do
        local x = L[i]
        say(("%d. |cffffd100%s|r · %s%s · 퀘스트 %d개"):format(i, x[1], x[2], (x[3] and x[4]) and (" " .. x[3] .. ", " .. x[4]) or "", x[5] or 0))
      end
      say("|cff999999앱에서 코드를 다시 넣으면 새 동선으로 바뀌어요.|r")
    end
  elseif msg == "입구" or msg == "cave" then
    local E, L = (WowfHelperAcc and WowfHelperAcc.ent) or {}, {}
    for _, e in pairs(E) do L[#L + 1] = e end
    if #L == 0 then say("아직 기억한 동굴·광산 입구가 없어요. 동굴에 들어가면 입구 자리를 저절로 기억해요.")
    else
      say(("기억한 입구 %d곳 (최근 순서 아님):"):format(#L))
      for i = 1, math.min(8, #L) do
        local e = L[i]; local _, x, y = e.p:match("^(%d+),(%d+),(%d+)")
        say(("· %s · %s %.1f, %.1f · %d번 들어감"):format((e.s or ""):gsub("_", " "), (e.m or ""):gsub("_", " "), (tonumber(x) or 0) / 10, (tonumber(y) or 0) / 10, e.c or 1))
      end
    end
  elseif msg:match("^아이템") or msg:match("^item") then
    if WowfHelper_ItemScan then WowfHelper_ItemScan((msg:gsub("^아이템", ""):gsub("^item", "")))
    else say("아이템 읽기 파일(ItemScan.lua)이 없어요. 애드온을 새로 받아 주세요.") end
  elseif msg == "추천" or msg == "rec" then WowfHelper_RecBox()
  elseif msg == "공략" or msg == "boss" then WowfHelper_BossToggle()
  else showFrame() end
end

-- 레벨업 · 퀘스트 반납 · 장비 바뀜 → 「앱 코드가 바뀌었어요」 알림 (2분에 한 번만)
local lastNote = 0
local function note(why)
  WowfHelperDB = WowfHelperDB or {}
  WowfHelperDB.changed = true
  if WowfHelperDB.noteOff then return end
  local t = GetTime and GetTime() or 0
  if t - lastNote < 120 then return end
  lastNote = t
  say(why .. " · 앱도 맞추려면 |cffffffff/wfh|r")
end

-- v3.8.1: 게임 안에 있을 때 앱 코드를 틈틈이 저장 파일에 남겨 둠(PC 앱이 /reload·접속 종료 뒤 파일에서 읽음)
-- 전투 중엔 미루고, 여러 번 몰려도 몇 초 뒤 한 번만 만듦
local snapWait, snapDue = false, false
local function snapNow()
  if not (sess.t0 and sess.t0 > 0) then return end
  if InCombatLockdown and InCombatLockdown() then snapDue = true; return end
  snapDue = false
  -- 경험치 칸이 비었으면(레벨 60 전) 아직 캐릭터 정보가 덜 온 것 → 남기지 않음
  if (UnitXPMax("player") or 0) <= 0 and (UnitLevel("player") or 0) < 60 then return end
  local ok, code = pcall(makeCode)
  if ok and type(code) == "string" and code ~= "" then WowfHelperDB = WowfHelperDB or {}; WowfHelperDB.last = code end
end
local function snapSoon(sec)
  if snapWait then return end
  if not (C_Timer and C_Timer.After) then snapNow(); return end
  snapWait = true
  C_Timer.After(sec or 10, function() snapWait = false; snapNow() end)
end

local ev = CreateFrame("Frame")
ev:RegisterEvent("PLAYER_LOGIN")
for _, x in ipairs({ "PLAYER_ENTERING_WORLD", "PLAYER_MONEY", "PLAYER_EQUIPMENT_CHANGED", "BAG_UPDATE_DELAYED" }) do pcall(ev.RegisterEvent, ev, x) end
ev:RegisterEvent("PLAYER_LEVEL_UP")
ev:RegisterEvent("QUEST_TURNED_IN")
ev:RegisterEvent("PLAYER_XP_UPDATE")
ev:RegisterEvent("BANKFRAME_OPENED")
ev:RegisterEvent("PLAYERBANKSLOTS_CHANGED")
ev:RegisterEvent("PLAYER_LOGOUT")
ev:RegisterEvent("PLAYER_TARGET_CHANGED")
ev:RegisterEvent("PLAYER_REGEN_ENABLED")
ev:RegisterEvent("TAXIMAP_OPENED")
ev:RegisterEvent("QUEST_COMPLETE")
ev:RegisterEvent("QUEST_ACCEPTED")
ev:RegisterEvent("QUEST_DETAIL")
ev:RegisterEvent("QUEST_LOG_UPDATE")
local bankOpen = false
ev:SetScript("OnEvent", function(_, e, a1, a2)
  if e == "PLAYER_XP_UPDATE" then xpTick(); snapSoon(30); return end
  if e == "QUEST_LOG_UPDATE" then objSoon(); return end
  if e == "QUEST_DETAIL" then
    local qid = GetQuestID and GetQuestID()
    pcall(seenLevel, qid)
    return
  end
  if e == "BANKFRAME_OPENED" then bankOpen = true; scanBank(); return end
  if e == "PLAYERBANKSLOTS_CHANGED" then if bankOpen then scanBank() end; return end
  if e == "PLAYER_TARGET_CHANGED" then WowfHelper_BossCheck(); return end
  if e == "PLAYER_REGEN_ENABLED" then WowfHelper_BossCheck(true); if snapDue then snapSoon(3) end; return end
  if e == "QUEST_COMPLETE" then
    -- 퀘스트 반납 창: 앱에서 정한 보상이 몇 번째인지 알려 주고 그 칸에 표시
    local rec = WowfHelperDB and WowfHelperDB.rec
    local qid = GetQuestID and GetQuestID()
    local pick = rec and rec.p and qid and rec.p[qid]
    for i = 1, 10 do
      local b = _G["QuestInfoRewardsFrameQuestInfoItem" .. i]
      if b and b.wfhTag then b.wfhTag:Hide() end
    end
    if pick then
      for i = 1, (GetNumQuestChoices and GetNumQuestChoices() or 0) do
        local link = GetQuestItemLink and GetQuestItemLink("choice", i)
        local id = link and tonumber(link:match("item:(%d+)"))
        if id == pick then
          say(("앱 추천 보상: %d번째 %s"):format(i, link))
          local b = _G["QuestInfoRewardsFrameQuestInfoItem" .. i]
          if b then
            if not b.wfhTag then
              b.wfhTag = b:CreateFontString(nil, "OVERLAY", "GameFontNormalSmall")
              b.wfhTag:SetPoint("BOTTOMRIGHT", b, "BOTTOMRIGHT", -4, 2)
              b.wfhTag:SetText("|cff8fc7ff< 와포 추천|r")
            end
            b.wfhTag:Show()
          end
        end
      end
    end
    return
  end
  if e == "TAXIMAP_OPENED" then
    -- 비행 조련사 창을 열면 아는 비행 경로를 기억 (앱에서 안 연 곳 알려 주기)
    WowfHelperDB = WowfHelperDB or {}
    WowfHelperDB.taxi = WowfHelperDB.taxi or {}
    for i = 1, (NumTaxiNodes and NumTaxiNodes() or 0) do
      local t = TaxiNodeGetType and TaxiNodeGetType(i)
      local nm = TaxiNodeName and TaxiNodeName(i)
      if nm and (t == "CURRENT" or t == "REACHABLE") then WowfHelperDB.taxi[nm] = true end
    end
    return
  end
  if e == "PLAYER_LOGOUT" then
    WowfHelperDB = WowfHelperDB or {}
    -- 게임에 다 들어오지 못하고 끝난 접속(로딩 중 끊김 등)은 아무것도 남기지 않음
    if not (sess.t0 and sess.t0 > 0) then return end
    -- v3.8.1: 접속 종료 순간에는 게임이 장비·가방·돈·경험치·퀘스트를 이미 비워서 코드가 거의 빈 채로 나옴
    -- → 게임 안에 있을 때 만들어 둔 코드(WowfHelperDB.last)를 두고, 사냥 기록(S)만 마지막 값으로 바꿈
    local sx, ss, hx, hs = sessNow()
    if type(WowfHelperDB.last) == "string" then
      WowfHelperDB.last = WowfHelperDB.last:gsub(";S:[%d%-]*;", ";S:" .. sx .. "-" .. ss .. "-" .. hx .. "-" .. hs .. ";", 1)
    end
    -- 이번 접속 기록을 남기고 최근 5번만 보관
    local h = WowfHelperDB.hist or {}
    if ss > 300 then table.insert(h, 1, { sx, ss }) end
    while #h > 5 do table.remove(h) end
    WowfHelperDB.hist = h
    return
  end
  if e == "PLAYER_ENTERING_WORLD" then sessStart(); snapSoon(8); return end
  if e == "PLAYER_MONEY" or e == "PLAYER_EQUIPMENT_CHANGED" or e == "BAG_UPDATE_DELAYED" then snapSoon(10); return end
  if e == "PLAYER_LOGIN" then
    sessStart()
    rememberMe()
    if not (WowfHelperDB and WowfHelperDB.noteOff) then say("/wfh 를 치면 앱으로 옮길 코드가 나와요. (/wfh 설정 = 켜고 끄기)") end
  elseif e == "PLAYER_LEVEL_UP" then
    rememberMe()
    note((a1 and (a1 .. "레벨 달성!") or "레벨업!") .. " 앱 코드가 바뀌었어요")
  elseif e == "QUEST_TURNED_IN" then
    pcall(observe, a1, "r")
    note("퀘스트를 반납했어요. 앱 코드가 바뀌었어요")
  elseif e == "QUEST_ACCEPTED" then
    -- 옛 클라이언트는 (목록 번호, 퀘스트 번호), 새 클라이언트는 (퀘스트 번호). NPC와 대화해서 받았을 때만 그 자리를 기억
    local id = a2 or a1
    pcall(seenLevel, id)
    if UnitExists and UnitExists("npc") then pcall(observe, id, "g") end
  end
  if e == "PLAYER_LEVEL_UP" or e == "QUEST_TURNED_IN" or e == "QUEST_ACCEPTED" then snapSoon(5) end
end)
-- 다른 애드온이 접속 뒤에 이 애드온을 불러온 경우(PLAYER_LOGIN을 못 받음)에도 지금부터 잼
if IsLoggedIn and IsLoggedIn() then sessStart(); snapSoon(5) end

-- ===== 아이템 툴팁에 앱 추천 (/wfh 추천 으로 넣은 코드) =====
-- 코드: WFR1;U:번호-점수×10-칸.…;W:번호.번호 (번호는 36진수)
local SLOTKO = { head = "머리", neck = "목", shoulder = "어깨", back = "등", chest = "가슴", wrist = "손목", hands = "손", waist = "허리", legs = "다리", feet = "발",
  ring1 = "반지", ring2 = "반지", trink1 = "장신구", trink2 = "장신구", main = "주무기", off = "보조", ranged = "원거리" }
local function parseRec(txt)
  local i = txt:find("WFR1;", 1, true)
  if not i then return nil end
  local rec = { u = {}, w = {}, p = {}, pi = {} }
  local n = 0
  for sec in txt:sub(i + 5):gmatch("[^;]+") do
    local k, v = sec:match("^(%u):(.*)$")
    if k == "U" then
      for part in v:gmatch("[^%.]+") do
        local id, g, sl = part:match("^(%w+)%-(%d+)%-(%a+%d?)$")
        if id then rec.u[tonumber(id, 36)] = { tonumber(g) / 10, sl }; n = n + 1 end
      end
    elseif k == "W" then
      for id in v:gmatch("[^%.]+") do local x = tonumber(id, 36); if x then rec.w[x] = true end end
    elseif k == "N" then
      -- 앱 동선의 다음 갈 곳: 곳~지역~x~y~퀘스트수 (^ 로 나눔)
      rec.n = {}
      for part in v:gmatch("[^%^]+") do
        local nm, z, x, y, q = part:match("^([^~]*)~([^~]*)~([^~]*)~([^~]*)~([^~]*)$")
        if nm then rec.n[#rec.n + 1] = { nm, z, tonumber(x), tonumber(y), tonumber(q) or 0 } end
      end
    elseif k == "S" then
      -- v3.7 길 안내 단계: 종류(g받기·d하기·t반납)~곳~지역~x~y~퀘스트번호.번호 (^ 로 나눔)
      rec.s = {}
      for part in v:gmatch("[^%^]+") do
        local t, nm, z, x, y, ids = part:match("^([^~]*)~([^~]*)~([^~]*)~([^~]*)~([^~]*)~([^~]*)$")
        if t then
          local L = {}
          for id in ids:gmatch("[^%.]+") do local q = tonumber(id, 36); if q then L[#L + 1] = q end end
          rec.s[#rec.s + 1] = { t, nm, z, tonumber(x), tonumber(y), L }
        end
      end
    elseif k == "P" then
      -- 퀘스트 보상 고르기: 퀘스트번호-템번호 (36진수)
      for part in v:gmatch("[^%.]+") do
        local q, it = part:match("^(%w+)%-(%w+)$")
        q, it = q and tonumber(q, 36), it and tonumber(it, 36)
        if q and it then rec.p[q] = it; rec.pi[it] = true end
      end
    end
  end
  return rec, n
end

local recBox
function WowfHelper_RecBox()
  if not recBox then
    recBox = CreateFrame("Frame", "WowfHelperRecFrame", UIParent)
    recBox:SetSize(420, 170); recBox:SetPoint("CENTER", 0, 120); recBox:SetFrameStrata("DIALOG")
    recBox:EnableMouse(true); recBox:SetMovable(true); recBox:RegisterForDrag("LeftButton")
    recBox:SetScript("OnDragStart", recBox.StartMoving); recBox:SetScript("OnDragStop", recBox.StopMovingOrSizing)
    local bg = recBox:CreateTexture(nil, "BACKGROUND"); bg:SetAllPoints(); bg:SetColorTexture(0.08, 0.07, 0.05, 0.95)
    local t = recBox:CreateFontString(nil, "OVERLAY", "GameFontNormal"); t:SetPoint("TOPLEFT", 12, -10)
    t:SetText("와포 도우미 · 앱 추천 코드 붙여 넣기 (Ctrl+V → 확인)")
    local close = CreateFrame("Button", nil, recBox, "UIPanelCloseButton"); close:SetPoint("TOPRIGHT", 2, 2)
    local eb = CreateFrame("EditBox", nil, recBox, "InputBoxTemplate")
    eb:SetSize(380, 24); eb:SetPoint("TOPLEFT", 18, -40); eb:SetAutoFocus(true); eb:SetMaxLetters(0)
    recBox.eb = eb
    local info = recBox:CreateFontString(nil, "OVERLAY", "GameFontHighlightSmall"); info:SetPoint("TOPLEFT", 14, -76); info:SetPoint("RIGHT", -14, 0); info:SetJustifyH("LEFT")
    recBox.info = info
    local ok = CreateFrame("Button", nil, recBox, "UIPanelButtonTemplate"); ok:SetSize(100, 24); ok:SetPoint("BOTTOMRIGHT", -14, 12); ok:SetText("확인")
    local function apply()
      -- 던전 풀 코드(WFP1)를 이 창에 넣어도 받아 줌
      if (eb:GetText() or ""):find("WFP1;", 1, true) and WowfHelper_PullLoad then
        if WowfHelper_PullLoad(eb:GetText()) then recBox:Hide() else info:SetText("|cffff6060풀 코드를 읽지 못했어요.|r 앱에서 다시 복사해 주세요.") end
        return
      end
      local rec, n = parseRec(eb:GetText() or "")
      if not rec then info:SetText("|cffff6060WFR1; 로 시작하는 코드가 아니에요.|r 앱 장비 탭 → 「게임 툴팁에 추천 넣기」에서 복사해 주세요."); return end
      WowfHelperDB = WowfHelperDB or {}
      WowfHelperDB.rec = rec; WowfHelperDB.recN = n
      local np = 0
      for _ in pairs(rec.p or {}) do np = np + 1 end
      say(("추천 %d개 · 보상 고르기 %d개 · 다음 갈 곳 %d곳을 넣었어요. (/wfh 다음 · /wfh 도움)"):format(n, np, rec.n and #rec.n or 0))
      if rec.s and #rec.s > 0 then
        say(("길 안내 %d단계를 넣었어요. 화면 창을 끌어서 옮길 수 있어요 · /wfh 길 = 켜고 끄기"):format(#rec.s))
        if WowfHelper_NavReset then WowfHelper_NavReset() end
      end
      recBox:Hide()
    end
    ok:SetScript("OnClick", apply); eb:SetScript("OnEnterPressed", apply); eb:SetScript("OnEscapePressed", function() recBox:Hide() end)
  end
  local n = (WowfHelperDB and WowfHelperDB.recN) or 0
  recBox.info:SetText(n > 0 and ("지금 들어 있는 추천: %d개 · 새 코드를 넣으면 바뀌어요"):format(n) or "앱 「장비 → 게임 툴팁에 추천 넣기」의 코드를 붙여 넣어요.")
  recBox.eb:SetText(""); recBox:Show(); recBox.eb:SetFocus()
end

local function tipHook(tt)
  if not tt or not tt.GetItem then return end
  local _, link = tt:GetItem()
  if not link then return end
  local id = tonumber(link:match("item:(%d+)"))
  local rec = WowfHelperDB and WowfHelperDB.rec
  if not id or not rec then return end
  -- 같은 툴팁에 두 번 붙지 않게
  local nm = tt.GetName and tt:GetName()
  if nm then
    for i = 1, tt:NumLines() or 0 do
      local l = _G[nm .. "TextLeft" .. i]
      local tx = l and l:GetText()
      if tx and (tx:find("와포 추천", 1, true) or tx:find("앱에서 찜한 템", 1, true)) then return end
    end
  end
  local u = rec.u and rec.u[id]
  if u then tt:AddLine(("|cffe8c06a와포 추천|r · %s 지금보다 |cff40ff40+%.1f|r"):format(SLOTKO[u[2]] or u[2] or "", u[1] or 0)) end
  if rec.w and rec.w[id] then tt:AddLine("|cffffd100⭐ 앱에서 찜한 템|r") end
  local pk = rec.pi and rec.pi[id]
  if pk then tt:AddLine("|cff8fc7ff와포: 퀘스트 보상으로 고를 템|r") end
  if u or (rec.w and rec.w[id]) or pk then tt:Show() end
end
if GameTooltip and GameTooltip.HookScript then
  pcall(function() GameTooltip:HookScript("OnTooltipSetItem", tipHook) end)
  if ItemRefTooltip then pcall(function() ItemRefTooltip:HookScript("OnTooltipSetItem", tipHook) end) end
end
if TooltipDataProcessor and TooltipDataProcessor.AddTooltipPostCall and Enum and Enum.TooltipDataType then
  pcall(function() TooltipDataProcessor.AddTooltipPostCall(Enum.TooltipDataType.Item, function(tt) tipHook(tt) end) end)
end

-- ===== 보스 공략 창: 보스를 대상으로 잡으면 앱 공략 요약 =====
-- 포에버(새 엔진)는 전투 중 대상 이름을 '비밀 값'으로 줌 → 표 열쇠로 쓰거나 비교하면 오류. 비밀이면 모르는 것으로.
local function pub(v)
  if v ~= nil and issecretvalue and issecretvalue(v) then return nil end
  return v
end
local COL ={ dz = "ff6060", int = "ffd040", dis = "60c0ff", av = "ff9a40", add = "c0c0c0", tk = "a0a0ff", hl = "60ff80", info = "cccccc" }
local bossF
local function bossFrame()
  if bossF then return bossF end
  bossF = CreateFrame("Frame", "WowfHelperBossFrame", UIParent)
  bossF:SetSize(330, 40); bossF:SetPoint("TOP", 0, -140); bossF:SetFrameStrata("MEDIUM")
  bossF:EnableMouse(true); bossF:SetMovable(true); bossF:RegisterForDrag("LeftButton"); bossF:SetClampedToScreen(true)
  bossF:SetScript("OnDragStart", bossF.StartMoving); bossF:SetScript("OnDragStop", bossF.StopMovingOrSizing)
  local bg = bossF:CreateTexture(nil, "BACKGROUND"); bg:SetAllPoints(); bg:SetColorTexture(0.05, 0.04, 0.03, 0.85)
  bossF.title = bossF:CreateFontString(nil, "OVERLAY", "GameFontNormal"); bossF.title:SetPoint("TOPLEFT", 10, -8)
  local close = CreateFrame("Button", nil, bossF, "UIPanelCloseButton"); close:SetPoint("TOPRIGHT", 2, 2); close:SetScale(0.8)
  close:SetScript("OnClick", function() bossF:Hide(); bossF.hiddenFor = pub(UnitName("target")); say("이 보스 공략 창을 닫았어요. 아예 끄려면 /wfh 공략") end)
  bossF.lines = {}
  for i = 1, 7 do
    local l = bossF:CreateFontString(nil, "OVERLAY", "GameFontHighlightSmall")
    l:SetPoint("TOPLEFT", 10, -10 - 16 * i); l:SetPoint("RIGHT", -10, 0); l:SetJustifyH("LEFT"); l:SetWordWrap(false)
    bossF.lines[i] = l
  end
  bossF:Hide()
  return bossF
end
function WowfHelper_BossCheck(leftCombat)
  WowfHelperDB = WowfHelperDB or {}
  if WowfHelperDB.bossOff or not WowfHelperBoss then return end
  local f = bossFrame()
  local name = UnitExists("target") and pub(UnitName("target")) or nil
  local tips = name and WowfHelperBoss[name]
  if tips and f.hiddenFor == name then return end
  if not tips then
    if leftCombat or not UnitExists("target") then f:Hide() end
    return
  end
  f.title:SetText("|cffe8c06a와포 공략|r · " .. name)
  local n = 0
  for i, raw in ipairs(tips) do
    if i > 7 then break end
    local t, lab, txt = raw:match("^([^|]+)|([^|]+)|(.*)$")
    n = i
    f.lines[i]:SetText(("|cff%s%s|r %s"):format(COL[t] or "cccccc", lab or "", txt or raw))
    f.lines[i]:Show()
  end
  for i = n + 1, 7 do f.lines[i]:Hide() end
  if not f.foot then f.foot = f:CreateFontString(nil, "OVERLAY", "GameFontDisableSmall"); f.foot:SetText("/wfh 공략 = 이 창 끄기") end
  f.foot:ClearAllPoints(); f.foot:SetPoint("TOPLEFT", 10, -12 - 16 * (n + 1))
  f:SetHeight(48 + 16 * n)
  f:Show()
end
function WowfHelper_BossToggle()
  WowfHelperDB = WowfHelperDB or {}
  WowfHelperDB.bossOff = not WowfHelperDB.bossOff
  if WowfHelperDB.bossOff and bossF then bossF:Hide() end
  say(WowfHelperDB.bossOff and "보스 공략 창을 껐어요. (/wfh 공략 으로 다시 켜기)" or "보스 공략 창을 켰어요. 보스를 대상으로 잡으면 떠요.")
end
