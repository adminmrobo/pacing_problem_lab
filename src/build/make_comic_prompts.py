# -*- coding: utf-8 -*-
"""만화 컷 그림 지시문(Genspark용) 만들기: docs/COMIC_PANELS.md 와 cover_manifest.json 의 장면 항목."""
import os, sys, json, importlib.util
B = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(B))
spec = importlib.util.spec_from_file_location('p', os.path.join(ROOT, 'src', 'pages', 'p01.py')); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); P = m.P
DESC = {'doc': 'chibi scientist, thin teal rectangular glasses, spiky black hair with one white streak, small ponytail at the back, white lab coat over black vest and tie',
        'asst': 'girl researcher Haru, long pink hair with two round buns and a navy streak, blue eyes, white lab coat over lavender hoodie, jeans',
        'fly': 'anthropomorphic fruit fly researcher, black body, big red compound eyes, blue helmet with a gold stripe and pink and blue cables, white lab coat over a black vest, black gloves, transparent wings',
        'robo': 'boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes and mouth, short antenna topped with a red-brown abacus bead, gray segmented arms, two small tank treads, holding a wooden abacus',
        'sia': 'calm girl maid intern Sia, long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid dress, large gray bow, long white frilled apron',
        'moa': 'gentle girl maid intern Moa, long ash-beige wavy hair, white frilled maid headband with a ribbon over the left ear, amber-brown eyes, red and navy plaid bow tie, camel knit cardigan, white frilled apron, black skirt',
        'x1': 'cute solid dark navy-black silhouette character with a thin purple rim light, two round white dot eyes, pink blush pixels, a pink ribbon as its only accessory, not scary',
        'x2': 'cute solid dark navy-black silhouette character with a thin purple rim light, two round white dot eyes, pink blush pixels, teal glasses glint as its only accessory, not scary',
        'x3': 'cute solid dark navy-black silhouette character with a thin purple rim light, two round white dot eyes, pink blush pixels, a yellow pompom as its only accessory, not scary'}
MOOD = {'think': 'thinking, hand on chin', 'smile': 'smiling warmly', 'spark': 'eyes sparkling with an idea', 'shock': 'surprised, wide eyes', 'explain': 'explaining with one hand raised', 'proud': 'proud and satisfied',
        'guide': 'pointing forward, guiding', 'start': 'raising one hand to start', 'report': 'holding a tablet and reporting', 'front': 'confident, facing forward', 'magic': 'snapping fingers with a small purple spark',
        'coin': 'raising the abacus excitedly', 'happy': 'cheerful', 'calc': 'calculating on the abacus', 'clip': 'holding a clipboard, skeptical', 'point': 'pointing, skeptical', 'arms': 'arms crossed', 'magnify': 'peering through a magnifying glass',
        'coffee': 'holding a coffee cup, slightly defeated but thoughtful', 'wow': 'amazed', 'joy': 'happy', 'watch': 'watching quietly', 'judge': 'judging seriously'}
SCENE = {'lounge': 'a cozy bright research-lab lounge with a sofa, a coffee machine and a newspaper on the table, warm morning light',
         'lab': 'a bright white research lab with a large window, a whiteboard with simple curve doodles (no letters) and a floating translucent 3D coordinate cube',
         'tv': 'a lab break room in the evening, a wall-mounted TV showing a generic news studio with colored blocks (no letters)',
         'street': 'a city sidewalk at dusk on the way home from work, soft orange street lights, office buildings',
         'night': 'a quiet lab at night with desk lamps'}
def prompt(p):
    who = []
    for k, (w, mo, _) in enumerate([l[:3] for l in p['lines']]):
        side = 'on the left' if k % 2 == 0 else 'on the right'
        who.append(f'{DESC[w]}, {side}, {MOOD.get(mo, mo)}')
    return ('Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. '
            'Match the attached reference characters exactly. Scene: ' + SCENE[p['scene']] + '. Characters: ' + '; '.join(who) + '. '
            'Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.')
eps = [('프롤로그', P['prologue']['panels'])] + [(f'{i+1}화 {l["ep_title"]}', l['panels'] + l['close']) for i, l in enumerate(P['levels'])] + [('마지막 화 3D 실험실', P['space']['panels'] + P['space']['close']), ('에필로그', P['outro_panels'])]
out = ['# 만화 컷 그림 지시문 (Genspark용)', '', '컷 하나 = 그림 하나(3:2, 1200×800). 받은 그림은 `assets/comic/<키>.webp`(LANCZOS 1200×800, 180 KB 이하)로 넣고 `python3 src/build/build.py .`로 다시 빌드하면 해당 컷 위쪽에 들어가고, 대사는 그림 아래 말풍선으로 그대로 남습니다. 그림이 없는 컷은 캐릭터 표정 그림으로 그려진 상태 그대로입니다.', '',
       '**함께 올릴 참고 그림:** `adminmrobo/fruitfly-lab-expressions`의 박사·하루·초파리 연구원·주판봇 기본 그림, 인턴 시아·모아, 미공개 X1~X3 실루엣. 한 대화에 3~5컷씩, 첫 컷을 받은 뒤 그 그림을 다음 요청에 참고 그림으로 함께 올리면 그림체가 맞습니다.', '',
       '**Genspark 머리말(대화마다 한 번):** "아래 컷 그림을 한 장씩 만들어 줘. 모두 16비트 RPG풍 픽셀아트, 3:2, 그림 안에 글자·숫자·말풍선 금지. 첨부한 참고 그림의 캐릭터를 같은 외형으로."', '']
items = []
for title, panels in eps:
    out.append(f'## {title}'); out.append('')
    for p in panels:
        who = ', '.join(dict.fromkeys(l[0] for l in p['lines']))
        out += [f'### `{p["key"]}` — {p.get("narr") or "(나레이션 없음)"} · 등장: {who}', '', '```', prompt(p), '```', '']
        items.append({'id': p['key'], 'role': 'scene', 'embedded_in': 'index.html', 'key': f'figure[data-img={p["key"]}]', 'path': f'assets/comic/{p["key"]}.webp', 'size': [1200, 800],
                      'characters': list(dict.fromkeys(l[0] for l in p['lines'])), 'prompt_en': 'docs/COMIC_PANELS.md#' + p['key'], 'source_of': None,
                      'status': 'ok' if os.path.exists(os.path.join(ROOT, 'assets', 'comic', p['key'] + '.webp')) else 'todo'})
open(os.path.join(ROOT, 'docs', 'COMIC_PANELS.md'), 'w', encoding='utf-8').write('\n'.join(out))
mf = os.path.join(ROOT, 'cover_manifest.json'); M = json.load(open(mf, encoding='utf-8'))
M['items'] = [i for i in M['items'] if i['role'] != 'scene'] + items; M['skill'] = 'ai-lab-explainer 1.19'
json.dump(M, open(mf, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(items), 'panels')
