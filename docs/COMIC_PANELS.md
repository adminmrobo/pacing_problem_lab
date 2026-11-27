# 만화 컷 그림 지시문 (Genspark용)

컷 하나 = 그림 하나(3:2, 1200×800). 받은 그림은 `assets/comic/<키>.webp`(LANCZOS 1200×800, 180 KB 이하)로 넣고 `python3 src/build/build.py .`로 다시 빌드하면 해당 컷 위쪽에 들어가고, 대사는 그림 아래 말풍선으로 그대로 남습니다. 그림이 없는 컷은 캐릭터 표정 그림으로 그려진 상태 그대로입니다.

**함께 올릴 참고 그림:** `adminmrobo/fruitfly-lab-expressions`의 박사·하루·초파리 연구원·주판봇 기본 그림, 인턴 시아·모아, 미공개 X1~X3 실루엣. 한 대화에 3~5컷씩, 첫 컷을 받은 뒤 그 그림을 다음 요청에 참고 그림으로 함께 올리면 그림체가 맞습니다.

**Genspark 머리말(대화마다 한 번):** "아래 컷 그림을 한 장씩 만들어 줘. 모두 16비트 RPG풍 픽셀아트, 3:2, 그림 안에 글자·숫자·말풍선 금지. 첨부한 참고 그림의 캐릭터를 같은 외형으로."

## 프롤로그

### `ep0_p1` — 월요일 아침, 연구실 휴게실 · 등장: sia, moa

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a cozy bright research-lab lounge with a sofa, a coffee machine and a newspaper on the table, warm morning light. Characters: calm girl maid intern Sia, long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid dress, large gray bow, long white frilled apron, on the left, thinking, hand on chin; gentle girl maid intern Moa, long ash-beige wavy hair, white frilled maid headband with a ribbon over the left ear, amber-brown eyes, red and navy plaid bow tie, camel knit cardigan, white frilled apron, black skirt, on the right, thinking, hand on chin. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep0_p2` — (나레이션 없음) · 등장: asst, sia

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a cozy bright research-lab lounge with a sofa, a coffee machine and a newspaper on the table, warm morning light. Characters: girl researcher Haru, long pink hair with two round buns and a navy streak, blue eyes, white lab coat over lavender hoodie, jeans, on the left, eyes sparkling with an idea; calm girl maid intern Sia, long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid dress, large gray bow, long white frilled apron, on the right, explaining with one hand raised. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep0_p3` — (나레이션 없음) · 등장: asst, moa

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a cozy bright research-lab lounge with a sofa, a coffee machine and a newspaper on the table, warm morning light. Characters: girl researcher Haru, long pink hair with two round buns and a navy streak, blue eyes, white lab coat over lavender hoodie, jeans, on the left, smiling warmly; gentle girl maid intern Moa, long ash-beige wavy hair, white frilled maid headband with a ribbon over the left ear, amber-brown eyes, red and navy plaid bow tie, camel knit cardigan, white frilled apron, black skirt, on the right, thinking, hand on chin. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep0_p4` — 연구실 안 · 등장: doc, x1, robo

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a bright white research lab with a large window, a whiteboard with simple curve doodles (no letters) and a floating translucent 3D coordinate cube. Characters: chibi scientist, thin teal rectangular glasses, spiky black hair with one white streak, small ponytail at the back, white lab coat over black vest and tie, on the left, confident, facing forward; cute solid dark navy-black silhouette character with a thin purple rim light, two round white dot eyes, pink blush pixels, a pink ribbon as its only accessory, not scary, on the right, amazed; boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes and mouth, short antenna topped with a red-brown abacus bead, gray segmented arms, two small tank treads, holding a wooden abacus, on the left, raising the abacus excitedly. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

## 1화 저축하면 계속 빨라질까?

### `ep1_p1` — 점심시간 · 등장: moa, sia

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a cozy bright research-lab lounge with a sofa, a coffee machine and a newspaper on the table, warm morning light. Characters: gentle girl maid intern Moa, long ash-beige wavy hair, white frilled maid headband with a ribbon over the left ear, amber-brown eyes, red and navy plaid bow tie, camel knit cardigan, white frilled apron, black skirt, on the left, smiling warmly; calm girl maid intern Sia, long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid dress, large gray bow, long white frilled apron, on the right, thinking, hand on chin. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep1_p2` — (나레이션 없음) · 등장: robo, fly

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a bright white research lab with a large window, a whiteboard with simple curve doodles (no letters) and a floating translucent 3D coordinate cube. Characters: boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes and mouth, short antenna topped with a red-brown abacus bead, gray segmented arms, two small tank treads, holding a wooden abacus, on the left, raising the abacus excitedly; anthropomorphic fruit fly researcher, black body, big red compound eyes, blue helmet with a gold stripe and pink and blue cables, white lab coat over a black vest, black gloves, transparent wings, on the right, holding a clipboard, skeptical. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep1_p3` — (나레이션 없음) · 등장: asst, doc

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a bright white research lab with a large window, a whiteboard with simple curve doodles (no letters) and a floating translucent 3D coordinate cube. Characters: girl researcher Haru, long pink hair with two round buns and a navy streak, blue eyes, white lab coat over lavender hoodie, jeans, on the left, surprised, wide eyes; chibi scientist, thin teal rectangular glasses, spiky black hair with one white streak, small ponytail at the back, white lab coat over black vest and tie, on the right, thinking, hand on chin. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep1_p4` — (나레이션 없음) · 등장: sia, moa

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a cozy bright research-lab lounge with a sofa, a coffee machine and a newspaper on the table, warm morning light. Characters: calm girl maid intern Sia, long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid dress, large gray bow, long white frilled apron, on the left, proud and satisfied; gentle girl maid intern Moa, long ash-beige wavy hair, white frilled maid headband with a ribbon over the left ear, amber-brown eyes, red and navy plaid bow tie, camel knit cardigan, white frilled apron, black skirt, on the right, thinking, hand on chin. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

## 2화 빨리 받아들이면 좋기만 할까?

### `ep2_p1` — 저녁 뉴스를 보며 · 등장: sia, moa

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a lab break room in the evening, a wall-mounted TV showing a generic news studio with colored blocks (no letters). Characters: calm girl maid intern Sia, long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid dress, large gray bow, long white frilled apron, on the left, explaining with one hand raised; gentle girl maid intern Moa, long ash-beige wavy hair, white frilled maid headband with a ribbon over the left ear, amber-brown eyes, red and navy plaid bow tie, camel knit cardigan, white frilled apron, black skirt, on the right, thinking, hand on chin. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep2_p2` — (나레이션 없음) · 등장: robo, fly

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a bright white research lab with a large window, a whiteboard with simple curve doodles (no letters) and a floating translucent 3D coordinate cube. Characters: boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes and mouth, short antenna topped with a red-brown abacus bead, gray segmented arms, two small tank treads, holding a wooden abacus, on the left, cheerful; anthropomorphic fruit fly researcher, black body, big red compound eyes, blue helmet with a gold stripe and pink and blue cables, white lab coat over a black vest, black gloves, transparent wings, on the right, pointing, skeptical. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep2_p3` — (나레이션 없음) · 등장: asst, doc

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a bright white research lab with a large window, a whiteboard with simple curve doodles (no letters) and a floating translucent 3D coordinate cube. Characters: girl researcher Haru, long pink hair with two round buns and a navy streak, blue eyes, white lab coat over lavender hoodie, jeans, on the left, surprised, wide eyes; chibi scientist, thin teal rectangular glasses, spiky black hair with one white streak, small ponytail at the back, white lab coat over black vest and tie, on the right, thinking, hand on chin. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep2_p4` — (나레이션 없음) · 등장: moa, sia

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a lab break room in the evening, a wall-mounted TV showing a generic news studio with colored blocks (no letters). Characters: gentle girl maid intern Moa, long ash-beige wavy hair, white frilled maid headband with a ribbon over the left ear, amber-brown eyes, red and navy plaid bow tie, camel knit cardigan, white frilled apron, black skirt, on the left, thinking, hand on chin; calm girl maid intern Sia, long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid dress, large gray bow, long white frilled apron, on the right, pointing forward, guiding. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

## 3화 계속 따라가면 언젠가 따라잡을까?

### `ep3_p1` — 퇴근길 · 등장: sia, moa

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a city sidewalk at dusk on the way home from work, soft orange street lights, office buildings. Characters: calm girl maid intern Sia, long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid dress, large gray bow, long white frilled apron, on the left, thinking, hand on chin; gentle girl maid intern Moa, long ash-beige wavy hair, white frilled maid headband with a ribbon over the left ear, amber-brown eyes, red and navy plaid bow tie, camel knit cardigan, white frilled apron, black skirt, on the right, smiling warmly. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep3_p2` — (나레이션 없음) · 등장: robo, fly

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a city sidewalk at dusk on the way home from work, soft orange street lights, office buildings. Characters: boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes and mouth, short antenna topped with a red-brown abacus bead, gray segmented arms, two small tank treads, holding a wooden abacus, on the left, cheerful; anthropomorphic fruit fly researcher, black body, big red compound eyes, blue helmet with a gold stripe and pink and blue cables, white lab coat over a black vest, black gloves, transparent wings, on the right, arms crossed. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep3_p3` — (나레이션 없음) · 등장: asst, doc

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a bright white research lab with a large window, a whiteboard with simple curve doodles (no letters) and a floating translucent 3D coordinate cube. Characters: girl researcher Haru, long pink hair with two round buns and a navy streak, blue eyes, white lab coat over lavender hoodie, jeans, on the left, eyes sparkling with an idea; chibi scientist, thin teal rectangular glasses, spiky black hair with one white streak, small ponytail at the back, white lab coat over black vest and tie, on the right, confident, facing forward. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep3_p4` — (나레이션 없음) · 등장: sia, moa

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a city sidewalk at dusk on the way home from work, soft orange street lights, office buildings. Characters: calm girl maid intern Sia, long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid dress, large gray bow, long white frilled apron, on the left, proud and satisfied; gentle girl maid intern Moa, long ash-beige wavy hair, white frilled maid headband with a ribbon over the left ear, amber-brown eyes, red and navy plaid bow tie, camel knit cardigan, white frilled apron, black skirt, on the right, thinking, hand on chin. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

## 4화 언제, 얼마나 서둘러야 할까?

### `ep4_p1` — 주말 시사 프로그램 · 등장: moa, sia

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a lab break room in the evening, a wall-mounted TV showing a generic news studio with colored blocks (no letters). Characters: gentle girl maid intern Moa, long ash-beige wavy hair, white frilled maid headband with a ribbon over the left ear, amber-brown eyes, red and navy plaid bow tie, camel knit cardigan, white frilled apron, black skirt, on the left, holding a tablet and reporting; calm girl maid intern Sia, long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid dress, large gray bow, long white frilled apron, on the right, thinking, hand on chin. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep4_p2` — (나레이션 없음) · 등장: robo, fly

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a bright white research lab with a large window, a whiteboard with simple curve doodles (no letters) and a floating translucent 3D coordinate cube. Characters: boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes and mouth, short antenna topped with a red-brown abacus bead, gray segmented arms, two small tank treads, holding a wooden abacus, on the left, raising the abacus excitedly; anthropomorphic fruit fly researcher, black body, big red compound eyes, blue helmet with a gold stripe and pink and blue cables, white lab coat over a black vest, black gloves, transparent wings, on the right, pointing, skeptical. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep4_p3` — (나레이션 없음) · 등장: asst, doc

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a bright white research lab with a large window, a whiteboard with simple curve doodles (no letters) and a floating translucent 3D coordinate cube. Characters: girl researcher Haru, long pink hair with two round buns and a navy streak, blue eyes, white lab coat over lavender hoodie, jeans, on the left, surprised, wide eyes; chibi scientist, thin teal rectangular glasses, spiky black hair with one white streak, small ponytail at the back, white lab coat over black vest and tie, on the right, snapping fingers with a small purple spark. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep4_p4` — (나레이션 없음) · 등장: sia, asst

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a bright white research lab with a large window, a whiteboard with simple curve doodles (no letters) and a floating translucent 3D coordinate cube. Characters: calm girl maid intern Sia, long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid dress, large gray bow, long white frilled apron, on the left, pointing forward, guiding; girl researcher Haru, long pink hair with two round buns and a navy streak, blue eyes, white lab coat over lavender hoodie, jeans, on the right, smiling warmly. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

## 마지막 화 3D 실험실

### `sp_p1` — 하루의 실험실 · 등장: asst, sia

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a bright white research lab with a large window, a whiteboard with simple curve doodles (no letters) and a floating translucent 3D coordinate cube. Characters: girl researcher Haru, long pink hair with two round buns and a navy streak, blue eyes, white lab coat over lavender hoodie, jeans, on the left, smiling warmly; calm girl maid intern Sia, long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid dress, large gray bow, long white frilled apron, on the right, explaining with one hand raised. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `sp_p2` — (나레이션 없음) · 등장: robo, fly

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a bright white research lab with a large window, a whiteboard with simple curve doodles (no letters) and a floating translucent 3D coordinate cube. Characters: boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes and mouth, short antenna topped with a red-brown abacus bead, gray segmented arms, two small tank treads, holding a wooden abacus, on the left, raising the abacus excitedly; anthropomorphic fruit fly researcher, black body, big red compound eyes, blue helmet with a gold stripe and pink and blue cables, white lab coat over a black vest, black gloves, transparent wings, on the right, pointing, skeptical. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `sp_p3` — (나레이션 없음) · 등장: doc, moa

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a bright white research lab with a large window, a whiteboard with simple curve doodles (no letters) and a floating translucent 3D coordinate cube. Characters: chibi scientist, thin teal rectangular glasses, spiky black hair with one white streak, small ponytail at the back, white lab coat over black vest and tie, on the left, confident, facing forward; gentle girl maid intern Moa, long ash-beige wavy hair, white frilled maid headband with a ribbon over the left ear, amber-brown eyes, red and navy plaid bow tie, camel knit cardigan, white frilled apron, black skirt, on the right, thinking, hand on chin. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `sp_p4` — (나레이션 없음) · 등장: moa, sia

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a bright white research lab with a large window, a whiteboard with simple curve doodles (no letters) and a floating translucent 3D coordinate cube. Characters: gentle girl maid intern Moa, long ash-beige wavy hair, white frilled maid headband with a ribbon over the left ear, amber-brown eyes, red and navy plaid bow tie, camel knit cardigan, white frilled apron, black skirt, on the left, thinking, hand on chin; calm girl maid intern Sia, long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid dress, large gray bow, long white frilled apron, on the right, raising one hand to start. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

## 에필로그

### `ep_out1` — 다시 월요일 아침 · 등장: sia, moa

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a cozy bright research-lab lounge with a sofa, a coffee machine and a newspaper on the table, warm morning light. Characters: calm girl maid intern Sia, long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid dress, large gray bow, long white frilled apron, on the left, proud and satisfied; gentle girl maid intern Moa, long ash-beige wavy hair, white frilled maid headband with a ribbon over the left ear, amber-brown eyes, red and navy plaid bow tie, camel knit cardigan, white frilled apron, black skirt, on the right, smiling warmly. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep_out2` — (나레이션 없음) · 등장: fly, robo

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a cozy bright research-lab lounge with a sofa, a coffee machine and a newspaper on the table, warm morning light. Characters: anthropomorphic fruit fly researcher, black body, big red compound eyes, blue helmet with a gold stripe and pink and blue cables, white lab coat over a black vest, black gloves, transparent wings, on the left, holding a coffee cup, slightly defeated but thoughtful; boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes and mouth, short antenna topped with a red-brown abacus bead, gray segmented arms, two small tank treads, holding a wooden abacus, on the right, calculating on the abacus. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```

### `ep_out3` — (나레이션 없음) · 등장: asst, doc, x2

```
Comic panel illustration, landscape 3:2 (1200x800). Art style (required): 16-bit RPG style pixel art rendered natively at high resolution with small, dense pixels, rich detail in faces, hands and props, bold dark outline, 2-3 tone shading; no smooth gradients, no painterly, vector or 3D look. Match the attached reference characters exactly. Scene: a cozy bright research-lab lounge with a sofa, a coffee machine and a newspaper on the table, warm morning light. Characters: girl researcher Haru, long pink hair with two round buns and a navy streak, blue eyes, white lab coat over lavender hoodie, jeans, on the left, smiling warmly; chibi scientist, thin teal rectangular glasses, spiky black hair with one white streak, small ponytail at the back, white lab coat over black vest and tie, on the right, confident, facing forward; cute solid dark navy-black silhouette character with a thin purple rim light, two round white dot eyes, pink blush pixels, teal glasses glint as its only accessory, not scary, on the left, happy. Keep the top 30% of the panel simple and bright for speech bubbles. No text, no letters, no numbers, no speech bubbles, no logos, no real brands.
```
