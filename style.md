Web Design Language
版本：v1.0
适用范围：营销官网 / 产品介绍站（多页面、一致品牌风格）
风格关键词：暖纸感、实验室科技感、Editorial 排版、克制动效

1. 品牌与整体风格
1.1 品牌气质
理性 + 实验感：像研究实验室，但不用冰冷蓝色，而是用暖米色纸张背景。
专业但不严肃：大号衬线标题 + 干净无衬线正文，兼具杂志感和科技感。
克制而自信：少量高饱和强调色，其他部分都保持柔和、干净。
1.2 视觉基调
背景整体为 暖米色纸质，有轻微“纸感”而不是纯白。
组件多为 直角、细边框、偏移阴影，有一点「纸片 / 像素 UI」味道。
大标题使用衬线 Display 字体，营造 Editorial / 杂志感。
2. 色彩系统（Color System）
2.1 全局 CSS 变量
css
:root {
  /* 背景与表面 */
  --color-bg-page: #f7f4ef;      /* 页面背景，对应 --themes--background */
  --color-bg-alt: #f3eee7;       /* 浅色变体，对应 --themes--background-v1 */
  --color-bg-section: #eae5de;   /* 分区背景，对应 --themes--background-2 */
  --color-surface-white: #fffdfb;

  /* 文本与边框 */
  --color-text-main: #28292a;    /* rgb(40, 41, 42) */
  --color-border-strong: #140206;/* 对应 --themes--border & button border */

  /* 品牌主色与辅助色 */
  --color-accent-primary: #ff6183; /* 主 CTA，--buttons--primary-background */
  --color-accent-blue: #007aff;    /* 次强调色，swiper theme color */

  /* 黑色基准 */
  --color-black: #000000;
}
2.2 使用规范
页面背景
body { background-color: var(--color-bg-page); }
每个 Section 可在 --color-bg-page / --color-bg-alt / --color-bg-section 中切换，制造节奏。
文字颜色
主体文案：--color-text-main
次要信息：rgba(40, 41, 42, 0.72) 或通过透明度降低权重。
禁用：大面积浅灰色文本，以免破坏“墨水感”。
边框与分割线
border: 1px solid var(--color-border-strong);
用途：按钮轮廓、卡片边界、图文分隔线等。
分割线尽量少，用背景块和留白分组，而非粗线条。
品牌主色
主 CTA、重要 Badge、关键交互状态使用 --color-accent-primary。
不用于大面积背景，避免视觉疲劳。
辅助蓝色
--color-accent-blue 用于轮播高亮、交互控件等点缀。
避免与主 CTA 竞争，仅做局部强调。
3. 字体与排版（Typography）
3.1 字体家族
Primary Sans（正文）
"Suisse Intl", Arial, sans-serif
用途：正文、说明文、按钮文本、标签等。
默认：font-size: 16px; line-height: 24px;
Display Serif（大标题）
Perfectlynineties, Georgia, serif
用途：H1/H2、关键大标题、Hero 标语。
通常 font-weight: 400，通过字号而非粗细突出层级。
Compact Sans（标签 / 导航）
"Fk Raster Grotesk Compact Blended", Arial, sans-serif
用途：导航链接、小按钮、标签。
常配：text-transform: uppercase; letter-spacing: 1px;
3.2 字号层级
text
H1: 64–88px  / line-height: 1.0 / Display Serif
H2: 40–48px  / line-height: 1.1 / Display Serif 或 Sans
H3: 28–32px  / line-height: 1.2 / Sans
Body: 16px   / line-height: 24px / Sans
Small: 14px  / line-height: ~20px / Sans
Label: 12–14px / line-height: 紧凑 / Uppercase + 1px letter-spacing
规范：

大标题不依赖加粗，维持 font-weight: 400，靠字号与空白提升权重。
段间距 16–24px，明显大于行距，提升可读性。
导航 / 标签尽量使用全大写 + 字距加宽，形成系统感。
4. 栅格与布局（Layout）
4.1 页面宽度与容器
css
.main-container {
  max-width: 1120px;
  margin: 0 auto;
  padding-inline: 24px;
}
Hero 段落可以突破容器宽度，但正文区域保持一致的左右边界。
保证桌面端内容行长控制在 60–80 字符以内。
4.2 Section 结构
每个 Section 具备：
上下大间距：padding-block: 80–120px;
明显的背景块差异（颜色或资源）。
顶部：Section Label（小写 / 全大写）、标题、副标题。
中部：卡片栅格或图文模块。
4.3 列布局
Hero：2 列布局
左：大标题 + 正文 + CTA。
右：视频、产品视觉、动图。
Feature / Research List：
桌面：3–4 列栅格。
平板：2 列。
移动：单列。
5. 组件设计（Components）
5.1 导航栏（Header / Nav）
结构：

左：Logo / 品牌名。
中：一级导航（Products / Solutions / Research 等）。
右：Login（文本） + 主 CTA（按钮）。
样式：

背景：透明或 --color-bg-page。
文本：Primary Sans 或 Compact Sans，14–16px。
主 CTA 外观（参考）：
border: 1px solid var(--color-border-strong);
box-shadow: 5px 5px 0 0 #000;
border-radius: 0;
padding: 12px 24px;
字体：16px / Sans。
5.2 按钮（Buttons）
5.2.1 Primary Button
css
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  border-radius: 0;
  border: 1px solid var(--color-border-strong);
  background-color: var(--color-accent-primary);
  color: var(--color-black);
  font-family: "Fk Raster Grotesk Compact Blended", Arial, sans-serif;
  font-size: 14px;
  letter-spacing: 1px;
  text-transform: uppercase;
  text-decoration: none;
  transition: all 150ms ease-out;
}
.btn-primary:hover {
  box-shadow: 0 0 0 1px var(--color-border-strong);
  transform: translate(-1px, -1px);
}
.btn-primary:active {
  box-shadow: none;
  transform: translate(1px, 1px);
}
5.2.2 Secondary Button
背景：--color-bg-section 或 --buttons--secondary-background。
边框：可选轻边框或无边框。
文本：--color-text-main，字号与 Primary 一致。
5.2.3 Ghost / Text Button
背景透明，仅文字或文字 + 下划线。
用于卡片内部「Learn more」等次要操作。
5.3 卡片（Cards）
通用特征：

直角，背景接近页面背景色。
文字颜色统一 --color-text-main。
边框可有可无，阴影很轻或没有。
上方使用「类别标签」，下方为标题 + 说明。
Research Card 示例结构：

text
[Tag: RENDERING]
[Title: Phoenix [4]]
[Body: 短文案介绍 / 1–3 行]
[Meta / 链接: Optional]
布局要点：

留白充足，每张卡片周围空隙明显。
卡片内文字块之间的垂直间距清晰。
5.4 Hero 模块
左列：
Section Label（小写或全大写）
H1：两行大标题（Display Serif）
简短正文（1–2 段）
主 CTA + 次 CTA（行内排列或堆叠）
右列：
视频 / 交互演示 / 大图。
6. 动效与交互（Motion & Interaction）
6.1 通用 Transition
所有可交互元素（按钮、卡片、导航链接）统一：
css
transition: all 150ms ease-out;
6.2 Hover 行为
按钮：
轻微改变背景亮度或边框强度。
可增加微小阴影、轻微位移（-1px, -1px）。
卡片：
提升阴影或微微上移 transform: translateY(-2px);
鼠标经停时，可强化边框颜色。
6.3 Active/Pressed 状态
按钮 / 卡片：
阴影收缩或消失。
元素轻微下移 transform: translate(1px, 1px); 模拟实体按压。
6.4 滚动体验
页面内跳转使用平滑滚动：
css
html {
  scroll-behavior: smooth;
}
Section 进入视图时，可选用低强度 fade/slide 动效，但频率不可过高，保持克制。
7. 响应式规范（Responsive）
7.1 推荐断点
text
Desktop:   ≥ 1200px
Tablet:    768–1199px
Mobile:    ≤ 767px
7.2 自适应规则
Desktop：
Hero 2 列布局。
卡片栅格 3–4 列。
Tablet：
Hero 2 列，但左右比例更接近 1:1。
卡片栅格 2 列。
Mobile：
单列布局，内容全宽。
H1 字号降为 40–48px。
CTA 按钮撑满容器宽度或至少 80%。
8. 资源与视觉元素（Assets）
插画 / 视频
色调配合暖背景，避免大面积冷蓝。
内容聚焦场景与情绪，而非复杂线条。
图标
简洁、单色（通常为 --color-text-main 或黑）。
不使用复杂渐变，保持整体「纸上墨水」感觉。
资源密度
每个叙事段落只配 1 个主视觉。
避免在同一区域堆叠过多图标 / 插画。
9. 前端实现清单（Implementation Checklist）
全局样式
配置上述 CSS 变量（Colors + Typography）。
设置 body 默认字体、背景、字号行距。
组件库
封装 Button（Primary/Secondary/Ghost）、Card、HeroSection、NavBar 等组件。
复用相同的边框、阴影、圆角（直角）策略。
设计工具
在 Figma/Sketch 中建立 Color Styles / Text Styles 对应上述规范。
抽象为「Tokens」：如 color.bg.page、font.heading.display、radius.none 等。