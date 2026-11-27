# -*- coding: utf-8 -*-
"""만화형 화면 조각: 가상 뉴스 카드, 만화 컷, 차례로 나오는 해설 릴레이.
컷 그림(assets/comic/<키>.webp)이 있으면 컷 위쪽에 넣고, 없으면 CSS 장면 배경 + 캐릭터 표정 그림으로 그린다."""
import os, html
e = html.escape
COLV = {'doc': 'doc', 'asst': 'asst', 'fly': 'fly', 'robo': 'robo', 'sia': 'sia', 'moa': 'moa', 'x1': 'x', 'x2': 'x', 'x3': 'x'}

def news_html(N):
    items = ''.join(f'<article class="news"><div class="nmast"><b>{e(n["paper"])}</b><span>{e(n["date"])}</span><i>가상 뉴스</i></div><h4>{n["head"]}</h4>'
                    + (f'<p class="nsub">{n["sub"]}</p>' if n.get('sub') else '') + f'<p>{n["body"]}</p></article>' for n in N)
    return f'<div class="newsrow" aria-label="가상 나라의 뉴스">{items}</div>'

def comic_html(panels, M, img, NAMES, ROOT):
    out = []
    for i, p in enumerate(panels):
        art = os.path.join(ROOT, 'assets', 'comic', p['key'] + '.webp')
        pic = (f'<img class="cart" src="assets/comic/{p["key"]}.webp" alt="{e(p.get("alt", p.get("narr", "")))}" loading="lazy" decoding="async">' if os.path.exists(art) else '')
        lines = []
        for j, ln in enumerate(p['lines']):
            who, mood, text = ln[:3]
            side = 'r' if (j % 2) else 'l'
            lines.append(f'<div class="cl {side}" data-who="{who}">{img(who, mood, M, "cimg")}<div class="bub {COLV[who]}"><b>{NAMES[who]}</b><p>{text}</p></div></div>')
        sfx = f'<span class="sfx">{e(p["sfx"])}</span>' if p.get('sfx') else ''
        narr = f'<div class="narr">{p["narr"]}</div>' if p.get('narr') else ''
        out.append(f'<figure class="cpanel sc-{p.get("scene", "lab")}{" hasart" if pic else ""}" data-img="{p["key"]}"><span class="pno">{i+1}</span>{narr}{pic}{sfx}<div class="clines">{"".join(lines)}</div></figure>')
    return '<div class="comic">' + ''.join(out) + '</div>'

TAGS = {'asst': '감 잡기', 'doc': '원리', 'robo': '계산', 'fly': '의심', 'x1': '퀴즈', 'x2': 'AI 판단 코너', 'x3': '한 줄 정리', 'sia': '정리', 'moa': '질문'}
def relay_html(R, M, img, NAMES, title='잠깐! 어려운 말은 차례로 풀어 줄게요'):
    cards = []
    for k, r in enumerate(R):
        who, mood, body = r[0], r[1], r[2]
        tag = r[3] if len(r) > 3 else TAGS.get(who, '')
        cards.append(f'<div class="relay {COLV[who]}" data-who="{who}"><div class="rhead">{img(who, mood, M, "rimg")}<div><span class="rno">{k+1}번 타자</span><b>{NAMES[who]}</b><span class="rtag">{tag}</span></div></div><div class="rbody">{body}</div></div>')
    return f'<div class="relaybox"><h3 class="rtitle">{title}</h3><div class="relays">' + ''.join(cards) + '</div></div>'
