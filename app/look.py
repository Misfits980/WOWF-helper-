# 새 겉모습 (2026-12-22 사용자 「한번 다 고쳐봐」): 갈색 바탕 → 얼라이언스 파랑 + 금색
#   꾸밈 파일의 색을 한 곳에서 옮김 — 갈색 계열의 어두운 바탕·테두리만 남색으로, 금색·템 등급·역할·양피지 색은 그대로.
#   되돌리기: build.py의 LOOK = False (그러면 이 파일과 app/look.css를 안 씀)
import re, math

def _lin(c): c /= 255; return c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
def _gam(c): return 12.92 * c if c <= .0031308 else 1.055 * c ** (1 / 2.4) - .055
def lch(rgb):
    r, g, b = map(_lin, rgb)
    l = (.4122214708 * r + .5363325363 * g + .0514459929 * b) ** (1 / 3); m = (.2119034982 * r + .6806995451 * g + .1073969566 * b) ** (1 / 3); s = (.0883024619 * r + .2817188376 * g + .6299787005 * b) ** (1 / 3)
    L = .2104542553 * l + .7936177850 * m - .0040720468 * s; A = 1.9779984951 * l - 2.4285922050 * m + .4505937099 * s; B = .0259040371 * l + .7827717662 * m - .8086757660 * s
    return L, math.hypot(A, B), math.degrees(math.atan2(B, A)) % 360
def rgb(L, C, H):
    a, b = C * math.cos(math.radians(H)), C * math.sin(math.radians(H))
    l = (L + .3963377774 * a + .2158037573 * b) ** 3; m = (L - .1055613458 * a - .0638541728 * b) ** 3; s = (L - .0894841775 * a - 1.2914855480 * b) ** 3
    v = (4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.7076147010 * s)
    return tuple(max(0, min(255, round(_gam(max(0, x)) * 255))) for x in v)

HUE = 262
def surf(c):          # 바탕·테두리·그림자
    L, C, H = lch(c)
    if L < .04 or L > .52: return c
    if C > .012 and not 25 <= H <= 115: return c      # 빨강·초록·파랑·보라 = 뜻 있는 색
    if C > .098: return c                              # 진한 금·주황
    return rgb(min(.5, L * .98 + .022), min(.062, .022 + L * .085), HUE)
def line(c):          # 테두리: 남색으로 옮긴 것은 더 조용하게 (상자 안의 상자가 덜 보이게)
    n = surf(c)
    if n == c: return c
    return rgb(min(.315, lch(c)[0] * .62 + .06), .042, HUE)
def text(c):          # 흐린 글자: 누런 회색 → 푸른 회색
    L, C, H = lch(c)
    if not .5 < L < .84 or C > .075 or (C > .012 and not 40 <= H <= 115): return c
    return rgb(min(.86, L + .035), .028, HUE)

COL = re.compile(r'(?<![\w&/(])#([0-9a-fA-F]{3,8})\b|(rgba?\()\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)')
def recol(v, f):
    def g(m):
        if m.group(1):
            h = m.group(1)
            if len(h) not in (3, 4, 6, 8): return m.group(0)
            w = ''.join(x * 2 for x in h) if len(h) < 6 else h
            return '#%02x%02x%02x' % f(tuple(int(w[i:i + 2], 16) for i in (0, 2, 4))) + w[6:8]
        return m.group(2) + '%d,%d,%d' % f(tuple(int(m.group(i)) for i in (3, 4, 5)))
    return COL.sub(g, v)

def light_classes(css):   # 양피지처럼 밝은 바탕을 쓰는 칸 — 그 안의 색은 안 바꿈
    out = set()
    for sel, body in re.findall(r'([^{}]+)\{([^{}]*)\}', css):
        for p, v in re.findall(r'(background(?:-color)?)\s*:\s*([^;]+)', body):
            cs = [m for m in COL.finditer(v)]
            if not cs: continue
            Ls = []
            for m in cs:
                if m.group(1) and len(m.group(1)) in (3, 6):
                    w = ''.join(x * 2 for x in m.group(1)) if len(m.group(1)) == 3 else m.group(1); Ls.append(lch(tuple(int(w[i:i + 2], 16) for i in (0, 2, 4))))
            if Ls and min(x[0] for x in Ls) > .78 and max(x[1] for x in Ls) < .11:
                for s in sel.split(','):
                    c = re.findall(r'\.([a-zA-Z][\w-]*)', s)
                    if c: out.add(c[-1] if len(c) == 1 or c[-1] not in ('on', 'ok', 'now', 'dn') else c[-2])
    return out

def retone(css, keep=()):
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    LC = set(keep)
    def rule(m):
        sel, body = m.group(1), m.group(2)
        if any(c in LC for c in re.findall(r'\.([a-zA-Z][\w-]*)', sel)): return m.group(0)
        out = []
        for d in re.split(r';(?![^(]*\))', body):
            i = d.find(':')
            if i < 0: out.append(d); continue
            p = d[:i].strip().lower()
            out.append(d[:i + 1] + recol(d[i + 1:], text if p in ('color', 'fill', '--mute', '--txt', 'caret-color', '-webkit-text-fill-color', 'text-decoration-color') else line if p.startswith('border') and 'image' not in p else surf))
        return sel + '{' + ';'.join(out) + '}'
    return re.sub(r'([^{}]+)\{([^{}]*)\}', rule, css)
if __name__ == '__main__':
    import sys
    css = open(sys.argv[1], encoding='utf8').read(); print(sorted(light_classes(css)))
