import type { BlogLocMap } from './exif'

export const imageToPdfLocalizations: BlogLocMap = {
  'zh-CN': {
    category: '技巧',
    title: '在线将图片转换为 PDF：免费、私密、无需上传服务器',
    excerpt: '在浏览器中将 JPG、PNG、WebP 或 GIF 图片合并转换为排版整洁的多页 PDF。自由拖拽排序、设置 A4 或 Letter 边距，全程本地处理不上传服务器。',
    readTime: '8 分钟阅读',
    metaDescription: '免费在线图片转 PDF，无需上传到服务器。详细步骤教程：多图合并排序、A4/Letter 纸张与边距设置、压缩体积及证件扫描隐私保护。',
    body: `把报销发票、身份证件、租房合同或多张界面截图分成十几张图片附件发送既凌乱又容易被系统拦截——许多学校、人事和政务门户甚至直接拒绝 JPG 或 PNG 上传。将多张图片转换为单个 PDF 文件，不仅能锁定页面顺序、统一打印纸张尺寸（如 A4 或 US Letter），还能打包成一份易于分享和归档的正式文档。

市面上的大多数在线转换器都需要把照片上传到远程服务器，再承诺一两个小时后删除——或者限制免费用户每天只能操作两次。**NanoImage 的** [图片转 PDF](/image-to-pdf) **工具完全在你的浏览器本地运行。** 所有照片、扫描件和截图都不会离开你的设备，无广告、无需注册、也没有每日次数限制。

## 快速上手：4 步完成图片转 PDF

1. 在电脑或手机浏览器中打开 [图片转 PDF](/image-to-pdf)。
2. 拖入或选择最多 **30 张图片**（支持 JPG、PNG、WebP、GIF、BMP、TIFF，并可在同一个 PDF 中混排不同格式）。
3. 拖动缩略图调整页面顺序（或按 **文件名** / **大小** 排序），并设置 **页面尺寸**（**A4** 或 **Letter**）、**方向**、**边距**与**图片适配方式**。
4. 点击 **转换为 PDF**，立即下载生成好的文件。

## 为什么把图片转成 PDF 比直接发原图更好？

原始图片格式是为屏幕显示和相机拍摄设计的，并不适合多页文档流转：

- **1 个文件替代十几张零散附件：** 把收据、作业页或产品设计稿整合成按顺序排列的单个 PDF，不再刷屏收件箱。
- **跨设备打印效果一致：** PDF 明确定义了纸张规格（A4 为 210 × 297 mm，US Letter 为 8.5 × 11 英寸）、页边距与页面方向，打印时不会被意外裁边。
- **满足各类平台上传要求：** 签证申请系统、高校作业提交入口、税务申报和财务系统往往强制要求上传 **.pdf** 文件。
- **支持混合格式打包：** 可以把手机拍的 JPG、网页截图 PNG 以及保存的 WebP 图片合进同一份文档。

## 分步指南：每次都导出干净整洁的 PDF 版式

打开 [图片转 PDF](/image-to-pdf)，导出前按下面三步检查排版参数，即可避开歪斜旋转、文字裁切和文件过大三大常见问题。

### 1. 上传并确定准确页序

将文件拖入上传区，或点击 **添加更多图片**。默认按上传顺序排列，你还可以：

- 拖动缩略图左侧手柄手动调整任意页面顺序。
- 将 **排序方式** 切换为 **按名称**（非常适合按 page-01.jpg、page-02.jpg 编号的扫描件）或 **按大小**。
- 在右侧实时预览页面效果后再导出。

如果手机拍摄的照片出现横屏或倒置，建议先用 [旋转图片](/rotate-image) 纠偏，或用 [裁剪图片](/crop-image) 裁去桌面杂物，让页面看起来像专业扫描件。

### 2. 选择合适的纸张尺寸、方向与图片适配模式

不同场景的图片对应不同的 PDF 版面参数，可参考下表快速设定：

| 转换内容 | 纸张尺寸 | 页面方向 | 边距 | 图片适配 | 实用建议 |
|---|---|---|---|---|---|
| **扫描文档、表单、合同** | A4（国内/欧洲/亚洲常用）或 Letter（北美） | 纵向（Portrait） | 小（10 mm）或标准（20 mm） | 适应页面（Fit to page） | 开启 **统一所有页面大小** |
| **手机照片或报销发票** | A4 或 Letter | 纵向（横向照片选横向） | 标准（20 mm） | 适应页面 | 勾选 **将文件名作为图注** 方便核对明细 |
| **界面截图与演示文稿导出** | Letter 或 A4 | 横向（Landscape） | 小（10 mm） | 适应页面 | 尽量保留 PNG 原图，文字更锐利 |
| **满版摄影/作品集** | A4 或 Letter | 与照片比例一致 | 小（10 mm） | 填充页面（Fill page） | 使用 **填充页面** 时留意边缘是否被裁切 |
| **小图标或按原比例展示的示意图** | A4 或 Letter | 纵向 | 标准（20 mm） | 原始大小（Actual size） | 避免小图被强行放大导致模糊 |

**图片适配模式说明：**

- **适应页面（Fit to page）：** 将图片完整缩放在页边距以内，绝不裁掉任何画面内容，是合同、证件和截图最稳妥的默认选项。
- **填充页面（Fill page）：** 拉伸或裁剪图片以铺满可打印区域，适合纯视觉画册，但不适合文字贴近边缘的文档。
- **原始大小（Actual size）：** 按原像素尺寸放置，不会把小截图强行拉大变糊。

### 3. 设置间距、文件名图注与体积压缩

在 **更多选项** 中有三个非常实用的开关：

- **将图片文件名添加为图注：** 在每张图片下方印出文件名，整理按日期命名的票据（如 2026-11-01-hotel.jpg）或设计稿版本时非常高效。
- **统一所有页面大小：** 当你把竖屏手机扫描件和横屏电脑截图混排时，保持全篇页面框一致。
- **压缩 PDF：** 在生成 PDF 的同时优化文件体积，轻松适配邮件和系统上传上限。

## 常见输入格式说明：JPG、PNG、WebP、GIF 与 HEIC

NanoImage 的 [图片转 PDF](/image-to-pdf) 支持直接在浏览器中导入 **JPG、PNG、WebP、GIF、BMP 和 TIFF**：

- **JPG / JPEG：** 最适合相机照片、纸质扫描件和证件复印件，在画质自然的同时体积更可控。
- **PNG：** 最适合网页截图、电子收据和含锐利文字的图表；透明 PNG 区域在 PDF 中会呈现为干净的纯白纸底。
- **WebP：** 从现代网站保存的 WebP 图片可直接转入 PDF，无需额外借助桌面软件。
- **iPhone HEIC 照片：** 不少在线转换器不支持 .heic 或强制上传云端。若你的浏览器暂不直接解码 HEIC，可先用本地的 [HEIC 转 JPG](/heic-to-jpg) 快速转换，再合并成 PDF。

## 为什么敏感文件更需要浏览器本地转换？

人们搜索“图片转 PDF”时，转换的往往不是风景照，而是 **护照、身份证、驾驶证、签字合同、银行流水、医疗票据以及公司内部截图**。

绝大多数传统在线 PDF 网站采用 **服务器端处理**：文件必须经过网络传到远程服务器，在临时目录等待 1–2 小时后才被清理，而且常把批量张数或每日次数锁在付费套餐之后。

使用 NanoImage 则完全不同：

- **文件不离开你的设备：** 排序、排版渲染和 PDF 封装全部在浏览器内存中完成。
- **免注册、无邮箱绑定：** 保存两页证件文件不必交出个人联系方式。
- **更完善的隐私工作流：** 处理高度敏感的文件前，还可以先用 [移除 EXIF](/remove-exif) 清除隐藏的 GPS 定位与相机参数，或用 [模糊图片](/blur-image)、[像素化图片](/pixelate-image) 遮挡账号和人脸，再导出为 PDF。

## 如何把图片生成的 PDF 控制在 1MB 或 2MB 以内？

手机拍摄的一张 1200 万像素照片往往就有 4–6 MB。如果直接把十张原图合进 PDF，成品动辄超过 40 MB，几乎所有上传系统都会拒收。

想在保持文字清晰的前提下满足 1MB、2MB 或 5MB 限制：

1. **先缩小过大原图：** 用 [调整图片尺寸](/resize-image) 将长边调整为 **1400–1800 px**，对于 A4 阅览与网页审核而言文字已经足够清晰，体积却能大幅下降。
2. **批量预处理图片体积：** 组装 PDF 前先用 [批量压缩](/batch-compress) 或 [压缩图片](/compress-image) 瘦身。
3. **勾选压缩选项：** 在 [图片转 PDF](/image-to-pdf) 面板开启 **压缩 PDF** 后再点击转换。

## 浏览器工具 vs 系统自带功能（客观对比）

如果你只是临时在单台电脑上转一张图，系统自带功能也能胜任；不同方案的适用边界如下：

| 方案 | 最适合场景 | 局限性 |
|---|---|---|
| **NanoImage** [图片转 PDF](/image-to-pdf) | 跨平台（Windows、Mac、iPhone、Android），JPG/PNG/WebP 混排，精细 A4/Letter 边距、图注、排序，且零服务器上传 | 单次最多 30 张图片；不含 OCR 文字识别（无法直接复制图内文字） |
| **macOS 预览（Preview）** | Mac 本地单机快速打印或合并图片 | 不同尺寸图片混排时边距与缩放控制较繁琐；仅限 Mac |
| **Windows 打印为 PDF** | Windows 本地快速转换单张图片 | 多图排序不直观，边距和纸张留白不易统一 |
| **iPhone 文件 App（创建 PDF）** | iOS“文件”内两步快速生成 | 几乎无法控制纸张规格、边距、图注或压缩率 |

## 常见避坑提示

- **直接转换模糊或歪斜照片：** 转为 PDF 并不会让模糊文字变清晰。请在均匀光线下拍摄，用 [裁剪图片](/crop-image) 去掉多余背景并旋转摆正后再导出。
- **混淆“图片转 PDF”与 OCR：** 把图片转成 PDF 后，文字仍属于图像层，可以正常阅读与打印，但如需选中复制文字，必须额外经过 OCR 识别。
- **文字文档误选“填充页面”：** 当图片长宽比与 A4/Letter 不一致时，填充页面会裁掉边缘内容。合同、发票和证件请务必选 **适应页面（Fit to page）**。
- **直接发送未压缩的 4K 扫描件：** 门户网站通常限制 2–5 MB，记得先调整尺寸或启用 **压缩 PDF**。

## 常见问题解答

### 如何把多张 JPG 图片合并成一个 PDF？

打开 [图片转 PDF](/image-to-pdf)，上传最多 30 张 JPG（或与 PNG、WebP 混选），拖拽缩略图排好页序，选择 A4 或 Letter 后点击 **转换为 PDF**，所有页面就会合并为单个可下载的 PDF 文件。

### PNG 转 PDF 会降低画质或让透明背景变黑吗？

不会。将 PNG 截图或图标上传到 [图片转 PDF](/image-to-pdf)，选择 **适应页面**（小尺寸 UI 图可选 **原始大小**）。PNG 的透明区域会自动放在纯净的白色 PDF 纸底上，文字和 Logo 依然清晰易读。

### NanoImage 会把我的图片上传到服务器吗？

不会。所有排序、排版渲染与 PDF 生成都在你的浏览器本地执行，文件全程不离开电脑或手机，也没有注册要求或水印。

### iPhone 和 Android 手机能用吗？

可以。在 iOS Safari 或 Android Chrome 中打开 [图片转 PDF](/image-to-pdf)，从相册或文件夹选图、排序并设置页面后，即可直接把生成的 PDF 下载到手机本地。

### 为什么生成的 PDF 文件体积很大？

手机相机拍出的原始分辨率非常高（常达到 3000 × 4000 px 以上），多张原图直接合并会把全部像素打包进 PDF。可以在设置面板勾选 **压缩 PDF**，或先通过 [调整图片尺寸](/resize-image) 和 [批量压缩](/batch-compress) 处理源图。

### 转换后的 PDF 里的文字可以搜索或复制吗？

不能。将光栅图片（JPG、PNG、WebP）转为 PDF 本质上是把图像嵌入 PDF 页面，外观整洁且便于打印，但若要让照片里的文字可搜索或复制，需要专门的光学字符识别（OCR）工具。

## 总结

把照片、扫描件和截图整理成一份 PDF，不该以把私密文件上传到未知服务器或被每日两次的免费额度卡脖子为代价。保持流程简单：先在本地用 [旋转图片](/rotate-image)、[裁剪图片](/crop-image) 或 [移除 EXIF](/remove-exif) 整理好画面与隐私，再通过 [图片转 PDF](/image-to-pdf) 一次性合并最多 30 张图片即可。`,
  },

  'zh-TW': {
    category: '技巧',
    title: '線上將圖片轉成 PDF：免費、私密、免上傳伺服器',
    excerpt: '直接在瀏覽器將 JPG、PNG、WebP 或 GIF 照片合併轉換為整齊的多頁 PDF。自由拖曳排序、設定 A4 或 Letter 邊距，敏感掃描件全程留在本機。',
    readTime: '8 分鐘閱讀',
    metaDescription: '免費線上圖片轉 PDF，無需上傳檔案至伺服器。完整教學：多圖合併排序、A4/Letter 版面與邊距設定、檔案壓縮及隱私保護。',
    body: `把報銷收據、證件照片、租屋合約或多張螢幕截圖拆成十幾個圖片附件寄出既凌亂又容易被系統擋下——許多學校、人資與政府入口網站甚至直接拒絕 JPG 或 PNG 上傳。將多張圖片轉換為單一 PDF 文件，不僅能鎖定頁面順序、統一列印紙張尺寸（如 A4 或 US Letter），也能整合成一份方便傳送與歸檔的文件。

多數線上轉換器要求你將照片上傳到遠端伺服器，並承諾一兩小時後刪除——或是限制未登入的免費用戶每天只能使用兩次。**NanoImage 的** [圖片轉 PDF](/image-to-pdf) **工具完全在你的瀏覽器本地執行。** 所有照片、掃描件與截圖都不會離開你的裝置，無廣告、免註冊，也沒有每日次數限制。

## 快速上手：4 步驟完成圖片轉 PDF

1. 在電腦或手機瀏覽器開啟 [圖片轉 PDF](/image-to-pdf)。
2. 拖入或選取最多 **30 張圖片**（支援 JPG、PNG、WebP、GIF、BMP、TIFF，也可在同一份 PDF 中混用格式）。
3. 拖曳縮圖設定頁面順序（或依 **名稱** / **大小** 排序），再選擇 **頁面大小**（**A4** 或 **Letter**）、**方向**、**邊距**與**圖片適配方式**。
4. 點擊 **轉換為 PDF** 並立即下載檔案。

## 為什麼轉成 PDF 比直接傳原圖更好？

原始圖片格式是為螢幕與相機設計，並不適合多頁文件傳遞：

- **1 個檔案取代十幾個附件：** 把收據、作業頁或設計稿整合成有順序的單一 PDF，不再洗版收件匣。
- **跨裝置列印一致：** PDF 明確規範紙張尺寸（A4 為 210 × 297 mm，US Letter 為 8.5 × 11 吋）、邊距與方向，列印時不會意外裁邊。
- **符合入口網站格式規範：** 簽證系統、大學作業繳交平台、報稅與請款系統通常強制要求 **.pdf**。
- **混合格式整合：** 可將相機 JPG、介面截圖 PNG 與網站下載的 WebP 放進同一份乾淨文件。

## 分步教學：每次都輸出整齊版面

開啟 [圖片轉 PDF](/image-to-pdf)，匯出前依照以下三個檢查步驟設定版面，即可避開頁面橫躺、邊緣被裁與檔案過大等常見問題。

### 1. 上傳並排好頁面順序

將檔案拖曳到上傳區，或點擊 **新增更多圖片**。預設依上傳順序排列，你也可以：

- 拖曳縮圖上的拖把圖示手動調整順序。
- 將 **排序方式** 切換為 **名稱**（適合 page-01.jpg、page-02.jpg 等編號檔）或 **大小**。
- 在右側即時預覽頁面效果後再產生 PDF。

若手機拍出的照片方向歪斜，先用 [旋轉圖片](/rotate-image) 轉正，或用 [裁切圖片](/crop-image) 去除桌面背景，讓文件更像正式掃描檔。

### 2. 挑選合適的紙張大小、方向與適配模式

不同用途的圖片適用不同設定，可參考下表：

| 轉換內容 | 頁面大小 | 方向 | 邊距 | 圖片適配 | 實用建議 |
|---|---|---|---|---|---|
| **掃描文件、表單、合約** | A4 或 Letter | 直向（Portrait） | 小（10 mm）或標準（20 mm） | 適應頁面（Fit to page） | 開啟 **統一所有頁面大小** |
| **手機照片或收據** | A4 或 Letter | 直向（橫拍照片選橫向） | 標準（20 mm） | 適應頁面 | 勾選 **將圖片檔名作為圖說** 方便對帳 |
| **介面截圖與簡報匯出** | Letter 或 A4 | 橫向（Landscape） | 小（10 mm） | 適應頁面 | 保留 PNG 輸入以維持文字銳利 |
| **滿版攝影作品集** | A4 或 Letter | 配合照片比例 | 小（10 mm） | 填滿頁面（Fill page） | 留意 **填滿頁面** 邊緣是否被裁切 |
| **小圖示或原比例示意圖** | A4 或 Letter | 直向 | 標準（20 mm） | 原始大小（Actual size） | 避免小圖強行放大而模糊 |

**圖片適配模式說明：**

- **適應頁面（Fit to page）：** 將整張圖片等比例縮放至邊距內，不裁切任何細節，是文件、證件與截圖最安全的預設值。
- **填滿頁面（Fill page）：** 延伸或裁切圖片以填滿版面，適合視覺作品集，但不建議用於文字靠近邊緣的文件。
- **原始大小（Actual size）：** 以原始像素放置，避免將小截圖強行放大變糊。

### 3. 控制間距、圖說與壓縮

在 **更多選項** 裡有三個實用的設定：

- **將圖片檔名作為圖說：** 在每張圖下方印出檔名，整理依日期命名的收據（如 2026-11-01-hotel.jpg）或設計修訂版時特別好用。
- **統一所有頁面大小：** 當你同時混排直式手機掃描件與寬螢幕電腦截圖時，可保持頁面框線一致。
- **壓縮 PDF：** 在產生 PDF 的當下減輕檔案重量，輕鬆符合信箱或表單容量限制。

## 圖片格式解析：JPG、PNG、WebP、GIF 與 HEIC

NanoImage 的 [圖片轉 PDF](/image-to-pdf) 直接支援 **JPG、PNG、WebP、GIF、BMP 與 TIFF**：

- **JPG / JPEG** 適合相機照片、紙本掃描與證件影本，在畫質自然的前提下維持合理容量。
- **PNG** 適合螢幕截圖、網頁電子收據與銳利線條圖表；PNG 透明背景在 PDF 中會呈現為乾淨的白底。
- **WebP** 可直接轉換，無需先透過桌面軟體另存。
- **iPhone HEIC 照片：** 許多線上工具不支援 .heic 或強迫上傳雲端。若瀏覽器無法直接解碼 HEIC，先用本機工具 [HEIC 轉 JPG](/heic-to-jpg) 轉換後，即可快速合併成 PDF。

## 為什麼敏感文件更需要本機轉換？

搜尋圖片轉 PDF 工具時，大家處理的往往不是旅遊風景照，而是 **護照、身分證、簽署合約、銀行對帳單、醫療收據或公司內部截圖**。

多數熱門線上 PDF 網站採用 **伺服器端處理**：檔案必須經由網路傳至遠端伺服器暫存（通常 1–2 小時後刪除），且常將批次數量或每日次數綁定付費方案。

在 NanoImage：

- **檔案不離開你的裝置：** 排序、版面算圖與 PDF 封裝全在瀏覽器記憶體完成。
- **免帳號、免電子郵件：** 儲存兩頁文件不需要交出聯絡資訊。
- **更安心的隱私流程：** 若文件高度機密，可先用 [移除 EXIF](/remove-exif) 清除 GPS 與相機資訊，或用 [模糊圖片](/blur-image)、[像素化圖片](/pixelate-image) 遮蔽帳號與人臉，再匯出 PDF。

## 如何將圖片生成的 PDF 控制在 1MB 或 2MB 以下？

一張 1200 萬畫素的手機照片就可能重達 4–6 MB，若把十張原圖直接合併成 PDF，檔案很容易超過 40 MB 而遭上傳系統退件。

要在維持文字可讀的同時符合 1MB、2MB 或 5MB 上限：

1. **先縮小過大照片：** 用 [調整圖片尺寸](/resize-image) 將長邊縮至 **1400–1800 px**，對 A4 瀏覽與系統審核已足夠清晰，容量卻能大幅縮減。
2. **預先壓縮來源圖檔：** 合併前先透過 [批次壓縮](/batch-compress) 或 [壓縮圖片](/compress-image) 減重。
3. **開啟壓縮開關：** 在 [圖片轉 PDF](/image-to-pdf) 勾選 **壓縮 PDF** 後再按下轉換。

## 瀏覽器工具 vs 系統內建功能（客觀比較）

若你只是偶爾在單一裝置處理單張圖片，系統內建工具也能完成；以下整理各自適用場景：

| 方式 | 最適用情境 | 限制 |
|---|---|---|
| **NanoImage** [圖片轉 PDF](/image-to-pdf) | 跨平台（Windows、Mac、iPhone、Android）、混排 JPG/PNG/WebP、精準 A4/Letter 邊距、圖說、排序，且零伺服器上傳 | 單次上限 30 張；不提供 OCR 文字辨識 |
| **macOS 預覽程式（Preview）** | Mac 本機快速列印或合併圖片 | 混排不同尺寸圖片時邊距控制較繁瑣；僅限 Mac |
| **Windows 列印成 PDF** | Windows 本機轉換單張圖片 | 多圖排序不便且邊距不易統一 |
| **iPhone 檔案 App（製作 PDF）** | iOS「檔案」內快速兩步驟產生 | 幾乎無法調整紙張大小、邊距、圖說或壓縮 |

## 常見錯誤與避坑

- **直接轉換模糊或歪斜照片：** 轉成 PDF 不會讓模糊字體變銳利。請在均勻光線下拍攝，先用 [裁切圖片](/crop-image) 去除多餘桌面並轉正方向。
- **混淆圖片轉 PDF 與 OCR：** 將照片轉為 PDF 後內容仍為圖像頁面，可正常閱讀列印，但無法直接反白複製文字，需另外使用 OCR 工具。
- **文字文件誤用「填滿頁面」：** 當圖片長寬比與 A4/Letter 不同時，填滿頁面會裁掉邊緣字句。合約與收據請選擇 **適應頁面（Fit to page）**。
- **直接寄出未壓縮的 4K 掃描檔：** 許多表單限制 2–5 MB，匯出前請先縮圖或勾選 **壓縮 PDF**。

## 常見問題

### 如何把多張 JPG 圖片合併成一份 PDF？

開啟 [圖片轉 PDF](/image-to-pdf)，上傳最多 30 張 JPG（或混搭 PNG、WebP），拖曳縮圖排好順序，選擇 A4 或 Letter 並點擊 **轉換為 PDF**，即可下載合併後的單一 PDF。

### PNG 轉 PDF 會變模糊或讓透明背景變黑嗎？

不會。將 PNG 截圖或圖形上傳至 [圖片轉 PDF](/image-to-pdf)，選擇 **適應頁面**（小尺寸介面圖可選 **原始大小**）。PNG 透明區域會自動落在乾淨的白色 PDF 底紙上，文字與 Logo 依舊清晰。

### NanoImage 會把圖片上傳到伺服器嗎？

不會。排序、版面配置與 PDF 產生全部在你的瀏覽器本地進行，檔案不會離開電腦或手機，也無需註冊或被加上浮水印。

### iPhone 與 Android 手機可以使用嗎？

可以。在 iOS Safari 或 Android Chrome 開啟 [圖片轉 PDF](/image-to-pdf)，從相簿或檔案選圖、排序並設定紙張後，即可直接下載 PDF 至手機。

### 為什麼產生的 PDF 檔案這麼大？

手機相機預設解析度極高（常見 3000 × 4000 px 以上），直接合併多張未縮圖的照片會將所有像素寫入 PDF。請開啟設定面板的 **壓縮 PDF**，或先用 [調整圖片尺寸](/resize-image) 與 [批次壓縮](/batch-compress) 處理原圖。

### 轉出的 PDF 裡面的文字可以搜尋或複製嗎？

不行。把點陣圖（JPG、PNG、WebP）轉成 PDF 是將圖像嵌入 PDF 頁面，方便閱讀與列印；若需要搜尋或複製照片中的文字，則需另外進行光學字元辨識（OCR）。

## 總結

把照片、掃描件和截圖整理成一份 PDF，不需要冒險將私人文件上傳到陌生伺服器，也不用被每日兩次的付費牆阻擋。先在本地利用 [旋轉圖片](/rotate-image)、[裁切圖片](/crop-image) 或 [移除 EXIF](/remove-exif) 整理畫面與隱私，再用 [圖片轉 PDF](/image-to-pdf) 一次合併最多 30 張圖片即可完成。`,
  },

  ja: {
    category: 'ヒント',
    title: '画像を PDF にオンライン変換する方法（無料・サーバーアップロード不要）',
    excerpt: 'JPG・PNG・WebP・GIF 画像をブラウザ内でそのまま複数ページの PDF に変換。ドラッグで並び替え、A4/Letter や余白を設定でき、機密書類も外部サーバーに送信しません。',
    readTime: '8分で読める',
    metaDescription: 'JPG・PNG・WebP・GIF 画像をアップロード不要で無料 PDF 変換。並び替え、A4/Letter 用紙サイズ、余白調整、容量圧縮とプライバシー保護の手順を解説。',
    body: `レシート、本人確認書類、賃貸契約書、複数枚のスクリーンショットを 10 枚以上の画像ファイルのまま添付すると煩雑になり、学校・人事・行政ポータルでは JPG や PNG のアップロード自体が拒否されることも珍しくありません。画像を 1 つの PDF に変換すれば、ページ順序を固定し、A4 や US Letter などの印刷サイズを揃えた共有しやすいドキュメントにまとめられます。

多くのオンライン変換サイトは、画像をリモートサーバーへアップロードして「1〜2 時間後に削除します」と案内したり、アカウント未登録だと 1 日 2 回までに制限したりします。**NanoImage の** [画像を PDF に](/image-to-pdf) **はブラウザ内で完全に完結します。** 写真もスキャンも端末から外部へ送信されず、広告・登録・回数制限は一切ありません。

## クイック手順：4 ステップで画像を PDF に変換

1. パソコンまたはスマホで [画像を PDF に](/image-to-pdf) を開きます。
2. 最大 **30 枚** の画像をドロップまたは選択します（JPG、PNG、WebP、GIF、BMP、TIFF に対応し、混在も可能です）。
3. サムネイルをドラッグしてページ順を調整し（**名前** や **サイズ** 順の並び替えも可）、**用紙サイズ**（**A4** または **Letter**）、**向き**、**余白**、**フィット方法** を選びます。
4. **PDF に変換** をクリックしてすぐダウンロードします。

## 画像のまま送らず PDF に変換するメリット

画像ファイルは画面表示やカメラ撮影向けであり、複数ページの書類提出には向いていません。

- **15 通の添付を 1 ファイルに集約：** 領収書や課題、デザイン案を正しい順番の 1 つの PDF にまとめられます。
- **どの端末でも同じレイアウトで印刷：** 用紙寸法（A4: 210 × 297 mm、US Letter: 8.5 × 11 インチ）と余白が固定されるため、端が切れるトラブルを防げます。
- **提出ポータルの要件に対応：** ビザ申請、大学レポート、経費精算や税務システムでは **.pdf** 指定が一般的です。
- **異なる形式を混在可能：** スマホ写真の JPG、UI スクショの PNG、WebP 画像を 1 冊にまとめられます。

## ステップ別ガイド：毎回きれいなレイアウトに仕上げるコツ

[画像を PDF に](/image-to-pdf) で書き出す前に次の 3 点を確認すると、横向きページ・文字切れ・ファイル肥大化を防げます。

### 1. アップロードしてページ順を整える

ドロップゾーンへ画像を入れるか **画像を追加** をクリックします。デフォルトはアップロード順ですが、次の調整が可能です。

- サムネイルのハンドルをドラッグして手動で並び替え。
- **並び替え** を **名前**（page-01.jpg、page-02.jpg など連番ファイルに最適）または **サイズ** に変更。
- 右側のライブプレビューで 1 ページ目の見え方を確認。

スマホ写真が横向きになっている場合は、先に [画像を回転](/rotate-image) で向きを直し、[画像を切り抜く](/crop-image) で机の映り込みを切り落とすとスキャン品質が上がります。

### 2. 用紙サイズ・向き・フィット方法を選ぶ

用途に合わせて以下の組み合わせを基準にしてください。

| 変換対象 | 用紙サイズ | 向き | 余白 | 画像のフィット | ワンポイント |
|---|---|---|---|---|---|
| **スキャン書類・申請書・契約書** | A4 または Letter | 縦（Portrait） | 小（10 mm）または標準（20 mm） | ページに合わせる（Fit to page） | **全ページを同じサイズにする** を有効化 |
| **スマホ写真・領収書** | A4 または Letter | 縦（横長写真は横） | 標準（20 mm） | ページに合わせる | 経費整理には **ファイル名をキャプションとして追加** が便利 |
| **UI スクショ・スライド書き出し** | Letter または A4 | 横（Landscape） | 小（10 mm） | ページに合わせる | 文字をくっきり保つため PNG 入力を推奨 |
| **全面写真ポートフォリオ** | A4 または Letter | 写真の縦横に合わせる | 小（10 mm） | ページを満たす（Fill page） | **ページを満たす** は端のトリミングに注意 |
| **小アイコン・原寸図解** | A4 または Letter | 縦 | 標準（20 mm） | 原寸（Actual size） | 小さい画像の拡大ぼやけを防止 |

**画像のフィット設定の違い：**

- **ページに合わせる（Fit to page）：** 余白内に画像全体を収め、端を切り落としません。書類や本人確認資料に最も安全な標準設定です。
- **ページを満たす（Fill page）：** 印刷可能領域いっぱいに拡大・トリミングします。写真集には向きますが、文字が端に近い書類は切れる恐れがあります。
- **原寸（Actual size）：** 小さいスクリーンショットを無理に拡大せず、そのままの解像度で配置します。

### 3. 余白間隔・キャプション・圧縮を調整する

**詳細設定** の 3 つのトグルが実務で役立ちます。

- **画像ファイル名をキャプションとして追加：** 各画像の下にファイル名を印字します。日付入りレシート（2026-11-01-hotel.jpg）やデザイン案の比較に便利です。
- **全ページを同じサイズにする：** 縦長のスマホスキャンと横長の PC スクショを混ぜてもページの大きさを均一に保ちます。
- **PDF を圧縮：** 作成と同時にデータ容量を抑え、メールや提出フォームの上限に合わせます。

## 対応フォーマット：JPG・PNG・WebP・GIF・HEIC の違い

NanoImage の [画像を PDF に](/image-to-pdf) は **JPG、PNG、WebP、GIF、BMP、TIFF** にそのまま対応しています。

- **JPG / JPEG：** カメラ写真や書類スキャンに最適で、自然な階調と扱いやすい容量を両立します。
- **PNG：** スクリーンショットや Web 領収書、シャープな図解に最適。透過部分はきれいな白い用紙背景として配置されます。
- **WebP：** Web サイトから保存した画像もデスクトップアプリなしでそのまま PDF 化できます。
- **iPhone の HEIC 写真：** 多くのオンライン変換サイトは .heic 非対応かサーバー送信を要求します。ブラウザで直接読めない場合は、先にローカルの [HEIC を JPG に変換](/heic-to-jpg) を通してから数秒で PDF にまとめられます。

## なぜ機密書類ほどローカル処理が重要なのか

「画像 PDF 変換」を検索する人の多くは、風景写真ではなく **パスポート、運転免許証、署名済み契約書、銀行明細、医療費領収書、社内画面スクショ** を扱っています。

一般的なオンライン PDF サービスの多くは **サーバー処理型** のため、ファイルがネットワーク経由で外部クラウドへ送信され、削除ジョブが走るまで（通常 1〜2 時間）一時保管されます。

NanoImage の場合：

- **ファイルは端末から出ません：** 並び替えから PDF 生成まですべてブラウザのメモリ上で処理されます。
- **登録・メールアドレス不要：** 2 ページの書類を保存するためだけに連絡先を渡す必要がありません。
- **さらに安全な前処理：** 機密性が高い書類は、PDF 化の前に [EXIF を削除](/remove-exif) で位置情報・カメラ情報を消したり、[画像をぼかす](/blur-image) や [画像をピクセル化](/pixelate-image) で口座番号や顔を隠したりできます。

## 画像ベースの PDF を 1MB や 2MB 以下に抑える方法

1200 万画素のスマホ写真は 1 枚で 4〜6 MB になることがあります。そのまま 10 枚結合すると 40 MB を超え、提出フォームで確実にエラーになります。

文字の読みやすさを保ったまま 1MB・2MB・5MB 制限に収める手順：

1. **先に大きすぎる写真を縮小する：** [画像サイズ変更](/resize-image) で長辺を **1400〜1800 px** 程度に落とすと、A4 表示で十分読めるまま容量を劇的に減らせます。
2. **ソース画像を一括圧縮する：** PDF 化する前に [一括圧縮](/batch-compress) や [画像を圧縮](/compress-image) で軽くします。
3. **PDF 圧縮を有効化する：** [画像を PDF に](/image-to-pdf) の **PDF を圧縮** にチェックを入れて変換します。

## ブラウザツール vs OS 標準機能（率直な比較）

1 台の端末で 1 枚だけ変換するなら OS 標準機能も手軽です。用途ごとの違いを整理します。

| 方法 | 向いている用途 | 弱点 |
|---|---|---|
| **NanoImage** [画像を PDF に](/image-to-pdf) | Windows / Mac / iPhone / Android 共通、JPG・PNG・WebP 混在、A4/Letter と余白の精密指定、キャプション、サーバー送信なし | 1 回最大 30 枚まで。OCR によるテキスト選択化は非対応 |
| **macOS プレビュー** | Mac 内だけで完結する簡易 PDF 書き出し・結合 | 異なる画像サイズの混在時に余白や拡大率が扱いにくい（Mac 専用） |
| **Windows 印刷（PDF 出力）** | Windows で単体画像をサッと PDF 化 | 複数枚の並び順や余白調整が直感的でない |
| **iPhone ファイルアプリ（PDF を作成）** | iOS 内で 2 タップで作成したいとき | 用紙サイズ、余白、キャプション、圧縮率の細かな制御がほぼ不可 |

## よくある失敗と回避策

- **ピンボケ・斜め写真をそのまま PDF にする：** PDF 化しても文字は鮮明になりません。明るい場所で撮影し、[画像を切り抜く](/crop-image) と [画像を回転](/rotate-image) で整えてから変換しましょう。
- **「画像から PDF」と OCR を混同する：** 画像を PDF にしても、写真内の文字をテキストとしてコピーするには別途 OCR 処理が必要です。
- **文字中心の書類で「ページを満たす」を選ぶ：** アスペクト比が違うと端の文字が切れます。必ず **ページに合わせる（Fit to page）** を使ってください。
- **無圧縮の 4K スキャンを送る：** 多くのポータルは 2〜5 MB 上限です。事前にリサイズまたは **PDF を圧縮** をオンにしましょう。

## よくある質問

### 複数の JPG 画像を 1 つの PDF にまとめるには？

[画像を PDF に](/image-to-pdf) を開き、最大 30 枚の JPG（PNG や WebP との混在も可）をアップロードします。サムネイルをドラッグして順番を整え、A4 または Letter を選んで **PDF に変換** をクリックすると 1 冊の PDF としてダウンロードできます。

### PNG を PDF に変換すると画質が落ちたり透過部分が黒くなったりしますか？

いいえ。[画像を PDF に](/image-to-pdf) に PNG を入れて **ページに合わせる**（小さな UI 画像は **原寸**）を選べば鮮明に出力されます。PNG の透過部分は白い用紙背景として描画されるため、ロゴや文字も読みやすく保たれます。

### 画像はサーバーにアップロードされますか？

いいえ。並び替え、レイアウト処理、PDF 生成はすべてお使いのブラウザ上でローカル実行されます。端末の外にファイルが出ることはなく、登録や透かしもありません。

### iPhone や Android でも使えますか？

はい。iOS の Safari や Android の Chrome から [画像を PDF に](/image-to-pdf) を開き、写真ライブラリから画像を選択して並び替え、そのまま端末へ PDF を保存できます。

### 生成した PDF のファイルサイズが大きくなる理由は？

スマホカメラの解像度は非常に高く（3000 × 4000 px 以上）、そのまま複数枚を結合すると全ピクセルが PDF に格納されます。設定の **PDF を圧縮** を有効にするか、あらかじめ [画像サイズ変更](/resize-image) と [一括圧縮](/batch-compress) で調整してください。

### 変換した PDF 内の文字を検索・コピーできますか？

できません。画像（JPG・PNG・WebP）を PDF に変換すると画像ページとして埋め込まれます。閲覧・印刷は問題なく行えますが、画像内の文字を検索・コピーするには光学文字認識（OCR）が必要です。

## まとめ

写真やスキャン、スクリーンショットを 1 つの PDF にまとめるために、見知らぬサーバーへ機密書類を送ったり、1 日 2 回の無料制限に悩まされたりする必要はありません。まずはローカルで [画像を回転](/rotate-image)・[画像を切り抜く](/crop-image)・[EXIF を削除](/remove-exif) で整え、[画像を PDF に](/image-to-pdf) で最大 30 枚までスマートに結合しましょう。`,
  },

  ko: {
    category: '팁',
    title: '이미지를 PDF로 온라인 변환하는 방법 (무료 · 개인정보 보호 · 서버 업로드 없음)',
    excerpt: 'JPG, PNG, WebP, GIF 사진을 브라우저에서 바로 깔끔한 다중 페이지 PDF로 합치세요. 드래그로 순서 변경, A4/Letter 여백 설정까지 외부 서버 업로드 없이 로컬에서 처리됩니다.',
    readTime: '8분 읽기',
    metaDescription: 'JPG, PNG, WebP, GIF 이미지를 서버 업로드 없이 무료로 PDF 변환하세요. 페이지 정렬, A4/Letter 크기·여백 설정, 용량 줄이기 및 보안 팁 완벽 정리.',
    body: `영수증 스캔본, 신분증 사본, 임대차 계약서, 또는 여러 장의 화면 캡처를 이미지 첨부파일 10개로 나눠 보내면 보기도 불편하고, 학교·인사·공공기관 포털에서는 JPG나 PNG 파일 자체를 거부하는 경우가 많습니다. 이미지를 하나의 PDF로 변환하면 페이지 순서가 고정되고 A4나 US Letter 같은 인쇄 규격이 통일되어 훨씬 깔끔하게 공유할 수 있습니다.

대부분의 온라인 변환 사이트는 파일을 원격 서버에 업로드한 뒤 1~2시간 뒤에 삭제한다고 안내하거나, 비회원 무료 사용을 하루 2회로 제한합니다. **NanoImage의** [이미지를 PDF로](/image-to-pdf) **변환기는 브라우저 내부에서만 실행됩니다.** 사진, 스캔 문서, 스크린샷이 기기를 벗어나지 않으며 광고·가입·일일 횟수 제한이 전혀 없습니다.

## 빠른 요약: 4단계로 이미지를 PDF로 변환하기

1. PC 또는 모바일에서 [이미지를 PDF로](/image-to-pdf)를 엽니다.
2. 최대 **30장의 이미지**를 드래그하거나 선택합니다 (JPG, PNG, WebP, GIF, BMP, TIFF 지원 및 혼합 가능).
3. 썸네일을 드래그해 순서를 맞추고(**이름** 또는 **크기**순 정렬 가능), **페이지 크기**(**A4** 또는 **Letter**), **방향**, **여백**, **이미지 맞춤**을 선택합니다.
4. **PDF로 변환**을 눌러 바로 다운로드합니다.

## 원본 사진 대신 PDF로 변환해야 하는 이유

일반 이미지 파일은 화면 감상과 촬영용 포맷이라 다중 페이지 문서 작업에는 적합하지 않습니다.

- **첨부파일 15개를 1개로 압축 정리:** 영수증, 과제, 시안 이미지를 순서대로 정렬된 PDF 한 파일로 보낼 수 있습니다.
- **모든 기기에서 일관된 인쇄:** PDF는 정확한 용지 크기(A4: 210 × 297 mm, US Letter: 8.5 × 11 in)와 여백을 지정해 인쇄 시 가장자리가 잘리지 않습니다.
- **포털 제출 규격 충족:** 비자 포털, 대학 과제 시스템, 세금 및 경비 처리 시스템은 스마트폰 촬영본이라도 **.pdf** 제출을 요구합니다.
- **여러 포맷 혼합 가능:** 카메라 JPG, UI 캡처 PNG, 웹에서 받은 WebP를 한 문서에 자연스럽게 묶을 수 있습니다.

## 단계별 가이드: 매번 깔끔한 PDF 레이아웃 만들기

[이미지를 PDF로](/image-to-pdf)에서 내보내기 전에 아래 3가지 설정을 점검하면 옆으로 누운 페이지, 글자 잘림, 과도한 파일 용량 문제를 한 번에 막을 수 있습니다.

### 1. 업로드 및 정확한 페이지 순서 정렬

업로드 영역에 파일을 끌어다 놓거나 **이미지 추가**를 누르세요. 기본 순서는 업로드 순서이며 다음 기능을 지원합니다.

- 썸네일 핸들을 드래그해 원하는 위치로 직접 이동.
- **정렬 기준**을 **이름**(page-01.jpg, page-02.jpg 등 번호가 매겨진 파일에 적합) 또는 **크기**로 전환.
- 오른쪽 실시간 미리보기에서 페이지 구도를 즉시 확인.

스마트폰 사진이 옆으로 회전되어 있다면 먼저 [이미지 회전](/rotate-image)으로 방향을 바로잡고, [이미지 자르기](/crop-image)로 책상 배경을 정리하면 실제 스캔본처럼 깔끔해집니다.

### 2. 용지 크기, 방향, 이미지 맞춤 선택

문서 성격에 맞춰 아래 표의 조합을 참고하세요.

| 변환할 이미지 유형 | 페이지 크기 | 방향 | 여백 | 이미지 맞춤 | 추가 팁 |
|---|---|---|---|---|---|
| **스캔 문서, 신청서, 계약서** | A4 또는 Letter | 세로(Portrait) | 작게(10 mm) 또는 보통(20 mm) | 페이지에 맞추기(Fit to page) | **모든 페이지 크기 동일하게** 활성화 |
| **휴대폰 사진 또는 영수증** | A4 또는 Letter | 세로(가로 사진은 가로) | 보통(20 mm) | 페이지에 맞추기 | 경비 정리 시 **파일명을 캡션으로 추가** 체크 |
| **UI 스크린샷 및 슬라이드** | Letter 또는 A4 | 가로(Landscape) | 작게(10 mm) | 페이지에 맞추기 | 선명한 텍스트를 위해 PNG 원본 유지 |
| **여백 없는 사진 포트폴리오** | A4 또는 Letter | 사진 비율에 맞춤 | 작게(10 mm) | 페이지 채우기(Fill page) | **페이지 채우기** 시 가장자리 잘림 확인 |
| **작은 아이콘 / 정밀 도표** | A4 또는 Letter | 세로 | 보통(20 mm) | 실제 크기(Actual size) | 작은 이미지가 확대되어 깨지는 현상 방지 |

**이미지 맞춤 옵션 이해하기:**

- **페이지에 맞추기(Fit to page):** 여백 안쪽에 이미지 전체를 온전히 배치해 단 한 부분도 잘리지 않습니다. 서류, 신분증, 스크린샷에 가장 안전한 기본값입니다.
- **페이지 채우기(Fill page):** 인쇄 영역을 꽉 채우도록 확대·자르기 합니다. 화보나 포트폴리오에 좋지만, 가장자리에 글자가 있는 문서에는 주의가 필요합니다.
- **실제 크기(Actual size):** 작은 스크린샷을 억지로 키우지 않아 화질 저하를 막습니다.

### 3. 간격, 파일명 캡션, 압축 설정

**추가 옵션**의 세 가지 체크박스로 자주 겪는 불편을 해결할 수 있습니다.

- **이미지 파일명을 캡션으로 추가:** 각 이미지 아래에 파일명을 인쇄합니다. 날짜별 영수증(2026-11-01-hotel.jpg)이나 디자인 시안 버전을 구분할 때 매우 유용합니다.
- **모든 페이지 크기 동일하게:** 세로형 모바일 스캔과 가로형 데스크톱 스크린샷을 함께 넣어도 페이지 틀을 일정하게 유지합니다.
- **PDF 압축:** PDF 생성 단계에서 용량을 즉시 줄여 이메일 및 포털 업로드 제한에 맞춥니다.

## 지원 이미지 형식: JPG, PNG, WebP, GIF, HEIC

NanoImage [이미지를 PDF로](/image-to-pdf)는 **JPG, PNG, WebP, GIF, BMP, TIFF**를 브라우저에서 바로 처리합니다.

- **JPG / JPEG:** 카메라 사진, 종이 스캔, 신분증 사본에 가장 적합하며 자연스러운 색감과 적당한 용량을 제공합니다.
- **PNG:** 화면 캡처, 웹 영수증, 선명한 도표에 최적입니다. 투명 배경은 깔끔한 흰색 PDF 용지 배경 위에 배치됩니다.
- **WebP:** 웹사이트에서 저장한 최신 이미지도 별도 변환 없이 바로 PDF로 만들 수 있습니다.
- **아이폰 HEIC 사진:** 많은 온라인 변환기가 .heic를 거부하거나 서버 업로드를 요구합니다. 브라우저에서 바로 열리지 않는다면 로컬에서 먼저 [HEIC를 JPG로](/heic-to-jpg) 변환한 뒤 몇 초 만에 PDF로 합치세요.

## 민감한 문서일수록 클라이언트 측 변환이 중요한 이유

‘이미지 PDF 변환’을 검색하는 사용자 대부분은 풍경 사진이 아니라 **여권, 운전면허증, 서명된 계약서, 은행 거래내역서, 병원 영수증, 사내 대시보드 캡처**를 다룹니다.

기존 인기 PDF 사이트 대부분은 **서버 업로드 방식**으로 작동해 파일이 원격 클라우드로 전송되고 삭제 작업 전까지(보통 1~2시간) 서버에 머무릅니다.

NanoImage는 다릅니다:

- **기기를 떠나지 않는 파일:** 정렬, 레이아웃 렌더링, PDF 패키징이 모두 브라우저 메모리에서 이루어집니다.
- **계정·이메일 불필요:** 두 장짜리 서류를 저장하자고 연락처를 입력할 필요가 없습니다.
- **더 안전한 프라이버시 워크플로우:** 민감도가 높은 문서는 PDF 변환 전에 [EXIF 제거](/remove-exif)로 GPS·기기 정보를 지우거나 [이미지 흐리게](/blur-image) / [이미지 픽셀화](/pixelate-image)로 계좌번호와 얼굴을 가릴 수 있습니다.

## 이미지 기반 PDF 용량을 1MB 또는 2MB 이하로 줄이는 방법

1,200만 화소 스마트폰 사진 한 장은 보통 4~6MB에 달합니다. 크기 조절 없이 10장을 합치면 40MB가 훌쩍 넘어 포털 업로드에서 거절당합니다.

텍스트 가독성을 지키면서 1MB·2MB·5MB 제한을 맞추는 방법:

1. **큰 사진부터 리사이즈:** [이미지 크기 조정](/resize-image)에서 긴 변을 **1400~1800 px**로 줄이세요. A4 열람이나 심사 용도로는 충분히 선명하면서도 용량이 크게 줄어듭니다.
2. **원본 이미지 일괄 압축:** PDF로 합치기 전 [일괄 압축](/batch-compress) 또는 [이미지 압축](/compress-image)으로 먼저 용량을 낮춥니다.
3. **PDF 압축 체크:** [이미지를 PDF로](/image-to-pdf)에서 **PDF 압축** 옵션을 켜고 변환합니다.

## 브라우저 도구 vs OS 기본 기능 (솔직한 비교)

한 기기에서 사진 한 장만 바꿀 때는 기본 기능도 괜찮습니다. 상황별 장단점은 다음과 같습니다.

| 방식 | 추천 상황 | 한계점 |
|---|---|---|
| **NanoImage** [이미지를 PDF로](/image-to-pdf) | Windows·Mac·iPhone·Android 공통, JPG/PNG/WebP 혼합, 정밀한 A4/Letter 여백·캡션·정렬, 서버 업로드 제로 | 회당 최대 30장 제한, OCR 텍스트 인식 미지원 |
| **macOS 미리보기(Preview)** | Mac 내부에서 빠르게 PDF 인쇄 또는 병합 | 다양한 이미지 크기 혼합 시 여백·비율 맞추기 번거로움 (Mac 전용) |
| **Windows PDF로 인쇄** | Windows에서 단일 이미지 간편 변환 | 여러 장 순서 지정 및 여백 통일이 불편함 |
| **iPhone 파일 앱(PDF 생성)** | iOS 파일 앱에서 2번 탭해 빠른 생성 | 용지 규격, 여백, 캡션, 압축 세부 설정 불가 |

## 자주 하는 실수와 예방법

- **흐리거나 기울어진 사진 그대로 변환:** PDF로 감싼다고 글씨가 선명해지지 않습니다. 밝은 곳에서 촬영한 뒤 [이미지 자르기](/crop-image)와 [이미지 회전](/rotate-image)으로 다듬고 변환하세요.
- **‘이미지를 PDF로’와 OCR 혼동:** 사진을 PDF로 바꾸면 이미지 페이지로 저장되므로 읽기와 인쇄는 잘 되지만, 글자를 드래그해 복사하려면 별도 OCR 과정이 필요합니다.
- **문서에 ‘페이지 채우기’ 선택:** 사진 비율이 A4/Letter와 다르면 가장자리 글자가 잘립니다. 계약서·영수증에는 반드시 **페이지에 맞추기(Fit to page)**를 쓰세요.
- **무압축 4K 스캔본 전송:** 대부분 포털은 2~5MB를 상한으로 둡니다. 사전에 리사이즈하거나 **PDF 압축**을 켜세요.

## 자주 묻는 질문 (FAQ)

### 여러 장의 JPG 이미지를 하나의 PDF로 어떻게 합치나요?

[이미지를 PDF로](/image-to-pdf)를 열고 최대 30장의 JPG(또는 PNG, WebP 혼합)를 업로드하세요. 썸네일을 드래그해 원하는 순서를 맞추고 A4 또는 Letter를 고른 뒤 **PDF로 변환**을 누르면 하나의 파일로 합쳐집니다.

### PNG를 PDF로 변환하면 화질이 떨어지거나 배경이 검게 변하나요?

아니요. [이미지를 PDF로](/image-to-pdf)에 PNG 스크린샷이나 그래픽을 올리고 **페이지에 맞추기**(작은 UI 요소는 **실제 크기**)를 선택하세요. 투명한 영역은 깔끔한 흰색 PDF 용지 배경으로 처리되어 로고와 글자가 선명하게 유지됩니다.

### NanoImage는 내 이미지를 서버에 업로드하나요?

아니요. 파일 정렬, 레이아웃 렌더링, PDF 생성까지 모든 과정이 브라우저 내부에서 로컬로 실행됩니다. 이미지가 외부로 전송되지 않으며 회원가입이나 워터마크도 없습니다.

### 아이폰과 안드로이드에서도 작동하나요?

네. iOS Safari 또는 Android Chrome에서 [이미지를 PDF로](/image-to-pdf)에 접속해 갤러리 사진을 선택하고 순서를 정렬한 뒤 기기로 바로 PDF를 다운로드할 수 있습니다.

### 생성된 PDF 파일 용량이 왜 이렇게 큰가요?

휴대폰 카메라는 보통 3000 × 4000 px 이상의 초고해상도로 촬영하기 때문에 여러 장을 그대로 합치면 픽셀 데이터가 모두 누적됩니다. 설정 패널에서 **PDF 압축**을 체크하거나 [이미지 크기 조정](/resize-image)과 [일괄 압축](/batch-compress)으로 먼저 줄여 보세요.

### 변환한 PDF 안의 텍스트를 검색하거나 복사할 수 있나요?

아니요. 일반 이미지(JPG, PNG, WebP)를 PDF로 변환하면 이미지 형태의 PDF 페이지가 생성됩니다. 문서 인쇄와 열람은 깔끔하지만 사진 속 글자를 검색·복사하려면 광학 문자 인식(OCR) 도구가 필요합니다.

## 마무리

사진, 스캔 문서, 스크린샷을 하나의 PDF로 묶기 위해 개인 서류를 외부 서버에 올리거나 하루 2회 무료 제한에 막힐 필요가 없습니다. 먼저 로컬에서 [이미지 회전](/rotate-image), [이미지 자르기](/crop-image), [EXIF 제거](/remove-exif)로 구도와 개인정보를 정리한 뒤 [이미지를 PDF로](/image-to-pdf)로 최대 30장까지 깔끔하게 합쳐 보세요.`,
  },

  fr: {
    category: 'Conseils',
    title: 'Comment convertir des images en PDF en ligne (Gratuit, privé, sans envoi)',
    excerpt: 'Transformez vos photos JPG, PNG, WebP ou GIF en un PDF multi-pages directement dans votre navigateur. Réorganisez les pages, réglez les marges A4 ou Letter et gardez vos scans sensibles hors ligne.',
    readTime: '8 min de lecture',
    metaDescription: 'Convertissez des images JPG, PNG, WebP ou GIF en PDF gratuitement sans téléverser vos fichiers sur un serveur. Guide étape par étape, mise en page, taille et confidentialité.',
    body: `Envoyer des reçus numérisés, des pièces d’identité, un bail ou une série de captures d’écran sous forme de dix pièces jointes séparées est vite ingérable — et de nombreux portails universitaires, RH ou administratifs refusent tout simplement les fichiers JPG ou PNG. Convertir vos images en un seul PDF verrouille l’ordre des pages, uniformise le format d’impression (A4 ou US Letter) et regroupe tout dans un document facile à partager.

La plupart des convertisseurs en ligne vous demandent d’envoyer vos photos vers un serveur distant qu’ils promettent de supprimer une ou deux heures plus tard, ou limitent l’usage gratuit à deux tâches par jour sans compte. **Le convertisseur** [Image vers PDF](/image-to-pdf) **de NanoImage fonctionne entièrement dans votre navigateur.** Vos photos, scans et captures restent sur votre appareil, sans publicité, sans inscription et sans quota quotidien.

## Réponse rapide : convertir des images en PDF en 4 étapes

1. Ouvrez [Image vers PDF](/image-to-pdf) sur ordinateur ou mobile.
2. Déposez jusqu’à **30 images** (JPG, PNG, WebP, GIF, BMP ou TIFF — vous pouvez mélanger les formats dans le même PDF).
3. Faites glisser les vignettes pour définir l’ordre des pages (ou triez par **Nom** ou **Taille**), puis choisissez **Format de page** (**A4** ou **Letter**), **Orientation**, **Marge** et **Ajustement de l’image**.
4. Cliquez sur **Convertir en PDF** et téléchargez immédiatement votre fichier.

## Pourquoi convertir des images en PDF plutôt que d’envoyer des photos brutes ?

Les formats d’image sont pensés pour les écrans et les appareils photo, pas pour les dossiers multi-pages :

- **Un seul fichier au lieu de 15 pièces jointes.** Regroupez factures, devoirs ou maquettes dans un PDF ordonné.
- **Impression cohérente partout.** Le PDF fixe les dimensions exactes du papier (210 × 297 mm en A4 ou 8,5 × 11 po en US Letter), les marges et l’orientation pour éviter les bords coupés.
- **Compatibilité avec les portails.** Demandes de visa, plateformes étudiantes, déclarations fiscales et outils de facturation exigent souvent du **.pdf**.
- **Assemblage multi-formats.** Combinez des photos JPG, des captures PNG nettes et des visuels WebP dans un document unique.

## Guide étape par étape pour une mise en page impeccable

Ouvrez [Image vers PDF](/image-to-pdf) et vérifiez ces trois réglages avant d’exporter afin d’éviter les pages de travers, les rognages accidentels et les PDF trop lourds.

### 1. Importer et ordonner exactement les pages

Glissez vos fichiers dans la zone dédiée ou cliquez sur **Ajouter des images**. Par défaut, l’ordre suit l’importation, mais vous pouvez :

- Déplacer manuellement chaque vignette via sa poignée.
- Passer **Trier par** sur **Nom** (idéal pour des scans numérotés page-01.jpg, page-02.jpg) ou **Taille**.
- Contrôler l’aperçu en direct à droite avant la génération.

Si une photo prise au téléphone apparaît couchée, corrigez-la d’abord avec [Pivoter une image](/rotate-image) ou retirez l’arrière-plan superflu avec [Recadrer une image](/crop-image).

### 2. Choisir le format, l’orientation et l’ajustement

Adaptez les réglages à la nature de vos fichiers :

| Type de contenu | Format de page | Orientation | Marge | Ajustement | Astuce |
|---|---|---|---|---|---|
| **Documents scannés, formulaires, contrats** | A4 ou Letter | Portrait | Petite (10 mm) ou Normale (20 mm) | Ajuster à la page | Activez **Même taille pour toutes les pages** |
| **Photos mobiles ou reçus** | A4 ou Letter | Portrait (Paysage si photo large) | Normale (20 mm) | Ajuster à la page | Cochez **Nom du fichier en légende** pour vos notes de frais |
| **Captures d’écran et diapositives** | Letter ou A4 | Paysage | Petite (10 mm) | Ajuster à la page | Privilégiez le PNG pour garder un texte net |
| **Portfolio photo plein cadre** | A4 ou Letter | Selon vos photos | Petite (10 mm) | Remplir la page | Vérifiez les bords avec **Remplir la page** |
| **Petites icônes ou schémas exacts** | A4 ou Letter | Portrait | Normale (20 mm) | Taille réelle | Évite de pixéliser les petits visuels |

**Comprendre les modes d’ajustement :**

- **Ajuster à la page (Fit to page) :** redimensionne l’image dans les marges sans rien couper. Choix le plus sûr pour contrats, justificatifs et captures.
- **Remplir la page (Fill page) :** couvre toute la zone imprimable quitte à rogner les bords si le ratio diffère. Idéal pour un portfolio photo, risqué pour un texte près des marges.
- **Taille réelle (Actual size) :** conserve les dimensions d’origine sans agrandir artificiellement les petites captures.

### 3. Espacement, légendes et compression

Sous **Plus d’options**, trois cases règlent les besoins courants :

- **Ajouter le nom du fichier en légende :** affiche le nom sous chaque image, pratique pour archiver des reçus datés (2026-11-01-hotel.jpg) ou des maquettes.
- **Uniformiser la taille des pages :** maintient un gabarit homogène même en mélangeant scans verticaux et captures d’écran larges.
- **Compresser le PDF :** allège directement le document lors de sa création.

## Formats pris en charge : JPG, PNG, WebP, GIF et HEIC

L’outil [Image vers PDF](/image-to-pdf) de NanoImage accepte **JPG, PNG, WebP, GIF, BMP et TIFF** directement dans le navigateur :

- **JPG / JPEG** convient aux photos, scans papier et copies de pièces d’identité avec un poids maîtrisé.
- **PNG** préserve la netteté du texte sur les captures et graphiques ; les zones transparentes s’affichent sur un fond blanc propre.
- **WebP** se convertit directement sans étape intermédiaire sur ordinateur.
- **Photos HEIC d’iPhone :** si votre navigateur ne décode pas directement le .heic, passez d’abord vos photos en local dans [HEIC vers JPG](/heic-to-jpg) puis assemblez le PDF en quelques secondes.

## Pourquoi la conversion locale protège vos documents sensibles

On convertit rarement des paysages de vacances en PDF : il s’agit surtout de **passeports, permis de conduire, contrats signés, relevés bancaires, factures médicales ou captures internes**.

Les sites PDF classiques fonctionnent côté **serveur** : vos documents transitent sur le réseau et restent stockés sur un cloud tiers avant suppression automatique (souvent après 1 à 2 heures).

Avec NanoImage :

- **Rien ne quitte votre appareil.** L’assemblage PDF s’exécute dans la mémoire locale du navigateur.
- **Aucun compte ni e-mail requis.** Vous ne donnez aucune coordonnée pour enregistrer un document.
- **Chaîne de confidentialité complète :** avant l’export PDF, vous pouvez supprimer les métadonnées GPS/appareil avec [Supprimer EXIF](/remove-exif) ou masquer numéros et visages avec [Flouter une image](/blur-image) et [Pixéliser une image](/pixelate-image).

## Garder un PDF d’images sous 1 Mo ou 2 Mo

Une seule photo de smartphone de 12 Mpx pèse souvent 4 à 6 Mo. Dix photos brutes donnent un PDF de plus de 40 Mo refusé par la plupart des portails.

Pour respecter une limite stricte (1 Mo, 2 Mo ou 5 Mo) tout en gardant un texte lisible :

1. **Redimensionnez d’abord les grands clichés** avec [Redimensionner une image](/resize-image) autour de **1400–1800 px** sur le grand côté (amplement suffisant pour lire du A4).
2. **Compressez les images sources** en amont via [Compression par lot](/batch-compress) ou [Compresser une image](/compress-image).
3. **Cochez Compresser le PDF** dans [Image vers PDF](/image-to-pdf) avant de lancer la conversion.

## Outil navigateur vs fonctions intégrées du système

| Solution | Idéal pour | Limites |
|---|---|---|
| **NanoImage** [Image vers PDF](/image-to-pdf) | Multi-plateforme (Windows, Mac, iPhone, Android), mélange JPG/PNG/WebP, marges A4/Letter précises, légendes, tri et zéro envoi serveur | Limite de 30 images par export ; pas d’OCR pour rendre le texte sélectionnable |
| **Aperçu (macOS)** | Impression PDF rapide hors ligne sur Mac | Réglage des marges pénible sur des formats mélangés ; Mac uniquement |
| **Imprimer au format PDF (Windows)** | Convertir une seule image locale sur Windows | Tri multi-images peu pratique et marges rigides |
| **App Fichiers (iPhone)** | Création rapide en 2 clics sur iOS | Quasi aucun contrôle sur format, marges, légendes ou poids |

## Erreurs fréquentes à éviter

- **Convertir des photos floues ou de travers :** le PDF n’améliore pas la netteté. Recadrez avec [Recadrer une image](/crop-image) et redressez l’orientation avant d’exporter.
- **Confondre Image vers PDF et OCR :** le texte reste dans l’image ; il est lisible et imprimable, mais non sélectionnable sans passe OCR séparée.
- **Choisir « Remplir la page » sur un document texte :** cela rogne les bords si les proportions diffèrent du A4/Letter. Gardez **Ajuster à la page** pour les contrats et reçus.
- **Envoyer des scans 4K non compressés :** pensez à réduire les dimensions ou activer **Compresser le PDF**.

## FAQ

### Comment combiner plusieurs images JPG en un seul PDF ?

Ouvrez [Image vers PDF](/image-to-pdf), importez jusqu’à 30 fichiers JPG (ou un mélange JPG/PNG/WebP), réorganisez les vignettes par glisser-déposer, choisissez A4 ou Letter puis cliquez sur **Convertir en PDF**.

### Convertir un PNG en PDF dégrade-t-il la qualité ou rend-il le fond noir ?

Non. Choisissez **Ajuster à la page** (ou **Taille réelle** pour de petits éléments d’interface). Les zones transparentes d’un PNG sont placées sur un fond de page blanc propre.

### NanoImage envoie-t-il mes images sur un serveur ?

Non. Le tri, le rendu et la création du PDF se font entièrement en local dans votre navigateur, sans inscription ni filigrane.

### L’outil fonctionne-t-il sur iPhone et Android ?

Oui. Ouvrez [Image vers PDF](/image-to-pdf) dans Safari sur iOS ou Chrome sur Android, sélectionnez vos photos, classez les pages et téléchargez le PDF directement sur votre téléphone.

### Pourquoi mon PDF généré est-il si volumineux ?

Les appareils photo mobiles produisent des images très haute résolution (3000 × 4000 px ou plus). Activez **Compresser le PDF** dans les réglages ou passez d’abord par [Redimensionner une image](/resize-image) et [Compression par lot](/batch-compress).

### Le texte du PDF converti sera-t-il consultable par recherche ?

Non. La conversion intègre l’image sur une page PDF. Pour rendre un texte photographié recherchable ou copiable, une reconnaissance optique de caractères (OCR) est nécessaire.

## En résumé

Convertir photos, scans et captures en PDF ne devrait jamais vous obliger à confier des documents privés à un serveur inconnu ni à subir une limite de deux fichiers par jour. Préparez vos images localement avec [Pivoter une image](/rotate-image), [Recadrer une image](/crop-image) ou [Supprimer EXIF](/remove-exif), puis assemblez jusqu’à 30 fichiers proprement avec [Image vers PDF](/image-to-pdf).`,
  },

  es: {
    category: 'Consejos',
    title: 'Cómo convertir imágenes a PDF online (Gratis, privado y sin subir archivos)',
    excerpt: 'Convierte fotos JPG, PNG, WebP o GIF en un PDF multipágina limpio directamente desde tu navegador. Reordena páginas, ajusta márgenes A4 o Carta y mantén tus escaneos lejos de servidores externos.',
    readTime: '8 min de lectura',
    metaDescription: 'Convierte imágenes JPG, PNG, WebP o GIF a PDF online gratis sin subir archivos. Guía paso a paso, diseño de página, control de peso y privacidad.',
    body: `Enviar recibos escaneados, fotos de identidad, contratos de alquiler o capturas de pantalla como diez archivos adjuntos sueltos resulta desordenado, y muchos portales académicos, laborales o gubernamentales rechazan directamente archivos JPG o PNG. Convertir imágenes en un único PDF bloquea el orden de las páginas, aplica medidas estándar de impresión (como A4 o US Letter) y lo reúne todo en un solo documento compartible.

La mayoría de los conversores online te piden subir tus fotos a un servidor remoto y prometen borrarlas una o dos horas después, o te limitan a dos tareas gratis al día si no te registras. **El conversor** [Imagen a PDF](/image-to-pdf) **de NanoImage funciona íntegramente en tu navegador.** Tus fotos, escaneos y capturas nunca salen de tu dispositivo, sin anuncios, sin registro y sin límites diarios.

## Respuesta rápida: convierte imágenes a PDF en 4 pasos

1. Abre [Imagen a PDF](/image-to-pdf) en tu ordenador o móvil.
2. Arrastra o selecciona hasta **30 imágenes** (JPG, PNG, WebP, GIF, BMP o TIFF; puedes mezclar formatos en el mismo PDF).
3. Arrastra las miniaturas para ordenar las páginas (o ordena por **Nombre** o **Tamaño**) y elige **Tamaño de página** (**A4** o **Letter**), **Orientación**, **Margen** y **Ajuste de imagen**.
4. Haz clic en **Convertir a PDF** y descarga el archivo al instante.

## ¿Por qué convertir imágenes a PDF en lugar de enviar fotos sueltas?

Las imágenes están pensadas para pantallas y cámaras, no para trámites documentales multipágina:

- **Un archivo en lugar de 15 adjuntos.** Agrupa recibos, tareas o propuestas visuales en un único PDF ordenado.
- **Impresión uniforme en cualquier equipo.** El PDF define medidas exactas (210 × 297 mm en A4 u 8,5 × 11 pulgadas en US Letter) y márgenes para evitar recortes inesperados.
- **Compatibilidad con portales.** Trámites de visado, campus virtuales, sistemas fiscales y plataformas de facturación suelen exigir **.pdf**.
- **Paquetes de formatos mixtos.** Combina fotos JPG, capturas PNG nítidas y gráficos WebP en un solo archivo.

## Paso a paso: consigue siempre una maquetación limpia

Abre [Imagen a PDF](/image-to-pdf) y revisa estos tres puntos antes de exportar para evitar páginas giradas, bordes cortados o PDFs gigantes.

### 1. Sube las imágenes y fija el orden exacto

Arrastra los archivos a la zona de carga o pulsa **Añadir más imágenes**. Por defecto siguen el orden de entrada, pero puedes:

- Arrastrar cualquier miniatura para reordenar las páginas manualmente.
- Cambiar **Ordenar por** a **Nombre** (muy útil con escaneos numerados como page-01.jpg, page-02.jpg) o **Tamaño**.
- Verificar la vista previa en tiempo real a la derecha antes de generar el PDF.

Si una foto del móvil salió girada, corrígela primero con [Rotar imagen](/rotate-image) o recorta el fondo sobrante con [Recortar imagen](/crop-image).

### 2. Elige tamaño de página, orientación y ajuste

Usa esta referencia rápida según el tipo de documento:

| Qué estás convirtiendo | Tamaño de página | Orientación | Margen | Ajuste de imagen | Consejo extra |
|---|---|---|---|---|---|
| **Documentos escaneados, formularios, contratos** | A4 o Letter | Vertical (Portrait) | Pequeño (10 mm) o Normal (20 mm) | Ajustar a la página | Activa **Mismo tamaño para todas las páginas** |
| **Fotos de móvil o recibos** | A4 o Letter | Vertical (Horizontal para tomas anchas) | Normal (20 mm) | Ajustar a la página | Marca **Nombre de archivo como pie** para gastos |
| **Capturas de pantalla y presentaciones** | Letter o A4 | Horizontal (Landscape) | Pequeño (10 mm) | Ajustar a la página | Usa PNG para mantener el texto nítido |
| **Portafolio fotográfico sin bordes** | A4 o Letter | Igual que tus fotos | Pequeño (10 mm) | Rellenar página | Vigila el recorte en bordes con **Rellenar página** |
| **Iconos pequeños o diagramas a escala** | A4 o Letter | Vertical | Normal (20 mm) | Tamaño real | Evita pixelar gráficos pequeños |

**Cómo funciona el ajuste de imagen:**

- **Ajustar a la página (Fit to page):** escala la imagen dentro de los márgenes sin recortar nada. Es la opción más segura para documentos, DNI y capturas.
- **Rellenar página (Fill page):** cubre todo el área imprimible recortando si la proporción cambia. Genial para portfolios visuales, arriesgado si hay texto cerca del borde.
- **Tamaño real (Actual size):** mantiene el tamaño original sin ampliar capturas pequeñas.

### 3. Espaciado, pies de foto y compresión

En **Más opciones**, tres ajustes resuelven los problemas habituales:

- **Añadir nombre de archivo como pie de imagen:** imprime el nombre bajo cada foto, ideal para recibos con fecha (2026-11-01-hotel.jpg) o revisiones de diseño.
- **Igualar tamaño de todas las páginas:** mantiene un formato uniforme aunque mezcles escaneos verticales con capturas panorámicas.
- **Comprimir PDF:** reduce el peso del archivo al crearlo para cumplir límites de correo o portales.

## Formatos explicados: JPG, PNG, WebP, GIF y HEIC

[Imagen a PDF](/image-to-pdf) de NanoImage acepta **JPG, PNG, WebP, GIF, BMP y TIFF** directamente en el navegador:

- **JPG / JPEG** es ideal para fotos de cámara, escaneos en papel y copias de documentos con buen equilibrio entre calidad y peso.
- **PNG** destaca en capturas de pantalla, recibos digitales y diagramas; las zonas transparentes se muestran sobre un fondo blanco limpio.
- **WebP** se convierte directamente sin programas intermedios.
- **Fotos HEIC de iPhone:** si tu navegador no decodifica .heic directamente, pásalas primero en local por [HEIC a JPG](/heic-to-jpg) y únelas en PDF en segundos.

## Por qué la conversión local importa para documentos privados

Casi nadie convierte fotos de vacaciones a PDF: la mayoría convierte **pasaportes, licencias, contratos firmados, extractos bancarios, facturas médicas o capturas internas**.

La mayoría de webs populares procesan **en servidor**: envían tus archivos a la nube y los conservan temporalmente (1–2 horas) antes de borrarlos.

Con NanoImage:

- **Nada sale de tu dispositivo.** El PDF se genera en la memoria local de tu navegador.
- **Sin cuenta ni correo electrónico.** No entregas datos personales solo para guardar un documento.
- **Flujo de privacidad completo:** antes de exportar a PDF puedes limpiar metadatos GPS con [Eliminar EXIF](/remove-exif) o tapar cuentas y rostros con [Difuminar imagen](/blur-image) y [Pixelar imagen](/pixelate-image).

## Cómo mantener un PDF de imágenes por debajo de 1 MB o 2 MB

Una sola foto de 12 MP puede pesar 4–6 MB. Unir diez sin redimensionar genera un PDF de 40 MB que cualquier formulario rechazará.

Para cumplir límites estrictos (1 MB, 2 MB o 5 MB) manteniendo la legibilidad:

1. **Redimensiona primero las fotos grandes** con [Redimensionar imagen](/resize-image) a unos **1400–1800 px** en el lado largo: se lee perfecto en A4 y pesa mucho menos.
2. **Comprime las imágenes de origen** con [Compresión por lotes](/batch-compress) o [Comprimir imagen](/compress-image) antes de crear el PDF.
3. **Marca Comprimir PDF** dentro de [Imagen a PDF](/image-to-pdf) antes de convertir.

## Herramienta web vs. opciones integradas del sistema

| Método | Mejor para | Dónde se queda corto |
|---|---|---|
| **NanoImage** [Imagen a PDF](/image-to-pdf) | Multiplataforma (Windows, Mac, iPhone, Android), mezcla JPG/PNG/WebP, márgenes A4/Letter, pies, ordenación y cero subidas | Máximo 30 imágenes por exportación; no aplica OCR para seleccionar texto |
| **Vista Previa (macOS)** | Exportar o unir rápido sin conexión en Mac | Márgenes incómodos al mezclar tamaños distintos; solo Mac |
| **Imprimir a PDF (Windows)** | Convertir una imagen suelta en Windows | Difícil ordenar varias fotos y controlar márgenes |
| **App Archivos (iPhone)** | Conversión rápida en 2 toques en iOS | Casi sin control de papel, márgenes, pies o compresión |

## Errores comunes que conviene evitar

- **Convertir fotos borrosas o torcidas:** convertir a PDF no enfoca el texto. Recorta el fondo con [Recortar imagen](/crop-image) y gira la toma antes de exportar.
- **Confundir «Imagen a PDF» con OCR:** el texto permanece dentro de la imagen; se lee e imprime bien, pero no se puede copiar sin un proceso OCR adicional.
- **Usar «Rellenar página» en documentos con texto:** puede recortar líneas cercanas al borde. Usa siempre **Ajustar a la página**.
- **Enviar escaneos 4K sin comprimir:** casi todos los portales limitan el peso a 2–5 MB.

## Preguntas frecuentes

### ¿Cómo combino varias imágenes JPG en un solo PDF?

Abre [Imagen a PDF](/image-to-pdf), sube hasta 30 archivos JPG (o mezcla JPG, PNG y WebP), arrastra las miniaturas al orden deseado, elige A4 o Letter y pulsa **Convertir a PDF**.

### ¿Puedo pasar PNG a PDF sin perder calidad ni que el fondo quede negro?

Sí. Elige **Ajustar a la página** (o **Tamaño real** para gráficos pequeños). Las áreas transparentes del PNG se colocan sobre una hoja blanca estándar para que todo se lea con claridad.

### ¿NanoImage sube mis imágenes a algún servidor?

No. Toda la ordenación, maquetación y creación del PDF ocurre localmente en tu navegador, sin registros ni marcas de agua.

### ¿Funciona en iPhone y Android?

Sí. Abre [Imagen a PDF](/image-to-pdf) en Safari (iOS) o Chrome (Android), selecciona tus fotos, ordénalas y descarga el PDF directo a tu móvil.

### ¿Por qué mi PDF generado pesa tanto?

Las cámaras actuales capturan imágenes de 3000 × 4000 px o más. Activa **Comprimir PDF** en los ajustes o reduce antes el lote con [Redimensionar imagen](/resize-image) y [Compresión por lotes](/batch-compress).

### ¿Se podrá buscar texto dentro del PDF convertido?

No. Al convertir una imagen rasterizada (JPG, PNG, WebP) a PDF, la imagen queda incrustada en la página. Para buscar o copiar texto fotografiado hace falta Reconocimiento Óptico de Caracteres (OCR).

## Conclusión

Pasar fotos, escaneos y capturas a un PDF único no debería implicar subir documentos privados a servidores ajenos ni chocar con límites de dos tareas al día. Prepara tus imágenes en local con [Rotar imagen](/rotate-image), [Recortar imagen](/crop-image) o [Eliminar EXIF](/remove-exif) y combina hasta 30 archivos fácilmente con [Imagen a PDF](/image-to-pdf).`,
  },

  pt: {
    category: 'Dicas',
    title: 'Como converter imagens em PDF online (Grátis, privado e sem envio)',
    excerpt: 'Transforme fotos JPG, PNG, WebP ou GIF em um PDF multipágina organizado direto no navegador. Reordene páginas, ajuste margens A4 ou Carta e mantenha documentos sensíveis longe de servidores.',
    readTime: '8 min de leitura',
    metaDescription: 'Converta imagens JPG, PNG, WebP ou GIF para PDF online grátis sem enviar arquivos. Guia passo a passo, tamanhos de página, controle de peso e privacidade.',
    body: `Enviar recibos escaneados, documentos de identidade, contratos ou várias capturas de tela como dez anexos separados é confuso — e muitos portais acadêmicos, de RH e do governo recusam arquivos JPG ou PNG. Converter imagens em um único PDF trava a ordem das páginas, padroniza o formato de impressão (como A4 ou US Letter) e reúne tudo em um arquivo fácil de compartilhar.

A maioria dos conversores online exige enviar suas fotos para um servidor remoto e promete apagá-las uma ou duas horas depois — ou limita o uso gratuito a duas tarefas por dia sem cadastro. **O conversor** [Imagem para PDF](/image-to-pdf) **do NanoImage roda inteiramente no seu navegador.** Suas fotos, digitalizações e capturas nunca saem do aparelho, sem anúncios, sem cadastro e sem limite diário.

## Resposta rápida: converta imagens para PDF em 4 passos

1. Abra [Imagem para PDF](/image-to-pdf) no computador ou celular.
2. Envie até **30 imagens** (JPG, PNG, WebP, GIF, BMP ou TIFF — você pode misturar formatos no mesmo PDF).
3. Arraste as miniaturas para definir a ordem (ou ordene por **Nome** ou **Tamanho**) e escolha **Tamanho da página** (**A4** ou **Letter**), **Orientação**, **Margem** e **Ajuste da imagem**.
4. Clique em **Converter para PDF** e baixe o arquivo na hora.

## Por que converter imagens em PDF em vez de mandar fotos soltas?

Imagens comuns são feitas para telas e câmeras, não para fluxos de documentos com várias páginas:

- **Um arquivo em vez de 15 anexos.** Junte comprovantes, trabalhos ou layouts em um único PDF ordenado.
- **Impressão consistente.** O PDF define medidas exatas (210 × 297 mm no A4 ou 8,5 × 11 pol no US Letter) e margens para não cortar bordas na impressora.
- **Compatibilidade com portais.** Sistemas de visto, universidades, declarações fiscais e portais financeiros costumam exigir **.pdf**.
- **Pacotes com formatos mistos.** Combine fotos JPG, capturas PNG nítidas e gráficos WebP no mesmo documento.

## Passo a passo para garantir um layout limpo

Abra [Imagem para PDF](/image-to-pdf) e faça esta verificação rápida antes de exportar para evitar páginas de lado, cortes indesejados e PDFs gigantes.

### 1. Envie e defina a ordem exata das páginas

Arraste os arquivos para a área de upload ou clique em **Adicionar mais imagens**. Por padrão, segue a ordem de envio, mas você pode:

- Arrastar qualquer miniatura para reordenar manualmente.
- Mudar **Ordenar por** para **Nome** (ótimo para arquivos numerados page-01.jpg, page-02.jpg) ou **Tamanho**.
- Conferir a pré-visualização ao vivo à direita antes de gerar o PDF.

Se uma foto do celular estiver de lado, corrija primeiro com [Girar imagem](/rotate-image) ou remova o excesso de fundo com [Recortar imagem](/crop-image).

### 2. Escolha tamanho de página, orientação e ajuste

Use esta tabela como referência prática:

| O que você está convertendo | Tamanho da página | Orientação | Margem | Ajuste da imagem | Dica extra |
|---|---|---|---|---|---|
| **Documentos escaneados, formulários, contratos** | A4 ou Letter | Retrato (Portrait) | Pequena (10 mm) ou Normal (20 mm) | Ajustar à página | Ative **Deixar todas as páginas do mesmo tamanho** |
| **Fotos de celular ou recibos** | A4 ou Letter | Retrato (Paisagem para fotos largas) | Normal (20 mm) | Ajustar à página | Marque **Nome do arquivo como legenda** para reembolsos |
| **Capturas de tela e slides** | Letter ou A4 | Paisagem (Landscape) | Pequena (10 mm) | Ajustar à página | Mantenha PNG para texto nítido |
| **Portfólio fotográfico sem bordas** | A4 ou Letter | Igual às fotos | Pequena (10 mm) | Preencher página | Cuidado com cortes nas bordas em **Preencher página** |
| **Ícones pequenos ou diagramas em escala** | A4 ou Letter | Retrato | Normal (20 mm) | Tamanho real | Evita ampliar e pixelar gráficos pequenos |

**Entendendo os modos de ajuste:**

- **Ajustar à página (Fit to page):** encaixa a imagem inteira dentro das margens sem cortar nada. Padrão mais seguro para documentos, RG/passaporte e capturas.
- **Preencher página (Fill page):** preenche toda a área útil podendo cortar bordas se a proporção for diferente. Ótimo para portfólios visuais, arriscado em textos perto das margens.
- **Tamanho real (Actual size):** mantém os pixels originais sem esticar capturas pequenas.

### 3. Espaçamento, legendas e compressão

Em **Mais opções**, três seleções resolvem problemas comuns:

- **Adicionar nome do arquivo como legenda:** imprime o nome abaixo da imagem, ideal para recibos datados (2026-11-01-hotel.jpg) ou versões de layout.
- **Mesmo tamanho em todas as páginas:** mantém um padrão uniforme mesmo misturando scans verticais e capturas largas.
- **Comprimir PDF:** reduz o tamanho do arquivo durante a criação para atender limites de e-mail e formulários.

## Formatos suportados: JPG, PNG, WebP, GIF e HEIC

A ferramenta [Imagem para PDF](/image-to-pdf) do NanoImage aceita **JPG, PNG, WebP, GIF, BMP e TIFF** direto no navegador:

- **JPG / JPEG** é ideal para fotos, digitalizações em papel e cópias de documentos com tamanho equilibrado.
- **PNG** mantém textos nítidos em capturas e gráficos; áreas transparentes ficam sobre fundo branco limpo no PDF.
- **WebP** converte diretamente sem programas intermediários.
- **Fotos HEIC do iPhone:** se o navegador não abrir .heic direto, converta primeiro localmente com [HEIC para JPG](/heic-to-jpg) e junte tudo em PDF em segundos.

## Por que a conversão local importa para documentos sensíveis

Quem busca conversor de imagem para PDF raramente está convertendo paisagens de férias, e sim **passaportes, CNH, contratos assinados, extratos bancários, recibos médicos e telas internas**.

A maioria dos sites populares trabalha **no servidor**: seus arquivos trafegam pela rede e ficam em nuvem temporária até serem excluídos (em geral após 1–2 horas).

No NanoImage:

- **Nada sai do seu dispositivo.** O PDF é montado localmente na memória do navegador.
- **Sem conta nem e-mail.** Você não informa dados pessoais para salvar um documento.
- **Fluxo completo de privacidade:** antes de exportar o PDF, remova dados ocultos de GPS/câmera com [Remover EXIF](/remove-exif) ou oculte contas e rostos com [Desfocar imagem](/blur-image) e [Pixelar imagem](/pixelate-image).

## Como manter um PDF de imagens abaixo de 1 MB ou 2 MB

Uma única foto de 12 MP pode pesar 4–6 MB. Juntar dez sem redimensionar cria um PDF de 40 MB recusado por qualquer portal.

Para cumprir limites rígidos (1 MB, 2 MB ou 5 MB) mantendo o texto legível:

1. **Redimensione fotos grandes antes** com [Redimensionar imagem](/resize-image) para **1400–1800 px** no lado maior — nítido para leitura em A4 e bem mais leve.
2. **Comprima as imagens de origem** com [Compressão em lote](/batch-compress) ou [Comprimir imagem](/compress-image) antes de montar o PDF.
3. **Marque Comprimir PDF** em [Imagem para PDF](/image-to-pdf) antes de converter.

## Ferramenta no navegador vs. recursos do sistema

| Método | Melhor para | Onde deixa a desejar |
|---|---|---|
| **NanoImage** [Imagem para PDF](/image-to-pdf) | Multiplataforma (Windows, Mac, iPhone, Android), mistura JPG/PNG/WebP, margens A4/Letter, legendas, ordenação e zero upload | Máximo de 30 imagens por vez; sem OCR para tornar texto selecionável |
| **Pré-Visualização (macOS)** | Exportar ou juntar rápido offline no Mac | Controle trabalhoso de margens em tamanhos mistos; só Mac |
| **Imprimir para PDF (Windows)** | Converter uma única foto no Windows | Ordenação ruim para várias imagens e margens pouco flexíveis |
| **App Arquivos (iPhone)** | Criação rápida em 2 toques no iOS | Quase nenhum controle de papel, margens, legendas ou compressão |

## Erros comuns a evitar

- **Converter fotos tremidas ou tortas:** o PDF não melhora a nitidez. Recorte excessos com [Recortar imagem](/crop-image) e ajuste a rotação antes de exportar.
- **Confundir Imagem para PDF com OCR:** o texto continua sendo parte da imagem; dá para ler e imprimir normalmente, mas não selecionar ou copiar sem um processo de OCR separado.
- **Usar «Preencher página» em documentos com texto:** pode cortar palavras perto das margens. Use sempre **Ajustar à página**.
- **Enviar digitalizações 4K sem compressão:** portais costumam limitar a 2–5 MB.

## Perguntas frequentes (FAQ)

### Como juntar várias imagens JPG em um único PDF?

Abra [Imagem para PDF](/image-to-pdf), envie até 30 arquivos JPG (ou misture JPG, PNG e WebP), arraste as miniaturas na ordem desejada, escolha A4 ou Letter e clique em **Converter para PDF**.

### Converter PNG para PDF perde qualidade ou deixa o fundo preto?

Não. Escolha **Ajustar à página** (ou **Tamanho real** para pequenos elementos de interface). Áreas transparentes do PNG ficam sobre uma página branca padrão, mantendo texto e logotipos legíveis.

### O NanoImage envia minhas imagens para algum servidor?

Não. Ordenação, renderização e criação do PDF acontecem localmente no seu navegador, sem cadastro e sem marca d’água.

### Funciona no iPhone e Android?

Sim. Abra [Imagem para PDF](/image-to-pdf) no Safari (iOS) ou Chrome (Android), selecione as fotos da galeria, ajuste a ordem e baixe o PDF direto no celular.

### Por que o PDF gerado ficou tão grande?

Câmeras de celular capturam fotos em altíssima resolução (3000 × 4000 px ou mais). Ative **Comprimir PDF** nas configurações ou reduza o lote antes com [Redimensionar imagem](/resize-image) e [Compressão em lote](/batch-compress).

### O texto do PDF convertido será pesquisável?

Não. A conversão incorpora a imagem em uma página PDF. Para pesquisar ou copiar texto de fotos é necessário Reconhecimento Óptico de Caracteres (OCR).

## Resumo final

Transformar fotos, digitalizações e capturas em um único PDF não precisa custar sua privacidade em servidores desconhecidos nem esbarrar em limites de duas tarefas por dia. Ajuste rotação ou privacidade localmente com [Girar imagem](/rotate-image), [Recortar imagem](/crop-image) ou [Remover EXIF](/remove-exif) e junte até 30 arquivos com [Imagem para PDF](/image-to-pdf).`,
  },

  ru: {
    category: 'Советы',
    title: 'Как конвертировать изображения в PDF онлайн (Бесплатно, приватно, без загрузки)',
    excerpt: 'Объединяйте фото JPG, PNG, WebP или GIF в аккуратный многостраничный PDF прямо в браузере. Меняйте порядок страниц, задавайте поля A4 или Letter и не отправляйте сканы на сторонние серверы.',
    readTime: '8 мин чтения',
    metaDescription: 'Конвертируйте JPG, PNG, WebP и GIF в PDF онлайн бесплатно без загрузки на сервер. Пошаговая инструкция, настройка A4/Letter, сжатие размера и защита приватности.',
    body: `Отправлять сканы чеков, паспортов, договоров аренды или скриншотов десятком отдельных картинок неудобно — к тому же многие учебные, кадровые и государственные порталы вовсе отклоняют JPG и PNG. Конвертация изображений в единый PDF фиксирует порядок страниц, задаёт стандартный формат печати (A4 или US Letter) и собирает всё в один аккуратный документ.

Большинство онлайн-конвертеров требуют загрузить фото на удалённый сервер и обещают удалить их через час-два — либо ограничивают бесплатное использование двумя задачами в день без регистрации. **Инструмент** [Изображение в PDF](/image-to-pdf) **от NanoImage работает полностью внутри вашего браузера.** Фотографии, сканы и скриншоты не покидают устройство — без рекламы, регистрации и дневных лимитов.

## Быстрый ответ: 4 шага для создания PDF из картинок

1. Откройте [Изображение в PDF](/image-to-pdf) на компьютере или телефоне.
2. Перетащите до **30 изображений** (JPG, PNG, WebP, GIF, BMP или TIFF — форматы можно смешивать в одном PDF).
3. Перетаскиванием задайте порядок страниц (или отсортируйте по **Имени** или **Размеру**), выберите **Размер страницы** (**A4** или **Letter**), **Ориентацию**, **Поля** и **Масштаб**.
4. Нажмите **Конвертировать в PDF** и сразу скачайте готовый файл.

## Зачем переводить изображения в PDF вместо отправки фото?

Обычные графические форматы созданы для экранов и камер, а не для многостраничного документооборота:

- **Один файл вместо 15 вложений.** Соберите чеки, домашние задания или макеты в один упорядоченный PDF.
- **Одинаковая печать на любых устройствах.** PDF задаёт точные габариты листа (210 × 297 мм для A4 или 8,5 × 11 дюймов для US Letter) и поля, чтобы принтер не обрезал края.
- **Требования порталов.** Визовые центры, вузы, налоговые и бухгалтерские системы обычно принимают только **.pdf**.
- **Смешанные форматы.** В один документ можно объединить фото JPG, чёткие скриншоты PNG и графику WebP.

## Пошаговое руководство: как добиться идеальной вёрстки

Откройте [Изображение в PDF](/image-to-pdf) и проверьте три настройки перед экспортом — это избавит от перевёрнутых страниц, обрезанного текста и огромного веса файла.

### 1. Загрузите файлы и задайте точный порядок

Перетащите картинки в окно загрузки или нажмите **Добавить ещё**. По умолчанию порядок соответствует загрузке, но вы можете:

- Перетаскивать миниатюры мышью для ручной расстановки страниц.
- Переключить **Сортировку** на **По имени** (удобно для сканов вроде page-01.jpg, page-02.jpg) или **По размеру**.
- Проверить живое предпросмотр справа перед созданием PDF.

Если снимок с телефона оказался повёрнутым набок, сначала исправьте его в [Повернуть изображение](/rotate-image) или уберите лишний фон в [Обрезать изображение](/crop-image).

### 2. Выберите формат листа, ориентацию и подгонку

Ориентируйтесь на эту таблицу в зависимости от задачи:

| Что вы конвертируете | Размер страницы | Ориентация | Поля | Подгонка (Image Fit) | Совет |
|---|---|---|---|---|---|
| **Сканы документов, анкеты, договоры** | A4 или Letter | Книжная (Portrait) | Малые (10 мм) или Обычные (20 мм) | По размеру страницы | Включите **Единый размер для всех страниц** |
| **Фото с телефона или чеки** | A4 или Letter | Книжная (Альбомная для широких фото) | Обычные (20 мм) | По размеру страницы | Отметьте **Имя файла как подпись** для отчётов |
| **Скриншоты и слайды** | Letter или A4 | Альбомная (Landscape) | Малые (10 мм) | По размеру страницы | Используйте PNG для чёткого текста |
| **Фотопортфолио без полей** | A4 или Letter | Под ориентацию фото | Малые (10 мм) | Заполнить страницу | Следите за обрезкой краёв при **Заполнить страницу** |
| **Мелкие иконки / схемы 1:1** | A4 или Letter | Книжная | Обычные (20 мм) | Реальный размер | Не даёт мелким скриншотам размываться |

**Как работают режимы подгонки:**

- **По размеру страницы (Fit to page):** целиком вписывает картинку внутрь полей без обрезки. Самый безопасный вариант по умолчанию для документов и скриншотов.
- **Заполнить страницу (Fill page):** заполняет всю печатную область, обрезая края при несовпадении пропорций. Подходит для фотоальбомов, но рискованно для текстов у края.
- **Реальный размер (Actual size):** оставляет исходный масштаб, не растягивая маленькие скриншоты.

### 3. Отступы, подписи и сжатие

В блоке **Дополнительные параметры** есть три полезных переключателя:

- **Добавить имя файла как подпись:** печатает название файла под картинкой — удобно для датированных чеков (2026-11-01-hotel.jpg) и дизайн-правок.
- **Сделать все страницы одного размера:** сохраняет единый формат листов, даже если вы объединяете вертикальные сканы и широкие скриншоты.
- **Сжать PDF:** уменьшает вес итогового документа прямо при создании.

## Поддержка форматов: JPG, PNG, WebP, GIF и HEIC

[Изображение в PDF](/image-to-pdf) от NanoImage принимает **JPG, PNG, WebP, GIF, BMP и TIFF** прямо в браузере:

- **JPG / JPEG** оптимален для фото с камеры, бумажных сканов и копий документов.
- **PNG** лучше сохраняет резкость текста на скриншотах и схемах; прозрачные области размещаются на чистом белом фоне страницы.
- **WebP** конвертируется напрямую без сторонних программ.
- **Фото HEIC с iPhone:** если браузер не декодирует .heic напрямую, сначала переведите их локально через [HEIC в JPG](/heic-to-jpg), а затем за пару секунд соберите в PDF.

## Почему локальная конвертация критична для важных документов

Изображения в PDF переводят не ради пейзажей из отпуска — чаще всего это **паспорта, водительские права, подписанные договоры, банковские выписки, медицинские счета и рабочие скриншоты**.

Обычные онлайн-сервисы работают **на сервере**: файлы передаются по сети в чужое облако и лежат там до автоудаления (обычно 1–2 часа).

В NanoImage:

- **Файлы не покидают устройство.** Сборка PDF происходит локально в памяти браузера.
- **Без аккаунта и почты.** Не нужно оставлять контакты ради сохранения пары страниц.
- **Полный цикл приватности:** перед экспортом в PDF можно удалить скрытые GPS-координаты в [Удалить EXIF](/remove-exif), а также скрыть номера счетов и лица в [Размыть изображение](/blur-image) или [Пикселизировать изображение](/pixelate-image).

## Как уложить PDF из фото в лимит 1 МБ или 2 МБ

Одна фотография на 12 Мп весит 4–6 МБ. Склейка десяти снимков без обработки даст PDF на 40+ МБ, который не примет ни один сайт.

Чтобы уложиться в строгие лимиты (1 МБ, 2 МБ или 5 МБ) без потери читаемости:

1. **Сначала уменьшите крупные фото** в [Изменить размер](/resize-image) до **1400–1800 px** по длинной стороне — этого с запасом хватает для чёткого чтения на A4.
2. **Сожмите исходники пакетом** через [Пакетное сжатие](/batch-compress) или [Сжать изображение](/compress-image) до сборки PDF.
3. **Отметьте Сжать PDF** в настройках [Изображение в PDF](/image-to-pdf).

## Браузерный инструмент vs. встроенные средства ОС

| Способ | Для чего лучше всего | Ограничения |
|---|---|---|
| **NanoImage** [Изображение в PDF](/image-to-pdf) | Кроссплатформенность (Windows, Mac, iPhone, Android), смесь JPG/PNG/WebP, поля A4/Letter, подписи, сортировка, без загрузки на сервер | До 30 картинок за раз; нет OCR-распознавания текста |
| **Просмотр (macOS)** | Быстрый офлайн-экспорт одной папки на Mac | Неудобные поля при разных размерах фото; только Mac |
| **Печать в PDF (Windows)** | Быстрый перевод одной картинки на Windows | Неудобная сортировка и жёсткие отступы |
| **Файлы (iPhone)** | Быстрое создание PDF в 2 касания на iOS | Почти нет настроек бумаги, полей, подписей и сжатия |

## Частые ошибки, которых стоит избегать

- **Конвертация смазанных или кривых фото:** PDF не делает текст резче. Обрежьте лишний фон в [Обрезать изображение](/crop-image) и выровняйте кадр до экспорта.
- **Путаница между «Картинка в PDF» и OCR:** текст остаётся частью изображения — его удобно читать и печатать, но выделять и копировать без отдельного OCR нельзя.
- **Режим «Заполнить страницу» для текста:** если пропорции фото отличаются от A4/Letter, края обрежутся. Для документов всегда выбирайте **По размеру страницы**.
- **Отправка несжатых 4K-сканов:** большинство форм ограничивают файл 2–5 МБ.

## Часто задаваемые вопросы (FAQ)

### Как объединить несколько JPG-картинок в один PDF?

Откройте [Изображение в PDF](/image-to-pdf), добавьте до 30 файлов JPG (или вперемешку с PNG и WebP), перетащите миниатюры в нужном порядке, выберите A4 или Letter и нажмите **Конвертировать в PDF**.

### Не ухудшится ли качество PNG и не станет ли прозрачный фон чёрным?

Нет. Выберите **По размеру страницы** (или **Реальный размер** для мелких элементов интерфейса). Прозрачные области PNG аккуратно ложатся на белый фон листа PDF.

### Загружает ли NanoImage мои фото на сервер?

Нет. Сортировка, вёрстка и генерация PDF выполняются локально в вашем браузере — без регистрации и водяных знаков.

### Работает ли инструмент на iPhone и Android?

Да. Откройте [Изображение в PDF](/image-to-pdf) в Safari на iOS или Chrome на Android, выберите снимки из галереи, расставьте страницы и скачайте PDF прямо на телефон.

### Почему готовый PDF получился таким тяжёлым?

Камеры смартфонов снимают в высоком разрешении (3000 × 4000 px и выше). Включите **Сжать PDF** в панели параметров или предварительно обработайте снимки в [Изменить размер](/resize-image) и [Пакетное сжатие](/batch-compress).

### Можно ли искать текст внутри созданного PDF?

Нет. Преобразование растровых картинок (JPG, PNG, WebP) в PDF встраивает изображение на страницу. Чтобы текст с фотографии стал доступным для поиска и копирования, требуется оптическое распознавание символов (OCR).

## Итог

Чтобы собрать фотографии, сканы и скриншоты в один PDF, не нужно доверять личные документы чужим серверам или упираться в лимит двух файлов в день. Подготовьте снимки локально через [Повернуть изображение](/rotate-image), [Обрезать изображение](/crop-image) или [Удалить EXIF](/remove-exif), а затем объедините до 30 файлов в [Изображение в PDF](/image-to-pdf).`,
  },
}
