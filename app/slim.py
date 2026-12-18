"""⚡ 첫 화면 가볍게 (2026-12-18 사용자 「1번부터 5번 하고」 → ⑤): 앱 코드·화면 꾸밈(CSS)에서 설명 주석과 줄 앞 빈칸만 빼서 받는 양을 줄인다.
코드 자체(글자·문자열·정규식·템플릿 글)는 한 글자도 안 바꿈. 줄바꿈도 남겨서 줄 끝 세미콜론 생략(ASI)도 그대로 동작.
빌드(app/build.py)가 쓰고, 결과가 이상하면(node --check 실패 등) 빌드는 원래 코드를 그대로 씀."""
import re

_ID = re.compile(r'[A-Za-z0-9_$\u0080-\uffff]')
# 이 낱말 뒤의 「/」는 나눗셈이 아니라 정규식 시작
_KW = {'return', 'typeof', 'case', 'do', 'else', 'in', 'of', 'new', 'delete', 'void', 'throw', 'instanceof', 'yield', 'await'}


def js(src):
    out = []           # 결과 조각
    n = len(src)
    i = 0
    stack = []         # 템플릿 글 안 ${ … } 깊이: 값 = 그 ${ 안에서 열린 { 개수
    last = ''          # 마지막으로 낸 의미 있는 글자(빈칸·주석 빼고)
    lastword = ''      # 마지막 낱말(정규식/나눗셈 가리기)
    bol = True         # 줄 첫머리(코드 상태) — 앞 빈칸 버림

    def regex_ok():
        if not last:
            return True
        if _ID.match(last):
            return lastword in _KW
        return last not in ')]'  # 그 밖의 기호 뒤(= ( , : [ ! & | ? { } ; + - * % < > ~ ^)는 정규식

    def emit(s):
        nonlocal last, lastword, bol
        out.append(s)
        t = s.rstrip()
        if t:
            last = t[-1]
        bol = False

    while i < n:
        c = src[i]
        # 템플릿 글(`…`) 이어 읽기: 상태 기계 대신 그 자리에서 끝까지
        if c == '`':
            j = i + 1
            while j < n:
                d = src[j]
                if d == '\\':
                    j += 2
                    continue
                if d == '`':
                    j += 1
                    break
                if d == '$' and j + 1 < n and src[j + 1] == '{':
                    j += 2
                    out.append(src[i:j])
                    stack.append(0)
                    last, lastword, bol = '{', '', False
                    i = j
                    break
                j += 1
            else:
                raise ValueError('템플릿 글이 안 닫힘')
            if i == j:   # ${ 로 들어감
                continue
            emit(src[i:j]); lastword = ''
            i = j
            continue
        if c == '}' and stack and stack[-1] == 0:
            # ${ … } 끝 → 템플릿 글 이어 읽기
            stack.pop()
            j = i + 1
            while j < n:
                d = src[j]
                if d == '\\':
                    j += 2
                    continue
                if d == '`':
                    j += 1
                    break
                if d == '$' and j + 1 < n and src[j + 1] == '{':
                    j += 2
                    out.append(src[i:j])
                    stack.append(0)
                    last, lastword, bol = '{', '', False
                    i = j
                    break
                j += 1
            else:
                raise ValueError('템플릿 글이 안 닫힘')
            if i == j:
                continue
            emit(src[i:j]); lastword = ''
            i = j
            continue
        if c in '\'"':
            j = i + 1
            while j < n and src[j] != c:
                if src[j] == '\\':
                    j += 1
                elif src[j] == '\n':
                    raise ValueError('문자열이 줄을 넘음')
                j += 1
            j += 1
            emit(src[i:j]); lastword = ''
            i = j
            continue
        if c == '/' and i + 1 < n and src[i + 1] == '/':
            j = src.find('\n', i)
            i = n if j < 0 else j
            continue
        if c == '/' and i + 1 < n and src[i + 1] == '*':
            j = src.find('*/', i + 2)
            if j < 0:
                raise ValueError('주석이 안 닫힘')
            body = src[i:j + 2]
            i = j + 2
            if '\n' in body:
                if not bol:
                    out.append('\n')
                    bol = True
            elif not bol and out and not out[-1].endswith((' ', '\n')):
                out.append(' ')
            continue
        if c == '/' and regex_ok():
            j = i + 1
            cls = False
            while j < n:
                d = src[j]
                if d == '\\':
                    j += 2
                    continue
                if d == '\n':
                    raise ValueError('정규식이 줄을 넘음 @%d' % i)
                if cls:
                    if d == ']':
                        cls = False
                elif d == '[':
                    cls = True
                elif d == '/':
                    break
                j += 1
            j += 1
            while j < n and _ID.match(src[j]):   # 플래그
                j += 1
            emit(src[i:j]); lastword = ''
            i = j
            continue
        if c == '\n':
            # 빈 줄·줄 끝 빈칸 버림
            while out and out[-1] in (' ', '\t'):
                out.pop()
            if out and out[-1].endswith((' ', '\t')):
                out[-1] = out[-1].rstrip(' \t')
            if not bol:
                out.append('\n')
            bol = True
            i += 1
            continue
        if c in ' \t\r':
            j = i
            while j < n and src[j] in ' \t\r':
                j += 1
            if not bol:
                out.append(' ' if j - i == 1 and c == ' ' else src[i:j].replace('\r', ''))
            i = j
            continue
        if _ID.match(c):
            j = i
            while j < n and _ID.match(src[j]):
                j += 1
            w = src[i:j]
            emit(w)
            lastword = w
            i = j
            continue
        # 기호 한 글자
        if stack:
            if c == '{':
                stack[-1] += 1
            elif c == '}':
                stack[-1] -= 1
        emit(c)
        lastword = ''
        i += 1
    if stack:
        raise ValueError('${ 가 안 닫힘')
    return ''.join(out).strip() + '\n'


def css(src):
    """주석 빼고 줄 앞뒤 빈칸·빈 줄 버림(따옴표 안은 그대로)"""
    out = []
    i, n = 0, len(src)
    while i < n:
        c = src[i]
        if c in '\'"':
            j = i + 1
            while j < n and src[j] != c:
                j += 2 if src[j] == '\\' else 1
            out.append(src[i:j + 1])
            i = j + 1
            continue
        if c == '/' and i + 1 < n and src[i + 1] == '*':
            j = src.find('*/', i + 2)
            if j < 0:
                raise ValueError('CSS 주석이 안 닫힘')
            out.append(' ')
            i = j + 2
            continue
        out.append(c)
        i += 1
    lines = (l.strip() for l in ''.join(out).split('\n'))
    return '\n'.join(l for l in lines if l) + '\n'
