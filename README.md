**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 페이싱 문제 연구실 — 기술·사회·정책, 세 가지 속도

> 기술은 200km, 사회는 50km, 정책은 20km로 달린다면 — 세 속도의 차이는 나라의 30년을 어떻게 바꿀까?

가상 나라의 뉴스를 읽던 인턴 **시아·모아**와 조수 **하루**의 만화 대화로 시작해, 어려운 개념이 나오면 **하루 → 박사 → 주판봇 → 초파리 연구원 → X1 → X2 → X3**가 차례로 나와 풀어 주는 연구실 해설입니다. 기술(AI의 능력)·사회(실제 사회의 변화)·정책(변화에 맞는 법) 세 속도의 차이를 경제 성장 모형으로 계산합니다.

- **바로 보기:** https://adminmrobo.github.io/pacing_problem_lab/
- 글 · 안상선 ((주)M-Robo 대표) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 분야: 경제·수학·최적화 · 적용 스킬: ai-lab-explainer 1.19 (연구실 스킬)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 구성 — 화마다 뉴스 → 만화 → 해설 릴레이 → 직접 해 보기

| 화 | 가상 뉴스 | 개념 | 실험 |
|---|---|---|---|
| 프롤로그 | 가람일보: AI 두 배, 법 개정은 3년째 | 세 가지 속도와 속도계 환산표 | — |
| 1화 저축하면 계속 빨라질까? | 저축률 사상 최고 | 솔로우 모형, 정상상태 | 정상상태와 50년 1인당 소득 |
| 2화 빨리 받아들이면 좋기만 할까? | 나래국 AI 도입 70% | 흡수 속도, 격차 g ÷ λ | 최첨단 vs 쓰는 기술, 실직 비율 |
| 3화 계속 따라가면 언젠가 따라잡을까? | 딥페이크 처벌법 2년째 계류 | 정책 시차, 남는 틈 (1 − μ)v ÷ μ | 실직·보전·틈 |
| 4화 언제, 얼마나 서둘러야 할까? | 다솜국 자동 전환 소득 법 | 해밀토니안, 그림자 가격 | 최적 정책 속도 vs 20km |
| 마지막 화 | 세 나라의 3년째 | 하루의 3D 실험실 | 3D 속도 공간에서 세 나라의 30년 |
| 대결 · 정리 · 에필로그 | — | 정책 먼저 vs 사회 먼저 (조건부, 판정 보류) | 30년 후생 점수 |

## 세 나라 (가상)

| 나라 | 기술 | 사회 | 정책 | 정책이 움직이는 방식 |
|---|---|---|---|---|
| 가람국 | 200km (연 2% 가속) | 50km | 20km | 사회를 보고 따라감 |
| 나래국 | 200km | 90km (기술에 끌려감) | 20km | 가람국과 같음 |
| 다솜국 | 200km | 50km | 120km | 자동 안정화 장치를 미리 깔아 둠 |

기본 설정 결과(30년): 불안 해 수 가람 3 · 나래 3 · 다솜 0, 1인당 소득 지수 764 · 795 · 764.

## 정확성과 원칙

- 모든 나라·숫자는 설명용 장난감 모형입니다. 환산 규칙과 매개변수는 각 쪽 바닥글 "예시값·설명용 모형인 것"에 적었습니다.
- 뉴스·나라·신문은 모두 가상이며, 기사 속 숫자도 설명용으로 지어냈습니다.
- 콤인·호바인(2010)과 마천트 외 편(2011)의 서지는 검색으로 대조했고, 솔로우(1956)·램지(1928)·도프만(1969)은 표준 서지로 넣어 꾸러미의 "확인 필요 목록"에 남겼습니다.
- 검산: 수식 상자의 "숫자로 한 번 해 보기"와 퀴즈 정답을 모두 다시 계산했고, 해밀토니안 실험의 최적 경로가 어떤 고정 속도보다 손실이 작은지 확인했습니다.

## 파일

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

다시 빌드하기: `python3 src/build/build.py .`
검사: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (콘솔 오류·390/1280px 가로 넘침)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

캐릭터 이름·설정·그림의 저작권은 안상선(개인)에게 있으며 허락 없이 쓸 수 없습니다. 캐릭터 그림: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Pacing Problem Lab — Technology, Society, Policy: three speeds

> If technology runs at 200km, society at 50km, and policy at 20km, how does the gap between the three speeds reshape a country over 30 years?

The story opens with a comic conversation between interns **Sia and Moa** and assistant **Haru**, reading news about an imaginary country. Whenever a hard concept appears, the sequence **Haru → Doctor → AbaBot → Fruit Fly Researcher → X1 → X2 → X3** takes over to explain it. This lab walkthrough calculates the gap between three speeds (AI capability, real social change, and the laws that adapt to change) using an economic growth model.

- **Open it:** https://adminmrobo.github.io/pacing_problem_lab/index.en.html
- By Ahn Sangsun (CEO, M-Robo Inc.) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Field: economics, mathematics, optimization · Applied skill: ai-lab-explainer 1.19 (lab skill)

## Language

This series is available in the original Korean and six translated versions.

- To choose: pick from the 🌐 language selector at the top of the menu, or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on first visiting the Korean page, if your browser language is supported, it switches to that language version. Opening a translated address keeps that version.
- Append `?lang=en` (or similar) to the address to open directly in that language.
- Translated files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Structure — each chapter: news → comic → relay explanation → hands-on

| Episode | Fictional news | Concept | Experiment |
|---|---|---|---|
| Prologue | Garam Daily: AI doubles, the law's amendment is in its third year | The three speeds and the speedometer conversion table | — |
| Ch. 1 Will saving keep us speeding up? | Savings rate hits a record high | Solow model, steady state | Steady state and per-capita income over 50 years |
| Ch. 2 Is adopting faster always better? | Naerae adopts AI at 70% | Adoption speed, gap g ÷ λ | Frontier vs. in-use technology, unemployment share |
| Ch. 3 If you keep following, will you eventually catch up? | Deepfake penalty law stuck in review for two years | Policy lag, the leftover gap (1 − μ)v ÷ μ | Job loss, safety nets, and the gap |
| Ch. 4 When and how urgently should we move? | Dasom's automatic transition income rule | Hamiltonian, shadow price | Optimal policy speed vs. 20 km |
| Final chapter | Three countries, year three | Haru's 3D lab | Three countries over 30 years in 3D speed space |
| Showdown · summary · epilogue | — | Policy-first vs. society-first (conditional, verdict withheld) | 30-year welfare score |

## Three countries (fictional)

| Country | Technology | Society | Policy | How policy moves |
|---|---|---|---|---|
| Garam | 200 km (2% annual acceleration) | 50km | 20km | Watches society and follows |
| Nalae | 200km | 90 km (pulled by technology) | 20km | Same as Garam |
| Dasom | 200km | 50km | 120km | Installs automatic stabilizers in advance |

Baseline result (30 years): anxiety steady-state Garam 3 · Naerae 3 · Dasom 0; per-capita income index 764 · 795 · 764.

## Accuracy and principles

- All countries and numbers are toy models for explanation. The conversion rules and parameters are noted in each page's footer as "example values / explanatory model."
- The news, countries, and newspapers are all fictional, and the numbers in the articles are made up for illustration.
- The bibliographies for Comin & Hobijn (2010) and Majeski et al. (2011) were checked by search; Solow (1956), Ramsey (1928), and Dorfman (1969) were included as standard references and listed in the bundle's "needs checking" list.
- Verification: all formulas in the "try it with numbers" boxes and the quiz answers were recalculated, and the Hamiltonian experiment's optimal path was confirmed to have a smaller loss than any fixed speed.

## Files

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Rebuild: `python3 src/build/build.py .`
Check: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (console errors · horizontal overflow at 390/1280px)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

The copyright of the character names, settings, and illustrations belongs to Ahn Sangsun (individual) and may not be used without permission. Character illustrations: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# Laboratorio de problemas de ritmo — tecnología, sociedad y política, tres velocidades

> Con tecnología a 200 km, sociedad a 50 km y política a 20 km, ¿cómo cambia la diferencia entre las tres velocidades la trayectoria de un país a lo largo de 30 años?

故事从假想国家新闻开始：实习生**西娅·茉雅**与助手**Haru**的漫画对话。遇到难懂的概念时，依次由**Haru → 博士 → 算盘宝 → 果蝇研究员 → X1 → X2 → X3**接力讲解。以经济增长模型计算技术（AI 能力）、社会（现实社会变化）、政策（与变化相匹配的法律）三种速度的差距。

- **直接查看：** https://adminmrobo.github.io/pacing_problem_lab/index.zh.html
- 作者 · Ahn Sangsun（M-Robo 公司 CEO） · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 领域：经济学·数学·最优化 · 应用技能：ai-lab-explainer 1.19（研究室技能）

## 语言

本系列有韩语原版和 6 种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言为受支持语言，则切换到该语言版本。直接访问翻译版地址时则原样打开。
- 在网址末尾加上 `?lang=en` 等参数即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 结构——每一话依次为新闻 → 漫画 → 讲解接力 → 亲手试一试

| Capítulo | 假想新闻 | 概念 | 实验 |
|---|---|---|---|
| 序章 | 嘉览日报：AI 翻倍，法律修订已拖延三年 | 三种速度与速度表换算 | — |
| 第 1 话 储蓄多了会一直变快吗？ | 储蓄率创历史新高 | 索洛模型，稳态 | 稳态与 50 年人均收入 |
| 第 2 话 吸收得快一定好吗？ | 那莱国 AI 引入率 70% | 吸收速度，差距 g ÷ λ | 前沿技术 vs 在用技术，失业比例 |
| 第 3 话 一直跟随，最终能追上吗？ | 深伪处罚法已搁置两年 | 政策时滞，留下的空隙 (1 − μ)v ÷ μ | 失业·保障·空隙 |
| 第 4 话 何时、该加快多少？ | 多松国自动切换收入法 | 哈密顿量，影子价格 | 最优政策速度 vs 20km |
| 最终话 | 三国的第三年 | Haru 的 3D 实验室 | 三国在 3D 速度空间中的 30 年 |
| 对决 · 总结 · 尾声 | — | 政策先行 vs 社会先行（有条件，判定暂缓） | 30 年福利评分 |

## 三个国家（假想）

| País | 技术 | 社会 | 政策 | Cómo se mueve la política |
|---|---|---|---|---|
| Garam | 200km（每年加速 2%） | 50km | 20km | 看社会而跟随 |
| Naerae | 200km | 90km（被技术拖着走） | 20km | 与嘉览国相同 |
| Dasom | 200km | 50km | 120km | 预先铺设自动稳定装置 |

默认设置结果（30 年）：不安解数 嘉览 3 · 那莱 3 · 多松 0，人均收入指数 764 · 795 · 764。

## 准确性与原则

- 所有国家与数字都是用于说明的玩具模型。换算规则与参数写在各页页脚的「示例值·说明用模型」中。
- 新闻、国家、报纸均为虚构，文中数字也是为说明而编造的。
- Comin·Hobijn（2010）与 Muchanté 等（2011）的文献已通过检索核对；Solow（1956）、Ramsey（1928）、Dorfman（1969）作为标准文献收录，并列入小册子的「待核实清单」。
- 复算：公式框的「用数字试算一次」与测验答案均已重新计算，并确认哈密顿量实验中的最优路径比任何固定速度的损失都小。

## 文件

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

重新构建：`python3 src/build/build.py .`
检查：`NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html`（控制台错误·390/1280px 横向溢出）
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

角色名称·设定·插画的版权归安相善（个人）所有，未经许可不得使用。角色插画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# Pacing Problem Lab — technology, society, policy: three speeds

> Technology runs at 200km, society at 50km, policy at 20km — how does the difference in three speeds change a country's 30 years?

架空の国のニュースを読んでいたインターン**シア・モア**と助手**ハル**の漫画の会話から始まり、難しい概念が出るたびに**ハル → 博士 → アバボット → ショウジョウバエ研究員 → X1 → X2 → X3**の順に登場して解説する研究室の解説です。技術（AIの能力）・社会（実際の社会の変化）・政策（変化に合った法律）の3つの速度の差を、経済成長モデルで計算します。

- **すぐ見る:** https://adminmrobo.github.io/pacing_problem_lab/index.ja.html
- 文 · 安尚善（株式会社M-Robo 代表） · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 分野：経済・数学・最適化 · 適用スキル：ai-lab-explainer 1.19（研究室スキル）

## 言語

このシリーズは韓国語の原本と外国語版6つで見ることができます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語であればその言語版に移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 構成 — 話ごとに ニュース → 漫画 → 解説のリレー → 自分で試す

| Chapter | 架空のニュース | 概念 | 実験 |
|---|---|---|---|
| プロローグ | ガラム日報：AI は2倍、法改正は3年目 | 3つの速度と速度計の換算表 | — |
| 第1話 貯蓄を続ければ、ずっと速くなる？ | 貯蓄率、過去最高 | ソロー・モデル、定常状態 | 定常状態と50年の一人当たり所得 |
| 第2話 早く取り入れれば、いいことばかり？ | ネレ国、AI導入70% | 吸収速度、格差 g ÷ λ | 最先端 vs 使われている技術、失業の割合 |
| 第3話 ずっと追いかけ続ければ、いつか追いつく？ | ディープフェイク処罰法、2年目も審議中 | 政策のタイムラグ、残る隙間 (1 − μ)v ÷ μ | 失業・補償・隙間 |
| 第4話 いつ、どれだけ急ぐべきか？ | ダソム国の自動切り替え所得法 | ハミルトニアン、影の価格 | 最適な政策の速度 vs 20km |
| 最終話 | 3つの国の3年目 | ハルの3D実験室 | 3D速度空間での3つの国の30年 |
| 対決 · まとめ · エピローグ | — | 政策先行 vs 社会先行（条件付き、判定保留） | 30年後の厚生スコア |

## 3つの国（架空）

| Country | 技術 | 社会 | 政策 | How policy moves |
|---|---|---|---|---|
| Garam | 200km（年2%加速） | 50km | 20km | 社会を見て追いかける |
| Nerae | 200km | 90km（技術に引きずられる） | 20km | ガラム国と同じ |
| Dasom | 200km | 50km | 120km | 自動安定化装置を前もって敷いておく |

基本設定の結果（30年）：不安の解数 ガラム 3 · ネレ 3 · ダソム 0、一人当たり所得指数 764 · 795 · 764。

## 正確さと原則

- すべての国・数字は説明用のおもちゃのモデルです。換算ルールとパラメータは各ページのフッターの「例示値・説明用モデルであること」に記載しました。
- ニュース・国・新聞はすべて架空であり、記事の中の数字も説明用に作ったものです。
- コーミン・ホバイン（2010）とマーチャント他編（2011）の書誌は検索で照合しました。ソロー（1956）・ラムゼイ（1928）・ドーフマン（1969）は標準的な書誌として入れ、パッケージの「要確認リスト」に残しています。
- 検算：数式ボックスの「数字で一度やってみる」とクイズの正解をすべて再計算し、ハミルトニアン実験の最適経路がどの固定速度よりも損失が小さいことを確認しました。

## ファイル

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

再ビルド：`python3 src/build/build.py .`
検査：`NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html`（コンソールエラー・390/1280pxの横はみ出し）
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

キャラクターの名前・設定・絵の著作権は安尚善（個人）に帰属し、許可なく使用することはできません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tezlik muammosi laboratoriyasi — texnologiya, jamiyat, siyosat: uchta tezlik

> Agar texnologiya 200 km, jamiyat 50 km, siyosat 20 km tezlikda yursa — uchta tezlik farqi mamlakatning 30 yilini qanday o‘zgartiradi?

Hikoya uydirma mamlakat yangiliklarini o‘qiyotgan stajyorlar **Sia va Moa** va yordamchi **Haru** o‘rtasidagi komiks suhbat bilan boshlanadi. Qiyin tushunchalar chiqqanda **Haru → Doktor → AbaBot → Meva pashshasi tadqiqotchisi → X1 → X2 → X3** tartibida izohlanadi. Texnologiya (AI qobiliyati), jamiyat (haqiqiy ijtimoiy o‘zgarish) va siyosat (o‘zgarishga mos qonunlar) uchta tezligining farqi iqtisodiy o‘sish modeli bilan hisoblanadi.

- **Ko‘rish:** https://adminmrobo.github.io/pacing_problem_lab/index.uz.html
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Soha: iqtisod, matematika, optimallashtirish · Qo‘llangan ko‘nikma: ai-lab-explainer 1.19 (laboratoriya ko‘nikmasi)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjimada ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovchi yoki o‘ng pastdagi 🌐 banner orqali. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganda brauzer tili qo‘llab-quvvatlansa, o‘sha tildagi sahifaga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shilsa, o‘sha tilda darhol ochiladi.
- Tilli fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi — har bir bobda yangilik → komiks → izoh zanjiri → o‘zingiz sinab ko‘ring

| Bob | Uydirma yangilik | Tushuncha | Tajriba |
|---|---|---|---|
| Prolog | Garam kundalik: AI ikki baravar, qonun yangilanishi 3 yildan beri | Uchta tezlik va tezlik o‘lchagich jadvali | — |
| 1-bob. Jamg‘arma doim tezlatadimi? | Jamg‘arma darajasi tarixiy eng yuqori | Solow modeli, barqaror holat | Barqaror holat va 50 yillik aholi boshiga daromad |
| 2-bob. Tez qabul qilish faqat yaxshimi? | Naro davlatida AI joriy etish 70% | O‘zlashtirish tezligi, farq g ÷ λ | Eng ilg‘or texnologiya va ishlatiladigan texnologiya, ishsizlik ulushi |
| 3-bob. Doim orqada yursak, oxir yetib olamizmi? | Deepfake jazo qonuni 2 yildan beri ko‘rib chiqilmoqda | Siyosat kechikishi, qolgan bo‘shliq (1 − μ)v ÷ μ | Ishsizlik, sug‘urta, bo‘shliq |
| 4-bob. Qachon va qanchalik shoshilish kerak? | Damsom davlatining avtomatik o‘tish daromad qoidasi | Gamiltonian, soya narxi | Optimal siyosat tezligi va 20 km |
| So‘nggi bob | Uch davlatning 3 yili | Haruning 3D laboratoriyasi | 3D tezlik fazosida uch davlatning 30 yili |
| Bellashuv · xulosa · epilog | — | Siyosat avval va jamiyat avval (shartli, hukm kechiktirilgan) | 30 yillik farovonlik bali |

## Uch davlat (uydirma)

| Davlat | Texnologiya | Jamiyat | Siyosat | Siyosat qanday harakat qiladi |
|---|---|---|---|---|
| Garam davlati | 200 km (yiliga 2% tezlashish) | 50km | 20km | Jamiyatga qarab ergashadi |
| Naro davlati | 200km | 90 km (texnologiyaga tortiladi) | 20km | Garam davlati bilan bir xil |
| Damsom davlati | 200km | 50km | 120km | Avtomatik barqarorlashtiruvchi qurilmani oldindan o‘rnatgan |

Standart sozlamalar natijasi (30 yil): noaniqlik holati Garam 3 · Naro 3 · Damsom 0, aholi boshiga daromad indeksi 764 · 795 · 764.

## Aniqlik va tamoyillar

- Barcha davlatlar va raqamlar tushuntirish uchun o‘yinchoq modeldir. Konvertatsiya qoidalari va parametrlar har bir sahifa pastki qismidagi "misol qiymatlar va tushuntirish modeli" yozuvida keltirilgan.
- Yangiliklar, davlatlar va gazetalar barchasi uydirma, maqoladagi raqamlar ham tushuntirish uchun o‘ylab topilgan.
- Kumin–Xovayn (2010) va Marchant va boshq. (2011) adabiyot ro‘yxati qidiruv orqali tekshirildi; Solow (1956), Ramsey (1928), Dorfman (1969) standart adabiyot sifatida qo‘shildi va to‘plamdagi "tekshirish kerak ro‘yxati"da qoldirildi.
- Tekshiruv: formula qutisidagi "raqamlar bilan bir marta hisoblash" va viktorinadagi javoblar qayta hisoblandi; Gamiltonian tajribasida optimal yo‘l har qanday qat’iy tezlikdan kam yo‘qotishga ega ekanligi tekshirildi.

## Fayllar

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Qayta yig‘ish: `python3 src/build/build.py .`
Tekshirish: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (konsol xatolari · 390/1280px gorizontal ortiqcha)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Personajlar nomi, sozlamalari va rasmlarning mualliflik huquqi Ahn Sangsunga (shaxsan) tegishli, ruxsatsiz foydalanib bo‘lmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория проблемы темпа — технология, общество, политика: три скорости

> Технология идёт 200 км, общество 50 км, политика 20 км — как разница трёх скоростей меняет 30 лет страны?

Серия начинается с комикса, где стажёры **Сия и Моа** читают новости вымышленной страны с помощником **Хару**, а при сложных понятиях по очереди выходят **Хару → Доктор → АбаБот → исследователь-дрозофила → X1 → X2 → X3**. Это разбор лаборатории: три скорости — технологии (способности ИИ), общество (реальные перемены) и политика (законы под перемены) — рассчитаны на модели экономического роста.

- **Открыть:** https://adminmrobo.github.io/pacing_problem_lab/index.ru.html
- Автор: Ан Сансун (генеральный директор M-Robo) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Область: экономика · математика · оптимизация · применённый навык: ai-lab-explainer 1.19 (навык лаборатории)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на эту языковую версию. Если открыт адрес языковой версии, она открывается как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Структура — для каждой серии: новости → комикс → эстафета разбора → практика

| Глава | Вымышленные новости | понятие | Эксперимент |
|---|---|---|---|
| Пролог | «Гарам ильбо»: ИИ вырос вдвое, закон меняют уже третий год | Три скорости и таблица перевода в спидометр | — |
| Серия 1. Будет ли накопление ускорять рост? | Норма сбережений — рекорд | Модель Солоу, стационарное состояние | Стационарное состояние и доход на душу населения через 50 лет |
| Серия 2. Быстрое внедрение — всегда ли благо? | Страна Нэрэ: внедрение ИИ — 70% | Скорость усвоения, разрыв g ÷ λ | Передовые технологии vs используемые, доля безработных |
| Серия 3. Будет ли догоняющий всегда догонять? | Закон о дипфейках на второй год в ожидании | Лаг политики, оставшийся зазор (1 − μ)v ÷ μ | Безработица, страховка, зазор |
| Серия 4. Когда и насколько спешить? | Закон страны Дасом об автоматической переориентации дохода | Гамильтониан, теневая цена | Оптимальная скорость политики vs 20 км |
| Последняя серия | Три страны на третьем году | 3D-лаборатория Хару | 30 лет трёх стран в 3D-пространстве скоростей |
| Поединок · итоги · эпилог | — | Политика первой vs общество первым (условно, вердикт отложен) | Индекс благосостояния за 30 лет |

## Три страны (вымышленные)

| Страна | Технологии | Общество | Политика | Как движется политика |
|---|---|---|---|---|
| Гарам | 200 км (ускорение 2% в год) | 50km | 20km | Следует за обществом |
| Наре | 200km | 90 км (тянется за технологиями) | 20km | Как у Гарам |
| Дасом | 200km | 50km | 120km | Заранее ставит автоматический стабилизатор |

Базовый результат (30 лет): решения по тревоге Гарам 3 · Нэрэ 3 · Дасом 0, индекс дохода на душу 764 · 795 · 764.

## Точность и принципы

- Все страны и числа — игрушечная модель для объяснения. Правила перевода и параметры указаны в нижнем колонтитуле каждой страницы как «примерные значения, модель для объяснения».
- Новости, страны и газеты вымышлены, а цифры в статьях придуманы для объяснения.
- Библиография Комина–Хобайна (2010) и Марчанта и др. (2011) сверена поиском; Солоу (1956), Рэмсей (1928) и Доффман (1969) внесены как стандартные ссылки и оставлены в списке «требует проверки» в пакете.
- Проверка: пересчитаны «попробовать на числах» в блоках формул и ответы викторины; подтверждено, что оптимальный путь в эксперименте с гамильтонианом даёт меньшие потери, чем любая фиксированная скорость.

## Файлы

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Пересборка: `python3 src/build/build.py .`
Проверка: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (ошибки консоли, переполнение по горизонтали при 390/1280 px)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Имена, настройки и изображения персонажей принадлежат Ан Сансуну (частное лицо) и не могут использоваться без разрешения. Изображения персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu Bài toán nhịp độ — Công nghệ·Xã hội·Chính sách, ba loại tốc độ

> Nếu công nghệ chạy 200km, xã hội 50km, chính sách 20km — sự khác biệt giữa ba tốc độ sẽ thay đổi 30 năm của một nước thế nào?

Mở đầu bằng đoạn hội thoại truyện tranh giữa thực tập sinh **Sia·Moa** đọc tin tức của một nước giả định và trợ lý **Haru**; khi gặp khái niệm khó, lần lượt xuất hiện **Haru → Tiến sĩ → AbaBot → Nhà nghiên cứu Ruồi giấm → X1 → X2 → X3** để giải thích. Đây là bài giải thích của phòng thí nghiệm, tính toán sự khác biệt của ba tốc độ — công nghệ (năng lực AI), xã hội (thay đổi trong xã hội thực tế), chính sách (luật phù hợp với thay đổi) — bằng mô hình tăng trưởng kinh tế.

- **Xem ngay:** https://adminmrobo.github.io/pacing_problem_lab/index.vi.html
- Biên soạn · Ahn Sangsun (Giám đốc điều hành M-Robo) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Lĩnh vực: kinh tế · toán học · tối ưu hóa · Kỹ năng áp dụng: ai-lab-explainer 1.19 (kỹ năng phòng thí nghiệm)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc — mỗi tập gồm tin tức → truyện tranh → chuỗi giải thích → tự thử

| chương | Tin tức giả định | Khái niệm | Thí nghiệm |
|---|---|---|---|
| Mở đầu | Nhật báo Garam: AI nhân đôi, luật sửa đổi đã 3 năm vẫn chưa xong | Ba tốc độ và bảng quy đổi đồng hồ tốc độ | — |
| Tập 1: Tiết kiệm mãi thì có tăng tốc mãi không? | Tỷ lệ tiết kiệm cao kỷ lục | Mô hình Solow, trạng thái dừng | Trạng thái dừng và thu nhập bình quân đầu người sau 50 năm |
| Tập 2: Tiếp thu nhanh có phải lúc nào cũng tốt? | Nước Naerae đưa AI vào 70% | Tốc độ hấp thụ, khoảng cách g ÷ λ | Công nghệ tiên tiến nhất vs công nghệ đang dùng, tỷ lệ thất nghiệp |
| Tập 3: Cứ đuổi theo mãi thì cuối cùng có bắt kịp không? | Luật xử phạt deepfake treo 2 năm chưa thông qua | Độ trễ chính sách, khoảng trống còn lại (1 − μ)v ÷ μ | Thất nghiệp · trợ cấp · khoảng trống |
| Tập 4: Khi nào và phải gấp đến mức nào? | Luật thu nhập chuyển đổi tự động của nước Dasom | Hamiltonian, giá bóng | Tốc độ chính sách tối ưu vs 20 km |
| Tập cuối | Ba nước ở năm thứ 3 | Phòng thí nghiệm 3D của Haru | Ba nước trong 30 năm trên không gian tốc độ 3D |
| Đối đầu · tổng kết · hậu ký | — | Chính sách trước vs xã hội trước (có điều kiện, tạm hoãn phán quyết) | Điểm phúc lợi 30 năm |

## Ba nước (giả định)

| Nước | Công nghệ | Xã hội | Chính sách | Cách chính sách vận hành |
|---|---|---|---|---|
| Nước Garam | 200 km (tăng tốc 2% mỗi năm) | 50km | 20km | Nhìn xã hội rồi đi theo |
| Nước Naerae | 200km | 90 km (bị công nghệ kéo theo) | 20km | Giống nước Garam |
| Nước Dasom | 200km | 50km | 120km | Đặt sẵn thiết bị ổn định tự động từ trước |

Kết quả thiết lập mặc định (30 năm): số nghiệm bất an Garam 3 · Naerae 3 · Dasom 0, chỉ số thu nhập bình quân đầu người 764 · 795 · 764.

## Độ chính xác và nguyên tắc

- Mọi nước và con số đều là mô hình đồ chơi để giải thích. Quy tắc quy đổi và tham số được ghi ở chân trang của mỗi trang dưới dạng "giá trị ví dụ · mô hình giải thích".
- Tin tức, nước và báo chí đều là hư cấu; các con số trong bài viết cũng được bịa ra để giải thích.
- Thư mục tham khảo của Comin·Hobijn (2010) và Mazzucato và cộng sự (2011) đã được đối chiếu qua tìm kiếm; Solow (1956), Ramsey (1928), Dorfman (1969) được đưa vào như thư mục chuẩn và ghi trong "danh sách cần kiểm tra" của gói tài liệu.
- Kiểm tra lại: đã tính lại toàn bộ "thử với số" trong ô công thức và đáp án câu đố, đồng thời xác nhận đường đi tối ưu trong thí nghiệm Hamiltonian có tổn thất nhỏ hơn bất kỳ tốc độ cố định nào.

## Tệp

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Dựng lại: `python3 src/build/build.py .`
Kiểm tra: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (lỗi console · tràn ngang ở 390/1280px)
Cập nhật trang bìa: đặt hình đã nhận vào `src/build/covers/cover_01.webp`(1600×900) rồi build lại. Cảnh truyện tranh: đặt vào `assets/comic/<키>.webp`(1200×800) rồi chạy `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Bản quyền tên nhân vật, thiết lập và tranh thuộc về Ahn Sangsun (cá nhân), không được sử dụng khi chưa có sự cho phép. Ảnh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Pacing Problem Lab — Technology, Society, Policy: three speeds

> If technology runs at 200km, society at 50km, and policy at 20km, how does the gap between the three speeds reshape a country over 30 years?

The story opens with a comic conversation between interns **Sia and Moa** and assistant **Haru**, reading news about an imaginary country. Whenever a hard concept appears, the sequence **Haru → Doctor → AbaBot → Fruit Fly Researcher → X1 → X2 → X3** takes over to explain it. This lab walkthrough calculates the gap between three speeds (AI capability, real social change, and the laws that adapt to change) using an economic growth model.

- **Open it:** https://adminmrobo.github.io/pacing_problem_lab/index.en.html
- By Ahn Sangsun (CEO, M-Robo Inc.) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Field: economics, mathematics, optimization · Applied skill: ai-lab-explainer 1.19 (lab skill)

## Language

This series is available in the original Korean and six translated versions.

- To choose: pick from the 🌐 language selector at the top of the menu, or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on first visiting the Korean page, if your browser language is supported, it switches to that language version. Opening a translated address keeps that version.
- Append `?lang=en` (or similar) to the address to open directly in that language.
- Translated files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Structure — each chapter: news → comic → relay explanation → hands-on

| Episode | Fictional news | Concept | Experiment |
|---|---|---|---|
| Prologue | Garam Daily: AI doubles, the law's amendment is in its third year | The three speeds and the speedometer conversion table | — |
| Ch. 1 Will saving keep us speeding up? | Savings rate hits a record high | Solow model, steady state | Steady state and per-capita income over 50 years |
| Ch. 2 Is adopting faster always better? | Naerae adopts AI at 70% | Adoption speed, gap g ÷ λ | Frontier vs. in-use technology, unemployment share |
| Ch. 3 If you keep following, will you eventually catch up? | Deepfake penalty law stuck in review for two years | Policy lag, the leftover gap (1 − μ)v ÷ μ | Job loss, safety nets, and the gap |
| Ch. 4 When and how urgently should we move? | Dasom's automatic transition income rule | Hamiltonian, shadow price | Optimal policy speed vs. 20 km |
| Final chapter | Three countries, year three | Haru's 3D lab | Three countries over 30 years in 3D speed space |
| Showdown · summary · epilogue | — | Policy-first vs. society-first (conditional, verdict withheld) | 30-year welfare score |

## Three countries (fictional)

| Country | Technology | Society | Policy | How policy moves |
|---|---|---|---|---|
| Garam | 200 km (2% annual acceleration) | 50km | 20km | Watches society and follows |
| Nalae | 200km | 90 km (pulled by technology) | 20km | Same as Garam |
| Dasom | 200km | 50km | 120km | Installs automatic stabilizers in advance |

Baseline result (30 years): anxiety steady-state Garam 3 · Naerae 3 · Dasom 0; per-capita income index 764 · 795 · 764.

## Accuracy and principles

- All countries and numbers are toy models for explanation. The conversion rules and parameters are noted in each page's footer as "example values / explanatory model."
- The news, countries, and newspapers are all fictional, and the numbers in the articles are made up for illustration.
- The bibliographies for Comin & Hobijn (2010) and Majeski et al. (2011) were checked by search; Solow (1956), Ramsey (1928), and Dorfman (1969) were included as standard references and listed in the bundle's "needs checking" list.
- Verification: all formulas in the "try it with numbers" boxes and the quiz answers were recalculated, and the Hamiltonian experiment's optimal path was confirmed to have a smaller loss than any fixed speed.

## Files

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Rebuild: `python3 src/build/build.py .`
Check: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (console errors · horizontal overflow at 390/1280px)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

The copyright of the character names, settings, and illustrations belongs to Ahn Sangsun (individual) and may not be used without permission. Character illustrations: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Pacing Problem Lab — Technology, Society, Policy: three speeds

> If technology runs at 200km, society at 50km, and policy at 20km, how does the gap between the three speeds reshape a country over 30 years?

The story opens with a comic conversation between interns **Sia and Moa** and assistant **Haru**, reading news about an imaginary country. Whenever a hard concept appears, the sequence **Haru → Doctor → AbaBot → Fruit Fly Researcher → X1 → X2 → X3** takes over to explain it. This lab walkthrough calculates the gap between three speeds (AI capability, real social change, and the laws that adapt to change) using an economic growth model.

- **Open it:** https://adminmrobo.github.io/pacing_problem_lab/index.en.html
- By Ahn Sangsun (CEO, M-Robo Inc.) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Field: economics, mathematics, optimization · Applied skill: ai-lab-explainer 1.19 (lab skill)

## Language

This series is available in the original Korean and six translated versions.

- To choose: pick from the 🌐 language selector at the top of the menu, or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on first visiting the Korean page, if your browser language is supported, it switches to that language version. Opening a translated address keeps that version.
- Append `?lang=en` (or similar) to the address to open directly in that language.
- Translated files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Structure — each chapter: news → comic → relay explanation → hands-on

| Episode | Fictional news | Concept | Experiment |
|---|---|---|---|
| Prologue | Garam Daily: AI doubles, the law's amendment is in its third year | The three speeds and the speedometer conversion table | — |
| Ch. 1 Will saving keep us speeding up? | Savings rate hits a record high | Solow model, steady state | Steady state and per-capita income over 50 years |
| Ch. 2 Is adopting faster always better? | Naerae adopts AI at 70% | Adoption speed, gap g ÷ λ | Frontier vs. in-use technology, unemployment share |
| Ch. 3 If you keep following, will you eventually catch up? | Deepfake penalty law stuck in review for two years | Policy lag, the leftover gap (1 − μ)v ÷ μ | Job loss, safety nets, and the gap |
| Ch. 4 When and how urgently should we move? | Dasom's automatic transition income rule | Hamiltonian, shadow price | Optimal policy speed vs. 20 km |
| Final chapter | Three countries, year three | Haru's 3D lab | Three countries over 30 years in 3D speed space |
| Showdown · summary · epilogue | — | Policy-first vs. society-first (conditional, verdict withheld) | 30-year welfare score |

## Three countries (fictional)

| Country | Technology | Society | Policy | How policy moves |
|---|---|---|---|---|
| Garam | 200 km (2% annual acceleration) | 50km | 20km | Watches society and follows |
| Nalae | 200km | 90 km (pulled by technology) | 20km | Same as Garam |
| Dasom | 200km | 50km | 120km | Installs automatic stabilizers in advance |

Baseline result (30 years): anxiety steady-state Garam 3 · Naerae 3 · Dasom 0; per-capita income index 764 · 795 · 764.

## Accuracy and principles

- All countries and numbers are toy models for explanation. The conversion rules and parameters are noted in each page's footer as "example values / explanatory model."
- The news, countries, and newspapers are all fictional, and the numbers in the articles are made up for illustration.
- The bibliographies for Comin & Hobijn (2010) and Majeski et al. (2011) were checked by search; Solow (1956), Ramsey (1928), and Dorfman (1969) were included as standard references and listed in the bundle's "needs checking" list.
- Verification: all formulas in the "try it with numbers" boxes and the quiz answers were recalculated, and the Hamiltonian experiment's optimal path was confirmed to have a smaller loss than any fixed speed.

## Files

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Rebuild: `python3 src/build/build.py .`
Check: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (console errors · horizontal overflow at 390/1280px)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

The copyright of the character names, settings, and illustrations belongs to Ahn Sangsun (individual) and may not be used without permission. Character illustrations: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# Laboratorio de problemas de ritmo — tecnología, sociedad y política, tres velocidades

> Con tecnología a 200 km, sociedad a 50 km y política a 20 km, ¿cómo cambia la diferencia entre las tres velocidades la trayectoria de un país a lo largo de 30 años?

故事从假想国家新闻开始：实习生**西娅·茉雅**与助手**Haru**的漫画对话。遇到难懂的概念时，依次由**Haru → 博士 → 算盘宝 → 果蝇研究员 → X1 → X2 → X3**接力讲解。以经济增长模型计算技术（AI 能力）、社会（现实社会变化）、政策（与变化相匹配的法律）三种速度的差距。

- **直接查看：** https://adminmrobo.github.io/pacing_problem_lab/index.zh.html
- 作者 · Ahn Sangsun（M-Robo 公司 CEO） · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 领域：经济学·数学·最优化 · 应用技能：ai-lab-explainer 1.19（研究室技能）

## 语言

本系列有韩语原版和 6 种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言为受支持语言，则切换到该语言版本。直接访问翻译版地址时则原样打开。
- 在网址末尾加上 `?lang=en` 等参数即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 结构——每一话依次为新闻 → 漫画 → 讲解接力 → 亲手试一试

| Capítulo | 假想新闻 | 概念 | 实验 |
|---|---|---|---|
| 序章 | 嘉览日报：AI 翻倍，法律修订已拖延三年 | 三种速度与速度表换算 | — |
| 第 1 话 储蓄多了会一直变快吗？ | 储蓄率创历史新高 | 索洛模型，稳态 | 稳态与 50 年人均收入 |
| 第 2 话 吸收得快一定好吗？ | 那莱国 AI 引入率 70% | 吸收速度，差距 g ÷ λ | 前沿技术 vs 在用技术，失业比例 |
| 第 3 话 一直跟随，最终能追上吗？ | 深伪处罚法已搁置两年 | 政策时滞，留下的空隙 (1 − μ)v ÷ μ | 失业·保障·空隙 |
| 第 4 话 何时、该加快多少？ | 多松国自动切换收入法 | 哈密顿量，影子价格 | 最优政策速度 vs 20km |
| 最终话 | 三国的第三年 | Haru 的 3D 实验室 | 三国在 3D 速度空间中的 30 年 |
| 对决 · 总结 · 尾声 | — | 政策先行 vs 社会先行（有条件，判定暂缓） | 30 年福利评分 |

## 三个国家（假想）

| País | 技术 | 社会 | 政策 | Cómo se mueve la política |
|---|---|---|---|---|
| Garam | 200km（每年加速 2%） | 50km | 20km | 看社会而跟随 |
| Naerae | 200km | 90km（被技术拖着走） | 20km | 与嘉览国相同 |
| Dasom | 200km | 50km | 120km | 预先铺设自动稳定装置 |

默认设置结果（30 年）：不安解数 嘉览 3 · 那莱 3 · 多松 0，人均收入指数 764 · 795 · 764。

## 准确性与原则

- 所有国家与数字都是用于说明的玩具模型。换算规则与参数写在各页页脚的「示例值·说明用模型」中。
- 新闻、国家、报纸均为虚构，文中数字也是为说明而编造的。
- Comin·Hobijn（2010）与 Muchanté 等（2011）的文献已通过检索核对；Solow（1956）、Ramsey（1928）、Dorfman（1969）作为标准文献收录，并列入小册子的「待核实清单」。
- 复算：公式框的「用数字试算一次」与测验答案均已重新计算，并确认哈密顿量实验中的最优路径比任何固定速度的损失都小。

## 文件

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

重新构建：`python3 src/build/build.py .`
检查：`NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html`（控制台错误·390/1280px 横向溢出）
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

角色名称·设定·插画的版权归安相善（个人）所有，未经许可不得使用。角色插画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# Pacing Problem Lab — technology, society, policy: three speeds

> Technology runs at 200km, society at 50km, policy at 20km — how does the difference in three speeds change a country's 30 years?

架空の国のニュースを読んでいたインターン**シア・モア**と助手**ハル**の漫画の会話から始まり、難しい概念が出るたびに**ハル → 博士 → アバボット → ショウジョウバエ研究員 → X1 → X2 → X3**の順に登場して解説する研究室の解説です。技術（AIの能力）・社会（実際の社会の変化）・政策（変化に合った法律）の3つの速度の差を、経済成長モデルで計算します。

- **すぐ見る:** https://adminmrobo.github.io/pacing_problem_lab/index.ja.html
- 文 · 安尚善（株式会社M-Robo 代表） · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 分野：経済・数学・最適化 · 適用スキル：ai-lab-explainer 1.19（研究室スキル）

## 言語

このシリーズは韓国語の原本と外国語版6つで見ることができます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語であればその言語版に移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 構成 — 話ごとに ニュース → 漫画 → 解説のリレー → 自分で試す

| Chapter | 架空のニュース | 概念 | 実験 |
|---|---|---|---|
| プロローグ | ガラム日報：AI は2倍、法改正は3年目 | 3つの速度と速度計の換算表 | — |
| 第1話 貯蓄を続ければ、ずっと速くなる？ | 貯蓄率、過去最高 | ソロー・モデル、定常状態 | 定常状態と50年の一人当たり所得 |
| 第2話 早く取り入れれば、いいことばかり？ | ネレ国、AI導入70% | 吸収速度、格差 g ÷ λ | 最先端 vs 使われている技術、失業の割合 |
| 第3話 ずっと追いかけ続ければ、いつか追いつく？ | ディープフェイク処罰法、2年目も審議中 | 政策のタイムラグ、残る隙間 (1 − μ)v ÷ μ | 失業・補償・隙間 |
| 第4話 いつ、どれだけ急ぐべきか？ | ダソム国の自動切り替え所得法 | ハミルトニアン、影の価格 | 最適な政策の速度 vs 20km |
| 最終話 | 3つの国の3年目 | ハルの3D実験室 | 3D速度空間での3つの国の30年 |
| 対決 · まとめ · エピローグ | — | 政策先行 vs 社会先行（条件付き、判定保留） | 30年後の厚生スコア |

## 3つの国（架空）

| Country | 技術 | 社会 | 政策 | How policy moves |
|---|---|---|---|---|
| Garam | 200km（年2%加速） | 50km | 20km | 社会を見て追いかける |
| Nerae | 200km | 90km（技術に引きずられる） | 20km | ガラム国と同じ |
| Dasom | 200km | 50km | 120km | 自動安定化装置を前もって敷いておく |

基本設定の結果（30年）：不安の解数 ガラム 3 · ネレ 3 · ダソム 0、一人当たり所得指数 764 · 795 · 764。

## 正確さと原則

- すべての国・数字は説明用のおもちゃのモデルです。換算ルールとパラメータは各ページのフッターの「例示値・説明用モデルであること」に記載しました。
- ニュース・国・新聞はすべて架空であり、記事の中の数字も説明用に作ったものです。
- コーミン・ホバイン（2010）とマーチャント他編（2011）の書誌は検索で照合しました。ソロー（1956）・ラムゼイ（1928）・ドーフマン（1969）は標準的な書誌として入れ、パッケージの「要確認リスト」に残しています。
- 検算：数式ボックスの「数字で一度やってみる」とクイズの正解をすべて再計算し、ハミルトニアン実験の最適経路がどの固定速度よりも損失が小さいことを確認しました。

## ファイル

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

再ビルド：`python3 src/build/build.py .`
検査：`NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html`（コンソールエラー・390/1280pxの横はみ出し）
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

キャラクターの名前・設定・絵の著作権は安尚善（個人）に帰属し、許可なく使用することはできません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tezlik muammosi laboratoriyasi — texnologiya, jamiyat, siyosat: uchta tezlik

> Agar texnologiya 200 km, jamiyat 50 km, siyosat 20 km tezlikda yursa — uchta tezlik farqi mamlakatning 30 yilini qanday o‘zgartiradi?

Hikoya uydirma mamlakat yangiliklarini o‘qiyotgan stajyorlar **Sia va Moa** va yordamchi **Haru** o‘rtasidagi komiks suhbat bilan boshlanadi. Qiyin tushunchalar chiqqanda **Haru → Doktor → AbaBot → Meva pashshasi tadqiqotchisi → X1 → X2 → X3** tartibida izohlanadi. Texnologiya (AI qobiliyati), jamiyat (haqiqiy ijtimoiy o‘zgarish) va siyosat (o‘zgarishga mos qonunlar) uchta tezligining farqi iqtisodiy o‘sish modeli bilan hisoblanadi.

- **Ko‘rish:** https://adminmrobo.github.io/pacing_problem_lab/index.uz.html
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Soha: iqtisod, matematika, optimallashtirish · Qo‘llangan ko‘nikma: ai-lab-explainer 1.19 (laboratoriya ko‘nikmasi)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjimada ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovchi yoki o‘ng pastdagi 🌐 banner orqali. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganda brauzer tili qo‘llab-quvvatlansa, o‘sha tildagi sahifaga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shilsa, o‘sha tilda darhol ochiladi.
- Tilli fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi — har bir bobda yangilik → komiks → izoh zanjiri → o‘zingiz sinab ko‘ring

| Bob | Uydirma yangilik | Tushuncha | Tajriba |
|---|---|---|---|
| Prolog | Garam kundalik: AI ikki baravar, qonun yangilanishi 3 yildan beri | Uchta tezlik va tezlik o‘lchagich jadvali | — |
| 1-bob. Jamg‘arma doim tezlatadimi? | Jamg‘arma darajasi tarixiy eng yuqori | Solow modeli, barqaror holat | Barqaror holat va 50 yillik aholi boshiga daromad |
| 2-bob. Tez qabul qilish faqat yaxshimi? | Naro davlatida AI joriy etish 70% | O‘zlashtirish tezligi, farq g ÷ λ | Eng ilg‘or texnologiya va ishlatiladigan texnologiya, ishsizlik ulushi |
| 3-bob. Doim orqada yursak, oxir yetib olamizmi? | Deepfake jazo qonuni 2 yildan beri ko‘rib chiqilmoqda | Siyosat kechikishi, qolgan bo‘shliq (1 − μ)v ÷ μ | Ishsizlik, sug‘urta, bo‘shliq |
| 4-bob. Qachon va qanchalik shoshilish kerak? | Damsom davlatining avtomatik o‘tish daromad qoidasi | Gamiltonian, soya narxi | Optimal siyosat tezligi va 20 km |
| So‘nggi bob | Uch davlatning 3 yili | Haruning 3D laboratoriyasi | 3D tezlik fazosida uch davlatning 30 yili |
| Bellashuv · xulosa · epilog | — | Siyosat avval va jamiyat avval (shartli, hukm kechiktirilgan) | 30 yillik farovonlik bali |

## Uch davlat (uydirma)

| Davlat | Texnologiya | Jamiyat | Siyosat | Siyosat qanday harakat qiladi |
|---|---|---|---|---|
| Garam davlati | 200 km (yiliga 2% tezlashish) | 50km | 20km | Jamiyatga qarab ergashadi |
| Naro davlati | 200km | 90 km (texnologiyaga tortiladi) | 20km | Garam davlati bilan bir xil |
| Damsom davlati | 200km | 50km | 120km | Avtomatik barqarorlashtiruvchi qurilmani oldindan o‘rnatgan |

Standart sozlamalar natijasi (30 yil): noaniqlik holati Garam 3 · Naro 3 · Damsom 0, aholi boshiga daromad indeksi 764 · 795 · 764.

## Aniqlik va tamoyillar

- Barcha davlatlar va raqamlar tushuntirish uchun o‘yinchoq modeldir. Konvertatsiya qoidalari va parametrlar har bir sahifa pastki qismidagi "misol qiymatlar va tushuntirish modeli" yozuvida keltirilgan.
- Yangiliklar, davlatlar va gazetalar barchasi uydirma, maqoladagi raqamlar ham tushuntirish uchun o‘ylab topilgan.
- Kumin–Xovayn (2010) va Marchant va boshq. (2011) adabiyot ro‘yxati qidiruv orqali tekshirildi; Solow (1956), Ramsey (1928), Dorfman (1969) standart adabiyot sifatida qo‘shildi va to‘plamdagi "tekshirish kerak ro‘yxati"da qoldirildi.
- Tekshiruv: formula qutisidagi "raqamlar bilan bir marta hisoblash" va viktorinadagi javoblar qayta hisoblandi; Gamiltonian tajribasida optimal yo‘l har qanday qat’iy tezlikdan kam yo‘qotishga ega ekanligi tekshirildi.

## Fayllar

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Qayta yig‘ish: `python3 src/build/build.py .`
Tekshirish: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (konsol xatolari · 390/1280px gorizontal ortiqcha)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Personajlar nomi, sozlamalari va rasmlarning mualliflik huquqi Ahn Sangsunga (shaxsan) tegishli, ruxsatsiz foydalanib bo‘lmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория проблемы темпа — технология, общество, политика: три скорости

> Технология идёт 200 км, общество 50 км, политика 20 км — как разница трёх скоростей меняет 30 лет страны?

Серия начинается с комикса, где стажёры **Сия и Моа** читают новости вымышленной страны с помощником **Хару**, а при сложных понятиях по очереди выходят **Хару → Доктор → АбаБот → исследователь-дрозофила → X1 → X2 → X3**. Это разбор лаборатории: три скорости — технологии (способности ИИ), общество (реальные перемены) и политика (законы под перемены) — рассчитаны на модели экономического роста.

- **Открыть:** https://adminmrobo.github.io/pacing_problem_lab/index.ru.html
- Автор: Ан Сансун (генеральный директор M-Robo) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Область: экономика · математика · оптимизация · применённый навык: ai-lab-explainer 1.19 (навык лаборатории)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на эту языковую версию. Если открыт адрес языковой версии, она открывается как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Структура — для каждой серии: новости → комикс → эстафета разбора → практика

| Глава | Вымышленные новости | понятие | Эксперимент |
|---|---|---|---|
| Пролог | «Гарам ильбо»: ИИ вырос вдвое, закон меняют уже третий год | Три скорости и таблица перевода в спидометр | — |
| Серия 1. Будет ли накопление ускорять рост? | Норма сбережений — рекорд | Модель Солоу, стационарное состояние | Стационарное состояние и доход на душу населения через 50 лет |
| Серия 2. Быстрое внедрение — всегда ли благо? | Страна Нэрэ: внедрение ИИ — 70% | Скорость усвоения, разрыв g ÷ λ | Передовые технологии vs используемые, доля безработных |
| Серия 3. Будет ли догоняющий всегда догонять? | Закон о дипфейках на второй год в ожидании | Лаг политики, оставшийся зазор (1 − μ)v ÷ μ | Безработица, страховка, зазор |
| Серия 4. Когда и насколько спешить? | Закон страны Дасом об автоматической переориентации дохода | Гамильтониан, теневая цена | Оптимальная скорость политики vs 20 км |
| Последняя серия | Три страны на третьем году | 3D-лаборатория Хару | 30 лет трёх стран в 3D-пространстве скоростей |
| Поединок · итоги · эпилог | — | Политика первой vs общество первым (условно, вердикт отложен) | Индекс благосостояния за 30 лет |

## Три страны (вымышленные)

| Страна | Технологии | Общество | Политика | Как движется политика |
|---|---|---|---|---|
| Гарам | 200 км (ускорение 2% в год) | 50km | 20km | Следует за обществом |
| Наре | 200km | 90 км (тянется за технологиями) | 20km | Как у Гарам |
| Дасом | 200km | 50km | 120km | Заранее ставит автоматический стабилизатор |

Базовый результат (30 лет): решения по тревоге Гарам 3 · Нэрэ 3 · Дасом 0, индекс дохода на душу 764 · 795 · 764.

## Точность и принципы

- Все страны и числа — игрушечная модель для объяснения. Правила перевода и параметры указаны в нижнем колонтитуле каждой страницы как «примерные значения, модель для объяснения».
- Новости, страны и газеты вымышлены, а цифры в статьях придуманы для объяснения.
- Библиография Комина–Хобайна (2010) и Марчанта и др. (2011) сверена поиском; Солоу (1956), Рэмсей (1928) и Доффман (1969) внесены как стандартные ссылки и оставлены в списке «требует проверки» в пакете.
- Проверка: пересчитаны «попробовать на числах» в блоках формул и ответы викторины; подтверждено, что оптимальный путь в эксперименте с гамильтонианом даёт меньшие потери, чем любая фиксированная скорость.

## Файлы

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Пересборка: `python3 src/build/build.py .`
Проверка: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (ошибки консоли, переполнение по горизонтали при 390/1280 px)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Имена, настройки и изображения персонажей принадлежат Ан Сансуну (частное лицо) и не могут использоваться без разрешения. Изображения персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu Bài toán nhịp độ — Công nghệ·Xã hội·Chính sách, ba loại tốc độ

> Nếu công nghệ chạy 200km, xã hội 50km, chính sách 20km — sự khác biệt giữa ba tốc độ sẽ thay đổi 30 năm của một nước thế nào?

Mở đầu bằng đoạn hội thoại truyện tranh giữa thực tập sinh **Sia·Moa** đọc tin tức của một nước giả định và trợ lý **Haru**; khi gặp khái niệm khó, lần lượt xuất hiện **Haru → Tiến sĩ → AbaBot → Nhà nghiên cứu Ruồi giấm → X1 → X2 → X3** để giải thích. Đây là bài giải thích của phòng thí nghiệm, tính toán sự khác biệt của ba tốc độ — công nghệ (năng lực AI), xã hội (thay đổi trong xã hội thực tế), chính sách (luật phù hợp với thay đổi) — bằng mô hình tăng trưởng kinh tế.

- **Xem ngay:** https://adminmrobo.github.io/pacing_problem_lab/index.vi.html
- Biên soạn · Ahn Sangsun (Giám đốc điều hành M-Robo) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Lĩnh vực: kinh tế · toán học · tối ưu hóa · Kỹ năng áp dụng: ai-lab-explainer 1.19 (kỹ năng phòng thí nghiệm)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc — mỗi tập gồm tin tức → truyện tranh → chuỗi giải thích → tự thử

| chương | Tin tức giả định | Khái niệm | Thí nghiệm |
|---|---|---|---|
| Mở đầu | Nhật báo Garam: AI nhân đôi, luật sửa đổi đã 3 năm vẫn chưa xong | Ba tốc độ và bảng quy đổi đồng hồ tốc độ | — |
| Tập 1: Tiết kiệm mãi thì có tăng tốc mãi không? | Tỷ lệ tiết kiệm cao kỷ lục | Mô hình Solow, trạng thái dừng | Trạng thái dừng và thu nhập bình quân đầu người sau 50 năm |
| Tập 2: Tiếp thu nhanh có phải lúc nào cũng tốt? | Nước Naerae đưa AI vào 70% | Tốc độ hấp thụ, khoảng cách g ÷ λ | Công nghệ tiên tiến nhất vs công nghệ đang dùng, tỷ lệ thất nghiệp |
| Tập 3: Cứ đuổi theo mãi thì cuối cùng có bắt kịp không? | Luật xử phạt deepfake treo 2 năm chưa thông qua | Độ trễ chính sách, khoảng trống còn lại (1 − μ)v ÷ μ | Thất nghiệp · trợ cấp · khoảng trống |
| Tập 4: Khi nào và phải gấp đến mức nào? | Luật thu nhập chuyển đổi tự động của nước Dasom | Hamiltonian, giá bóng | Tốc độ chính sách tối ưu vs 20 km |
| Tập cuối | Ba nước ở năm thứ 3 | Phòng thí nghiệm 3D của Haru | Ba nước trong 30 năm trên không gian tốc độ 3D |
| Đối đầu · tổng kết · hậu ký | — | Chính sách trước vs xã hội trước (có điều kiện, tạm hoãn phán quyết) | Điểm phúc lợi 30 năm |

## Ba nước (giả định)

| Nước | Công nghệ | Xã hội | Chính sách | Cách chính sách vận hành |
|---|---|---|---|---|
| Nước Garam | 200 km (tăng tốc 2% mỗi năm) | 50km | 20km | Nhìn xã hội rồi đi theo |
| Nước Naerae | 200km | 90 km (bị công nghệ kéo theo) | 20km | Giống nước Garam |
| Nước Dasom | 200km | 50km | 120km | Đặt sẵn thiết bị ổn định tự động từ trước |

Kết quả thiết lập mặc định (30 năm): số nghiệm bất an Garam 3 · Naerae 3 · Dasom 0, chỉ số thu nhập bình quân đầu người 764 · 795 · 764.

## Độ chính xác và nguyên tắc

- Mọi nước và con số đều là mô hình đồ chơi để giải thích. Quy tắc quy đổi và tham số được ghi ở chân trang của mỗi trang dưới dạng "giá trị ví dụ · mô hình giải thích".
- Tin tức, nước và báo chí đều là hư cấu; các con số trong bài viết cũng được bịa ra để giải thích.
- Thư mục tham khảo của Comin·Hobijn (2010) và Mazzucato và cộng sự (2011) đã được đối chiếu qua tìm kiếm; Solow (1956), Ramsey (1928), Dorfman (1969) được đưa vào như thư mục chuẩn và ghi trong "danh sách cần kiểm tra" của gói tài liệu.
- Kiểm tra lại: đã tính lại toàn bộ "thử với số" trong ô công thức và đáp án câu đố, đồng thời xác nhận đường đi tối ưu trong thí nghiệm Hamiltonian có tổn thất nhỏ hơn bất kỳ tốc độ cố định nào.

## Tệp

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Dựng lại: `python3 src/build/build.py .`
Kiểm tra: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (lỗi console · tràn ngang ở 390/1280px)
Cập nhật trang bìa: đặt hình đã nhận vào `src/build/covers/cover_01.webp`(1600×900) rồi build lại. Cảnh truyện tranh: đặt vào `assets/comic/<키>.webp`(1200×800) rồi chạy `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Bản quyền tên nhân vật, thiết lập và tranh thuộc về Ahn Sangsun (cá nhân), không được sử dụng khi chưa có sự cho phép. Ảnh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Laboratorio de problemas de ritmo — tecnología, sociedad y política, tres velocidades

> Con tecnología a 200 km, sociedad a 50 km y política a 20 km, ¿cómo cambia la diferencia entre las tres velocidades la trayectoria de un país a lo largo de 30 años?

故事从假想国家新闻开始：实习生**西娅·茉雅**与助手**Haru**的漫画对话。遇到难懂的概念时，依次由**Haru → 博士 → 算盘宝 → 果蝇研究员 → X1 → X2 → X3**接力讲解。以经济增长模型计算技术（AI 能力）、社会（现实社会变化）、政策（与变化相匹配的法律）三种速度的差距。

- **直接查看：** https://adminmrobo.github.io/pacing_problem_lab/index.zh.html
- 作者 · Ahn Sangsun（M-Robo 公司 CEO） · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 领域：经济学·数学·最优化 · 应用技能：ai-lab-explainer 1.19（研究室技能）

## 语言

本系列有韩语原版和 6 种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言为受支持语言，则切换到该语言版本。直接访问翻译版地址时则原样打开。
- 在网址末尾加上 `?lang=en` 等参数即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 结构——每一话依次为新闻 → 漫画 → 讲解接力 → 亲手试一试

| Capítulo | 假想新闻 | 概念 | 实验 |
|---|---|---|---|
| 序章 | 嘉览日报：AI 翻倍，法律修订已拖延三年 | 三种速度与速度表换算 | — |
| 第 1 话 储蓄多了会一直变快吗？ | 储蓄率创历史新高 | 索洛模型，稳态 | 稳态与 50 年人均收入 |
| 第 2 话 吸收得快一定好吗？ | 那莱国 AI 引入率 70% | 吸收速度，差距 g ÷ λ | 前沿技术 vs 在用技术，失业比例 |
| 第 3 话 一直跟随，最终能追上吗？ | 深伪处罚法已搁置两年 | 政策时滞，留下的空隙 (1 − μ)v ÷ μ | 失业·保障·空隙 |
| 第 4 话 何时、该加快多少？ | 多松国自动切换收入法 | 哈密顿量，影子价格 | 最优政策速度 vs 20km |
| 最终话 | 三国的第三年 | Haru 的 3D 实验室 | 三国在 3D 速度空间中的 30 年 |
| 对决 · 总结 · 尾声 | — | 政策先行 vs 社会先行（有条件，判定暂缓） | 30 年福利评分 |

## 三个国家（假想）

| País | 技术 | 社会 | 政策 | Cómo se mueve la política |
|---|---|---|---|---|
| Garam | 200km（每年加速 2%） | 50km | 20km | 看社会而跟随 |
| Naerae | 200km | 90km（被技术拖着走） | 20km | 与嘉览国相同 |
| Dasom | 200km | 50km | 120km | 预先铺设自动稳定装置 |

默认设置结果（30 年）：不安解数 嘉览 3 · 那莱 3 · 多松 0，人均收入指数 764 · 795 · 764。

## 准确性与原则

- 所有国家与数字都是用于说明的玩具模型。换算规则与参数写在各页页脚的「示例值·说明用模型」中。
- 新闻、国家、报纸均为虚构，文中数字也是为说明而编造的。
- Comin·Hobijn（2010）与 Muchanté 等（2011）的文献已通过检索核对；Solow（1956）、Ramsey（1928）、Dorfman（1969）作为标准文献收录，并列入小册子的「待核实清单」。
- 复算：公式框的「用数字试算一次」与测验答案均已重新计算，并确认哈密顿量实验中的最优路径比任何固定速度的损失都小。

## 文件

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

重新构建：`python3 src/build/build.py .`
检查：`NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html`（控制台错误·390/1280px 横向溢出）
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

角色名称·设定·插画的版权归安相善（个人）所有，未经许可不得使用。角色插画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="en"></a>

# Pacing Problem Lab — Technology, Society, Policy: three speeds

> If technology runs at 200km, society at 50km, and policy at 20km, how does the gap between the three speeds reshape a country over 30 years?

The story opens with a comic conversation between interns **Sia and Moa** and assistant **Haru**, reading news about an imaginary country. Whenever a hard concept appears, the sequence **Haru → Doctor → AbaBot → Fruit Fly Researcher → X1 → X2 → X3** takes over to explain it. This lab walkthrough calculates the gap between three speeds (AI capability, real social change, and the laws that adapt to change) using an economic growth model.

- **Open it:** https://adminmrobo.github.io/pacing_problem_lab/index.en.html
- By Ahn Sangsun (CEO, M-Robo Inc.) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Field: economics, mathematics, optimization · Applied skill: ai-lab-explainer 1.19 (lab skill)

## Language

This series is available in the original Korean and six translated versions.

- To choose: pick from the 🌐 language selector at the top of the menu, or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on first visiting the Korean page, if your browser language is supported, it switches to that language version. Opening a translated address keeps that version.
- Append `?lang=en` (or similar) to the address to open directly in that language.
- Translated files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Structure — each chapter: news → comic → relay explanation → hands-on

| Episode | Fictional news | Concept | Experiment |
|---|---|---|---|
| Prologue | Garam Daily: AI doubles, the law's amendment is in its third year | The three speeds and the speedometer conversion table | — |
| Ch. 1 Will saving keep us speeding up? | Savings rate hits a record high | Solow model, steady state | Steady state and per-capita income over 50 years |
| Ch. 2 Is adopting faster always better? | Naerae adopts AI at 70% | Adoption speed, gap g ÷ λ | Frontier vs. in-use technology, unemployment share |
| Ch. 3 If you keep following, will you eventually catch up? | Deepfake penalty law stuck in review for two years | Policy lag, the leftover gap (1 − μ)v ÷ μ | Job loss, safety nets, and the gap |
| Ch. 4 When and how urgently should we move? | Dasom's automatic transition income rule | Hamiltonian, shadow price | Optimal policy speed vs. 20 km |
| Final chapter | Three countries, year three | Haru's 3D lab | Three countries over 30 years in 3D speed space |
| Showdown · summary · epilogue | — | Policy-first vs. society-first (conditional, verdict withheld) | 30-year welfare score |

## Three countries (fictional)

| Country | Technology | Society | Policy | How policy moves |
|---|---|---|---|---|
| Garam | 200 km (2% annual acceleration) | 50km | 20km | Watches society and follows |
| Nalae | 200km | 90 km (pulled by technology) | 20km | Same as Garam |
| Dasom | 200km | 50km | 120km | Installs automatic stabilizers in advance |

Baseline result (30 years): anxiety steady-state Garam 3 · Naerae 3 · Dasom 0; per-capita income index 764 · 795 · 764.

## Accuracy and principles

- All countries and numbers are toy models for explanation. The conversion rules and parameters are noted in each page's footer as "example values / explanatory model."
- The news, countries, and newspapers are all fictional, and the numbers in the articles are made up for illustration.
- The bibliographies for Comin & Hobijn (2010) and Majeski et al. (2011) were checked by search; Solow (1956), Ramsey (1928), and Dorfman (1969) were included as standard references and listed in the bundle's "needs checking" list.
- Verification: all formulas in the "try it with numbers" boxes and the quiz answers were recalculated, and the Hamiltonian experiment's optimal path was confirmed to have a smaller loss than any fixed speed.

## Files

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Rebuild: `python3 src/build/build.py .`
Check: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (console errors · horizontal overflow at 390/1280px)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

The copyright of the character names, settings, and illustrations belongs to Ahn Sangsun (individual) and may not be used without permission. Character illustrations: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# Laboratorio de problemas de ritmo — tecnología, sociedad y política, tres velocidades

> Con tecnología a 200 km, sociedad a 50 km y política a 20 km, ¿cómo cambia la diferencia entre las tres velocidades la trayectoria de un país a lo largo de 30 años?

故事从假想国家新闻开始：实习生**西娅·茉雅**与助手**Haru**的漫画对话。遇到难懂的概念时，依次由**Haru → 博士 → 算盘宝 → 果蝇研究员 → X1 → X2 → X3**接力讲解。以经济增长模型计算技术（AI 能力）、社会（现实社会变化）、政策（与变化相匹配的法律）三种速度的差距。

- **直接查看：** https://adminmrobo.github.io/pacing_problem_lab/index.zh.html
- 作者 · Ahn Sangsun（M-Robo 公司 CEO） · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 领域：经济学·数学·最优化 · 应用技能：ai-lab-explainer 1.19（研究室技能）

## 语言

本系列有韩语原版和 6 种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言为受支持语言，则切换到该语言版本。直接访问翻译版地址时则原样打开。
- 在网址末尾加上 `?lang=en` 等参数即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 结构——每一话依次为新闻 → 漫画 → 讲解接力 → 亲手试一试

| Capítulo | 假想新闻 | 概念 | 实验 |
|---|---|---|---|
| 序章 | 嘉览日报：AI 翻倍，法律修订已拖延三年 | 三种速度与速度表换算 | — |
| 第 1 话 储蓄多了会一直变快吗？ | 储蓄率创历史新高 | 索洛模型，稳态 | 稳态与 50 年人均收入 |
| 第 2 话 吸收得快一定好吗？ | 那莱国 AI 引入率 70% | 吸收速度，差距 g ÷ λ | 前沿技术 vs 在用技术，失业比例 |
| 第 3 话 一直跟随，最终能追上吗？ | 深伪处罚法已搁置两年 | 政策时滞，留下的空隙 (1 − μ)v ÷ μ | 失业·保障·空隙 |
| 第 4 话 何时、该加快多少？ | 多松国自动切换收入法 | 哈密顿量，影子价格 | 最优政策速度 vs 20km |
| 最终话 | 三国的第三年 | Haru 的 3D 实验室 | 三国在 3D 速度空间中的 30 年 |
| 对决 · 总结 · 尾声 | — | 政策先行 vs 社会先行（有条件，判定暂缓） | 30 年福利评分 |

## 三个国家（假想）

| País | 技术 | 社会 | 政策 | Cómo se mueve la política |
|---|---|---|---|---|
| Garam | 200km（每年加速 2%） | 50km | 20km | 看社会而跟随 |
| Naerae | 200km | 90km（被技术拖着走） | 20km | 与嘉览国相同 |
| Dasom | 200km | 50km | 120km | 预先铺设自动稳定装置 |

默认设置结果（30 年）：不安解数 嘉览 3 · 那莱 3 · 多松 0，人均收入指数 764 · 795 · 764。

## 准确性与原则

- 所有国家与数字都是用于说明的玩具模型。换算规则与参数写在各页页脚的「示例值·说明用模型」中。
- 新闻、国家、报纸均为虚构，文中数字也是为说明而编造的。
- Comin·Hobijn（2010）与 Muchanté 等（2011）的文献已通过检索核对；Solow（1956）、Ramsey（1928）、Dorfman（1969）作为标准文献收录，并列入小册子的「待核实清单」。
- 复算：公式框的「用数字试算一次」与测验答案均已重新计算，并确认哈密顿量实验中的最优路径比任何固定速度的损失都小。

## 文件

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

重新构建：`python3 src/build/build.py .`
检查：`NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html`（控制台错误·390/1280px 横向溢出）
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

角色名称·设定·插画的版权归安相善（个人）所有，未经许可不得使用。角色插画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# Pacing Problem Lab — technology, society, policy: three speeds

> Technology runs at 200km, society at 50km, policy at 20km — how does the difference in three speeds change a country's 30 years?

架空の国のニュースを読んでいたインターン**シア・モア**と助手**ハル**の漫画の会話から始まり、難しい概念が出るたびに**ハル → 博士 → アバボット → ショウジョウバエ研究員 → X1 → X2 → X3**の順に登場して解説する研究室の解説です。技術（AIの能力）・社会（実際の社会の変化）・政策（変化に合った法律）の3つの速度の差を、経済成長モデルで計算します。

- **すぐ見る:** https://adminmrobo.github.io/pacing_problem_lab/index.ja.html
- 文 · 安尚善（株式会社M-Robo 代表） · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 分野：経済・数学・最適化 · 適用スキル：ai-lab-explainer 1.19（研究室スキル）

## 言語

このシリーズは韓国語の原本と外国語版6つで見ることができます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語であればその言語版に移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 構成 — 話ごとに ニュース → 漫画 → 解説のリレー → 自分で試す

| Chapter | 架空のニュース | 概念 | 実験 |
|---|---|---|---|
| プロローグ | ガラム日報：AI は2倍、法改正は3年目 | 3つの速度と速度計の換算表 | — |
| 第1話 貯蓄を続ければ、ずっと速くなる？ | 貯蓄率、過去最高 | ソロー・モデル、定常状態 | 定常状態と50年の一人当たり所得 |
| 第2話 早く取り入れれば、いいことばかり？ | ネレ国、AI導入70% | 吸収速度、格差 g ÷ λ | 最先端 vs 使われている技術、失業の割合 |
| 第3話 ずっと追いかけ続ければ、いつか追いつく？ | ディープフェイク処罰法、2年目も審議中 | 政策のタイムラグ、残る隙間 (1 − μ)v ÷ μ | 失業・補償・隙間 |
| 第4話 いつ、どれだけ急ぐべきか？ | ダソム国の自動切り替え所得法 | ハミルトニアン、影の価格 | 最適な政策の速度 vs 20km |
| 最終話 | 3つの国の3年目 | ハルの3D実験室 | 3D速度空間での3つの国の30年 |
| 対決 · まとめ · エピローグ | — | 政策先行 vs 社会先行（条件付き、判定保留） | 30年後の厚生スコア |

## 3つの国（架空）

| Country | 技術 | 社会 | 政策 | How policy moves |
|---|---|---|---|---|
| Garam | 200km（年2%加速） | 50km | 20km | 社会を見て追いかける |
| Nerae | 200km | 90km（技術に引きずられる） | 20km | ガラム国と同じ |
| Dasom | 200km | 50km | 120km | 自動安定化装置を前もって敷いておく |

基本設定の結果（30年）：不安の解数 ガラム 3 · ネレ 3 · ダソム 0、一人当たり所得指数 764 · 795 · 764。

## 正確さと原則

- すべての国・数字は説明用のおもちゃのモデルです。換算ルールとパラメータは各ページのフッターの「例示値・説明用モデルであること」に記載しました。
- ニュース・国・新聞はすべて架空であり、記事の中の数字も説明用に作ったものです。
- コーミン・ホバイン（2010）とマーチャント他編（2011）の書誌は検索で照合しました。ソロー（1956）・ラムゼイ（1928）・ドーフマン（1969）は標準的な書誌として入れ、パッケージの「要確認リスト」に残しています。
- 検算：数式ボックスの「数字で一度やってみる」とクイズの正解をすべて再計算し、ハミルトニアン実験の最適経路がどの固定速度よりも損失が小さいことを確認しました。

## ファイル

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

再ビルド：`python3 src/build/build.py .`
検査：`NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html`（コンソールエラー・390/1280pxの横はみ出し）
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

キャラクターの名前・設定・絵の著作権は安尚善（個人）に帰属し、許可なく使用することはできません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tezlik muammosi laboratoriyasi — texnologiya, jamiyat, siyosat: uchta tezlik

> Agar texnologiya 200 km, jamiyat 50 km, siyosat 20 km tezlikda yursa — uchta tezlik farqi mamlakatning 30 yilini qanday o‘zgartiradi?

Hikoya uydirma mamlakat yangiliklarini o‘qiyotgan stajyorlar **Sia va Moa** va yordamchi **Haru** o‘rtasidagi komiks suhbat bilan boshlanadi. Qiyin tushunchalar chiqqanda **Haru → Doktor → AbaBot → Meva pashshasi tadqiqotchisi → X1 → X2 → X3** tartibida izohlanadi. Texnologiya (AI qobiliyati), jamiyat (haqiqiy ijtimoiy o‘zgarish) va siyosat (o‘zgarishga mos qonunlar) uchta tezligining farqi iqtisodiy o‘sish modeli bilan hisoblanadi.

- **Ko‘rish:** https://adminmrobo.github.io/pacing_problem_lab/index.uz.html
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Soha: iqtisod, matematika, optimallashtirish · Qo‘llangan ko‘nikma: ai-lab-explainer 1.19 (laboratoriya ko‘nikmasi)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjimada ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovchi yoki o‘ng pastdagi 🌐 banner orqali. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganda brauzer tili qo‘llab-quvvatlansa, o‘sha tildagi sahifaga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shilsa, o‘sha tilda darhol ochiladi.
- Tilli fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi — har bir bobda yangilik → komiks → izoh zanjiri → o‘zingiz sinab ko‘ring

| Bob | Uydirma yangilik | Tushuncha | Tajriba |
|---|---|---|---|
| Prolog | Garam kundalik: AI ikki baravar, qonun yangilanishi 3 yildan beri | Uchta tezlik va tezlik o‘lchagich jadvali | — |
| 1-bob. Jamg‘arma doim tezlatadimi? | Jamg‘arma darajasi tarixiy eng yuqori | Solow modeli, barqaror holat | Barqaror holat va 50 yillik aholi boshiga daromad |
| 2-bob. Tez qabul qilish faqat yaxshimi? | Naro davlatida AI joriy etish 70% | O‘zlashtirish tezligi, farq g ÷ λ | Eng ilg‘or texnologiya va ishlatiladigan texnologiya, ishsizlik ulushi |
| 3-bob. Doim orqada yursak, oxir yetib olamizmi? | Deepfake jazo qonuni 2 yildan beri ko‘rib chiqilmoqda | Siyosat kechikishi, qolgan bo‘shliq (1 − μ)v ÷ μ | Ishsizlik, sug‘urta, bo‘shliq |
| 4-bob. Qachon va qanchalik shoshilish kerak? | Damsom davlatining avtomatik o‘tish daromad qoidasi | Gamiltonian, soya narxi | Optimal siyosat tezligi va 20 km |
| So‘nggi bob | Uch davlatning 3 yili | Haruning 3D laboratoriyasi | 3D tezlik fazosida uch davlatning 30 yili |
| Bellashuv · xulosa · epilog | — | Siyosat avval va jamiyat avval (shartli, hukm kechiktirilgan) | 30 yillik farovonlik bali |

## Uch davlat (uydirma)

| Davlat | Texnologiya | Jamiyat | Siyosat | Siyosat qanday harakat qiladi |
|---|---|---|---|---|
| Garam davlati | 200 km (yiliga 2% tezlashish) | 50km | 20km | Jamiyatga qarab ergashadi |
| Naro davlati | 200km | 90 km (texnologiyaga tortiladi) | 20km | Garam davlati bilan bir xil |
| Damsom davlati | 200km | 50km | 120km | Avtomatik barqarorlashtiruvchi qurilmani oldindan o‘rnatgan |

Standart sozlamalar natijasi (30 yil): noaniqlik holati Garam 3 · Naro 3 · Damsom 0, aholi boshiga daromad indeksi 764 · 795 · 764.

## Aniqlik va tamoyillar

- Barcha davlatlar va raqamlar tushuntirish uchun o‘yinchoq modeldir. Konvertatsiya qoidalari va parametrlar har bir sahifa pastki qismidagi "misol qiymatlar va tushuntirish modeli" yozuvida keltirilgan.
- Yangiliklar, davlatlar va gazetalar barchasi uydirma, maqoladagi raqamlar ham tushuntirish uchun o‘ylab topilgan.
- Kumin–Xovayn (2010) va Marchant va boshq. (2011) adabiyot ro‘yxati qidiruv orqali tekshirildi; Solow (1956), Ramsey (1928), Dorfman (1969) standart adabiyot sifatida qo‘shildi va to‘plamdagi "tekshirish kerak ro‘yxati"da qoldirildi.
- Tekshiruv: formula qutisidagi "raqamlar bilan bir marta hisoblash" va viktorinadagi javoblar qayta hisoblandi; Gamiltonian tajribasida optimal yo‘l har qanday qat’iy tezlikdan kam yo‘qotishga ega ekanligi tekshirildi.

## Fayllar

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Qayta yig‘ish: `python3 src/build/build.py .`
Tekshirish: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (konsol xatolari · 390/1280px gorizontal ortiqcha)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Personajlar nomi, sozlamalari va rasmlarning mualliflik huquqi Ahn Sangsunga (shaxsan) tegishli, ruxsatsiz foydalanib bo‘lmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория проблемы темпа — технология, общество, политика: три скорости

> Технология идёт 200 км, общество 50 км, политика 20 км — как разница трёх скоростей меняет 30 лет страны?

Серия начинается с комикса, где стажёры **Сия и Моа** читают новости вымышленной страны с помощником **Хару**, а при сложных понятиях по очереди выходят **Хару → Доктор → АбаБот → исследователь-дрозофила → X1 → X2 → X3**. Это разбор лаборатории: три скорости — технологии (способности ИИ), общество (реальные перемены) и политика (законы под перемены) — рассчитаны на модели экономического роста.

- **Открыть:** https://adminmrobo.github.io/pacing_problem_lab/index.ru.html
- Автор: Ан Сансун (генеральный директор M-Robo) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Область: экономика · математика · оптимизация · применённый навык: ai-lab-explainer 1.19 (навык лаборатории)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на эту языковую версию. Если открыт адрес языковой версии, она открывается как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Структура — для каждой серии: новости → комикс → эстафета разбора → практика

| Глава | Вымышленные новости | понятие | Эксперимент |
|---|---|---|---|
| Пролог | «Гарам ильбо»: ИИ вырос вдвое, закон меняют уже третий год | Три скорости и таблица перевода в спидометр | — |
| Серия 1. Будет ли накопление ускорять рост? | Норма сбережений — рекорд | Модель Солоу, стационарное состояние | Стационарное состояние и доход на душу населения через 50 лет |
| Серия 2. Быстрое внедрение — всегда ли благо? | Страна Нэрэ: внедрение ИИ — 70% | Скорость усвоения, разрыв g ÷ λ | Передовые технологии vs используемые, доля безработных |
| Серия 3. Будет ли догоняющий всегда догонять? | Закон о дипфейках на второй год в ожидании | Лаг политики, оставшийся зазор (1 − μ)v ÷ μ | Безработица, страховка, зазор |
| Серия 4. Когда и насколько спешить? | Закон страны Дасом об автоматической переориентации дохода | Гамильтониан, теневая цена | Оптимальная скорость политики vs 20 км |
| Последняя серия | Три страны на третьем году | 3D-лаборатория Хару | 30 лет трёх стран в 3D-пространстве скоростей |
| Поединок · итоги · эпилог | — | Политика первой vs общество первым (условно, вердикт отложен) | Индекс благосостояния за 30 лет |

## Три страны (вымышленные)

| Страна | Технологии | Общество | Политика | Как движется политика |
|---|---|---|---|---|
| Гарам | 200 км (ускорение 2% в год) | 50km | 20km | Следует за обществом |
| Наре | 200km | 90 км (тянется за технологиями) | 20km | Как у Гарам |
| Дасом | 200km | 50km | 120km | Заранее ставит автоматический стабилизатор |

Базовый результат (30 лет): решения по тревоге Гарам 3 · Нэрэ 3 · Дасом 0, индекс дохода на душу 764 · 795 · 764.

## Точность и принципы

- Все страны и числа — игрушечная модель для объяснения. Правила перевода и параметры указаны в нижнем колонтитуле каждой страницы как «примерные значения, модель для объяснения».
- Новости, страны и газеты вымышлены, а цифры в статьях придуманы для объяснения.
- Библиография Комина–Хобайна (2010) и Марчанта и др. (2011) сверена поиском; Солоу (1956), Рэмсей (1928) и Доффман (1969) внесены как стандартные ссылки и оставлены в списке «требует проверки» в пакете.
- Проверка: пересчитаны «попробовать на числах» в блоках формул и ответы викторины; подтверждено, что оптимальный путь в эксперименте с гамильтонианом даёт меньшие потери, чем любая фиксированная скорость.

## Файлы

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Пересборка: `python3 src/build/build.py .`
Проверка: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (ошибки консоли, переполнение по горизонтали при 390/1280 px)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Имена, настройки и изображения персонажей принадлежат Ан Сансуну (частное лицо) и не могут использоваться без разрешения. Изображения персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu Bài toán nhịp độ — Công nghệ·Xã hội·Chính sách, ba loại tốc độ

> Nếu công nghệ chạy 200km, xã hội 50km, chính sách 20km — sự khác biệt giữa ba tốc độ sẽ thay đổi 30 năm của một nước thế nào?

Mở đầu bằng đoạn hội thoại truyện tranh giữa thực tập sinh **Sia·Moa** đọc tin tức của một nước giả định và trợ lý **Haru**; khi gặp khái niệm khó, lần lượt xuất hiện **Haru → Tiến sĩ → AbaBot → Nhà nghiên cứu Ruồi giấm → X1 → X2 → X3** để giải thích. Đây là bài giải thích của phòng thí nghiệm, tính toán sự khác biệt của ba tốc độ — công nghệ (năng lực AI), xã hội (thay đổi trong xã hội thực tế), chính sách (luật phù hợp với thay đổi) — bằng mô hình tăng trưởng kinh tế.

- **Xem ngay:** https://adminmrobo.github.io/pacing_problem_lab/index.vi.html
- Biên soạn · Ahn Sangsun (Giám đốc điều hành M-Robo) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Lĩnh vực: kinh tế · toán học · tối ưu hóa · Kỹ năng áp dụng: ai-lab-explainer 1.19 (kỹ năng phòng thí nghiệm)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc — mỗi tập gồm tin tức → truyện tranh → chuỗi giải thích → tự thử

| chương | Tin tức giả định | Khái niệm | Thí nghiệm |
|---|---|---|---|
| Mở đầu | Nhật báo Garam: AI nhân đôi, luật sửa đổi đã 3 năm vẫn chưa xong | Ba tốc độ và bảng quy đổi đồng hồ tốc độ | — |
| Tập 1: Tiết kiệm mãi thì có tăng tốc mãi không? | Tỷ lệ tiết kiệm cao kỷ lục | Mô hình Solow, trạng thái dừng | Trạng thái dừng và thu nhập bình quân đầu người sau 50 năm |
| Tập 2: Tiếp thu nhanh có phải lúc nào cũng tốt? | Nước Naerae đưa AI vào 70% | Tốc độ hấp thụ, khoảng cách g ÷ λ | Công nghệ tiên tiến nhất vs công nghệ đang dùng, tỷ lệ thất nghiệp |
| Tập 3: Cứ đuổi theo mãi thì cuối cùng có bắt kịp không? | Luật xử phạt deepfake treo 2 năm chưa thông qua | Độ trễ chính sách, khoảng trống còn lại (1 − μ)v ÷ μ | Thất nghiệp · trợ cấp · khoảng trống |
| Tập 4: Khi nào và phải gấp đến mức nào? | Luật thu nhập chuyển đổi tự động của nước Dasom | Hamiltonian, giá bóng | Tốc độ chính sách tối ưu vs 20 km |
| Tập cuối | Ba nước ở năm thứ 3 | Phòng thí nghiệm 3D của Haru | Ba nước trong 30 năm trên không gian tốc độ 3D |
| Đối đầu · tổng kết · hậu ký | — | Chính sách trước vs xã hội trước (có điều kiện, tạm hoãn phán quyết) | Điểm phúc lợi 30 năm |

## Ba nước (giả định)

| Nước | Công nghệ | Xã hội | Chính sách | Cách chính sách vận hành |
|---|---|---|---|---|
| Nước Garam | 200 km (tăng tốc 2% mỗi năm) | 50km | 20km | Nhìn xã hội rồi đi theo |
| Nước Naerae | 200km | 90 km (bị công nghệ kéo theo) | 20km | Giống nước Garam |
| Nước Dasom | 200km | 50km | 120km | Đặt sẵn thiết bị ổn định tự động từ trước |

Kết quả thiết lập mặc định (30 năm): số nghiệm bất an Garam 3 · Naerae 3 · Dasom 0, chỉ số thu nhập bình quân đầu người 764 · 795 · 764.

## Độ chính xác và nguyên tắc

- Mọi nước và con số đều là mô hình đồ chơi để giải thích. Quy tắc quy đổi và tham số được ghi ở chân trang của mỗi trang dưới dạng "giá trị ví dụ · mô hình giải thích".
- Tin tức, nước và báo chí đều là hư cấu; các con số trong bài viết cũng được bịa ra để giải thích.
- Thư mục tham khảo của Comin·Hobijn (2010) và Mazzucato và cộng sự (2011) đã được đối chiếu qua tìm kiếm; Solow (1956), Ramsey (1928), Dorfman (1969) được đưa vào như thư mục chuẩn và ghi trong "danh sách cần kiểm tra" của gói tài liệu.
- Kiểm tra lại: đã tính lại toàn bộ "thử với số" trong ô công thức và đáp án câu đố, đồng thời xác nhận đường đi tối ưu trong thí nghiệm Hamiltonian có tổn thất nhỏ hơn bất kỳ tốc độ cố định nào.

## Tệp

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Dựng lại: `python3 src/build/build.py .`
Kiểm tra: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (lỗi console · tràn ngang ở 390/1280px)
Cập nhật trang bìa: đặt hình đã nhận vào `src/build/covers/cover_01.webp`(1600×900) rồi build lại. Cảnh truyện tranh: đặt vào `assets/comic/<키>.webp`(1200×800) rồi chạy `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Bản quyền tên nhân vật, thiết lập và tranh thuộc về Ahn Sangsun (cá nhân), không được sử dụng khi chưa có sự cho phép. Ảnh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ja"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Pacing Problem Lab — technology, society, policy: three speeds

> Technology runs at 200km, society at 50km, policy at 20km — how does the difference in three speeds change a country's 30 years?

架空の国のニュースを読んでいたインターン**シア・モア**と助手**ハル**の漫画の会話から始まり、難しい概念が出るたびに**ハル → 博士 → アバボット → ショウジョウバエ研究員 → X1 → X2 → X3**の順に登場して解説する研究室の解説です。技術（AIの能力）・社会（実際の社会の変化）・政策（変化に合った法律）の3つの速度の差を、経済成長モデルで計算します。

- **すぐ見る:** https://adminmrobo.github.io/pacing_problem_lab/index.ja.html
- 文 · 安尚善（株式会社M-Robo 代表） · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 分野：経済・数学・最適化 · 適用スキル：ai-lab-explainer 1.19（研究室スキル）

## 言語

このシリーズは韓国語の原本と外国語版6つで見ることができます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語であればその言語版に移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 構成 — 話ごとに ニュース → 漫画 → 解説のリレー → 自分で試す

| Chapter | 架空のニュース | 概念 | 実験 |
|---|---|---|---|
| プロローグ | ガラム日報：AI は2倍、法改正は3年目 | 3つの速度と速度計の換算表 | — |
| 第1話 貯蓄を続ければ、ずっと速くなる？ | 貯蓄率、過去最高 | ソロー・モデル、定常状態 | 定常状態と50年の一人当たり所得 |
| 第2話 早く取り入れれば、いいことばかり？ | ネレ国、AI導入70% | 吸収速度、格差 g ÷ λ | 最先端 vs 使われている技術、失業の割合 |
| 第3話 ずっと追いかけ続ければ、いつか追いつく？ | ディープフェイク処罰法、2年目も審議中 | 政策のタイムラグ、残る隙間 (1 − μ)v ÷ μ | 失業・補償・隙間 |
| 第4話 いつ、どれだけ急ぐべきか？ | ダソム国の自動切り替え所得法 | ハミルトニアン、影の価格 | 最適な政策の速度 vs 20km |
| 最終話 | 3つの国の3年目 | ハルの3D実験室 | 3D速度空間での3つの国の30年 |
| 対決 · まとめ · エピローグ | — | 政策先行 vs 社会先行（条件付き、判定保留） | 30年後の厚生スコア |

## 3つの国（架空）

| Country | 技術 | 社会 | 政策 | How policy moves |
|---|---|---|---|---|
| Garam | 200km（年2%加速） | 50km | 20km | 社会を見て追いかける |
| Nerae | 200km | 90km（技術に引きずられる） | 20km | ガラム国と同じ |
| Dasom | 200km | 50km | 120km | 自動安定化装置を前もって敷いておく |

基本設定の結果（30年）：不安の解数 ガラム 3 · ネレ 3 · ダソム 0、一人当たり所得指数 764 · 795 · 764。

## 正確さと原則

- すべての国・数字は説明用のおもちゃのモデルです。換算ルールとパラメータは各ページのフッターの「例示値・説明用モデルであること」に記載しました。
- ニュース・国・新聞はすべて架空であり、記事の中の数字も説明用に作ったものです。
- コーミン・ホバイン（2010）とマーチャント他編（2011）の書誌は検索で照合しました。ソロー（1956）・ラムゼイ（1928）・ドーフマン（1969）は標準的な書誌として入れ、パッケージの「要確認リスト」に残しています。
- 検算：数式ボックスの「数字で一度やってみる」とクイズの正解をすべて再計算し、ハミルトニアン実験の最適経路がどの固定速度よりも損失が小さいことを確認しました。

## ファイル

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

再ビルド：`python3 src/build/build.py .`
検査：`NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html`（コンソールエラー・390/1280pxの横はみ出し）
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

キャラクターの名前・設定・絵の著作権は安尚善（個人）に帰属し、許可なく使用することはできません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="en"></a>

# Pacing Problem Lab — Technology, Society, Policy: three speeds

> If technology runs at 200km, society at 50km, and policy at 20km, how does the gap between the three speeds reshape a country over 30 years?

The story opens with a comic conversation between interns **Sia and Moa** and assistant **Haru**, reading news about an imaginary country. Whenever a hard concept appears, the sequence **Haru → Doctor → AbaBot → Fruit Fly Researcher → X1 → X2 → X3** takes over to explain it. This lab walkthrough calculates the gap between three speeds (AI capability, real social change, and the laws that adapt to change) using an economic growth model.

- **Open it:** https://adminmrobo.github.io/pacing_problem_lab/index.en.html
- By Ahn Sangsun (CEO, M-Robo Inc.) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Field: economics, mathematics, optimization · Applied skill: ai-lab-explainer 1.19 (lab skill)

## Language

This series is available in the original Korean and six translated versions.

- To choose: pick from the 🌐 language selector at the top of the menu, or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on first visiting the Korean page, if your browser language is supported, it switches to that language version. Opening a translated address keeps that version.
- Append `?lang=en` (or similar) to the address to open directly in that language.
- Translated files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Structure — each chapter: news → comic → relay explanation → hands-on

| Episode | Fictional news | Concept | Experiment |
|---|---|---|---|
| Prologue | Garam Daily: AI doubles, the law's amendment is in its third year | The three speeds and the speedometer conversion table | — |
| Ch. 1 Will saving keep us speeding up? | Savings rate hits a record high | Solow model, steady state | Steady state and per-capita income over 50 years |
| Ch. 2 Is adopting faster always better? | Naerae adopts AI at 70% | Adoption speed, gap g ÷ λ | Frontier vs. in-use technology, unemployment share |
| Ch. 3 If you keep following, will you eventually catch up? | Deepfake penalty law stuck in review for two years | Policy lag, the leftover gap (1 − μ)v ÷ μ | Job loss, safety nets, and the gap |
| Ch. 4 When and how urgently should we move? | Dasom's automatic transition income rule | Hamiltonian, shadow price | Optimal policy speed vs. 20 km |
| Final chapter | Three countries, year three | Haru's 3D lab | Three countries over 30 years in 3D speed space |
| Showdown · summary · epilogue | — | Policy-first vs. society-first (conditional, verdict withheld) | 30-year welfare score |

## Three countries (fictional)

| Country | Technology | Society | Policy | How policy moves |
|---|---|---|---|---|
| Garam | 200 km (2% annual acceleration) | 50km | 20km | Watches society and follows |
| Nalae | 200km | 90 km (pulled by technology) | 20km | Same as Garam |
| Dasom | 200km | 50km | 120km | Installs automatic stabilizers in advance |

Baseline result (30 years): anxiety steady-state Garam 3 · Naerae 3 · Dasom 0; per-capita income index 764 · 795 · 764.

## Accuracy and principles

- All countries and numbers are toy models for explanation. The conversion rules and parameters are noted in each page's footer as "example values / explanatory model."
- The news, countries, and newspapers are all fictional, and the numbers in the articles are made up for illustration.
- The bibliographies for Comin & Hobijn (2010) and Majeski et al. (2011) were checked by search; Solow (1956), Ramsey (1928), and Dorfman (1969) were included as standard references and listed in the bundle's "needs checking" list.
- Verification: all formulas in the "try it with numbers" boxes and the quiz answers were recalculated, and the Hamiltonian experiment's optimal path was confirmed to have a smaller loss than any fixed speed.

## Files

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Rebuild: `python3 src/build/build.py .`
Check: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (console errors · horizontal overflow at 390/1280px)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

The copyright of the character names, settings, and illustrations belongs to Ahn Sangsun (individual) and may not be used without permission. Character illustrations: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# Laboratorio de problemas de ritmo — tecnología, sociedad y política, tres velocidades

> Con tecnología a 200 km, sociedad a 50 km y política a 20 km, ¿cómo cambia la diferencia entre las tres velocidades la trayectoria de un país a lo largo de 30 años?

故事从假想国家新闻开始：实习生**西娅·茉雅**与助手**Haru**的漫画对话。遇到难懂的概念时，依次由**Haru → 博士 → 算盘宝 → 果蝇研究员 → X1 → X2 → X3**接力讲解。以经济增长模型计算技术（AI 能力）、社会（现实社会变化）、政策（与变化相匹配的法律）三种速度的差距。

- **直接查看：** https://adminmrobo.github.io/pacing_problem_lab/index.zh.html
- 作者 · Ahn Sangsun（M-Robo 公司 CEO） · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 领域：经济学·数学·最优化 · 应用技能：ai-lab-explainer 1.19（研究室技能）

## 语言

本系列有韩语原版和 6 种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言为受支持语言，则切换到该语言版本。直接访问翻译版地址时则原样打开。
- 在网址末尾加上 `?lang=en` 等参数即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 结构——每一话依次为新闻 → 漫画 → 讲解接力 → 亲手试一试

| Capítulo | 假想新闻 | 概念 | 实验 |
|---|---|---|---|
| 序章 | 嘉览日报：AI 翻倍，法律修订已拖延三年 | 三种速度与速度表换算 | — |
| 第 1 话 储蓄多了会一直变快吗？ | 储蓄率创历史新高 | 索洛模型，稳态 | 稳态与 50 年人均收入 |
| 第 2 话 吸收得快一定好吗？ | 那莱国 AI 引入率 70% | 吸收速度，差距 g ÷ λ | 前沿技术 vs 在用技术，失业比例 |
| 第 3 话 一直跟随，最终能追上吗？ | 深伪处罚法已搁置两年 | 政策时滞，留下的空隙 (1 − μ)v ÷ μ | 失业·保障·空隙 |
| 第 4 话 何时、该加快多少？ | 多松国自动切换收入法 | 哈密顿量，影子价格 | 最优政策速度 vs 20km |
| 最终话 | 三国的第三年 | Haru 的 3D 实验室 | 三国在 3D 速度空间中的 30 年 |
| 对决 · 总结 · 尾声 | — | 政策先行 vs 社会先行（有条件，判定暂缓） | 30 年福利评分 |

## 三个国家（假想）

| País | 技术 | 社会 | 政策 | Cómo se mueve la política |
|---|---|---|---|---|
| Garam | 200km（每年加速 2%） | 50km | 20km | 看社会而跟随 |
| Naerae | 200km | 90km（被技术拖着走） | 20km | 与嘉览国相同 |
| Dasom | 200km | 50km | 120km | 预先铺设自动稳定装置 |

默认设置结果（30 年）：不安解数 嘉览 3 · 那莱 3 · 多松 0，人均收入指数 764 · 795 · 764。

## 准确性与原则

- 所有国家与数字都是用于说明的玩具模型。换算规则与参数写在各页页脚的「示例值·说明用模型」中。
- 新闻、国家、报纸均为虚构，文中数字也是为说明而编造的。
- Comin·Hobijn（2010）与 Muchanté 等（2011）的文献已通过检索核对；Solow（1956）、Ramsey（1928）、Dorfman（1969）作为标准文献收录，并列入小册子的「待核实清单」。
- 复算：公式框的「用数字试算一次」与测验答案均已重新计算，并确认哈密顿量实验中的最优路径比任何固定速度的损失都小。

## 文件

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

重新构建：`python3 src/build/build.py .`
检查：`NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html`（控制台错误·390/1280px 横向溢出）
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

角色名称·设定·插画的版权归安相善（个人）所有，未经许可不得使用。角色插画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# Pacing Problem Lab — technology, society, policy: three speeds

> Technology runs at 200km, society at 50km, policy at 20km — how does the difference in three speeds change a country's 30 years?

架空の国のニュースを読んでいたインターン**シア・モア**と助手**ハル**の漫画の会話から始まり、難しい概念が出るたびに**ハル → 博士 → アバボット → ショウジョウバエ研究員 → X1 → X2 → X3**の順に登場して解説する研究室の解説です。技術（AIの能力）・社会（実際の社会の変化）・政策（変化に合った法律）の3つの速度の差を、経済成長モデルで計算します。

- **すぐ見る:** https://adminmrobo.github.io/pacing_problem_lab/index.ja.html
- 文 · 安尚善（株式会社M-Robo 代表） · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 分野：経済・数学・最適化 · 適用スキル：ai-lab-explainer 1.19（研究室スキル）

## 言語

このシリーズは韓国語の原本と外国語版6つで見ることができます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語であればその言語版に移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 構成 — 話ごとに ニュース → 漫画 → 解説のリレー → 自分で試す

| Chapter | 架空のニュース | 概念 | 実験 |
|---|---|---|---|
| プロローグ | ガラム日報：AI は2倍、法改正は3年目 | 3つの速度と速度計の換算表 | — |
| 第1話 貯蓄を続ければ、ずっと速くなる？ | 貯蓄率、過去最高 | ソロー・モデル、定常状態 | 定常状態と50年の一人当たり所得 |
| 第2話 早く取り入れれば、いいことばかり？ | ネレ国、AI導入70% | 吸収速度、格差 g ÷ λ | 最先端 vs 使われている技術、失業の割合 |
| 第3話 ずっと追いかけ続ければ、いつか追いつく？ | ディープフェイク処罰法、2年目も審議中 | 政策のタイムラグ、残る隙間 (1 − μ)v ÷ μ | 失業・補償・隙間 |
| 第4話 いつ、どれだけ急ぐべきか？ | ダソム国の自動切り替え所得法 | ハミルトニアン、影の価格 | 最適な政策の速度 vs 20km |
| 最終話 | 3つの国の3年目 | ハルの3D実験室 | 3D速度空間での3つの国の30年 |
| 対決 · まとめ · エピローグ | — | 政策先行 vs 社会先行（条件付き、判定保留） | 30年後の厚生スコア |

## 3つの国（架空）

| Country | 技術 | 社会 | 政策 | How policy moves |
|---|---|---|---|---|
| Garam | 200km（年2%加速） | 50km | 20km | 社会を見て追いかける |
| Nerae | 200km | 90km（技術に引きずられる） | 20km | ガラム国と同じ |
| Dasom | 200km | 50km | 120km | 自動安定化装置を前もって敷いておく |

基本設定の結果（30年）：不安の解数 ガラム 3 · ネレ 3 · ダソム 0、一人当たり所得指数 764 · 795 · 764。

## 正確さと原則

- すべての国・数字は説明用のおもちゃのモデルです。換算ルールとパラメータは各ページのフッターの「例示値・説明用モデルであること」に記載しました。
- ニュース・国・新聞はすべて架空であり、記事の中の数字も説明用に作ったものです。
- コーミン・ホバイン（2010）とマーチャント他編（2011）の書誌は検索で照合しました。ソロー（1956）・ラムゼイ（1928）・ドーフマン（1969）は標準的な書誌として入れ、パッケージの「要確認リスト」に残しています。
- 検算：数式ボックスの「数字で一度やってみる」とクイズの正解をすべて再計算し、ハミルトニアン実験の最適経路がどの固定速度よりも損失が小さいことを確認しました。

## ファイル

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

再ビルド：`python3 src/build/build.py .`
検査：`NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html`（コンソールエラー・390/1280pxの横はみ出し）
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

キャラクターの名前・設定・絵の著作権は安尚善（個人）に帰属し、許可なく使用することはできません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tezlik muammosi laboratoriyasi — texnologiya, jamiyat, siyosat: uchta tezlik

> Agar texnologiya 200 km, jamiyat 50 km, siyosat 20 km tezlikda yursa — uchta tezlik farqi mamlakatning 30 yilini qanday o‘zgartiradi?

Hikoya uydirma mamlakat yangiliklarini o‘qiyotgan stajyorlar **Sia va Moa** va yordamchi **Haru** o‘rtasidagi komiks suhbat bilan boshlanadi. Qiyin tushunchalar chiqqanda **Haru → Doktor → AbaBot → Meva pashshasi tadqiqotchisi → X1 → X2 → X3** tartibida izohlanadi. Texnologiya (AI qobiliyati), jamiyat (haqiqiy ijtimoiy o‘zgarish) va siyosat (o‘zgarishga mos qonunlar) uchta tezligining farqi iqtisodiy o‘sish modeli bilan hisoblanadi.

- **Ko‘rish:** https://adminmrobo.github.io/pacing_problem_lab/index.uz.html
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Soha: iqtisod, matematika, optimallashtirish · Qo‘llangan ko‘nikma: ai-lab-explainer 1.19 (laboratoriya ko‘nikmasi)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjimada ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovchi yoki o‘ng pastdagi 🌐 banner orqali. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganda brauzer tili qo‘llab-quvvatlansa, o‘sha tildagi sahifaga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shilsa, o‘sha tilda darhol ochiladi.
- Tilli fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi — har bir bobda yangilik → komiks → izoh zanjiri → o‘zingiz sinab ko‘ring

| Bob | Uydirma yangilik | Tushuncha | Tajriba |
|---|---|---|---|
| Prolog | Garam kundalik: AI ikki baravar, qonun yangilanishi 3 yildan beri | Uchta tezlik va tezlik o‘lchagich jadvali | — |
| 1-bob. Jamg‘arma doim tezlatadimi? | Jamg‘arma darajasi tarixiy eng yuqori | Solow modeli, barqaror holat | Barqaror holat va 50 yillik aholi boshiga daromad |
| 2-bob. Tez qabul qilish faqat yaxshimi? | Naro davlatida AI joriy etish 70% | O‘zlashtirish tezligi, farq g ÷ λ | Eng ilg‘or texnologiya va ishlatiladigan texnologiya, ishsizlik ulushi |
| 3-bob. Doim orqada yursak, oxir yetib olamizmi? | Deepfake jazo qonuni 2 yildan beri ko‘rib chiqilmoqda | Siyosat kechikishi, qolgan bo‘shliq (1 − μ)v ÷ μ | Ishsizlik, sug‘urta, bo‘shliq |
| 4-bob. Qachon va qanchalik shoshilish kerak? | Damsom davlatining avtomatik o‘tish daromad qoidasi | Gamiltonian, soya narxi | Optimal siyosat tezligi va 20 km |
| So‘nggi bob | Uch davlatning 3 yili | Haruning 3D laboratoriyasi | 3D tezlik fazosida uch davlatning 30 yili |
| Bellashuv · xulosa · epilog | — | Siyosat avval va jamiyat avval (shartli, hukm kechiktirilgan) | 30 yillik farovonlik bali |

## Uch davlat (uydirma)

| Davlat | Texnologiya | Jamiyat | Siyosat | Siyosat qanday harakat qiladi |
|---|---|---|---|---|
| Garam davlati | 200 km (yiliga 2% tezlashish) | 50km | 20km | Jamiyatga qarab ergashadi |
| Naro davlati | 200km | 90 km (texnologiyaga tortiladi) | 20km | Garam davlati bilan bir xil |
| Damsom davlati | 200km | 50km | 120km | Avtomatik barqarorlashtiruvchi qurilmani oldindan o‘rnatgan |

Standart sozlamalar natijasi (30 yil): noaniqlik holati Garam 3 · Naro 3 · Damsom 0, aholi boshiga daromad indeksi 764 · 795 · 764.

## Aniqlik va tamoyillar

- Barcha davlatlar va raqamlar tushuntirish uchun o‘yinchoq modeldir. Konvertatsiya qoidalari va parametrlar har bir sahifa pastki qismidagi "misol qiymatlar va tushuntirish modeli" yozuvida keltirilgan.
- Yangiliklar, davlatlar va gazetalar barchasi uydirma, maqoladagi raqamlar ham tushuntirish uchun o‘ylab topilgan.
- Kumin–Xovayn (2010) va Marchant va boshq. (2011) adabiyot ro‘yxati qidiruv orqali tekshirildi; Solow (1956), Ramsey (1928), Dorfman (1969) standart adabiyot sifatida qo‘shildi va to‘plamdagi "tekshirish kerak ro‘yxati"da qoldirildi.
- Tekshiruv: formula qutisidagi "raqamlar bilan bir marta hisoblash" va viktorinadagi javoblar qayta hisoblandi; Gamiltonian tajribasida optimal yo‘l har qanday qat’iy tezlikdan kam yo‘qotishga ega ekanligi tekshirildi.

## Fayllar

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Qayta yig‘ish: `python3 src/build/build.py .`
Tekshirish: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (konsol xatolari · 390/1280px gorizontal ortiqcha)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Personajlar nomi, sozlamalari va rasmlarning mualliflik huquqi Ahn Sangsunga (shaxsan) tegishli, ruxsatsiz foydalanib bo‘lmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория проблемы темпа — технология, общество, политика: три скорости

> Технология идёт 200 км, общество 50 км, политика 20 км — как разница трёх скоростей меняет 30 лет страны?

Серия начинается с комикса, где стажёры **Сия и Моа** читают новости вымышленной страны с помощником **Хару**, а при сложных понятиях по очереди выходят **Хару → Доктор → АбаБот → исследователь-дрозофила → X1 → X2 → X3**. Это разбор лаборатории: три скорости — технологии (способности ИИ), общество (реальные перемены) и политика (законы под перемены) — рассчитаны на модели экономического роста.

- **Открыть:** https://adminmrobo.github.io/pacing_problem_lab/index.ru.html
- Автор: Ан Сансун (генеральный директор M-Robo) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Область: экономика · математика · оптимизация · применённый навык: ai-lab-explainer 1.19 (навык лаборатории)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на эту языковую версию. Если открыт адрес языковой версии, она открывается как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Структура — для каждой серии: новости → комикс → эстафета разбора → практика

| Глава | Вымышленные новости | понятие | Эксперимент |
|---|---|---|---|
| Пролог | «Гарам ильбо»: ИИ вырос вдвое, закон меняют уже третий год | Три скорости и таблица перевода в спидометр | — |
| Серия 1. Будет ли накопление ускорять рост? | Норма сбережений — рекорд | Модель Солоу, стационарное состояние | Стационарное состояние и доход на душу населения через 50 лет |
| Серия 2. Быстрое внедрение — всегда ли благо? | Страна Нэрэ: внедрение ИИ — 70% | Скорость усвоения, разрыв g ÷ λ | Передовые технологии vs используемые, доля безработных |
| Серия 3. Будет ли догоняющий всегда догонять? | Закон о дипфейках на второй год в ожидании | Лаг политики, оставшийся зазор (1 − μ)v ÷ μ | Безработица, страховка, зазор |
| Серия 4. Когда и насколько спешить? | Закон страны Дасом об автоматической переориентации дохода | Гамильтониан, теневая цена | Оптимальная скорость политики vs 20 км |
| Последняя серия | Три страны на третьем году | 3D-лаборатория Хару | 30 лет трёх стран в 3D-пространстве скоростей |
| Поединок · итоги · эпилог | — | Политика первой vs общество первым (условно, вердикт отложен) | Индекс благосостояния за 30 лет |

## Три страны (вымышленные)

| Страна | Технологии | Общество | Политика | Как движется политика |
|---|---|---|---|---|
| Гарам | 200 км (ускорение 2% в год) | 50km | 20km | Следует за обществом |
| Наре | 200km | 90 км (тянется за технологиями) | 20km | Как у Гарам |
| Дасом | 200km | 50km | 120km | Заранее ставит автоматический стабилизатор |

Базовый результат (30 лет): решения по тревоге Гарам 3 · Нэрэ 3 · Дасом 0, индекс дохода на душу 764 · 795 · 764.

## Точность и принципы

- Все страны и числа — игрушечная модель для объяснения. Правила перевода и параметры указаны в нижнем колонтитуле каждой страницы как «примерные значения, модель для объяснения».
- Новости, страны и газеты вымышлены, а цифры в статьях придуманы для объяснения.
- Библиография Комина–Хобайна (2010) и Марчанта и др. (2011) сверена поиском; Солоу (1956), Рэмсей (1928) и Доффман (1969) внесены как стандартные ссылки и оставлены в списке «требует проверки» в пакете.
- Проверка: пересчитаны «попробовать на числах» в блоках формул и ответы викторины; подтверждено, что оптимальный путь в эксперименте с гамильтонианом даёт меньшие потери, чем любая фиксированная скорость.

## Файлы

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Пересборка: `python3 src/build/build.py .`
Проверка: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (ошибки консоли, переполнение по горизонтали при 390/1280 px)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Имена, настройки и изображения персонажей принадлежат Ан Сансуну (частное лицо) и не могут использоваться без разрешения. Изображения персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu Bài toán nhịp độ — Công nghệ·Xã hội·Chính sách, ba loại tốc độ

> Nếu công nghệ chạy 200km, xã hội 50km, chính sách 20km — sự khác biệt giữa ba tốc độ sẽ thay đổi 30 năm của một nước thế nào?

Mở đầu bằng đoạn hội thoại truyện tranh giữa thực tập sinh **Sia·Moa** đọc tin tức của một nước giả định và trợ lý **Haru**; khi gặp khái niệm khó, lần lượt xuất hiện **Haru → Tiến sĩ → AbaBot → Nhà nghiên cứu Ruồi giấm → X1 → X2 → X3** để giải thích. Đây là bài giải thích của phòng thí nghiệm, tính toán sự khác biệt của ba tốc độ — công nghệ (năng lực AI), xã hội (thay đổi trong xã hội thực tế), chính sách (luật phù hợp với thay đổi) — bằng mô hình tăng trưởng kinh tế.

- **Xem ngay:** https://adminmrobo.github.io/pacing_problem_lab/index.vi.html
- Biên soạn · Ahn Sangsun (Giám đốc điều hành M-Robo) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Lĩnh vực: kinh tế · toán học · tối ưu hóa · Kỹ năng áp dụng: ai-lab-explainer 1.19 (kỹ năng phòng thí nghiệm)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc — mỗi tập gồm tin tức → truyện tranh → chuỗi giải thích → tự thử

| chương | Tin tức giả định | Khái niệm | Thí nghiệm |
|---|---|---|---|
| Mở đầu | Nhật báo Garam: AI nhân đôi, luật sửa đổi đã 3 năm vẫn chưa xong | Ba tốc độ và bảng quy đổi đồng hồ tốc độ | — |
| Tập 1: Tiết kiệm mãi thì có tăng tốc mãi không? | Tỷ lệ tiết kiệm cao kỷ lục | Mô hình Solow, trạng thái dừng | Trạng thái dừng và thu nhập bình quân đầu người sau 50 năm |
| Tập 2: Tiếp thu nhanh có phải lúc nào cũng tốt? | Nước Naerae đưa AI vào 70% | Tốc độ hấp thụ, khoảng cách g ÷ λ | Công nghệ tiên tiến nhất vs công nghệ đang dùng, tỷ lệ thất nghiệp |
| Tập 3: Cứ đuổi theo mãi thì cuối cùng có bắt kịp không? | Luật xử phạt deepfake treo 2 năm chưa thông qua | Độ trễ chính sách, khoảng trống còn lại (1 − μ)v ÷ μ | Thất nghiệp · trợ cấp · khoảng trống |
| Tập 4: Khi nào và phải gấp đến mức nào? | Luật thu nhập chuyển đổi tự động của nước Dasom | Hamiltonian, giá bóng | Tốc độ chính sách tối ưu vs 20 km |
| Tập cuối | Ba nước ở năm thứ 3 | Phòng thí nghiệm 3D của Haru | Ba nước trong 30 năm trên không gian tốc độ 3D |
| Đối đầu · tổng kết · hậu ký | — | Chính sách trước vs xã hội trước (có điều kiện, tạm hoãn phán quyết) | Điểm phúc lợi 30 năm |

## Ba nước (giả định)

| Nước | Công nghệ | Xã hội | Chính sách | Cách chính sách vận hành |
|---|---|---|---|---|
| Nước Garam | 200 km (tăng tốc 2% mỗi năm) | 50km | 20km | Nhìn xã hội rồi đi theo |
| Nước Naerae | 200km | 90 km (bị công nghệ kéo theo) | 20km | Giống nước Garam |
| Nước Dasom | 200km | 50km | 120km | Đặt sẵn thiết bị ổn định tự động từ trước |

Kết quả thiết lập mặc định (30 năm): số nghiệm bất an Garam 3 · Naerae 3 · Dasom 0, chỉ số thu nhập bình quân đầu người 764 · 795 · 764.

## Độ chính xác và nguyên tắc

- Mọi nước và con số đều là mô hình đồ chơi để giải thích. Quy tắc quy đổi và tham số được ghi ở chân trang của mỗi trang dưới dạng "giá trị ví dụ · mô hình giải thích".
- Tin tức, nước và báo chí đều là hư cấu; các con số trong bài viết cũng được bịa ra để giải thích.
- Thư mục tham khảo của Comin·Hobijn (2010) và Mazzucato và cộng sự (2011) đã được đối chiếu qua tìm kiếm; Solow (1956), Ramsey (1928), Dorfman (1969) được đưa vào như thư mục chuẩn và ghi trong "danh sách cần kiểm tra" của gói tài liệu.
- Kiểm tra lại: đã tính lại toàn bộ "thử với số" trong ô công thức và đáp án câu đố, đồng thời xác nhận đường đi tối ưu trong thí nghiệm Hamiltonian có tổn thất nhỏ hơn bất kỳ tốc độ cố định nào.

## Tệp

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Dựng lại: `python3 src/build/build.py .`
Kiểm tra: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (lỗi console · tràn ngang ở 390/1280px)
Cập nhật trang bìa: đặt hình đã nhận vào `src/build/covers/cover_01.webp`(1600×900) rồi build lại. Cảnh truyện tranh: đặt vào `assets/comic/<키>.webp`(1200×800) rồi chạy `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Bản quyền tên nhân vật, thiết lập và tranh thuộc về Ahn Sangsun (cá nhân), không được sử dụng khi chưa có sự cho phép. Ảnh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="uz"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Tezlik muammosi laboratoriyasi — texnologiya, jamiyat, siyosat: uchta tezlik

> Agar texnologiya 200 km, jamiyat 50 km, siyosat 20 km tezlikda yursa — uchta tezlik farqi mamlakatning 30 yilini qanday o‘zgartiradi?

Hikoya uydirma mamlakat yangiliklarini o‘qiyotgan stajyorlar **Sia va Moa** va yordamchi **Haru** o‘rtasidagi komiks suhbat bilan boshlanadi. Qiyin tushunchalar chiqqanda **Haru → Doktor → AbaBot → Meva pashshasi tadqiqotchisi → X1 → X2 → X3** tartibida izohlanadi. Texnologiya (AI qobiliyati), jamiyat (haqiqiy ijtimoiy o‘zgarish) va siyosat (o‘zgarishga mos qonunlar) uchta tezligining farqi iqtisodiy o‘sish modeli bilan hisoblanadi.

- **Ko‘rish:** https://adminmrobo.github.io/pacing_problem_lab/index.uz.html
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Soha: iqtisod, matematika, optimallashtirish · Qo‘llangan ko‘nikma: ai-lab-explainer 1.19 (laboratoriya ko‘nikmasi)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjimada ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovchi yoki o‘ng pastdagi 🌐 banner orqali. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganda brauzer tili qo‘llab-quvvatlansa, o‘sha tildagi sahifaga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shilsa, o‘sha tilda darhol ochiladi.
- Tilli fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi — har bir bobda yangilik → komiks → izoh zanjiri → o‘zingiz sinab ko‘ring

| Bob | Uydirma yangilik | Tushuncha | Tajriba |
|---|---|---|---|
| Prolog | Garam kundalik: AI ikki baravar, qonun yangilanishi 3 yildan beri | Uchta tezlik va tezlik o‘lchagich jadvali | — |
| 1-bob. Jamg‘arma doim tezlatadimi? | Jamg‘arma darajasi tarixiy eng yuqori | Solow modeli, barqaror holat | Barqaror holat va 50 yillik aholi boshiga daromad |
| 2-bob. Tez qabul qilish faqat yaxshimi? | Naro davlatida AI joriy etish 70% | O‘zlashtirish tezligi, farq g ÷ λ | Eng ilg‘or texnologiya va ishlatiladigan texnologiya, ishsizlik ulushi |
| 3-bob. Doim orqada yursak, oxir yetib olamizmi? | Deepfake jazo qonuni 2 yildan beri ko‘rib chiqilmoqda | Siyosat kechikishi, qolgan bo‘shliq (1 − μ)v ÷ μ | Ishsizlik, sug‘urta, bo‘shliq |
| 4-bob. Qachon va qanchalik shoshilish kerak? | Damsom davlatining avtomatik o‘tish daromad qoidasi | Gamiltonian, soya narxi | Optimal siyosat tezligi va 20 km |
| So‘nggi bob | Uch davlatning 3 yili | Haruning 3D laboratoriyasi | 3D tezlik fazosida uch davlatning 30 yili |
| Bellashuv · xulosa · epilog | — | Siyosat avval va jamiyat avval (shartli, hukm kechiktirilgan) | 30 yillik farovonlik bali |

## Uch davlat (uydirma)

| Davlat | Texnologiya | Jamiyat | Siyosat | Siyosat qanday harakat qiladi |
|---|---|---|---|---|
| Garam davlati | 200 km (yiliga 2% tezlashish) | 50km | 20km | Jamiyatga qarab ergashadi |
| Naro davlati | 200km | 90 km (texnologiyaga tortiladi) | 20km | Garam davlati bilan bir xil |
| Damsom davlati | 200km | 50km | 120km | Avtomatik barqarorlashtiruvchi qurilmani oldindan o‘rnatgan |

Standart sozlamalar natijasi (30 yil): noaniqlik holati Garam 3 · Naro 3 · Damsom 0, aholi boshiga daromad indeksi 764 · 795 · 764.

## Aniqlik va tamoyillar

- Barcha davlatlar va raqamlar tushuntirish uchun o‘yinchoq modeldir. Konvertatsiya qoidalari va parametrlar har bir sahifa pastki qismidagi "misol qiymatlar va tushuntirish modeli" yozuvida keltirilgan.
- Yangiliklar, davlatlar va gazetalar barchasi uydirma, maqoladagi raqamlar ham tushuntirish uchun o‘ylab topilgan.
- Kumin–Xovayn (2010) va Marchant va boshq. (2011) adabiyot ro‘yxati qidiruv orqali tekshirildi; Solow (1956), Ramsey (1928), Dorfman (1969) standart adabiyot sifatida qo‘shildi va to‘plamdagi "tekshirish kerak ro‘yxati"da qoldirildi.
- Tekshiruv: formula qutisidagi "raqamlar bilan bir marta hisoblash" va viktorinadagi javoblar qayta hisoblandi; Gamiltonian tajribasida optimal yo‘l har qanday qat’iy tezlikdan kam yo‘qotishga ega ekanligi tekshirildi.

## Fayllar

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Qayta yig‘ish: `python3 src/build/build.py .`
Tekshirish: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (konsol xatolari · 390/1280px gorizontal ortiqcha)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Personajlar nomi, sozlamalari va rasmlarning mualliflik huquqi Ahn Sangsunga (shaxsan) tegishli, ruxsatsiz foydalanib bo‘lmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Pacing Problem Lab — Technology, Society, Policy: three speeds

> If technology runs at 200km, society at 50km, and policy at 20km, how does the gap between the three speeds reshape a country over 30 years?

The story opens with a comic conversation between interns **Sia and Moa** and assistant **Haru**, reading news about an imaginary country. Whenever a hard concept appears, the sequence **Haru → Doctor → AbaBot → Fruit Fly Researcher → X1 → X2 → X3** takes over to explain it. This lab walkthrough calculates the gap between three speeds (AI capability, real social change, and the laws that adapt to change) using an economic growth model.

- **Open it:** https://adminmrobo.github.io/pacing_problem_lab/index.en.html
- By Ahn Sangsun (CEO, M-Robo Inc.) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Field: economics, mathematics, optimization · Applied skill: ai-lab-explainer 1.19 (lab skill)

## Language

This series is available in the original Korean and six translated versions.

- To choose: pick from the 🌐 language selector at the top of the menu, or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on first visiting the Korean page, if your browser language is supported, it switches to that language version. Opening a translated address keeps that version.
- Append `?lang=en` (or similar) to the address to open directly in that language.
- Translated files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Structure — each chapter: news → comic → relay explanation → hands-on

| Episode | Fictional news | Concept | Experiment |
|---|---|---|---|
| Prologue | Garam Daily: AI doubles, the law's amendment is in its third year | The three speeds and the speedometer conversion table | — |
| Ch. 1 Will saving keep us speeding up? | Savings rate hits a record high | Solow model, steady state | Steady state and per-capita income over 50 years |
| Ch. 2 Is adopting faster always better? | Naerae adopts AI at 70% | Adoption speed, gap g ÷ λ | Frontier vs. in-use technology, unemployment share |
| Ch. 3 If you keep following, will you eventually catch up? | Deepfake penalty law stuck in review for two years | Policy lag, the leftover gap (1 − μ)v ÷ μ | Job loss, safety nets, and the gap |
| Ch. 4 When and how urgently should we move? | Dasom's automatic transition income rule | Hamiltonian, shadow price | Optimal policy speed vs. 20 km |
| Final chapter | Three countries, year three | Haru's 3D lab | Three countries over 30 years in 3D speed space |
| Showdown · summary · epilogue | — | Policy-first vs. society-first (conditional, verdict withheld) | 30-year welfare score |

## Three countries (fictional)

| Country | Technology | Society | Policy | How policy moves |
|---|---|---|---|---|
| Garam | 200 km (2% annual acceleration) | 50km | 20km | Watches society and follows |
| Nalae | 200km | 90 km (pulled by technology) | 20km | Same as Garam |
| Dasom | 200km | 50km | 120km | Installs automatic stabilizers in advance |

Baseline result (30 years): anxiety steady-state Garam 3 · Naerae 3 · Dasom 0; per-capita income index 764 · 795 · 764.

## Accuracy and principles

- All countries and numbers are toy models for explanation. The conversion rules and parameters are noted in each page's footer as "example values / explanatory model."
- The news, countries, and newspapers are all fictional, and the numbers in the articles are made up for illustration.
- The bibliographies for Comin & Hobijn (2010) and Majeski et al. (2011) were checked by search; Solow (1956), Ramsey (1928), and Dorfman (1969) were included as standard references and listed in the bundle's "needs checking" list.
- Verification: all formulas in the "try it with numbers" boxes and the quiz answers were recalculated, and the Hamiltonian experiment's optimal path was confirmed to have a smaller loss than any fixed speed.

## Files

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Rebuild: `python3 src/build/build.py .`
Check: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (console errors · horizontal overflow at 390/1280px)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

The copyright of the character names, settings, and illustrations belongs to Ahn Sangsun (individual) and may not be used without permission. Character illustrations: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# Laboratorio de problemas de ritmo — tecnología, sociedad y política, tres velocidades

> Con tecnología a 200 km, sociedad a 50 km y política a 20 km, ¿cómo cambia la diferencia entre las tres velocidades la trayectoria de un país a lo largo de 30 años?

故事从假想国家新闻开始：实习生**西娅·茉雅**与助手**Haru**的漫画对话。遇到难懂的概念时，依次由**Haru → 博士 → 算盘宝 → 果蝇研究员 → X1 → X2 → X3**接力讲解。以经济增长模型计算技术（AI 能力）、社会（现实社会变化）、政策（与变化相匹配的法律）三种速度的差距。

- **直接查看：** https://adminmrobo.github.io/pacing_problem_lab/index.zh.html
- 作者 · Ahn Sangsun（M-Robo 公司 CEO） · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 领域：经济学·数学·最优化 · 应用技能：ai-lab-explainer 1.19（研究室技能）

## 语言

本系列有韩语原版和 6 种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言为受支持语言，则切换到该语言版本。直接访问翻译版地址时则原样打开。
- 在网址末尾加上 `?lang=en` 等参数即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 结构——每一话依次为新闻 → 漫画 → 讲解接力 → 亲手试一试

| Capítulo | 假想新闻 | 概念 | 实验 |
|---|---|---|---|
| 序章 | 嘉览日报：AI 翻倍，法律修订已拖延三年 | 三种速度与速度表换算 | — |
| 第 1 话 储蓄多了会一直变快吗？ | 储蓄率创历史新高 | 索洛模型，稳态 | 稳态与 50 年人均收入 |
| 第 2 话 吸收得快一定好吗？ | 那莱国 AI 引入率 70% | 吸收速度，差距 g ÷ λ | 前沿技术 vs 在用技术，失业比例 |
| 第 3 话 一直跟随，最终能追上吗？ | 深伪处罚法已搁置两年 | 政策时滞，留下的空隙 (1 − μ)v ÷ μ | 失业·保障·空隙 |
| 第 4 话 何时、该加快多少？ | 多松国自动切换收入法 | 哈密顿量，影子价格 | 最优政策速度 vs 20km |
| 最终话 | 三国的第三年 | Haru 的 3D 实验室 | 三国在 3D 速度空间中的 30 年 |
| 对决 · 总结 · 尾声 | — | 政策先行 vs 社会先行（有条件，判定暂缓） | 30 年福利评分 |

## 三个国家（假想）

| País | 技术 | 社会 | 政策 | Cómo se mueve la política |
|---|---|---|---|---|
| Garam | 200km（每年加速 2%） | 50km | 20km | 看社会而跟随 |
| Naerae | 200km | 90km（被技术拖着走） | 20km | 与嘉览国相同 |
| Dasom | 200km | 50km | 120km | 预先铺设自动稳定装置 |

默认设置结果（30 年）：不安解数 嘉览 3 · 那莱 3 · 多松 0，人均收入指数 764 · 795 · 764。

## 准确性与原则

- 所有国家与数字都是用于说明的玩具模型。换算规则与参数写在各页页脚的「示例值·说明用模型」中。
- 新闻、国家、报纸均为虚构，文中数字也是为说明而编造的。
- Comin·Hobijn（2010）与 Muchanté 等（2011）的文献已通过检索核对；Solow（1956）、Ramsey（1928）、Dorfman（1969）作为标准文献收录，并列入小册子的「待核实清单」。
- 复算：公式框的「用数字试算一次」与测验答案均已重新计算，并确认哈密顿量实验中的最优路径比任何固定速度的损失都小。

## 文件

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

重新构建：`python3 src/build/build.py .`
检查：`NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html`（控制台错误·390/1280px 横向溢出）
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

角色名称·设定·插画的版权归安相善（个人）所有，未经许可不得使用。角色插画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# Pacing Problem Lab — technology, society, policy: three speeds

> Technology runs at 200km, society at 50km, policy at 20km — how does the difference in three speeds change a country's 30 years?

架空の国のニュースを読んでいたインターン**シア・モア**と助手**ハル**の漫画の会話から始まり、難しい概念が出るたびに**ハル → 博士 → アバボット → ショウジョウバエ研究員 → X1 → X2 → X3**の順に登場して解説する研究室の解説です。技術（AIの能力）・社会（実際の社会の変化）・政策（変化に合った法律）の3つの速度の差を、経済成長モデルで計算します。

- **すぐ見る:** https://adminmrobo.github.io/pacing_problem_lab/index.ja.html
- 文 · 安尚善（株式会社M-Robo 代表） · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 分野：経済・数学・最適化 · 適用スキル：ai-lab-explainer 1.19（研究室スキル）

## 言語

このシリーズは韓国語の原本と外国語版6つで見ることができます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語であればその言語版に移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 構成 — 話ごとに ニュース → 漫画 → 解説のリレー → 自分で試す

| Chapter | 架空のニュース | 概念 | 実験 |
|---|---|---|---|
| プロローグ | ガラム日報：AI は2倍、法改正は3年目 | 3つの速度と速度計の換算表 | — |
| 第1話 貯蓄を続ければ、ずっと速くなる？ | 貯蓄率、過去最高 | ソロー・モデル、定常状態 | 定常状態と50年の一人当たり所得 |
| 第2話 早く取り入れれば、いいことばかり？ | ネレ国、AI導入70% | 吸収速度、格差 g ÷ λ | 最先端 vs 使われている技術、失業の割合 |
| 第3話 ずっと追いかけ続ければ、いつか追いつく？ | ディープフェイク処罰法、2年目も審議中 | 政策のタイムラグ、残る隙間 (1 − μ)v ÷ μ | 失業・補償・隙間 |
| 第4話 いつ、どれだけ急ぐべきか？ | ダソム国の自動切り替え所得法 | ハミルトニアン、影の価格 | 最適な政策の速度 vs 20km |
| 最終話 | 3つの国の3年目 | ハルの3D実験室 | 3D速度空間での3つの国の30年 |
| 対決 · まとめ · エピローグ | — | 政策先行 vs 社会先行（条件付き、判定保留） | 30年後の厚生スコア |

## 3つの国（架空）

| Country | 技術 | 社会 | 政策 | How policy moves |
|---|---|---|---|---|
| Garam | 200km（年2%加速） | 50km | 20km | 社会を見て追いかける |
| Nerae | 200km | 90km（技術に引きずられる） | 20km | ガラム国と同じ |
| Dasom | 200km | 50km | 120km | 自動安定化装置を前もって敷いておく |

基本設定の結果（30年）：不安の解数 ガラム 3 · ネレ 3 · ダソム 0、一人当たり所得指数 764 · 795 · 764。

## 正確さと原則

- すべての国・数字は説明用のおもちゃのモデルです。換算ルールとパラメータは各ページのフッターの「例示値・説明用モデルであること」に記載しました。
- ニュース・国・新聞はすべて架空であり、記事の中の数字も説明用に作ったものです。
- コーミン・ホバイン（2010）とマーチャント他編（2011）の書誌は検索で照合しました。ソロー（1956）・ラムゼイ（1928）・ドーフマン（1969）は標準的な書誌として入れ、パッケージの「要確認リスト」に残しています。
- 検算：数式ボックスの「数字で一度やってみる」とクイズの正解をすべて再計算し、ハミルトニアン実験の最適経路がどの固定速度よりも損失が小さいことを確認しました。

## ファイル

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

再ビルド：`python3 src/build/build.py .`
検査：`NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html`（コンソールエラー・390/1280pxの横はみ出し）
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

キャラクターの名前・設定・絵の著作権は安尚善（個人）に帰属し、許可なく使用することはできません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tezlik muammosi laboratoriyasi — texnologiya, jamiyat, siyosat: uchta tezlik

> Agar texnologiya 200 km, jamiyat 50 km, siyosat 20 km tezlikda yursa — uchta tezlik farqi mamlakatning 30 yilini qanday o‘zgartiradi?

Hikoya uydirma mamlakat yangiliklarini o‘qiyotgan stajyorlar **Sia va Moa** va yordamchi **Haru** o‘rtasidagi komiks suhbat bilan boshlanadi. Qiyin tushunchalar chiqqanda **Haru → Doktor → AbaBot → Meva pashshasi tadqiqotchisi → X1 → X2 → X3** tartibida izohlanadi. Texnologiya (AI qobiliyati), jamiyat (haqiqiy ijtimoiy o‘zgarish) va siyosat (o‘zgarishga mos qonunlar) uchta tezligining farqi iqtisodiy o‘sish modeli bilan hisoblanadi.

- **Ko‘rish:** https://adminmrobo.github.io/pacing_problem_lab/index.uz.html
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Soha: iqtisod, matematika, optimallashtirish · Qo‘llangan ko‘nikma: ai-lab-explainer 1.19 (laboratoriya ko‘nikmasi)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjimada ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovchi yoki o‘ng pastdagi 🌐 banner orqali. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganda brauzer tili qo‘llab-quvvatlansa, o‘sha tildagi sahifaga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shilsa, o‘sha tilda darhol ochiladi.
- Tilli fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi — har bir bobda yangilik → komiks → izoh zanjiri → o‘zingiz sinab ko‘ring

| Bob | Uydirma yangilik | Tushuncha | Tajriba |
|---|---|---|---|
| Prolog | Garam kundalik: AI ikki baravar, qonun yangilanishi 3 yildan beri | Uchta tezlik va tezlik o‘lchagich jadvali | — |
| 1-bob. Jamg‘arma doim tezlatadimi? | Jamg‘arma darajasi tarixiy eng yuqori | Solow modeli, barqaror holat | Barqaror holat va 50 yillik aholi boshiga daromad |
| 2-bob. Tez qabul qilish faqat yaxshimi? | Naro davlatida AI joriy etish 70% | O‘zlashtirish tezligi, farq g ÷ λ | Eng ilg‘or texnologiya va ishlatiladigan texnologiya, ishsizlik ulushi |
| 3-bob. Doim orqada yursak, oxir yetib olamizmi? | Deepfake jazo qonuni 2 yildan beri ko‘rib chiqilmoqda | Siyosat kechikishi, qolgan bo‘shliq (1 − μ)v ÷ μ | Ishsizlik, sug‘urta, bo‘shliq |
| 4-bob. Qachon va qanchalik shoshilish kerak? | Damsom davlatining avtomatik o‘tish daromad qoidasi | Gamiltonian, soya narxi | Optimal siyosat tezligi va 20 km |
| So‘nggi bob | Uch davlatning 3 yili | Haruning 3D laboratoriyasi | 3D tezlik fazosida uch davlatning 30 yili |
| Bellashuv · xulosa · epilog | — | Siyosat avval va jamiyat avval (shartli, hukm kechiktirilgan) | 30 yillik farovonlik bali |

## Uch davlat (uydirma)

| Davlat | Texnologiya | Jamiyat | Siyosat | Siyosat qanday harakat qiladi |
|---|---|---|---|---|
| Garam davlati | 200 km (yiliga 2% tezlashish) | 50km | 20km | Jamiyatga qarab ergashadi |
| Naro davlati | 200km | 90 km (texnologiyaga tortiladi) | 20km | Garam davlati bilan bir xil |
| Damsom davlati | 200km | 50km | 120km | Avtomatik barqarorlashtiruvchi qurilmani oldindan o‘rnatgan |

Standart sozlamalar natijasi (30 yil): noaniqlik holati Garam 3 · Naro 3 · Damsom 0, aholi boshiga daromad indeksi 764 · 795 · 764.

## Aniqlik va tamoyillar

- Barcha davlatlar va raqamlar tushuntirish uchun o‘yinchoq modeldir. Konvertatsiya qoidalari va parametrlar har bir sahifa pastki qismidagi "misol qiymatlar va tushuntirish modeli" yozuvida keltirilgan.
- Yangiliklar, davlatlar va gazetalar barchasi uydirma, maqoladagi raqamlar ham tushuntirish uchun o‘ylab topilgan.
- Kumin–Xovayn (2010) va Marchant va boshq. (2011) adabiyot ro‘yxati qidiruv orqali tekshirildi; Solow (1956), Ramsey (1928), Dorfman (1969) standart adabiyot sifatida qo‘shildi va to‘plamdagi "tekshirish kerak ro‘yxati"da qoldirildi.
- Tekshiruv: formula qutisidagi "raqamlar bilan bir marta hisoblash" va viktorinadagi javoblar qayta hisoblandi; Gamiltonian tajribasida optimal yo‘l har qanday qat’iy tezlikdan kam yo‘qotishga ega ekanligi tekshirildi.

## Fayllar

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Qayta yig‘ish: `python3 src/build/build.py .`
Tekshirish: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (konsol xatolari · 390/1280px gorizontal ortiqcha)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Personajlar nomi, sozlamalari va rasmlarning mualliflik huquqi Ahn Sangsunga (shaxsan) tegishli, ruxsatsiz foydalanib bo‘lmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория проблемы темпа — технология, общество, политика: три скорости

> Технология идёт 200 км, общество 50 км, политика 20 км — как разница трёх скоростей меняет 30 лет страны?

Серия начинается с комикса, где стажёры **Сия и Моа** читают новости вымышленной страны с помощником **Хару**, а при сложных понятиях по очереди выходят **Хару → Доктор → АбаБот → исследователь-дрозофила → X1 → X2 → X3**. Это разбор лаборатории: три скорости — технологии (способности ИИ), общество (реальные перемены) и политика (законы под перемены) — рассчитаны на модели экономического роста.

- **Открыть:** https://adminmrobo.github.io/pacing_problem_lab/index.ru.html
- Автор: Ан Сансун (генеральный директор M-Robo) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Область: экономика · математика · оптимизация · применённый навык: ai-lab-explainer 1.19 (навык лаборатории)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на эту языковую версию. Если открыт адрес языковой версии, она открывается как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Структура — для каждой серии: новости → комикс → эстафета разбора → практика

| Глава | Вымышленные новости | понятие | Эксперимент |
|---|---|---|---|
| Пролог | «Гарам ильбо»: ИИ вырос вдвое, закон меняют уже третий год | Три скорости и таблица перевода в спидометр | — |
| Серия 1. Будет ли накопление ускорять рост? | Норма сбережений — рекорд | Модель Солоу, стационарное состояние | Стационарное состояние и доход на душу населения через 50 лет |
| Серия 2. Быстрое внедрение — всегда ли благо? | Страна Нэрэ: внедрение ИИ — 70% | Скорость усвоения, разрыв g ÷ λ | Передовые технологии vs используемые, доля безработных |
| Серия 3. Будет ли догоняющий всегда догонять? | Закон о дипфейках на второй год в ожидании | Лаг политики, оставшийся зазор (1 − μ)v ÷ μ | Безработица, страховка, зазор |
| Серия 4. Когда и насколько спешить? | Закон страны Дасом об автоматической переориентации дохода | Гамильтониан, теневая цена | Оптимальная скорость политики vs 20 км |
| Последняя серия | Три страны на третьем году | 3D-лаборатория Хару | 30 лет трёх стран в 3D-пространстве скоростей |
| Поединок · итоги · эпилог | — | Политика первой vs общество первым (условно, вердикт отложен) | Индекс благосостояния за 30 лет |

## Три страны (вымышленные)

| Страна | Технологии | Общество | Политика | Как движется политика |
|---|---|---|---|---|
| Гарам | 200 км (ускорение 2% в год) | 50km | 20km | Следует за обществом |
| Наре | 200km | 90 км (тянется за технологиями) | 20km | Как у Гарам |
| Дасом | 200km | 50km | 120km | Заранее ставит автоматический стабилизатор |

Базовый результат (30 лет): решения по тревоге Гарам 3 · Нэрэ 3 · Дасом 0, индекс дохода на душу 764 · 795 · 764.

## Точность и принципы

- Все страны и числа — игрушечная модель для объяснения. Правила перевода и параметры указаны в нижнем колонтитуле каждой страницы как «примерные значения, модель для объяснения».
- Новости, страны и газеты вымышлены, а цифры в статьях придуманы для объяснения.
- Библиография Комина–Хобайна (2010) и Марчанта и др. (2011) сверена поиском; Солоу (1956), Рэмсей (1928) и Доффман (1969) внесены как стандартные ссылки и оставлены в списке «требует проверки» в пакете.
- Проверка: пересчитаны «попробовать на числах» в блоках формул и ответы викторины; подтверждено, что оптимальный путь в эксперименте с гамильтонианом даёт меньшие потери, чем любая фиксированная скорость.

## Файлы

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Пересборка: `python3 src/build/build.py .`
Проверка: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (ошибки консоли, переполнение по горизонтали при 390/1280 px)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Имена, настройки и изображения персонажей принадлежат Ан Сансуну (частное лицо) и не могут использоваться без разрешения. Изображения персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu Bài toán nhịp độ — Công nghệ·Xã hội·Chính sách, ba loại tốc độ

> Nếu công nghệ chạy 200km, xã hội 50km, chính sách 20km — sự khác biệt giữa ba tốc độ sẽ thay đổi 30 năm của một nước thế nào?

Mở đầu bằng đoạn hội thoại truyện tranh giữa thực tập sinh **Sia·Moa** đọc tin tức của một nước giả định và trợ lý **Haru**; khi gặp khái niệm khó, lần lượt xuất hiện **Haru → Tiến sĩ → AbaBot → Nhà nghiên cứu Ruồi giấm → X1 → X2 → X3** để giải thích. Đây là bài giải thích của phòng thí nghiệm, tính toán sự khác biệt của ba tốc độ — công nghệ (năng lực AI), xã hội (thay đổi trong xã hội thực tế), chính sách (luật phù hợp với thay đổi) — bằng mô hình tăng trưởng kinh tế.

- **Xem ngay:** https://adminmrobo.github.io/pacing_problem_lab/index.vi.html
- Biên soạn · Ahn Sangsun (Giám đốc điều hành M-Robo) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Lĩnh vực: kinh tế · toán học · tối ưu hóa · Kỹ năng áp dụng: ai-lab-explainer 1.19 (kỹ năng phòng thí nghiệm)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc — mỗi tập gồm tin tức → truyện tranh → chuỗi giải thích → tự thử

| chương | Tin tức giả định | Khái niệm | Thí nghiệm |
|---|---|---|---|
| Mở đầu | Nhật báo Garam: AI nhân đôi, luật sửa đổi đã 3 năm vẫn chưa xong | Ba tốc độ và bảng quy đổi đồng hồ tốc độ | — |
| Tập 1: Tiết kiệm mãi thì có tăng tốc mãi không? | Tỷ lệ tiết kiệm cao kỷ lục | Mô hình Solow, trạng thái dừng | Trạng thái dừng và thu nhập bình quân đầu người sau 50 năm |
| Tập 2: Tiếp thu nhanh có phải lúc nào cũng tốt? | Nước Naerae đưa AI vào 70% | Tốc độ hấp thụ, khoảng cách g ÷ λ | Công nghệ tiên tiến nhất vs công nghệ đang dùng, tỷ lệ thất nghiệp |
| Tập 3: Cứ đuổi theo mãi thì cuối cùng có bắt kịp không? | Luật xử phạt deepfake treo 2 năm chưa thông qua | Độ trễ chính sách, khoảng trống còn lại (1 − μ)v ÷ μ | Thất nghiệp · trợ cấp · khoảng trống |
| Tập 4: Khi nào và phải gấp đến mức nào? | Luật thu nhập chuyển đổi tự động của nước Dasom | Hamiltonian, giá bóng | Tốc độ chính sách tối ưu vs 20 km |
| Tập cuối | Ba nước ở năm thứ 3 | Phòng thí nghiệm 3D của Haru | Ba nước trong 30 năm trên không gian tốc độ 3D |
| Đối đầu · tổng kết · hậu ký | — | Chính sách trước vs xã hội trước (có điều kiện, tạm hoãn phán quyết) | Điểm phúc lợi 30 năm |

## Ba nước (giả định)

| Nước | Công nghệ | Xã hội | Chính sách | Cách chính sách vận hành |
|---|---|---|---|---|
| Nước Garam | 200 km (tăng tốc 2% mỗi năm) | 50km | 20km | Nhìn xã hội rồi đi theo |
| Nước Naerae | 200km | 90 km (bị công nghệ kéo theo) | 20km | Giống nước Garam |
| Nước Dasom | 200km | 50km | 120km | Đặt sẵn thiết bị ổn định tự động từ trước |

Kết quả thiết lập mặc định (30 năm): số nghiệm bất an Garam 3 · Naerae 3 · Dasom 0, chỉ số thu nhập bình quân đầu người 764 · 795 · 764.

## Độ chính xác và nguyên tắc

- Mọi nước và con số đều là mô hình đồ chơi để giải thích. Quy tắc quy đổi và tham số được ghi ở chân trang của mỗi trang dưới dạng "giá trị ví dụ · mô hình giải thích".
- Tin tức, nước và báo chí đều là hư cấu; các con số trong bài viết cũng được bịa ra để giải thích.
- Thư mục tham khảo của Comin·Hobijn (2010) và Mazzucato và cộng sự (2011) đã được đối chiếu qua tìm kiếm; Solow (1956), Ramsey (1928), Dorfman (1969) được đưa vào như thư mục chuẩn và ghi trong "danh sách cần kiểm tra" của gói tài liệu.
- Kiểm tra lại: đã tính lại toàn bộ "thử với số" trong ô công thức và đáp án câu đố, đồng thời xác nhận đường đi tối ưu trong thí nghiệm Hamiltonian có tổn thất nhỏ hơn bất kỳ tốc độ cố định nào.

## Tệp

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Dựng lại: `python3 src/build/build.py .`
Kiểm tra: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (lỗi console · tràn ngang ở 390/1280px)
Cập nhật trang bìa: đặt hình đã nhận vào `src/build/covers/cover_01.webp`(1600×900) rồi build lại. Cảnh truyện tranh: đặt vào `assets/comic/<키>.webp`(1200×800) rồi chạy `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Bản quyền tên nhân vật, thiết lập và tranh thuộc về Ahn Sangsun (cá nhân), không được sử dụng khi chưa có sự cho phép. Ảnh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Лаборатория проблемы темпа — технология, общество, политика: три скорости

> Технология идёт 200 км, общество 50 км, политика 20 км — как разница трёх скоростей меняет 30 лет страны?

Серия начинается с комикса, где стажёры **Сия и Моа** читают новости вымышленной страны с помощником **Хару**, а при сложных понятиях по очереди выходят **Хару → Доктор → АбаБот → исследователь-дрозофила → X1 → X2 → X3**. Это разбор лаборатории: три скорости — технологии (способности ИИ), общество (реальные перемены) и политика (законы под перемены) — рассчитаны на модели экономического роста.

- **Открыть:** https://adminmrobo.github.io/pacing_problem_lab/index.ru.html
- Автор: Ан Сансун (генеральный директор M-Robo) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Область: экономика · математика · оптимизация · применённый навык: ai-lab-explainer 1.19 (навык лаборатории)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на эту языковую версию. Если открыт адрес языковой версии, она открывается как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Структура — для каждой серии: новости → комикс → эстафета разбора → практика

| Глава | Вымышленные новости | понятие | Эксперимент |
|---|---|---|---|
| Пролог | «Гарам ильбо»: ИИ вырос вдвое, закон меняют уже третий год | Три скорости и таблица перевода в спидометр | — |
| Серия 1. Будет ли накопление ускорять рост? | Норма сбережений — рекорд | Модель Солоу, стационарное состояние | Стационарное состояние и доход на душу населения через 50 лет |
| Серия 2. Быстрое внедрение — всегда ли благо? | Страна Нэрэ: внедрение ИИ — 70% | Скорость усвоения, разрыв g ÷ λ | Передовые технологии vs используемые, доля безработных |
| Серия 3. Будет ли догоняющий всегда догонять? | Закон о дипфейках на второй год в ожидании | Лаг политики, оставшийся зазор (1 − μ)v ÷ μ | Безработица, страховка, зазор |
| Серия 4. Когда и насколько спешить? | Закон страны Дасом об автоматической переориентации дохода | Гамильтониан, теневая цена | Оптимальная скорость политики vs 20 км |
| Последняя серия | Три страны на третьем году | 3D-лаборатория Хару | 30 лет трёх стран в 3D-пространстве скоростей |
| Поединок · итоги · эпилог | — | Политика первой vs общество первым (условно, вердикт отложен) | Индекс благосостояния за 30 лет |

## Три страны (вымышленные)

| Страна | Технологии | Общество | Политика | Как движется политика |
|---|---|---|---|---|
| Гарам | 200 км (ускорение 2% в год) | 50km | 20km | Следует за обществом |
| Наре | 200km | 90 км (тянется за технологиями) | 20km | Как у Гарам |
| Дасом | 200km | 50km | 120km | Заранее ставит автоматический стабилизатор |

Базовый результат (30 лет): решения по тревоге Гарам 3 · Нэрэ 3 · Дасом 0, индекс дохода на душу 764 · 795 · 764.

## Точность и принципы

- Все страны и числа — игрушечная модель для объяснения. Правила перевода и параметры указаны в нижнем колонтитуле каждой страницы как «примерные значения, модель для объяснения».
- Новости, страны и газеты вымышлены, а цифры в статьях придуманы для объяснения.
- Библиография Комина–Хобайна (2010) и Марчанта и др. (2011) сверена поиском; Солоу (1956), Рэмсей (1928) и Доффман (1969) внесены как стандартные ссылки и оставлены в списке «требует проверки» в пакете.
- Проверка: пересчитаны «попробовать на числах» в блоках формул и ответы викторины; подтверждено, что оптимальный путь в эксперименте с гамильтонианом даёт меньшие потери, чем любая фиксированная скорость.

## Файлы

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Пересборка: `python3 src/build/build.py .`
Проверка: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (ошибки консоли, переполнение по горизонтали при 390/1280 px)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Имена, настройки и изображения персонажей принадлежат Ан Сансуну (частное лицо) и не могут использоваться без разрешения. Изображения персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Pacing Problem Lab — Technology, Society, Policy: three speeds

> If technology runs at 200km, society at 50km, and policy at 20km, how does the gap between the three speeds reshape a country over 30 years?

The story opens with a comic conversation between interns **Sia and Moa** and assistant **Haru**, reading news about an imaginary country. Whenever a hard concept appears, the sequence **Haru → Doctor → AbaBot → Fruit Fly Researcher → X1 → X2 → X3** takes over to explain it. This lab walkthrough calculates the gap between three speeds (AI capability, real social change, and the laws that adapt to change) using an economic growth model.

- **Open it:** https://adminmrobo.github.io/pacing_problem_lab/index.en.html
- By Ahn Sangsun (CEO, M-Robo Inc.) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Field: economics, mathematics, optimization · Applied skill: ai-lab-explainer 1.19 (lab skill)

## Language

This series is available in the original Korean and six translated versions.

- To choose: pick from the 🌐 language selector at the top of the menu, or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on first visiting the Korean page, if your browser language is supported, it switches to that language version. Opening a translated address keeps that version.
- Append `?lang=en` (or similar) to the address to open directly in that language.
- Translated files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Structure — each chapter: news → comic → relay explanation → hands-on

| Episode | Fictional news | Concept | Experiment |
|---|---|---|---|
| Prologue | Garam Daily: AI doubles, the law's amendment is in its third year | The three speeds and the speedometer conversion table | — |
| Ch. 1 Will saving keep us speeding up? | Savings rate hits a record high | Solow model, steady state | Steady state and per-capita income over 50 years |
| Ch. 2 Is adopting faster always better? | Naerae adopts AI at 70% | Adoption speed, gap g ÷ λ | Frontier vs. in-use technology, unemployment share |
| Ch. 3 If you keep following, will you eventually catch up? | Deepfake penalty law stuck in review for two years | Policy lag, the leftover gap (1 − μ)v ÷ μ | Job loss, safety nets, and the gap |
| Ch. 4 When and how urgently should we move? | Dasom's automatic transition income rule | Hamiltonian, shadow price | Optimal policy speed vs. 20 km |
| Final chapter | Three countries, year three | Haru's 3D lab | Three countries over 30 years in 3D speed space |
| Showdown · summary · epilogue | — | Policy-first vs. society-first (conditional, verdict withheld) | 30-year welfare score |

## Three countries (fictional)

| Country | Technology | Society | Policy | How policy moves |
|---|---|---|---|---|
| Garam | 200 km (2% annual acceleration) | 50km | 20km | Watches society and follows |
| Nalae | 200km | 90 km (pulled by technology) | 20km | Same as Garam |
| Dasom | 200km | 50km | 120km | Installs automatic stabilizers in advance |

Baseline result (30 years): anxiety steady-state Garam 3 · Naerae 3 · Dasom 0; per-capita income index 764 · 795 · 764.

## Accuracy and principles

- All countries and numbers are toy models for explanation. The conversion rules and parameters are noted in each page's footer as "example values / explanatory model."
- The news, countries, and newspapers are all fictional, and the numbers in the articles are made up for illustration.
- The bibliographies for Comin & Hobijn (2010) and Majeski et al. (2011) were checked by search; Solow (1956), Ramsey (1928), and Dorfman (1969) were included as standard references and listed in the bundle's "needs checking" list.
- Verification: all formulas in the "try it with numbers" boxes and the quiz answers were recalculated, and the Hamiltonian experiment's optimal path was confirmed to have a smaller loss than any fixed speed.

## Files

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Rebuild: `python3 src/build/build.py .`
Check: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (console errors · horizontal overflow at 390/1280px)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

The copyright of the character names, settings, and illustrations belongs to Ahn Sangsun (individual) and may not be used without permission. Character illustrations: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# Laboratorio de problemas de ritmo — tecnología, sociedad y política, tres velocidades

> Con tecnología a 200 km, sociedad a 50 km y política a 20 km, ¿cómo cambia la diferencia entre las tres velocidades la trayectoria de un país a lo largo de 30 años?

故事从假想国家新闻开始：实习生**西娅·茉雅**与助手**Haru**的漫画对话。遇到难懂的概念时，依次由**Haru → 博士 → 算盘宝 → 果蝇研究员 → X1 → X2 → X3**接力讲解。以经济增长模型计算技术（AI 能力）、社会（现实社会变化）、政策（与变化相匹配的法律）三种速度的差距。

- **直接查看：** https://adminmrobo.github.io/pacing_problem_lab/index.zh.html
- 作者 · Ahn Sangsun（M-Robo 公司 CEO） · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 领域：经济学·数学·最优化 · 应用技能：ai-lab-explainer 1.19（研究室技能）

## 语言

本系列有韩语原版和 6 种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言为受支持语言，则切换到该语言版本。直接访问翻译版地址时则原样打开。
- 在网址末尾加上 `?lang=en` 等参数即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 结构——每一话依次为新闻 → 漫画 → 讲解接力 → 亲手试一试

| Capítulo | 假想新闻 | 概念 | 实验 |
|---|---|---|---|
| 序章 | 嘉览日报：AI 翻倍，法律修订已拖延三年 | 三种速度与速度表换算 | — |
| 第 1 话 储蓄多了会一直变快吗？ | 储蓄率创历史新高 | 索洛模型，稳态 | 稳态与 50 年人均收入 |
| 第 2 话 吸收得快一定好吗？ | 那莱国 AI 引入率 70% | 吸收速度，差距 g ÷ λ | 前沿技术 vs 在用技术，失业比例 |
| 第 3 话 一直跟随，最终能追上吗？ | 深伪处罚法已搁置两年 | 政策时滞，留下的空隙 (1 − μ)v ÷ μ | 失业·保障·空隙 |
| 第 4 话 何时、该加快多少？ | 多松国自动切换收入法 | 哈密顿量，影子价格 | 最优政策速度 vs 20km |
| 最终话 | 三国的第三年 | Haru 的 3D 实验室 | 三国在 3D 速度空间中的 30 年 |
| 对决 · 总结 · 尾声 | — | 政策先行 vs 社会先行（有条件，判定暂缓） | 30 年福利评分 |

## 三个国家（假想）

| País | 技术 | 社会 | 政策 | Cómo se mueve la política |
|---|---|---|---|---|
| Garam | 200km（每年加速 2%） | 50km | 20km | 看社会而跟随 |
| Naerae | 200km | 90km（被技术拖着走） | 20km | 与嘉览国相同 |
| Dasom | 200km | 50km | 120km | 预先铺设自动稳定装置 |

默认设置结果（30 年）：不安解数 嘉览 3 · 那莱 3 · 多松 0，人均收入指数 764 · 795 · 764。

## 准确性与原则

- 所有国家与数字都是用于说明的玩具模型。换算规则与参数写在各页页脚的「示例值·说明用模型」中。
- 新闻、国家、报纸均为虚构，文中数字也是为说明而编造的。
- Comin·Hobijn（2010）与 Muchanté 等（2011）的文献已通过检索核对；Solow（1956）、Ramsey（1928）、Dorfman（1969）作为标准文献收录，并列入小册子的「待核实清单」。
- 复算：公式框的「用数字试算一次」与测验答案均已重新计算，并确认哈密顿量实验中的最优路径比任何固定速度的损失都小。

## 文件

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

重新构建：`python3 src/build/build.py .`
检查：`NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html`（控制台错误·390/1280px 横向溢出）
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

角色名称·设定·插画的版权归安相善（个人）所有，未经许可不得使用。角色插画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# Pacing Problem Lab — technology, society, policy: three speeds

> Technology runs at 200km, society at 50km, policy at 20km — how does the difference in three speeds change a country's 30 years?

架空の国のニュースを読んでいたインターン**シア・モア**と助手**ハル**の漫画の会話から始まり、難しい概念が出るたびに**ハル → 博士 → アバボット → ショウジョウバエ研究員 → X1 → X2 → X3**の順に登場して解説する研究室の解説です。技術（AIの能力）・社会（実際の社会の変化）・政策（変化に合った法律）の3つの速度の差を、経済成長モデルで計算します。

- **すぐ見る:** https://adminmrobo.github.io/pacing_problem_lab/index.ja.html
- 文 · 安尚善（株式会社M-Robo 代表） · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 分野：経済・数学・最適化 · 適用スキル：ai-lab-explainer 1.19（研究室スキル）

## 言語

このシリーズは韓国語の原本と外国語版6つで見ることができます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語であればその言語版に移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 構成 — 話ごとに ニュース → 漫画 → 解説のリレー → 自分で試す

| Chapter | 架空のニュース | 概念 | 実験 |
|---|---|---|---|
| プロローグ | ガラム日報：AI は2倍、法改正は3年目 | 3つの速度と速度計の換算表 | — |
| 第1話 貯蓄を続ければ、ずっと速くなる？ | 貯蓄率、過去最高 | ソロー・モデル、定常状態 | 定常状態と50年の一人当たり所得 |
| 第2話 早く取り入れれば、いいことばかり？ | ネレ国、AI導入70% | 吸収速度、格差 g ÷ λ | 最先端 vs 使われている技術、失業の割合 |
| 第3話 ずっと追いかけ続ければ、いつか追いつく？ | ディープフェイク処罰法、2年目も審議中 | 政策のタイムラグ、残る隙間 (1 − μ)v ÷ μ | 失業・補償・隙間 |
| 第4話 いつ、どれだけ急ぐべきか？ | ダソム国の自動切り替え所得法 | ハミルトニアン、影の価格 | 最適な政策の速度 vs 20km |
| 最終話 | 3つの国の3年目 | ハルの3D実験室 | 3D速度空間での3つの国の30年 |
| 対決 · まとめ · エピローグ | — | 政策先行 vs 社会先行（条件付き、判定保留） | 30年後の厚生スコア |

## 3つの国（架空）

| Country | 技術 | 社会 | 政策 | How policy moves |
|---|---|---|---|---|
| Garam | 200km（年2%加速） | 50km | 20km | 社会を見て追いかける |
| Nerae | 200km | 90km（技術に引きずられる） | 20km | ガラム国と同じ |
| Dasom | 200km | 50km | 120km | 自動安定化装置を前もって敷いておく |

基本設定の結果（30年）：不安の解数 ガラム 3 · ネレ 3 · ダソム 0、一人当たり所得指数 764 · 795 · 764。

## 正確さと原則

- すべての国・数字は説明用のおもちゃのモデルです。換算ルールとパラメータは各ページのフッターの「例示値・説明用モデルであること」に記載しました。
- ニュース・国・新聞はすべて架空であり、記事の中の数字も説明用に作ったものです。
- コーミン・ホバイン（2010）とマーチャント他編（2011）の書誌は検索で照合しました。ソロー（1956）・ラムゼイ（1928）・ドーフマン（1969）は標準的な書誌として入れ、パッケージの「要確認リスト」に残しています。
- 検算：数式ボックスの「数字で一度やってみる」とクイズの正解をすべて再計算し、ハミルトニアン実験の最適経路がどの固定速度よりも損失が小さいことを確認しました。

## ファイル

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

再ビルド：`python3 src/build/build.py .`
検査：`NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html`（コンソールエラー・390/1280pxの横はみ出し）
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

キャラクターの名前・設定・絵の著作権は安尚善（個人）に帰属し、許可なく使用することはできません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tezlik muammosi laboratoriyasi — texnologiya, jamiyat, siyosat: uchta tezlik

> Agar texnologiya 200 km, jamiyat 50 km, siyosat 20 km tezlikda yursa — uchta tezlik farqi mamlakatning 30 yilini qanday o‘zgartiradi?

Hikoya uydirma mamlakat yangiliklarini o‘qiyotgan stajyorlar **Sia va Moa** va yordamchi **Haru** o‘rtasidagi komiks suhbat bilan boshlanadi. Qiyin tushunchalar chiqqanda **Haru → Doktor → AbaBot → Meva pashshasi tadqiqotchisi → X1 → X2 → X3** tartibida izohlanadi. Texnologiya (AI qobiliyati), jamiyat (haqiqiy ijtimoiy o‘zgarish) va siyosat (o‘zgarishga mos qonunlar) uchta tezligining farqi iqtisodiy o‘sish modeli bilan hisoblanadi.

- **Ko‘rish:** https://adminmrobo.github.io/pacing_problem_lab/index.uz.html
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Soha: iqtisod, matematika, optimallashtirish · Qo‘llangan ko‘nikma: ai-lab-explainer 1.19 (laboratoriya ko‘nikmasi)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjimada ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovchi yoki o‘ng pastdagi 🌐 banner orqali. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganda brauzer tili qo‘llab-quvvatlansa, o‘sha tildagi sahifaga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shilsa, o‘sha tilda darhol ochiladi.
- Tilli fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi — har bir bobda yangilik → komiks → izoh zanjiri → o‘zingiz sinab ko‘ring

| Bob | Uydirma yangilik | Tushuncha | Tajriba |
|---|---|---|---|
| Prolog | Garam kundalik: AI ikki baravar, qonun yangilanishi 3 yildan beri | Uchta tezlik va tezlik o‘lchagich jadvali | — |
| 1-bob. Jamg‘arma doim tezlatadimi? | Jamg‘arma darajasi tarixiy eng yuqori | Solow modeli, barqaror holat | Barqaror holat va 50 yillik aholi boshiga daromad |
| 2-bob. Tez qabul qilish faqat yaxshimi? | Naro davlatida AI joriy etish 70% | O‘zlashtirish tezligi, farq g ÷ λ | Eng ilg‘or texnologiya va ishlatiladigan texnologiya, ishsizlik ulushi |
| 3-bob. Doim orqada yursak, oxir yetib olamizmi? | Deepfake jazo qonuni 2 yildan beri ko‘rib chiqilmoqda | Siyosat kechikishi, qolgan bo‘shliq (1 − μ)v ÷ μ | Ishsizlik, sug‘urta, bo‘shliq |
| 4-bob. Qachon va qanchalik shoshilish kerak? | Damsom davlatining avtomatik o‘tish daromad qoidasi | Gamiltonian, soya narxi | Optimal siyosat tezligi va 20 km |
| So‘nggi bob | Uch davlatning 3 yili | Haruning 3D laboratoriyasi | 3D tezlik fazosida uch davlatning 30 yili |
| Bellashuv · xulosa · epilog | — | Siyosat avval va jamiyat avval (shartli, hukm kechiktirilgan) | 30 yillik farovonlik bali |

## Uch davlat (uydirma)

| Davlat | Texnologiya | Jamiyat | Siyosat | Siyosat qanday harakat qiladi |
|---|---|---|---|---|
| Garam davlati | 200 km (yiliga 2% tezlashish) | 50km | 20km | Jamiyatga qarab ergashadi |
| Naro davlati | 200km | 90 km (texnologiyaga tortiladi) | 20km | Garam davlati bilan bir xil |
| Damsom davlati | 200km | 50km | 120km | Avtomatik barqarorlashtiruvchi qurilmani oldindan o‘rnatgan |

Standart sozlamalar natijasi (30 yil): noaniqlik holati Garam 3 · Naro 3 · Damsom 0, aholi boshiga daromad indeksi 764 · 795 · 764.

## Aniqlik va tamoyillar

- Barcha davlatlar va raqamlar tushuntirish uchun o‘yinchoq modeldir. Konvertatsiya qoidalari va parametrlar har bir sahifa pastki qismidagi "misol qiymatlar va tushuntirish modeli" yozuvida keltirilgan.
- Yangiliklar, davlatlar va gazetalar barchasi uydirma, maqoladagi raqamlar ham tushuntirish uchun o‘ylab topilgan.
- Kumin–Xovayn (2010) va Marchant va boshq. (2011) adabiyot ro‘yxati qidiruv orqali tekshirildi; Solow (1956), Ramsey (1928), Dorfman (1969) standart adabiyot sifatida qo‘shildi va to‘plamdagi "tekshirish kerak ro‘yxati"da qoldirildi.
- Tekshiruv: formula qutisidagi "raqamlar bilan bir marta hisoblash" va viktorinadagi javoblar qayta hisoblandi; Gamiltonian tajribasida optimal yo‘l har qanday qat’iy tezlikdan kam yo‘qotishga ega ekanligi tekshirildi.

## Fayllar

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Qayta yig‘ish: `python3 src/build/build.py .`
Tekshirish: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (konsol xatolari · 390/1280px gorizontal ortiqcha)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Personajlar nomi, sozlamalari va rasmlarning mualliflik huquqi Ahn Sangsunga (shaxsan) tegishli, ruxsatsiz foydalanib bo‘lmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория проблемы темпа — технология, общество, политика: три скорости

> Технология идёт 200 км, общество 50 км, политика 20 км — как разница трёх скоростей меняет 30 лет страны?

Серия начинается с комикса, где стажёры **Сия и Моа** читают новости вымышленной страны с помощником **Хару**, а при сложных понятиях по очереди выходят **Хару → Доктор → АбаБот → исследователь-дрозофила → X1 → X2 → X3**. Это разбор лаборатории: три скорости — технологии (способности ИИ), общество (реальные перемены) и политика (законы под перемены) — рассчитаны на модели экономического роста.

- **Открыть:** https://adminmrobo.github.io/pacing_problem_lab/index.ru.html
- Автор: Ан Сансун (генеральный директор M-Robo) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Область: экономика · математика · оптимизация · применённый навык: ai-lab-explainer 1.19 (навык лаборатории)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на эту языковую версию. Если открыт адрес языковой версии, она открывается как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Структура — для каждой серии: новости → комикс → эстафета разбора → практика

| Глава | Вымышленные новости | понятие | Эксперимент |
|---|---|---|---|
| Пролог | «Гарам ильбо»: ИИ вырос вдвое, закон меняют уже третий год | Три скорости и таблица перевода в спидометр | — |
| Серия 1. Будет ли накопление ускорять рост? | Норма сбережений — рекорд | Модель Солоу, стационарное состояние | Стационарное состояние и доход на душу населения через 50 лет |
| Серия 2. Быстрое внедрение — всегда ли благо? | Страна Нэрэ: внедрение ИИ — 70% | Скорость усвоения, разрыв g ÷ λ | Передовые технологии vs используемые, доля безработных |
| Серия 3. Будет ли догоняющий всегда догонять? | Закон о дипфейках на второй год в ожидании | Лаг политики, оставшийся зазор (1 − μ)v ÷ μ | Безработица, страховка, зазор |
| Серия 4. Когда и насколько спешить? | Закон страны Дасом об автоматической переориентации дохода | Гамильтониан, теневая цена | Оптимальная скорость политики vs 20 км |
| Последняя серия | Три страны на третьем году | 3D-лаборатория Хару | 30 лет трёх стран в 3D-пространстве скоростей |
| Поединок · итоги · эпилог | — | Политика первой vs общество первым (условно, вердикт отложен) | Индекс благосостояния за 30 лет |

## Три страны (вымышленные)

| Страна | Технологии | Общество | Политика | Как движется политика |
|---|---|---|---|---|
| Гарам | 200 км (ускорение 2% в год) | 50km | 20km | Следует за обществом |
| Наре | 200km | 90 км (тянется за технологиями) | 20km | Как у Гарам |
| Дасом | 200km | 50km | 120km | Заранее ставит автоматический стабилизатор |

Базовый результат (30 лет): решения по тревоге Гарам 3 · Нэрэ 3 · Дасом 0, индекс дохода на душу 764 · 795 · 764.

## Точность и принципы

- Все страны и числа — игрушечная модель для объяснения. Правила перевода и параметры указаны в нижнем колонтитуле каждой страницы как «примерные значения, модель для объяснения».
- Новости, страны и газеты вымышлены, а цифры в статьях придуманы для объяснения.
- Библиография Комина–Хобайна (2010) и Марчанта и др. (2011) сверена поиском; Солоу (1956), Рэмсей (1928) и Доффман (1969) внесены как стандартные ссылки и оставлены в списке «требует проверки» в пакете.
- Проверка: пересчитаны «попробовать на числах» в блоках формул и ответы викторины; подтверждено, что оптимальный путь в эксперименте с гамильтонианом даёт меньшие потери, чем любая фиксированная скорость.

## Файлы

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Пересборка: `python3 src/build/build.py .`
Проверка: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (ошибки консоли, переполнение по горизонтали при 390/1280 px)
표지 반영: 받은 그림을 `src/build/covers/cover_01.webp`(1600×900)로 넣고 다시 빌드. 만화 컷: `assets/comic/<키>.webp`(1200×800)로 넣고 `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Имена, настройки и изображения персонажей принадлежат Ан Сансуну (частное лицо) и не могут использоваться без разрешения. Изображения персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu Bài toán nhịp độ — Công nghệ·Xã hội·Chính sách, ba loại tốc độ

> Nếu công nghệ chạy 200km, xã hội 50km, chính sách 20km — sự khác biệt giữa ba tốc độ sẽ thay đổi 30 năm của một nước thế nào?

Mở đầu bằng đoạn hội thoại truyện tranh giữa thực tập sinh **Sia·Moa** đọc tin tức của một nước giả định và trợ lý **Haru**; khi gặp khái niệm khó, lần lượt xuất hiện **Haru → Tiến sĩ → AbaBot → Nhà nghiên cứu Ruồi giấm → X1 → X2 → X3** để giải thích. Đây là bài giải thích của phòng thí nghiệm, tính toán sự khác biệt của ba tốc độ — công nghệ (năng lực AI), xã hội (thay đổi trong xã hội thực tế), chính sách (luật phù hợp với thay đổi) — bằng mô hình tăng trưởng kinh tế.

- **Xem ngay:** https://adminmrobo.github.io/pacing_problem_lab/index.vi.html
- Biên soạn · Ahn Sangsun (Giám đốc điều hành M-Robo) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Lĩnh vực: kinh tế · toán học · tối ưu hóa · Kỹ năng áp dụng: ai-lab-explainer 1.19 (kỹ năng phòng thí nghiệm)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc — mỗi tập gồm tin tức → truyện tranh → chuỗi giải thích → tự thử

| chương | Tin tức giả định | Khái niệm | Thí nghiệm |
|---|---|---|---|
| Mở đầu | Nhật báo Garam: AI nhân đôi, luật sửa đổi đã 3 năm vẫn chưa xong | Ba tốc độ và bảng quy đổi đồng hồ tốc độ | — |
| Tập 1: Tiết kiệm mãi thì có tăng tốc mãi không? | Tỷ lệ tiết kiệm cao kỷ lục | Mô hình Solow, trạng thái dừng | Trạng thái dừng và thu nhập bình quân đầu người sau 50 năm |
| Tập 2: Tiếp thu nhanh có phải lúc nào cũng tốt? | Nước Naerae đưa AI vào 70% | Tốc độ hấp thụ, khoảng cách g ÷ λ | Công nghệ tiên tiến nhất vs công nghệ đang dùng, tỷ lệ thất nghiệp |
| Tập 3: Cứ đuổi theo mãi thì cuối cùng có bắt kịp không? | Luật xử phạt deepfake treo 2 năm chưa thông qua | Độ trễ chính sách, khoảng trống còn lại (1 − μ)v ÷ μ | Thất nghiệp · trợ cấp · khoảng trống |
| Tập 4: Khi nào và phải gấp đến mức nào? | Luật thu nhập chuyển đổi tự động của nước Dasom | Hamiltonian, giá bóng | Tốc độ chính sách tối ưu vs 20 km |
| Tập cuối | Ba nước ở năm thứ 3 | Phòng thí nghiệm 3D của Haru | Ba nước trong 30 năm trên không gian tốc độ 3D |
| Đối đầu · tổng kết · hậu ký | — | Chính sách trước vs xã hội trước (có điều kiện, tạm hoãn phán quyết) | Điểm phúc lợi 30 năm |

## Ba nước (giả định)

| Nước | Công nghệ | Xã hội | Chính sách | Cách chính sách vận hành |
|---|---|---|---|---|
| Nước Garam | 200 km (tăng tốc 2% mỗi năm) | 50km | 20km | Nhìn xã hội rồi đi theo |
| Nước Naerae | 200km | 90 km (bị công nghệ kéo theo) | 20km | Giống nước Garam |
| Nước Dasom | 200km | 50km | 120km | Đặt sẵn thiết bị ổn định tự động từ trước |

Kết quả thiết lập mặc định (30 năm): số nghiệm bất an Garam 3 · Naerae 3 · Dasom 0, chỉ số thu nhập bình quân đầu người 764 · 795 · 764.

## Độ chính xác và nguyên tắc

- Mọi nước và con số đều là mô hình đồ chơi để giải thích. Quy tắc quy đổi và tham số được ghi ở chân trang của mỗi trang dưới dạng "giá trị ví dụ · mô hình giải thích".
- Tin tức, nước và báo chí đều là hư cấu; các con số trong bài viết cũng được bịa ra để giải thích.
- Thư mục tham khảo của Comin·Hobijn (2010) và Mazzucato và cộng sự (2011) đã được đối chiếu qua tìm kiếm; Solow (1956), Ramsey (1928), Dorfman (1969) được đưa vào như thư mục chuẩn và ghi trong "danh sách cần kiểm tra" của gói tài liệu.
- Kiểm tra lại: đã tính lại toàn bộ "thử với số" trong ô công thức và đáp án câu đố, đồng thời xác nhận đường đi tối ưu trong thí nghiệm Hamiltonian có tổn thất nhỏ hơn bất kỳ tốc độ cố định nào.

## Tệp

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Dựng lại: `python3 src/build/build.py .`
Kiểm tra: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (lỗi console · tràn ngang ở 390/1280px)
Cập nhật trang bìa: đặt hình đã nhận vào `src/build/covers/cover_01.webp`(1600×900) rồi build lại. Cảnh truyện tranh: đặt vào `assets/comic/<키>.webp`(1200×800) rồi chạy `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Bản quyền tên nhân vật, thiết lập và tranh thuộc về Ahn Sangsun (cá nhân), không được sử dụng khi chưa có sự cho phép. Ảnh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Phòng nghiên cứu Bài toán nhịp độ — Công nghệ·Xã hội·Chính sách, ba loại tốc độ

> Nếu công nghệ chạy 200km, xã hội 50km, chính sách 20km — sự khác biệt giữa ba tốc độ sẽ thay đổi 30 năm của một nước thế nào?

Mở đầu bằng đoạn hội thoại truyện tranh giữa thực tập sinh **Sia·Moa** đọc tin tức của một nước giả định và trợ lý **Haru**; khi gặp khái niệm khó, lần lượt xuất hiện **Haru → Tiến sĩ → AbaBot → Nhà nghiên cứu Ruồi giấm → X1 → X2 → X3** để giải thích. Đây là bài giải thích của phòng thí nghiệm, tính toán sự khác biệt của ba tốc độ — công nghệ (năng lực AI), xã hội (thay đổi trong xã hội thực tế), chính sách (luật phù hợp với thay đổi) — bằng mô hình tăng trưởng kinh tế.

- **Xem ngay:** https://adminmrobo.github.io/pacing_problem_lab/index.vi.html
- Biên soạn · Ahn Sangsun (Giám đốc điều hành M-Robo) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Lĩnh vực: kinh tế · toán học · tối ưu hóa · Kỹ năng áp dụng: ai-lab-explainer 1.19 (kỹ năng phòng thí nghiệm)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc — mỗi tập gồm tin tức → truyện tranh → chuỗi giải thích → tự thử

| chương | Tin tức giả định | Khái niệm | Thí nghiệm |
|---|---|---|---|
| Mở đầu | Nhật báo Garam: AI nhân đôi, luật sửa đổi đã 3 năm vẫn chưa xong | Ba tốc độ và bảng quy đổi đồng hồ tốc độ | — |
| Tập 1: Tiết kiệm mãi thì có tăng tốc mãi không? | Tỷ lệ tiết kiệm cao kỷ lục | Mô hình Solow, trạng thái dừng | Trạng thái dừng và thu nhập bình quân đầu người sau 50 năm |
| Tập 2: Tiếp thu nhanh có phải lúc nào cũng tốt? | Nước Naerae đưa AI vào 70% | Tốc độ hấp thụ, khoảng cách g ÷ λ | Công nghệ tiên tiến nhất vs công nghệ đang dùng, tỷ lệ thất nghiệp |
| Tập 3: Cứ đuổi theo mãi thì cuối cùng có bắt kịp không? | Luật xử phạt deepfake treo 2 năm chưa thông qua | Độ trễ chính sách, khoảng trống còn lại (1 − μ)v ÷ μ | Thất nghiệp · trợ cấp · khoảng trống |
| Tập 4: Khi nào và phải gấp đến mức nào? | Luật thu nhập chuyển đổi tự động của nước Dasom | Hamiltonian, giá bóng | Tốc độ chính sách tối ưu vs 20 km |
| Tập cuối | Ba nước ở năm thứ 3 | Phòng thí nghiệm 3D của Haru | Ba nước trong 30 năm trên không gian tốc độ 3D |
| Đối đầu · tổng kết · hậu ký | — | Chính sách trước vs xã hội trước (có điều kiện, tạm hoãn phán quyết) | Điểm phúc lợi 30 năm |

## Ba nước (giả định)

| Nước | Công nghệ | Xã hội | Chính sách | Cách chính sách vận hành |
|---|---|---|---|---|
| Nước Garam | 200 km (tăng tốc 2% mỗi năm) | 50km | 20km | Nhìn xã hội rồi đi theo |
| Nước Naerae | 200km | 90 km (bị công nghệ kéo theo) | 20km | Giống nước Garam |
| Nước Dasom | 200km | 50km | 120km | Đặt sẵn thiết bị ổn định tự động từ trước |

Kết quả thiết lập mặc định (30 năm): số nghiệm bất an Garam 3 · Naerae 3 · Dasom 0, chỉ số thu nhập bình quân đầu người 764 · 795 · 764.

## Độ chính xác và nguyên tắc

- Mọi nước và con số đều là mô hình đồ chơi để giải thích. Quy tắc quy đổi và tham số được ghi ở chân trang của mỗi trang dưới dạng "giá trị ví dụ · mô hình giải thích".
- Tin tức, nước và báo chí đều là hư cấu; các con số trong bài viết cũng được bịa ra để giải thích.
- Thư mục tham khảo của Comin·Hobijn (2010) và Mazzucato và cộng sự (2011) đã được đối chiếu qua tìm kiếm; Solow (1956), Ramsey (1928), Dorfman (1969) được đưa vào như thư mục chuẩn và ghi trong "danh sách cần kiểm tra" của gói tài liệu.
- Kiểm tra lại: đã tính lại toàn bộ "thử với số" trong ô công thức và đáp án câu đố, đồng thời xác nhận đường đi tối ưu trong thí nghiệm Hamiltonian có tổn thất nhỏ hơn bất kỳ tốc độ cố định nào.

## Tệp

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Dựng lại: `python3 src/build/build.py .`
Kiểm tra: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (lỗi console · tràn ngang ở 390/1280px)
Cập nhật trang bìa: đặt hình đã nhận vào `src/build/covers/cover_01.webp`(1600×900) rồi build lại. Cảnh truyện tranh: đặt vào `assets/comic/<키>.webp`(1200×800) rồi chạy `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Bản quyền tên nhân vật, thiết lập và tranh thuộc về Ahn Sangsun (cá nhân), không được sử dụng khi chưa có sự cho phép. Ảnh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Pacing Problem Lab — Technology, Society, Policy: three speeds

> If technology runs at 200km, society at 50km, and policy at 20km, how does the gap between the three speeds reshape a country over 30 years?

The story opens with a comic conversation between interns **Sia and Moa** and assistant **Haru**, reading news about an imaginary country. Whenever a hard concept appears, the sequence **Haru → Doctor → AbaBot → Fruit Fly Researcher → X1 → X2 → X3** takes over to explain it. This lab walkthrough calculates the gap between three speeds (AI capability, real social change, and the laws that adapt to change) using an economic growth model.

- **Open it:** https://adminmrobo.github.io/pacing_problem_lab/index.en.html
- By Ahn Sangsun (CEO, M-Robo Inc.) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Field: economics, mathematics, optimization · Applied skill: ai-lab-explainer 1.19 (lab skill)

## Language

This series is available in the original Korean and six translated versions.

- To choose: pick from the 🌐 language selector at the top of the menu, or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: on first visiting the Korean page, if your browser language is supported, it switches to that language version. Opening a translated address keeps that version.
- Append `?lang=en` (or similar) to the address to open directly in that language.
- Translated files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Structure — each chapter: news → comic → relay explanation → hands-on

| Episode | Fictional news | Concept | Experiment |
|---|---|---|---|
| Prologue | Garam Daily: AI doubles, the law's amendment is in its third year | The three speeds and the speedometer conversion table | — |
| Ch. 1 Will saving keep us speeding up? | Savings rate hits a record high | Solow model, steady state | Steady state and per-capita income over 50 years |
| Ch. 2 Is adopting faster always better? | Naerae adopts AI at 70% | Adoption speed, gap g ÷ λ | Frontier vs. in-use technology, unemployment share |
| Ch. 3 If you keep following, will you eventually catch up? | Deepfake penalty law stuck in review for two years | Policy lag, the leftover gap (1 − μ)v ÷ μ | Job loss, safety nets, and the gap |
| Ch. 4 When and how urgently should we move? | Dasom's automatic transition income rule | Hamiltonian, shadow price | Optimal policy speed vs. 20 km |
| Final chapter | Three countries, year three | Haru's 3D lab | Three countries over 30 years in 3D speed space |
| Showdown · summary · epilogue | — | Policy-first vs. society-first (conditional, verdict withheld) | 30-year welfare score |

## Three countries (fictional)

| Country | Technology | Society | Policy | How policy moves |
|---|---|---|---|---|
| Garam | 200 km (2% annual acceleration) | 50km | 20km | Watches society and follows |
| Nalae | 200km | 90 km (pulled by technology) | 20km | Same as Garam |
| Dasom | 200km | 50km | 120km | Installs automatic stabilizers in advance |

Baseline result (30 years): anxiety steady-state Garam 3 · Naerae 3 · Dasom 0; per-capita income index 764 · 795 · 764.

## Accuracy and principles

- All countries and numbers are toy models for explanation. The conversion rules and parameters are noted in each page's footer as "example values / explanatory model."
- The news, countries, and newspapers are all fictional, and the numbers in the articles are made up for illustration.
- The bibliographies for Comin & Hobijn (2010) and Majeski et al. (2011) were checked by search; Solow (1956), Ramsey (1928), and Dorfman (1969) were included as standard references and listed in the bundle's "needs checking" list.
- Verification: all formulas in the "try it with numbers" boxes and the quiz answers were recalculated, and the Hamiltonian experiment's optimal path was confirmed to have a smaller loss than any fixed speed.

## Files

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Rebuild: `python3 src/build/build.py .`
Check: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (console errors · horizontal overflow at 390/1280px)
Cập nhật trang bìa: đặt hình đã nhận vào `src/build/covers/cover_01.webp`(1600×900) rồi build lại. Cảnh truyện tranh: đặt vào `assets/comic/<키>.webp`(1200×800) rồi chạy `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

The copyright of the character names, settings, and illustrations belongs to Ahn Sangsun (individual) and may not be used without permission. Character illustrations: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# Laboratorio de problemas de ritmo — tecnología, sociedad y política, tres velocidades

> Con tecnología a 200 km, sociedad a 50 km y política a 20 km, ¿cómo cambia la diferencia entre las tres velocidades la trayectoria de un país a lo largo de 30 años?

故事从假想国家新闻开始：实习生**西娅·茉雅**与助手**Haru**的漫画对话。遇到难懂的概念时，依次由**Haru → 博士 → 算盘宝 → 果蝇研究员 → X1 → X2 → X3**接力讲解。以经济增长模型计算技术（AI 能力）、社会（现实社会变化）、政策（与变化相匹配的法律）三种速度的差距。

- **直接查看：** https://adminmrobo.github.io/pacing_problem_lab/index.zh.html
- 作者 · Ahn Sangsun（M-Robo 公司 CEO） · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 领域：经济学·数学·最优化 · 应用技能：ai-lab-explainer 1.19（研究室技能）

## 语言

本系列有韩语原版和 6 种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言为受支持语言，则切换到该语言版本。直接访问翻译版地址时则原样打开。
- 在网址末尾加上 `?lang=en` 等参数即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 结构——每一话依次为新闻 → 漫画 → 讲解接力 → 亲手试一试

| Capítulo | 假想新闻 | 概念 | 实验 |
|---|---|---|---|
| 序章 | 嘉览日报：AI 翻倍，法律修订已拖延三年 | 三种速度与速度表换算 | — |
| 第 1 话 储蓄多了会一直变快吗？ | 储蓄率创历史新高 | 索洛模型，稳态 | 稳态与 50 年人均收入 |
| 第 2 话 吸收得快一定好吗？ | 那莱国 AI 引入率 70% | 吸收速度，差距 g ÷ λ | 前沿技术 vs 在用技术，失业比例 |
| 第 3 话 一直跟随，最终能追上吗？ | 深伪处罚法已搁置两年 | 政策时滞，留下的空隙 (1 − μ)v ÷ μ | 失业·保障·空隙 |
| 第 4 话 何时、该加快多少？ | 多松国自动切换收入法 | 哈密顿量，影子价格 | 最优政策速度 vs 20km |
| 最终话 | 三国的第三年 | Haru 的 3D 实验室 | 三国在 3D 速度空间中的 30 年 |
| 对决 · 总结 · 尾声 | — | 政策先行 vs 社会先行（有条件，判定暂缓） | 30 年福利评分 |

## 三个国家（假想）

| País | 技术 | 社会 | 政策 | Cómo se mueve la política |
|---|---|---|---|---|
| Garam | 200km（每年加速 2%） | 50km | 20km | 看社会而跟随 |
| Naerae | 200km | 90km（被技术拖着走） | 20km | 与嘉览国相同 |
| Dasom | 200km | 50km | 120km | 预先铺设自动稳定装置 |

默认设置结果（30 年）：不安解数 嘉览 3 · 那莱 3 · 多松 0，人均收入指数 764 · 795 · 764。

## 准确性与原则

- 所有国家与数字都是用于说明的玩具模型。换算规则与参数写在各页页脚的「示例值·说明用模型」中。
- 新闻、国家、报纸均为虚构，文中数字也是为说明而编造的。
- Comin·Hobijn（2010）与 Muchanté 等（2011）的文献已通过检索核对；Solow（1956）、Ramsey（1928）、Dorfman（1969）作为标准文献收录，并列入小册子的「待核实清单」。
- 复算：公式框的「用数字试算一次」与测验答案均已重新计算，并确认哈密顿量实验中的最优路径比任何固定速度的损失都小。

## 文件

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

重新构建：`python3 src/build/build.py .`
检查：`NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html`（控制台错误·390/1280px 横向溢出）
Cập nhật trang bìa: đặt hình đã nhận vào `src/build/covers/cover_01.webp`(1600×900) rồi build lại. Cảnh truyện tranh: đặt vào `assets/comic/<키>.webp`(1200×800) rồi chạy `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

角色名称·设定·插画的版权归安相善（个人）所有，未经许可不得使用。角色插画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# Pacing Problem Lab — technology, society, policy: three speeds

> Technology runs at 200km, society at 50km, policy at 20km — how does the difference in three speeds change a country's 30 years?

架空の国のニュースを読んでいたインターン**シア・モア**と助手**ハル**の漫画の会話から始まり、難しい概念が出るたびに**ハル → 博士 → アバボット → ショウジョウバエ研究員 → X1 → X2 → X3**の順に登場して解説する研究室の解説です。技術（AIの能力）・社会（実際の社会の変化）・政策（変化に合った法律）の3つの速度の差を、経済成長モデルで計算します。

- **すぐ見る:** https://adminmrobo.github.io/pacing_problem_lab/index.ja.html
- 文 · 安尚善（株式会社M-Robo 代表） · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- 分野：経済・数学・最適化 · 適用スキル：ai-lab-explainer 1.19（研究室スキル）

## 言語

このシリーズは韓国語の原本と外国語版6つで見ることができます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語であればその言語版に移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 構成 — 話ごとに ニュース → 漫画 → 解説のリレー → 自分で試す

| Chapter | 架空のニュース | 概念 | 実験 |
|---|---|---|---|
| プロローグ | ガラム日報：AI は2倍、法改正は3年目 | 3つの速度と速度計の換算表 | — |
| 第1話 貯蓄を続ければ、ずっと速くなる？ | 貯蓄率、過去最高 | ソロー・モデル、定常状態 | 定常状態と50年の一人当たり所得 |
| 第2話 早く取り入れれば、いいことばかり？ | ネレ国、AI導入70% | 吸収速度、格差 g ÷ λ | 最先端 vs 使われている技術、失業の割合 |
| 第3話 ずっと追いかけ続ければ、いつか追いつく？ | ディープフェイク処罰法、2年目も審議中 | 政策のタイムラグ、残る隙間 (1 − μ)v ÷ μ | 失業・補償・隙間 |
| 第4話 いつ、どれだけ急ぐべきか？ | ダソム国の自動切り替え所得法 | ハミルトニアン、影の価格 | 最適な政策の速度 vs 20km |
| 最終話 | 3つの国の3年目 | ハルの3D実験室 | 3D速度空間での3つの国の30年 |
| 対決 · まとめ · エピローグ | — | 政策先行 vs 社会先行（条件付き、判定保留） | 30年後の厚生スコア |

## 3つの国（架空）

| Country | 技術 | 社会 | 政策 | How policy moves |
|---|---|---|---|---|
| Garam | 200km（年2%加速） | 50km | 20km | 社会を見て追いかける |
| Nerae | 200km | 90km（技術に引きずられる） | 20km | ガラム国と同じ |
| Dasom | 200km | 50km | 120km | 自動安定化装置を前もって敷いておく |

基本設定の結果（30年）：不安の解数 ガラム 3 · ネレ 3 · ダソム 0、一人当たり所得指数 764 · 795 · 764。

## 正確さと原則

- すべての国・数字は説明用のおもちゃのモデルです。換算ルールとパラメータは各ページのフッターの「例示値・説明用モデルであること」に記載しました。
- ニュース・国・新聞はすべて架空であり、記事の中の数字も説明用に作ったものです。
- コーミン・ホバイン（2010）とマーチャント他編（2011）の書誌は検索で照合しました。ソロー（1956）・ラムゼイ（1928）・ドーフマン（1969）は標準的な書誌として入れ、パッケージの「要確認リスト」に残しています。
- 検算：数式ボックスの「数字で一度やってみる」とクイズの正解をすべて再計算し、ハミルトニアン実験の最適経路がどの固定速度よりも損失が小さいことを確認しました。

## ファイル

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

再ビルド：`python3 src/build/build.py .`
検査：`NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html`（コンソールエラー・390/1280pxの横はみ出し）
Cập nhật trang bìa: đặt hình đã nhận vào `src/build/covers/cover_01.webp`(1600×900) rồi build lại. Cảnh truyện tranh: đặt vào `assets/comic/<키>.webp`(1200×800) rồi chạy `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

キャラクターの名前・設定・絵の著作権は安尚善（個人）に帰属し、許可なく使用することはできません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tezlik muammosi laboratoriyasi — texnologiya, jamiyat, siyosat: uchta tezlik

> Agar texnologiya 200 km, jamiyat 50 km, siyosat 20 km tezlikda yursa — uchta tezlik farqi mamlakatning 30 yilini qanday o‘zgartiradi?

Hikoya uydirma mamlakat yangiliklarini o‘qiyotgan stajyorlar **Sia va Moa** va yordamchi **Haru** o‘rtasidagi komiks suhbat bilan boshlanadi. Qiyin tushunchalar chiqqanda **Haru → Doktor → AbaBot → Meva pashshasi tadqiqotchisi → X1 → X2 → X3** tartibida izohlanadi. Texnologiya (AI qobiliyati), jamiyat (haqiqiy ijtimoiy o‘zgarish) va siyosat (o‘zgarishga mos qonunlar) uchta tezligining farqi iqtisodiy o‘sish modeli bilan hisoblanadi.

- **Ko‘rish:** https://adminmrobo.github.io/pacing_problem_lab/index.uz.html
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Soha: iqtisod, matematika, optimallashtirish · Qo‘llangan ko‘nikma: ai-lab-explainer 1.19 (laboratoriya ko‘nikmasi)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjimada ko‘riladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovchi yoki o‘ng pastdagi 🌐 banner orqali. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi kirganda brauzer tili qo‘llab-quvvatlansa, o‘sha tildagi sahifaga o‘tiladi. Tarjima manzili bilan kirilsa, o‘sha holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shilsa, o‘sha tilda darhol ochiladi.
- Tilli fayl nomi `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ko‘rish |
|---|---|---|
| 한국어 | `index.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ko‘rish](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi — har bir bobda yangilik → komiks → izoh zanjiri → o‘zingiz sinab ko‘ring

| Bob | Uydirma yangilik | Tushuncha | Tajriba |
|---|---|---|---|
| Prolog | Garam kundalik: AI ikki baravar, qonun yangilanishi 3 yildan beri | Uchta tezlik va tezlik o‘lchagich jadvali | — |
| 1-bob. Jamg‘arma doim tezlatadimi? | Jamg‘arma darajasi tarixiy eng yuqori | Solow modeli, barqaror holat | Barqaror holat va 50 yillik aholi boshiga daromad |
| 2-bob. Tez qabul qilish faqat yaxshimi? | Naro davlatida AI joriy etish 70% | O‘zlashtirish tezligi, farq g ÷ λ | Eng ilg‘or texnologiya va ishlatiladigan texnologiya, ishsizlik ulushi |
| 3-bob. Doim orqada yursak, oxir yetib olamizmi? | Deepfake jazo qonuni 2 yildan beri ko‘rib chiqilmoqda | Siyosat kechikishi, qolgan bo‘shliq (1 − μ)v ÷ μ | Ishsizlik, sug‘urta, bo‘shliq |
| 4-bob. Qachon va qanchalik shoshilish kerak? | Damsom davlatining avtomatik o‘tish daromad qoidasi | Gamiltonian, soya narxi | Optimal siyosat tezligi va 20 km |
| So‘nggi bob | Uch davlatning 3 yili | Haruning 3D laboratoriyasi | 3D tezlik fazosida uch davlatning 30 yili |
| Bellashuv · xulosa · epilog | — | Siyosat avval va jamiyat avval (shartli, hukm kechiktirilgan) | 30 yillik farovonlik bali |

## Uch davlat (uydirma)

| Davlat | Texnologiya | Jamiyat | Siyosat | Siyosat qanday harakat qiladi |
|---|---|---|---|---|
| Garam davlati | 200 km (yiliga 2% tezlashish) | 50km | 20km | Jamiyatga qarab ergashadi |
| Naro davlati | 200km | 90 km (texnologiyaga tortiladi) | 20km | Garam davlati bilan bir xil |
| Damsom davlati | 200km | 50km | 120km | Avtomatik barqarorlashtiruvchi qurilmani oldindan o‘rnatgan |

Standart sozlamalar natijasi (30 yil): noaniqlik holati Garam 3 · Naro 3 · Damsom 0, aholi boshiga daromad indeksi 764 · 795 · 764.

## Aniqlik va tamoyillar

- Barcha davlatlar va raqamlar tushuntirish uchun o‘yinchoq modeldir. Konvertatsiya qoidalari va parametrlar har bir sahifa pastki qismidagi "misol qiymatlar va tushuntirish modeli" yozuvida keltirilgan.
- Yangiliklar, davlatlar va gazetalar barchasi uydirma, maqoladagi raqamlar ham tushuntirish uchun o‘ylab topilgan.
- Kumin–Xovayn (2010) va Marchant va boshq. (2011) adabiyot ro‘yxati qidiruv orqali tekshirildi; Solow (1956), Ramsey (1928), Dorfman (1969) standart adabiyot sifatida qo‘shildi va to‘plamdagi "tekshirish kerak ro‘yxati"da qoldirildi.
- Tekshiruv: formula qutisidagi "raqamlar bilan bir marta hisoblash" va viktorinadagi javoblar qayta hisoblandi; Gamiltonian tajribasida optimal yo‘l har qanday qat’iy tezlikdan kam yo‘qotishga ega ekanligi tekshirildi.

## Fayllar

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Qayta yig‘ish: `python3 src/build/build.py .`
Tekshirish: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (konsol xatolari · 390/1280px gorizontal ortiqcha)
Cập nhật trang bìa: đặt hình đã nhận vào `src/build/covers/cover_01.webp`(1600×900) rồi build lại. Cảnh truyện tranh: đặt vào `assets/comic/<키>.webp`(1200×800) rồi chạy `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Personajlar nomi, sozlamalari va rasmlarning mualliflik huquqi Ahn Sangsunga (shaxsan) tegishli, ruxsatsiz foydalanib bo‘lmaydi. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Лаборатория проблемы темпа — технология, общество, политика: три скорости

> Технология идёт 200 км, общество 50 км, политика 20 км — как разница трёх скоростей меняет 30 лет страны?

Серия начинается с комикса, где стажёры **Сия и Моа** читают новости вымышленной страны с помощником **Хару**, а при сложных понятиях по очереди выходят **Хару → Доктор → АбаБот → исследователь-дрозофила → X1 → X2 → X3**. Это разбор лаборатории: три скорости — технологии (способности ИИ), общество (реальные перемены) и политика (законы под перемены) — рассчитаны на модели экономического роста.

- **Открыть:** https://adminmrobo.github.io/pacing_problem_lab/index.ru.html
- Автор: Ан Сансун (генеральный директор M-Robo) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Область: экономика · математика · оптимизация · применённый навык: ai-lab-explainer 1.19 (навык лаборатории)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на эту языковую версию. Если открыт адрес языковой версии, она открывается как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Структура — для каждой серии: новости → комикс → эстафета разбора → практика

| Глава | Вымышленные новости | понятие | Эксперимент |
|---|---|---|---|
| Пролог | «Гарам ильбо»: ИИ вырос вдвое, закон меняют уже третий год | Три скорости и таблица перевода в спидометр | — |
| Серия 1. Будет ли накопление ускорять рост? | Норма сбережений — рекорд | Модель Солоу, стационарное состояние | Стационарное состояние и доход на душу населения через 50 лет |
| Серия 2. Быстрое внедрение — всегда ли благо? | Страна Нэрэ: внедрение ИИ — 70% | Скорость усвоения, разрыв g ÷ λ | Передовые технологии vs используемые, доля безработных |
| Серия 3. Будет ли догоняющий всегда догонять? | Закон о дипфейках на второй год в ожидании | Лаг политики, оставшийся зазор (1 − μ)v ÷ μ | Безработица, страховка, зазор |
| Серия 4. Когда и насколько спешить? | Закон страны Дасом об автоматической переориентации дохода | Гамильтониан, теневая цена | Оптимальная скорость политики vs 20 км |
| Последняя серия | Три страны на третьем году | 3D-лаборатория Хару | 30 лет трёх стран в 3D-пространстве скоростей |
| Поединок · итоги · эпилог | — | Политика первой vs общество первым (условно, вердикт отложен) | Индекс благосостояния за 30 лет |

## Три страны (вымышленные)

| Страна | Технологии | Общество | Политика | Как движется политика |
|---|---|---|---|---|
| Гарам | 200 км (ускорение 2% в год) | 50km | 20km | Следует за обществом |
| Наре | 200km | 90 км (тянется за технологиями) | 20km | Как у Гарам |
| Дасом | 200km | 50km | 120km | Заранее ставит автоматический стабилизатор |

Базовый результат (30 лет): решения по тревоге Гарам 3 · Нэрэ 3 · Дасом 0, индекс дохода на душу 764 · 795 · 764.

## Точность и принципы

- Все страны и числа — игрушечная модель для объяснения. Правила перевода и параметры указаны в нижнем колонтитуле каждой страницы как «примерные значения, модель для объяснения».
- Новости, страны и газеты вымышлены, а цифры в статьях придуманы для объяснения.
- Библиография Комина–Хобайна (2010) и Марчанта и др. (2011) сверена поиском; Солоу (1956), Рэмсей (1928) и Доффман (1969) внесены как стандартные ссылки и оставлены в списке «требует проверки» в пакете.
- Проверка: пересчитаны «попробовать на числах» в блоках формул и ответы викторины; подтверждено, что оптимальный путь в эксперименте с гамильтонианом даёт меньшие потери, чем любая фиксированная скорость.

## Файлы

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Пересборка: `python3 src/build/build.py .`
Проверка: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (ошибки консоли, переполнение по горизонтали при 390/1280 px)
Cập nhật trang bìa: đặt hình đã nhận vào `src/build/covers/cover_01.webp`(1600×900) rồi build lại. Cảnh truyện tranh: đặt vào `assets/comic/<키>.webp`(1200×800) rồi chạy `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Имена, настройки и изображения персонажей принадлежат Ан Сансуну (частное лицо) и не могут использоваться без разрешения. Изображения персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Phòng nghiên cứu Bài toán nhịp độ — Công nghệ·Xã hội·Chính sách, ba loại tốc độ

> Nếu công nghệ chạy 200km, xã hội 50km, chính sách 20km — sự khác biệt giữa ba tốc độ sẽ thay đổi 30 năm của một nước thế nào?

Mở đầu bằng đoạn hội thoại truyện tranh giữa thực tập sinh **Sia·Moa** đọc tin tức của một nước giả định và trợ lý **Haru**; khi gặp khái niệm khó, lần lượt xuất hiện **Haru → Tiến sĩ → AbaBot → Nhà nghiên cứu Ruồi giấm → X1 → X2 → X3** để giải thích. Đây là bài giải thích của phòng thí nghiệm, tính toán sự khác biệt của ba tốc độ — công nghệ (năng lực AI), xã hội (thay đổi trong xã hội thực tế), chính sách (luật phù hợp với thay đổi) — bằng mô hình tăng trưởng kinh tế.

- **Xem ngay:** https://adminmrobo.github.io/pacing_problem_lab/index.vi.html
- Biên soạn · Ahn Sangsun (Giám đốc điều hành M-Robo) · [www.ahnboat.xyz](https://www.ahnboat.xyz)
- Lĩnh vực: kinh tế · toán học · tối ưu hóa · Kỹ năng áp dụng: ai-lab-explainer 1.19 (kỹ năng phòng thí nghiệm)

## Ngôn ngữ

Loạt bài này có thể xem bằng bản gốc tiếng Hàn và 6 bản dịch tiếng nước ngoài.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn sẽ được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/pacing_problem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc — mỗi tập gồm tin tức → truyện tranh → chuỗi giải thích → tự thử

| chương | Tin tức giả định | Khái niệm | Thí nghiệm |
|---|---|---|---|
| Mở đầu | Nhật báo Garam: AI nhân đôi, luật sửa đổi đã 3 năm vẫn chưa xong | Ba tốc độ và bảng quy đổi đồng hồ tốc độ | — |
| Tập 1: Tiết kiệm mãi thì có tăng tốc mãi không? | Tỷ lệ tiết kiệm cao kỷ lục | Mô hình Solow, trạng thái dừng | Trạng thái dừng và thu nhập bình quân đầu người sau 50 năm |
| Tập 2: Tiếp thu nhanh có phải lúc nào cũng tốt? | Nước Naerae đưa AI vào 70% | Tốc độ hấp thụ, khoảng cách g ÷ λ | Công nghệ tiên tiến nhất vs công nghệ đang dùng, tỷ lệ thất nghiệp |
| Tập 3: Cứ đuổi theo mãi thì cuối cùng có bắt kịp không? | Luật xử phạt deepfake treo 2 năm chưa thông qua | Độ trễ chính sách, khoảng trống còn lại (1 − μ)v ÷ μ | Thất nghiệp · trợ cấp · khoảng trống |
| Tập 4: Khi nào và phải gấp đến mức nào? | Luật thu nhập chuyển đổi tự động của nước Dasom | Hamiltonian, giá bóng | Tốc độ chính sách tối ưu vs 20 km |
| Tập cuối | Ba nước ở năm thứ 3 | Phòng thí nghiệm 3D của Haru | Ba nước trong 30 năm trên không gian tốc độ 3D |
| Đối đầu · tổng kết · hậu ký | — | Chính sách trước vs xã hội trước (có điều kiện, tạm hoãn phán quyết) | Điểm phúc lợi 30 năm |

## Ba nước (giả định)

| Nước | Công nghệ | Xã hội | Chính sách | Cách chính sách vận hành |
|---|---|---|---|---|
| Nước Garam | 200 km (tăng tốc 2% mỗi năm) | 50km | 20km | Nhìn xã hội rồi đi theo |
| Nước Naerae | 200km | 90 km (bị công nghệ kéo theo) | 20km | Giống nước Garam |
| Nước Dasom | 200km | 50km | 120km | Đặt sẵn thiết bị ổn định tự động từ trước |

Kết quả thiết lập mặc định (30 năm): số nghiệm bất an Garam 3 · Naerae 3 · Dasom 0, chỉ số thu nhập bình quân đầu người 764 · 795 · 764.

## Độ chính xác và nguyên tắc

- Mọi nước và con số đều là mô hình đồ chơi để giải thích. Quy tắc quy đổi và tham số được ghi ở chân trang của mỗi trang dưới dạng "giá trị ví dụ · mô hình giải thích".
- Tin tức, nước và báo chí đều là hư cấu; các con số trong bài viết cũng được bịa ra để giải thích.
- Thư mục tham khảo của Comin·Hobijn (2010) và Mazzucato và cộng sự (2011) đã được đối chiếu qua tìm kiếm; Solow (1956), Ramsey (1928), Dorfman (1969) được đưa vào như thư mục chuẩn và ghi trong "danh sách cần kiểm tra" của gói tài liệu.
- Kiểm tra lại: đã tính lại toàn bộ "thử với số" trong ô công thức và đáp án câu đố, đồng thời xác nhận đường đi tối ưu trong thí nghiệm Hamiltonian có tổn thất nhỏ hơn bất kỳ tốc độ cố định nào.

## Tệp

```
index.html                 해설 페이지 (단일 파일)
KG_00_registry.json        지식 그래프 등록부 (JEL 코드)
cover_manifest.json        표지·온톨로지 현황판 연결
docs/COVER_01_pacing.md    표지 그림 지시문 (Genspark용, 16비트 RPG 픽셀아트)
docs/COMIC_PANELS.md       만화 컷 27장 그림 지시문 (Genspark용) — 받은 그림은 assets/comic/<키>.webp
assets/og/cover_01.jpg     공유 미리보기 (표지를 받기 전 임시 그림)
src/pages/p01.py           페이지 데이터
src/build/                 빌드 도구 (model.js 공통 모형, sims_pacing.js 실험·3D, comic.py 만화 컷·해설 릴레이, build.py)
```

Dựng lại: `python3 src/build/build.py .`
Kiểm tra: `NODE_PATH=$(npm root -g) node src/build/check.js $PWD/index.html` (lỗi console · tràn ngang ở 390/1280px)
Cập nhật trang bìa: đặt hình đã nhận vào `src/build/covers/cover_01.webp`(1600×900) rồi build lại. Cảnh truyện tranh: đặt vào `assets/comic/<키>.webp`(1200×800) rồi chạy `python3 src/build/make_comic_prompts.py && python3 src/build/build.py .`

Bản quyền tên nhân vật, thiết lập và tranh thuộc về Ahn Sangsun (cá nhân), không được sử dụng khi chưa có sự cho phép. Ảnh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).
