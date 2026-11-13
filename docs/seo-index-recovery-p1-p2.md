# NanoImage 收录恢复计划 — P1 / P2 需求

> 编写日期:2026-10-10 · 数据来源:GSC 导出(Coverage / Coverage Drilldown / Performance,近 3 个月)+ 线上与 `out/` 构建产物抽检
> 前置:P0 已于 2026-10-10 上线(commit `02e9c5e`),见文末附录。

---

## 1. 背景与基线

| 指标 | 数值 |
|---|---|
| 已索引页面 | **470(08-01)→ 302(08-21)→ 137(09-10)→ 60(09-30)** |
| 已抓取 - 尚未编入索引 | 481(其中 379 个在当时的 sitemap 内) |
| 已发现 - 尚未编入索引 | 86 |
| 近 3 个月搜索表现 | 15 点击 / 964 展示,平均排名 40–50 |
| 展示来源语言 | EN ≈ 1,050、zh ≈ 1,000,ko 123、ru 94,其余语种 < 100 |

**判断**:不是技术性屏蔽(canonical / hreflang / robots / JSON-LD / sitemap 均正常),而是 Google 对站点做了质量降级 —— 9 语种 × ~56 页的模板化页面 + 域名权重极低 + 8–9 月大量博客合并 301 带来的内容震荡。恢复路径 = **少而精的页面 + 每页足够独特的内容 + 外部信任信号**。

## 2. 目标(KPI)

| 时间点 | 已索引页面 | 周展示 | 备注 |
|---|---|---|---|
| 2026-10-24(P0 后 2 周) | ≥ 80 | — | 检查 P0 是否止跌 |
| 2026-11-10 | ≥ 150 | ≥ 300 | P1 完成 |
| 2026-12-31 | ≥ 220(sitemap 234 的 90%+) | ≥ 1,000 | 满足后进入「语种回补」 |

每两周导出一次 GSC Coverage + Performance,与本基线对比。

---

## 3. P1 — 页面质量与已有曝光页(目标 2026-11-10 前完成)

### P1-1 CLI / Docs 页面改为服务端渲染 〔高〕

- **问题**:`/cli`、`/docs/cli` 的静态 HTML 正文只有 600–1,000 字符(几乎只有导航),正文由客户端渲染,Google 视为薄内容。P0 已把 8 个语种版本 noindex。
- **需求**:
  - CLI 文档正文(安装、命令列表、参数表、示例、FAQ)在 SSG 阶段直接输出到 HTML,不依赖 JS。
  - 加 `SoftwareApplication` JSON-LD(含 npm 包链接)。
  - EN 完成后,zh / ko / ru 版翻译完成即可移除 noindex 并恢复 hreflang 与 sitemap。
- **验收**:`curl` 抓取 `/cli` HTML,去标签后可见正文 ≥ 4,000 字符;无 JS 环境可读完整命令文档。

### P1-2 zh / ko / ru 工具页内容补齐到 EN 深度 〔高〕

构建产物对比(41 个工具页中 **24 个**的本地化版本少于 EN 的 H2 / FAQ):

| 工具 | EN H2 / FAQ | zh | ko | ru | 说明 |
|---|---|---|---|---|---|
| background-remover | 1 / 6 | 0 / 0 | 0 / 0 | 0 / 0 | AI 工具,本地化无正文 |
| object-remover | 1 / 5 | 0 / 0 | 0 / 0 | 0 / 0 | 同上 |
| photo-restore | 1 / 4 | 0 / 0 | 0 / 0 | 0 / 0 | 同上 |
| compress-image-to-100kb | 6 / 6 | 1 / 0 | 1 / 0 | 1 / 0 | 本地化只剩工具区 |
| gif-maker | 12 / 9 | 12 / 9 | 6 / 3 | 6 / 3 | ko/ru 约缺一半 |
| image-collage | 7 / 7 | 7 / 7 | 2 / 3 | 2 / 3 | |
| upscale-image | 11 / 8 | 11 / 8 | 5 / 3 | 5 / 3 | |
| pixelate-image | 13 / 8 | 13 / 8 | 7 / 3 | 7 / 3 | |
| blur-image | 13 / 8 | 13 / 8 | 6 / 3 | 6 / 3 | |
| passport-photo | 8 / 12 | 7 / 12 | 7 / 5 | 7 / 5 | |
| remove-exif | 11 / 8 | 11 / 8 | 6 / 8 | 6 / 8 | |
| convert-to-webp | 9 / 8 | 9 / 8 | 3 / 8 | 3 / 8 | |
| image-to-pdf | 8 / 10 | 7 / 10 | 3 / 8 | 3 / 8 | |
| photo-grid | 7 / 5 | 7 / 5 | 2 / 3 | 2 / 3 | 已 deprecated,可跳过 |
| black-and-white-image | 6 / 6 | 4 / 0 | 4 / 0 | 5 / 3 | zh/ko FAQ 为 0 |
| invert-image-colors | 6 / 5 | 4 / 0 | 4 / 0 | 5 / 3 | zh 已排第 5,补 FAQ 优先 |

- **需求**:
  - 按上表把 zh → ko → ru 的 SEO 文案区块(用途、步骤、对比、FAQ)补齐到与 EN 同结构;FAQ 同步输出 `FAQPage` JSON-LD。
  - 本地化不是逐字直译:每语种至少 1 个本地化场景(如 zh 证件照尺寸「一寸/二寸」、ru「3×4 документы」)。
  - 检测脚本:新增 `scripts/seo-parity.mjs`,扫描 `out/` 输出上表,作为每次部署前检查(本地化 H2 数 < EN × 0.8 或 FAQ = 0 时报警)。
- **验收**:脚本报告中 sitemap 内的 zh/ko/ru 工具页全部达标。

### P1-3 已有曝光页的 CTR / 排名优化 〔高〕

**A. 已在首页但 0 点击(优化标题 / 描述 / 结构化数据)**

| 页面 | 展示 | 排名 |
|---|---|---|
| /zh/invert-image-colors | 78 | 5.1 |
| /zh/blog/image-format-guide | 68 | 5.8 |
| /zh | 40 | 3.7 |
| /zh/how-it-works | 35 | 4.3 |
| /zh/blog/introducing-nanoimage-cli | 30 | 7.5 |
| /zh/blog/nanoimage-vs-photopea | 24 | 7.8 |
| /compress-image | 16 | 7.0 |
| /enhance-image | 14 | 7.0 |

需求:title 前置核心搜索词 + 明确利益点(免费 / 无需上传 / 批量);description 补具体数字与差异点;检查 SERP 实际展示的标题是否被 Google 改写。

**B. EN 有曝光但排名在 2–9 页(加厚内容 + 内链)**

| 页面 | 展示 | 排名 | 对应查询 |
|---|---|---|---|
| /passport-photo | 236 | 29 | passport photo maker (online / free) |
| /change-color | 134 | 86 | change picture color, recolor image |
| / | 99 | 51 | nano image, nanoimage |
| /image-collage | 33 | 13 | — |
| /gif-maker | 27 | 12 | — |
| /add-text | 25 | 14 | add text to image |
| /video-to-gif | 26 | 44 | — |

需求:
- passport-photo:增加各国尺寸对照表(US 2×2、UK 35×45、CN 33×48、JP、IN、Visa 等)、背景/着装规范、常见被拒原因;每个国家有可锚点的小节。
- change-color:围绕 recolor / change color of image / 法语「recolorer l'image」写使用场景与示例图。
- 首页:品牌词「nano image」排名 87,需强化品牌实体(Organization `sameAs` 指向 GitHub / npm / 社媒,About 页)。
- 每个目标页至少 5 个来自博客 / 分类页的上下文内链(锚文本含目标词)。

### P1-4 博客合并后的内部一致性 〔中〕

- 8–9 月约 84 个博客 URL 被 301 到工具页。需求:
  - 全站扫描内链,把仍指向已重定向 URL 的链接改为最终地址(避免链式 301)。
  - 被合并博客的核心内容确认已迁入目标工具页(否则相关查询会丢失)。
  - `/zh-TW/blog/*` 等跨语种 301 到 EN 博客的规则,改为指向对应语种工具页或保留 EN 但不出现在 sitemap。
- **验收**:构建产物中 0 个内链命中 `_redirects` 源路径。

### P1-5 sitemap 自动生成 〔中〕

- 现状:`public/sitemap.xml` 手工维护,P0 时用一次性脚本过滤。容易与 `deprecated` / noindex 状态脱节。
- 需求:改为构建时由 `tools`、博客数据、语种白名单生成(Next `app/sitemap.ts` 或 `scripts/gen-sitemap.mjs`)。
  - 自动排除 `deprecated`、noindex 页面与不在白名单的语种。
  - `lastmod` 取内容真实修改时间(不要每次构建刷新)。
  - 语种白名单集中配置(当前:`en, zh, ko, ru`)。
- **验收**:生成结果与线上 234 条一致;所有 URL 200 + 自引用 canonical + 无 noindex(复用 P0 的检查脚本)。

### P1-6 CJK 描述长度与重复检查 〔低〕

- P0 已修复工具页描述后缀重复;剩余每语种 1 个工具描述含两次「JPG」需人工确认。
- 将 title ≤ 65 / description(CJK ≤ 120,拉丁 ≤ 160)长度检查并入 P1-2 的检测脚本。

---

## 4. P2 — 权重与信任信号(持续进行)

根本瓶颈:域名几乎没有外部信号,Google 不愿为低权重站收录大量模板页。

### P2-1 外链与目录收录 〔高〕

| 渠道 | 动作 |
|---|---|
| 工具目录 | AlternativeTo(作为 TinyPNG / Squoosh / Photopea 替代)、SaaSHub、Toolify、There's An AI For That(AI 工具)、Futurepedia |
| 发布平台 | Product Hunt 发布(CLI + 浏览器端隐私卖点) |
| 开发者 | GitHub README、npm 包主页、awesome-lists(awesome-cli-apps / awesome-privacy)提 PR |
| 中文 | 少数派、V2EX「分享创造」、掘金(CLI 教程) |
| 社区问答 | Reddit r/webdev、r/privacy、Quora 中与证件照 / 压缩相关的问题(真实回答,不刷) |

- **目标**:2026-12-31 前获得 ≥ 30 个不同引用域。
- 每条外链登记到表格(URL、DR、锚文本、日期),每月核对存活。

### P2-2 品牌实体与 E-E-A-T 〔中〕

- About / 团队页:说明产品背景、浏览器端处理原理、隐私承诺。
- Organization JSON-LD `sameAs` 补全(GitHub、npm、X、Product Hunt)。
- 博客文章加作者信息与更新日期,对比类文章附测试方法与数据。

### P2-3 有选择地新增内容 〔中〕

- 只围绕已有曝光的主题扩展(证件照、改色、反色、黑白、GIF),每篇博客必须链接到对应工具页。
- 新语种内容在「语种回补」前不新增。

### P2-4 语种回补(决策点) 〔条件触发〕

- 触发条件:sitemap 内页面索引率 ≥ 80%,且连续 4 周已索引数上升。
- 按 ja → es → pt → fr → zh-TW 顺序,每次一个语种;先补齐内容(达到 P1-2 标准)再加入 sitemap。
- 加入后 4 周内该语种索引率 < 50% 则暂停回补。

### P2-5 监控 〔低〕

- 每两周:GSC Coverage + Performance 导出,对比本文基线。
- 部署前:运行 sitemap 健康检查 + 内容一致性脚本(P1-2 / P1-5)。
- Bing Webmaster + IndexNow(`npm run indexnow`)在每次发布后提交变更 URL。

---

## 5. 优先级与排期建议

| 周 | 事项 |
|---|---|
| 10/13 – 10/19 | P1-3 A(zh 首页位 CTR)· P1-5 sitemap 自动生成 · P1-2 检测脚本 |
| 10/20 – 10/26 | P1-1 CLI SSR · P1-3 B passport-photo / change-color 加厚 · 复盘 P0 效果 |
| 10/27 – 11/09 | P1-2 zh/ko/ru 内容补齐 · P1-4 内链清理 |
| 持续 | P2-1 外链(每周 3–5 条)· P2-2 品牌实体 |

---

## 附录:P0 已完成(2026-10-10,commit `02e9c5e`)

- 8 语种的 terms-of-use / privacy-policy / cli / docs/cli 共 32 页 `noindex, follow`,移出 hreflang 集群。
- sitemap 528 → 234 条(保留 en / zh / ko / ru);全部校验 200 + 自引用 canonical + 无 noindex。
- 本地化工具页 meta description 不再重复追加卖点后缀。
- 404 已全部 301(GSC 已点「验证修复」)、sitemap 已重新提交、核心页已申请编入索引。
