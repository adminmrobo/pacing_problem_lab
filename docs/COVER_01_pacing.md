# 표지 지시문 — 01 기술 200km, 사회 50km, 정책 20km

| 항목 | 내용 |
|---|---|
| 키 · 판 | cover_01 · L (16:9, 1920 이상) |
| 그림체 | 16비트 RPG풍 픽셀아트 (필수, 고정) |
| 장소 (앵커) | 밝은 낮의 연구실 (흰 벽, 큰 창) — 경제학 앵커는 시장이 아닌 장면 |
| 주제 은유 | 연구실 한가운데 떠 있는 3D 좌표 상자 안을 달리는 세 개의 빛나는 점(파랑·보라·초록)과, 벽에 걸린 속도계 세 개(바늘이 많이·중간·조금 기운 모양, 숫자 없음) |
| 공동 진행 | 박사와 조수 하루가 가운데에서 함께 3D 좌표 상자를 가리키며 진행. 앞쪽 아래에 인턴 시아·모아가 가상 신문을 펼쳐 들고 올려다봄 (만화형 편) |
| 네 캐릭터 포즈 | 박사: 하루 옆에서 한 손으로 속도계를 가리킴 / 조수: 홀로그램 조작판을 두 손으로 다루며 웃음 / 초파리: 왼쪽에서 오른쪽을 보며 돋보기로 벌어진 틈을 들여다봄 / 주판봇: 오른쪽에서 왼쪽을 보며 가장 빠른 속도계를 향해 주판을 높이 듦 |
| 대체 글 (alt) | 박사와 하루가 연구실 한가운데 떠 있는 3D 속도 공간을 함께 가리키고, 초파리 연구원과 주판봇이 양쪽에서 세 개의 속도계를 보는 장면 |
| 앞 표지와 다른 점 | 시리즈 첫 표지. 박사와 하루가 나란히 가운데에 서는 공동 진행 구도 |

**참고 이미지 (함께 올리기):** 네 캐릭터 기본 그림 4장 (기준: GitHub `adminmrobo/fruitfly-lab-expressions`).

**Genspark에 붙여 넣기 ↓**
```
웹페이지 맨 위에 거는 표지 그림 1장을 만들어 줘.
- 비율 16:9, 가로 1920px 이상
- 그림체는 반드시 16비트 RPG풍 픽셀아트 (가로 1600 이상에서 그린 작고 촘촘한 픽셀로 세밀하게 — 작은 그림을 확대한 큰 네모 블록 금지, 매끈한 일러스트·벡터·수채화·3D 금지)
- 첨부한 참고 이미지의 캐릭터(박사, 조수, 초파리 연구원, 주판봇, 인턴 시아·모아)를 같은 외형으로, 모두 픽셀아트로 등장
- 배경은 흰 벽의 밝은 낮 연구실
- 그림 안에 글자·숫자·로고를 넣지 말 것
- 얼굴과 손은 가장자리에서 떨어진 가운데 영역에, 왼쪽 아래 구석은 밝고 단순하게
아래 영어 프롬프트를 그대로 써 줘.

Website top cover illustration, wide 16:9.
Art style (required, always): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels (each art pixel about 2 screen pixels at 1600 px width — NOT a small image blown up into big square blocks), rich detail in faces, hair, hands, clothes and props, bold dark outline, 2–3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look.
Match the characters' proportions and colors of the attached reference images exactly, drawn in this same pixel-art style.
Scene: a bright daytime research lab with white walls and a large window; in the center floats a glowing translucent 3D coordinate cube made of thin light lines, and three small glowing dots (blue, purple, green) race along curved trails inside it; on the back wall hang three round analog speed gauges without numbers, their needles tilted far, medium and slightly.
All four characters together:
  chibi scientist, thin teal rectangular glasses, spiky black hair with one white streak, small ponytail at the back, white lab coat over black vest and tie, standing at the center beside the girl and pointing at the gauges with one hand;
  girl researcher, long pink hair with two round buns and a navy streak, blue eyes, white lab coat over lavender hoodie, jeans, at the center operating a small holographic control panel with both hands, smiling — she and the scientist co-host the scene;
  anthropomorphic fruit fly researcher, black body, big red compound eyes, blue helmet with a gold stripe and pink and blue cables, white lab coat over a black vest, black gloves, transparent wings, on the left facing right, peering through a magnifying glass at the gap between two trails;
  boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes and mouth, short antenna topped with a red-brown abacus bead, gray segmented arms, two small tank treads, holding a wooden abacus, on the right facing left, raising the abacus excitedly toward the fastest gauge.
In the lower foreground, two maid interns look up from an open newspaper with no readable letters: calm girl maid intern Sia, long straight jet-black hair, gray eyes, charcoal-black maid dress with a large gray bow and white frilled apron; gentle girl maid intern Moa, long ash-beige wavy hair, white frilled headband, camel knit cardigan over a white frilled apron.
Visual metaphor of the topic: three speeds — technology, society and policy — drifting apart inside one 3D space, without any text.
Composition: keep every face and hand inside the central safe area (12% margin left and right, 10% top, 18% bottom); keep the bottom-left corner plain, bright and simple; the light falls on the floating 3D cube.
Mood: curious, friendly rivalry, the moment before the result.
No text, no letters, no numbers, no logos, no weapons, no cigarettes, no alcohol, no blood, no real brands.
```

**고칠 때 (같은 대화에서):** `Same four characters, same 16-bit pixel-art style and composition. Change only: {고칠 점}. Still pixel art, still no text.`

**반영:** 받은 그림을 `src/build/covers/cover_01.webp`(LANCZOS 1600×900, 220 KB 이하)로 넣고 다시 빌드하면 표지 자리에 들어갑니다. 공유 미리보기는 같은 그림에서 1200×630으로 잘라 `assets/og/cover_01.jpg`를 바꿉니다.
