"""app-data.js 의 장비 표(D_ITEMS, 칸별로 묶음)를 파이썬에서 읽기 — {번호: [칸…]} (build.py 가 만든 줄과 같은 차례)"""
import json, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent


def app_items():
    s = (ROOT / 'app-data.js').read_text(encoding='utf-8')
    i = s.index('const D_ITEMS=')
    e = s.index('\n', i)
    m = re.search(r'\)\((".*")\);?$', s[i:e])
    t = json.loads(m.group(1))
    C = [x.split('\n') for x in t.split('\x01')]
    out, a = {}, 0
    for k in range(len(C[0])):
        if not C[0][k]: continue
        a += int(C[0][k])
        out[a] = [str(a)] + [c[k] for c in C[1:]]
    if len(out) < 5000: raise SystemExit('장비 표를 못 읽음(%d개)' % len(out))
    return out


def app_src():
    s = (ROOT / 'app-data.js').read_text(encoding='utf-8')
    i = s.index('const D_SRC=') + len('const D_SRC='); e = s.index('\n', i)
    return json.loads(s[i:e].rstrip(';')).split('\n')
