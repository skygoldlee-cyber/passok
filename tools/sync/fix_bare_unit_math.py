# -*- coding: utf-8 -*-
# @spec CS-14
"""fix_bare_unit_math.py — 교재의 단순 단위값·각도 수식을 평문으로 변환 (CS-14 정합).

배경: CS-14/§3.8 규약상 `$…$` 수식은 계산식·관계식 전용이다. 그런데 AI 제작 교재는
`$1.5\\text{ kV}$`·`$25^\\circ$`처럼 단순 단위값·각도까지 수식으로 감싸
원문 가독성이 떨어지고 비수식 뷰어에서 파손돼 보인다. 이 스크립트는 단순 값만
평문(KEC 원전 표기: 숫자+공백+단위, `1.5 kV`·`25°`)으로 바꾸고 분수·관계식은 유지한다.

사용: python tools/sync/fix_bare_unit_math.py <md 파일...>
주의: 줄 수를 보존(라인 내부 치환만)하므로 `#L####` 인용 앵커가 깨지지 않는다.
      CRLF/LF 원본 라인엔딩을 그대로 유지한다.

변환 규칙:
- $25^\\circ$ → 25°
- $180^\\circ\\text{C}$ → 180℃ (섭씨는 평문 지배 관행 `35℃`를 따름)
- $1.5\\text{ kV}$ / $1.5\\,\\text{kV}$ → 1.5 kV
- $83.3\\ \\mu\\text{T}$ → 83.3 μT
- $10\\,\\Omega$ → 10 Ω, $0.5\\,\\mho$ → 0.5 ℧
- $50\\%$ / $50\\,\\%$ → 50%, $1/2$ → 1/2, $300$ → 300
- 분수·관계식·연산 포함(\\frac, =, \\times, \\le, \\to, \\angle, _, ^ 등)은 유지
- 알파벳 나눗셈·변수곱 의심($2f$·$0.45V$·$2N$ 등)은 단위인지 대수인지 구분 불가 — 유지
"""
import sys, re
sys.stdout.reconfigure(encoding='utf-8')

MATH_RE = re.compile(r'\$([^$\n]+)\$')

def decode_unit_rest(rest):
    """rest가 단위 토큰만으로 구성됐으면 유니코드 단위 문자열, 아니면 None."""
    s = rest
    # \text{...}·\mathrm{...} → 센티널로 감싼 내용
    def brace_sub(m):
        return '\x01' + m.group(2) + '\x02'
    s = re.sub(r'\\(text|mathrm|mathbf|rm)\s*\{([^{}]*)\}', brace_sub, s)
    pos = 0
    out = []
    while pos < len(s):
        ch = s[pos]
        if ch == '\x01':
            end = s.index('\x02', pos)
            out.append(s[pos + 1:end])
            pos = end + 1
        elif s.startswith('\\Omega', pos):
            out.append('Ω')
            pos += 6
        elif s.startswith('\\mho', pos):
            out.append('℧')
            pos += 4
        elif s.startswith('\\mu', pos):
            out.append('μ')
            pos += 3  # '\mu'는 백슬래시 포함 3글자
        elif s.startswith('\\,', pos) or s.startswith('\\;', pos):
            pos += 2  # thin space 제거 (숫자-단위 공백은 최종 조립에서 1개 부여)
        elif s.startswith('\\!', pos):
            pos += 2
        elif s.startswith('\\ ', pos):
            out.append(' ')
            pos += 2
        elif s.startswith('^{2}', pos) or s.startswith('^{3}', pos):
            out.append('²' if s[pos + 2] == '2' else '³')
            pos += 4
        elif s.startswith('^2', pos) or s.startswith('^3', pos):
            out.append('²' if s[pos + 1] == '2' else '³')
            pos += 2
        elif ch == '/':
            out.append('/')  # 단위 구분 슬래시 (m/s·Wb/m²) — 선행 숫자 뒤 단위 영역에서만 도달
            pos += 1
        elif ch == ' ':
            out.append(' ')
            pos += 1
        else:
            return None
    unit = ''.join(out)
    unit = re.sub(r'\s+', ' ', unit).strip()
    return unit

def convert(m):
    body = m.group(1)
    b = body.strip()
    # 섭씨: 180^\circ\text{C} — 평문 지배 관행(35℃)에 따라 붙여 씀
    cm = re.fullmatch(r'([\d.,]+)\s*\^\{?\\circ\}?\s*\\(?:text|mathrm|mathbf|rm)\s*\{C\}', b)
    if cm:
        return cm.group(1) + '℃'
    # 각도: 25^\circ
    dm = re.fullmatch(r'([\d.,]+)\s*\^\{?\\circ\}?', b)
    if dm:
        return dm.group(1) + '°'
    # 퍼센트: 50\% / 50\,\% (thin space 허용)
    pm = re.fullmatch(r'([\d.,]+?)(?:\s|\\,|\\;|\\!|\\ )*\\%', b)
    if pm:
        return pm.group(1) + '%'
    # 단순 숫자 또는 간단 분수텍스트: 300, 1/2
    if re.fullmatch(r'[\d.,]+', b):
        return b
    if re.fullmatch(r'[\d.,]+\s*/\s*[\d.,]+', b):
        return b.replace(' ', '')
    # 숫자 + 단위 (단위 토큰 외 문자가 있으면 decode가 None을 반환해 유지)
    nm = re.match(r'^([\d.,]+)(.*)$', b, re.S)
    if nm:
        num, rest = nm.group(1), nm.group(2)
        unit = decode_unit_rest(rest)
        if unit:
            return num + ' ' + unit
    return m.group(0)

def convert_text(text):
    out_lines = []
    nconv = 0
    for line in text.split('\n'):
        def repl(m):
            nonlocal nconv
            r = convert(m)
            if r != m.group(0):
                nconv += 1
            return r
        out_lines.append(MATH_RE.sub(repl, line))
    return '\n'.join(out_lines), nconv

if __name__ == '__main__':
    total = 0
    for path in sys.argv[1:]:
        # newline=''로 CRLF/LF를 보존한 채 읽고 그대로 쓴다 (라인엔딩 diff noise 방지)
        text = open(path, encoding='utf-8', newline='').read()
        new, n = convert_text(text)
        if new != text:
            open(path, 'w', encoding='utf-8', newline='').write(new)
        print(path, 'converted', n)
        total += n
    print('total', total)
