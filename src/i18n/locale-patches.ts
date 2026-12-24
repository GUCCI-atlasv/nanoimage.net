import type { Translations } from './en'

type DeepPatch = {
  tool?: Record<string, unknown>
  compressImageHub?: Record<string, string | { title: string; desc: string }>
  targetCompressor?: Record<string, string>
  toolsData?: Record<string, { name?: string; breadcrumbName?: string; description?: string; tips?: string[] }>
  faqs?: {
    toolSections?: Record<string, {
      introTitle?: string
      desc: string
      blocks?: { title: string; body: string }[]
      tables?: { title: string; lead?: string; headers: string[]; rows: string[][] }[]
      comparisons?: {
        title: string
        lead?: string
        items: {
          beforeImage: string
          afterImage: string
          beforeLabel?: string
          afterLabel?: string
          alt: string
          caption: string
          settings: string
        }[]
      }
      howToTitle: string
      howToStepNames?: string[]
      howTo: string[]
    }>
    items?: Record<string, { q: string; a: string }[]>
  }
}

export const LOCALE_PATCHES: Record<string, DeepPatch> = {
  'zh-CN': {
    tool: {
      presetLabel: '预设',
      compare: '对比',
      runToDownload: '点击处理按钮以生成下载文件',
      resultReady: '处理完成',
      doneReady: '已完成，可以下载处理结果。',
      zoom: '缩放',
    },
    compressImageHub: {
      to20: { title: '压缩图片至 20KB', desc: '适合考试签名条、严格政务表单和超小头像上传。' },
      to50: { title: '压缩图片至 50KB', desc: '适合证件照报名、护照系统与严格头像大小限制。' },
    },
    targetCompressor: {
      related20: '考试签名、超严政务表单',
      related50: '报名证件照、护照系统',
    },
    toolsData: {
      'compress-image-to-20kb': {
        name: '压缩图片至 20KB',
        description: '在浏览器本地自动将签名扫描件、头像或小图压缩至 20KB 以内，支持尺寸渐进自适应缩放，无需上传。',
        tips: ['适合报名系统的 20KB 电子签名与超小缩略图。', '纯降画质无法达到 20KB 时会自动渐进缩小分辨率并提示最终像素与体积。'],
      },
      'compress-image-to-50kb': {
        name: '压缩图片至 50KB',
        description: '在浏览器本地将证件照、考试报名照片或头像自动压缩至 50KB 以内，无需上传、保护隐私。',
        tips: ['适合各类考试报名照、入职头像与 50KB 严格上传限制。', '人像建议输出 JPG，系统会在画质不足时自动微调尺寸以保留五官清晰度。'],
      },
      'compress-image': {
        tips: ['网页配图优先使用 WebP，可在同画质下比 JPG 再小 25%–35%。', '适当降低 JPG/WebP 质量（如 80%）可大幅减小体积并提升网页加载速度。'],
      },
      'resize-image': {
        tips: ['保持宽高比开启可避免人物或 Logo 拉伸变形。', '可直接点击上方社交/证件尺寸预设胶囊一键填充常用分辨率。'],
      },
      'crop-image': {
        tips: ['拖动四角或边缘控制点即可自由裁剪。', '按住 Shift 键拖动可锁定当前宽高比例。', '支持单图多区域同时裁剪并打包为 ZIP 下载。'],
      },
      'batch-compress': {
        tips: ['照片与复杂色彩图像建议选择 JPG 或 WebP。', '需要保留透明背景或清晰文字截图时建议选择 PNG。', '单次最多支持 50 张图片并行本地压缩并一键打包 ZIP。'],
      },
      'black-and-white-image': {
        tips: ['照片要保留明暗层次，先试灰度。', '细字消失时，调高二值阈值。', '纸面出现黑块时，调低阈值。', '用示例简历核对 7 个列表圆点。'],
      },
      'invert-image-colors': {
        tips: ['适合将扫描的胶片底片一键反色还原为正片。', '图表与白底文字反色建议输出 PNG，保持线条锐利。'],
      },
    },
    faqs: {
      toolSections: {
        'compress-image': {
          introTitle: '为什么选择浏览器本地无上传压缩？',
          desc: '直接在浏览器内存中完成 JPG、PNG、WebP 与 GIF 压缩，体积最高可减少 80%。无需上传至云端服务器，自动清除隐藏拍摄参数并优化网页 Core Web Vitals（LCP）加载速度。',
          blocks: [
            { title: '如何在 Chrome 开发者工具自证零上传', body: '按 F12（Mac 为 Cmd+Option+I）打开 Network 面板并筛选 Fetch/XHR，然后拖入任意图片压缩。整个过程不会发出任何图片上传请求，所有读写均发生在本地 blob: 内存对象中。' },
            { title: '指定 KB/MB 极限上传需求', body: '如果考试报名或签证系统要求严格小于某一体积，可直接使用专用定值页：20KB（签名）、50KB（报名照）、100KB（头像/表单）、200KB（签证/证件）、500KB（电商主图）或 1MB（简历与合同）。' },
          ],
          tables: [
            {
              title: 'JPG / PNG / WebP 压缩算法与画质实测对照表',
              headers: ['预设 / 格式', '3.2MB 手机原图实测体积', '画质表现', '适用场景'],
              rows: [
                ['92% 高画质（JPG/WebP）', '约 850 KB – 1.1 MB（-68%）', '肉眼几乎无损', '摄影作品集、印刷打样与原片归档'],
                ['80% 网页均衡（推荐）', '约 380 KB – 520 KB（-85%）', '细节锐利、无明显色块', '博客配图、电商商品图、落地页首图'],
                ['60% 极限省流', '约 170 KB – 240 KB（-93%）', '细微渐变略有柔和', '邮件小附件、聊天预览图、严格限流表单'],
              ],
            },
          ],
          howToTitle: '三步完成本地图片压缩',
          howTo: [
            '拖入或选择 JPG、PNG、WebP 或 GIF 图片（拖入后即按推荐预设自动执行压缩）。',
            '对比原图与压缩后体积，或切换「推荐 / 最小文件 / 高质量」预设与质量滑块。',
            '点击下载单图，或使用下方「下一步建议」免二次上传直接转为 WebP、裁剪或移除 EXIF。',
          ],
        },
        'invert-image-colors': {
          introTitle: '在线图片反色与胶片底片还原工具',
          desc: '一键将图片中每个像素的 RGB 色彩反转为互补色——黑变白、白变黑，并将扫描的老胶片底片（Film Negative）直接还原为自然正片，全程浏览器本地运行，不上传服务器。',
          blocks: [
            { title: '三大高频实用场景', body: '1. 老胶片底片还原：用翻拍仪或灯箱拍下 35mm 负片后一键反色查看正片效果，可接力「图片增强」微调色温；2. 夜间护眼/暗黑模式反色：将刺眼的白底黑字图表、乐谱或 PDF 截图反转为深色背景；3. 负片艺术特效：快速制作海报或创意设计负片效果。' },
            { title: 'PNG 与 JPG 导出选择建议', body: '图表、文字截图等含锐利边缘的素材建议导出为 PNG 以避免文字发虚；胶片正片或摄影人像建议导出为 JPG（90%+）以减小文件体积。' },
          ],
          howToTitle: '三步本地完成图片颜色反转',
          howTo: [
            '上传或拖入需要反色的 JPG、PNG、WebP 或 GIF 图片（支持扫描底片）。',
            '点击应用在 Canvas 本地逐像素反转 RGB 色彩通道，实时预览反色效果。',
            '选择 PNG 或 JPG 输出格式后下载，或接力至「图片增强」进一步微调对比度。',
          ],
        },
        'black-and-white-image': {
          introTitle: '这张简历的黑白阈值为什么可以设在 137 到 228 之间？',
          desc: '把阈值从 136 调到 137，第 7 个列表圆点就达到了可见标准。从 228 调到 229，原本空白的纸面样区会多出 34 个黑色像素。这两个边界只适用于这张 400 × 260 的样图和下面的检查方法。',
          blocks: [
            {
              title: '先找最容易消失的笔画',
              body: '在原图每个圆点中心取 5 × 5 像素，至少有 3 个黑色像素才算保留。将每个区域的灰度从小到大排列，第 3 个值依次是 115、117、112、124、125、121、136。灰度低于阈值时像素才变黑，所以要保住全部 7 个圆点，阈值至少为 137。',
            },
            {
              title: '再找纸面最暗处',
              body: '从原图左上角算起，在坐标 (125, 131) 取一块 40 × 40 的空白纸面，最暗的灰度是 228。灰度等于阈值时仍是白色，因此阈值可以调至 228。这个测试只检查所选区域，不能判断整页文字是否清楚。',
            },
            {
              title: '换一张图，怎么找阈值？',
              body: '先在最浅的字迹上取样，再在需要保留为空白的最深纸影上取样。阈值要高于字迹灰度，同时不能高于纸影灰度。如果阴影和字迹一样深，甚至更深，单一阈值无法分开两者。可改用灰度，或把纸移到光线均匀的地方重拍。',
            },
          ],
          tables: [
            {
              title: '把阈值只改 1，结果会怎样？',
              headers: ['二值阈值', '第 7 个圆点的黑色像素', '纸面样区的黑色像素', '局部变化'],
              rows: [
                ['136', '2 / 25', '0 / 1600', '圆点未达标'],
                ['137', '4 / 25', '0 / 1600', '7 个圆点均达标'],
                ['228', '17 / 25', '0 / 1600', '纸面样区仍为白色'],
                ['229', '17 / 25', '34 / 1600', '纸面开始出现黑点'],
              ],
            },
          ],
          howToTitle: '如何把照片或文档转成黑白图片',
          howToStepNames: ['打开原图', '按细节选择模式', '保存并复查'],
          howTo: [
            '打开 JPG、PNG 或 WebP 图片，也可以用示例简历。',
            '人像先用灰度查看肤色层次，线稿或文档可试二值模式。对照原图核对标点、细横线和小数点。',
            '默认导出 PNG。二值模式只提供 PNG。下载后重新打开，以原尺寸查看小字。',
          ],
        },
        'object-remover': {
          introTitle: '涂抹的边界应该画在哪里？',
          desc: '选区里的颜色来自周围的像素。先放大照片，沿着红色选区边缘看一圈，检查有没有需要保留的直线，或没涂全的物体。',
          blocks: [
            { title: '要保留的线穿过了选区', body: '月亮四周都是天空，天线的选区边缘却有两个深色端点。填补时蓝天可能把两端隔开。擦除旁边的杂物前，先用橡皮擦把整条天线从选区中还原。' },
            { title: '擦完后还有一小块阴影', body: '桌面案例的第二个选区比第一个多覆盖 1,592 个像素，补到了横放的笔帽和笔下方的阴影。可以从同一原图重新调整选区，放大比较笔帽附近的纹理，再决定涂多宽。' },
          ],
          howToTitle: '三步本地消除照片多余物体',
          howTo: [
            '上传本地 JPG、PNG 或 WebP 图片（绝不上传至任何服务器）。',
            '调节合适画笔大小并涂抹需要消除的物体与边缘阴影（复杂背景建议分次局部涂抹）。',
            '点击擦除运行本地纹理修补，拖动滑块对比前后效果后下载高清无水印 PNG。',
          ],
        },
        'photo-restore': {
          introTitle: '端侧老照片修复与黑白照片上色（家庭相册零上传）',
          desc: '在浏览器本地焕新褪色泛黄的老照片、提升老相册对比度并支持黑白照片智能上色。珍贵的家庭老照片与历史影像全程留在您的设备内存中，绝不上传第三方云端。',
          blocks: [
            { title: '老照片扫描与前期准备建议', body: '建议用平板扫描仪以 300–600 DPI 扫描纸质照片（翻拍时避免灯光反光），先用「图片裁剪」去掉相纸白边后再进行修复，能让模型更准确识别画面主体。' },
            { title: '修复模式 vs 上色模式 vs 双开模式对比', body: '「仅修复」适合褪色、起雾或泛黄的彩色/棕褐色老照片，用于恢复细节反差；「仅上色」适合清晰黑白人像与风景底片；「修复 + 上色」适合低对比度陈年黑白老照片一步焕新。' },
          ],
          howToTitle: '三步本地修复与上色老照片',
          howTo: [
            '上传扫描好的老照片或黑白家庭照片（首次使用将本地缓存轻量模型）。',
            '按照片状态选择「修复」「上色」或「修复 + 上色」模式，并可调节上色强度滑块。',
            '拖动前后对比滑块检查肤色与细节还原效果，满意后直接下载保存。',
          ],
        },
        'compress-image-to-20kb': {
          introTitle: '专为 20KB 极严考试签名与表格上传限制打造',
          desc: '面对各类考试报名签名栏或极小缩略图要求 ≤ 20KB 的苛刻限制，NanoImage 会先进行质量二分查找，当单纯降画质仍无法达到 20KB 时自动触发尺寸渐进缩放，并清晰显示压缩后的最终分辨率与精确 KB 数。',
          blocks: [
            { title: '为什么大尺寸照片必须配合自动缩放才能压到 20KB？', body: '数百万像素的高清照片即使把 JPEG 质量降到最低也会超过 50KB。本工具在探测到无法仅靠画质达标时，会自动按比例渐进缩小像素尺寸（如降至 300–400px 宽），确保清晰可读且严格 ≤ 20KB。' },
            { title: '签名照片压缩前小贴士', body: '建议先用「图片裁剪」切掉签名四周多余空白纸面，再选择 JPG 格式输出（PNG 很难压进 20KB），即可得到 12–19KB 清晰锐利的白底黑字签名。' },
          ],
          howToTitle: '三步将图片或签名压缩至 20KB 以内',
          howTo: [
            '拖入或选择 JPG、PNG 或 WebP 签名扫描图（文件绝不离开本机）。',
            '系统自动搜索最优画质并在必要时触发渐进缩放，直至文件 ≤ 20KB。',
            '查看结果卡片中显示的最终宽高像素与精确 KB 大小，确认清晰后直接下载。',
          ],
        },
        'compress-image-to-50kb': {
          introTitle: '考试报名照与严格头像上传：精准控制 ≤ 50KB',
          desc: '针对公务员/资格考试报名系统、校园一卡通与海外签证头像常见的 20KB–50KB 上传门槛，在浏览器本地自动搜索最高可用画质，必要时自动等比缩小分辨率，确保人像五官清晰不糊。',
          blocks: [
            { title: '证件照与 50KB 压缩联动工作流', body: '如果您还需要裁剪标准白底寸照，建议先在「证件照制作」中完成尺寸裁剪与换白底，再点击免上传接力传入本工具锁定 ≤ 50KB。' },
          ],
          howToTitle: '三步将照片压缩至 50KB 以内',
          howTo: [
            '上传或拖入待处理的人像照片或表格配图。',
            '工具在浏览器本地自动寻找 50KB 以内的最优质量并按需渐进缩放尺寸。',
            '核对结果卡片中的分辨率与最终 KB 数后立即下载。',
          ],
        },
        'compress-image-to-100kb': {
          introTitle: '头像、校园表单与考试报名常用的 100KB 定值压缩',
          desc: '上传要求写着“小于 100KB”时，恰好 100,000 字节的图片也可能被拒。这里把上限定为 99,999 字节，兼顾按十进制和二进制计算容量的表单。',
          blocks: [
            { title: '100KB 格式与画质建议', body: '先查表单要求的格式和像素尺寸。证件照要求固定宽高时，选择 JPG 并关闭自动缩放。透明签名可保留 PNG，表单接受 WebP 时也可以试试 WebP。' },
          ],
          howToTitle: '三步将图片压缩至 100KB 以内',
          howTo: [
            '拖入需要压缩的头像、表格图或证件照。',
            '在本地试压并核对输出尺寸。如果无法达标，先裁掉多余留白或更换允许的格式。',
            '确认结果最多为 99,999 字节，下载后再提交至表单。',
          ],
        },
        'compress-image-to-200kb': {
          introTitle: '签证照片、护照续签与官方 PDF 证件专用的 200KB 压缩',
          desc: '200KB 是各国签证系统、护照续签扫描件与政务证件上传最常遇到的安全门槛。既能保留充足的面部与证件文字清晰度，又能轻松通过服务器校验。',
          blocks: [
            { title: '证件扫描件压缩建议', body: '普通签证头像使用 JPG 即可兼顾体积与还原度；包含密集印刷文字的身份证/户口本扫描件，建议将最大宽度设为 1280px–1920px 后导出 JPG 或 WebP，确保文字清晰可辨。' },
          ],
          howToTitle: '三步将证件或签证照压缩至 200KB 以内',
          howTo: [
            '上传您的签证照片或证件扫描件（敏感证件绝不上传云端）。',
            '工具自动搜索 ≤ 200KB 的最高可用画质并保护文字可读性。',
            '预览清晰度与最终 KB 数，确认无误后一键下载。',
          ],
        },
        'compress-image-to-500kb': {
          introTitle: '电商主图、博客头图与邮件附件专用的 500KB 压缩',
          desc: '在网页加载速度与高清视觉细节之间取得黄金平衡：Amazon / Etsy / Shopify 商品主图、文章封面与日常工作邮件附件压到 500KB 以内，既清晰锐利又加载飞快。',
          blocks: [
            { title: '电商与博客推荐参数', body: '电商商品图推荐输出 JPG 或 WebP，高级设置中可将最大宽度设为 1920px，避免 4000px 相机原图拖慢商品详情页 LCP 加载指标。' },
          ],
          howToTitle: '三步将商品或博客图片压缩至 500KB 以内',
          howTo: [
            '批量拖入最多 20 张商品主图或文章配图。',
            '工具自动并行压缩每张图片至 ≤ 500KB。',
            '单张下载或一键打包 ZIP 直接上传至店铺后台或 CMS。',
          ],
        },
        'compress-image-to-1mb': {
          introTitle: '求职附件、高清手机摄影与合同扫描件专用的 1MB 压缩',
          desc: '将动辄 5–12MB 的 iPhone / Android 手机原图或高分辨率合同扫描件无损感地压入 1MB 以内，满足 HR 简历系统、即时通讯原图分享与正式材料提交要求。',
          blocks: [
            { title: '高可读性合同与简历图片处理', body: '1MB 空间足以让 2560px 宽的合同或作品集画面保持接近原图的锐度，本地浏览器处理也能彻底杜绝敏感商业合同外泄。' },
          ],
          howToTitle: '三步将高清照片或合同压缩至 1MB 以内',
          howTo: [
            '拖入手机原图或高分辨率扫描件。',
            '系统自动在本地保留最高画质并控制体积 ≤ 1MB。',
            '下载成品文件即可直接发送邮件或提交系统。',
          ],
        },
        'video-to-gif': {
          introTitle: '浏览器本地将 MP4、MOV、WebM 视频剪辑转为流畅 GIF 动图',
          desc: '直接从本地 MP4、MOV 或 WebM 视频（最大 100MB / 60 秒）中截取最多 15 秒片段并编码为轻量 GIF 动图，支持自由设置宽度（480px/720px）与帧率（5–15 FPS），全程不上传服务器。',
          blocks: [
            { title: '为什么浏览器端会限制单次片段最长 15 秒？', body: 'GIF 动画需要将每一帧完整解码为像素矩阵后再量化调色板，如果直接处理 60 秒 1080p 视频，瞬间占用的内存可能导致手机或浏览器标签页崩溃。限制 15 秒与最大 720px 宽度可保证流畅出图且体积可控。' },
            { title: '导出后想传 Discord（8MB 上限）？', body: '默认 480px @ 10 FPS 约占 4–7MB。如果高动态游戏画面仍超过 8MB，可直接前往「Discord GIF 压缩」一键压到 8MB 以内。' },
          ],
          howToTitle: '三步将视频片段转为 GIF 动图',
          howTo: [
            '选择或拖入 MP4、MOV 或 WebM 视频片段（最大 100MB / 60 秒，文件仅在浏览器内存读取）。',
            '拖动时间轴裁剪 1–15 秒片段，并设置输出宽度（推荐 480px）与帧率（推荐 10 FPS）。',
            '点击转换为 GIF，预览动图与体积后直接下载或接力压进 Discord 8MB 上限。',
          ],
        },
        'batch-compress': {
          introTitle: '浏览器本地并行批量压缩最多 50 张图片',
          desc: '一次性为整批电商商品图、博客插图或相册照片应用统一的格式与质量压缩参数，通过本地多线程加速处理并一键打包 ZIP 下载，零服务器上传。',
          blocks: [
            { title: '电商与站点性能优化工作流', body: '统一批量压缩可将网页总图片体积减少 60%–85%，显著改善移动端加载体验与 Google Core Web Vitals（LCP）评分。' },
          ],
          howToTitle: '三步完成本地批量图片压缩',
          howTo: [
            '拖入或选择最多 50 张 JPG、PNG、WebP 或 GIF 图片。',
            '在顶部设置统一的输出格式与质量百分比。',
            '点击批量压缩并在完成后一键下载单图或 ZIP 压缩包。',
          ],
        },
      },
      items: {
        'compress-image-to-20kb': [
          { q: '为什么几 MB 的手机照片也能压缩到 20KB 以内？', a: '当降低质量仍无法小于 20KB 时，NanoImage 会自动按比例渐进缩小图片像素尺寸，并在结果中明确标注压缩后的新分辨率与最终 KB 数。' },
          { q: '20KB 压缩主要用在哪些场景？', a: '常用于各类报名系统的电子签名栏、极严政务上传接口以及微型缩略图（要求 10KB–20KB）。' },
          { q: '要压到 20KB 应该选 JPG 还是 PNG？', a: '强烈建议选 JPG（或保持 Auto）。无损 PNG 体积通常远大于 20KB，只有极简线条或小尺寸图片适合 PNG。' },
        ],
        'compress-image-to-50kb': [
          { q: '如何把证件照压到 50KB 以下又不至于人脸模糊？', a: '工具优先寻找 ≤ 50KB 的最高 JPEG 质量；仅在原图分辨率过高时自动渐进缩小尺寸，既满足 50KB 门槛又尽可能保持五官清晰。' },
          { q: '可以先裁成标准证件照尺寸再压到 50KB 吗？', a: '可以！先用「证件照制作」裁好尺寸和白底，再一键免上传接力传入本工具锁定 50KB。' },
        ],
        'compress-image-to-200kb': [
          { q: '200KB 适合签证和护照照片上传吗？', a: '非常适合。多数国家的签证、护照续签与官方证件入口上限在 200KB–300KB 左右，既可保留清晰五官又能顺利上传。' },
          { q: '证件扫描件压到 200KB 后文字还能看清吗？', a: '可以。在高级设置中保持 1280px–1920px 最大宽度并使用 JPG 或 WebP，常规证件文字清晰可读。' },
        ],
        'compress-image-to-500kb': [
          { q: '为什么电商主图和博客头图推荐压到 500KB 以内？', a: '既能满足高清大屏展示细节，又能防止单张数 MB 大图拖慢网页首屏 LCP 加载速度。' },
        ],
        'compress-image-to-1mb': [
          { q: '手机原图压到 1MB 以下会有明显画质损失吗？', a: '几乎没有肉眼可见差异。工具会保留 85%–95% 的高画质并控制在 1MB 以内，非常适合简历附件与合同扫描件。' },
        ],
        'invert-image-colors': [
          { q: '颜色反转能把老胶片底片变回正常彩色照片吗？', a: '可以。上传扫描的负片底片即可一键反色还原为正片，再接力「图片增强」调节色温与对比度即可获得自然效果。' },
          { q: '反色处理会上传我的图片吗？', a: '不会。所有像素反转都在本地浏览器 Canvas 中完成，图片始终留在您的设备内。' },
          { q: '支持哪些图片格式？', a: '支持 JPG、PNG、WebP 与 GIF，可导出为 PNG（适合图表文字）或 JPG/WebP（适合照片）。' },
        ],
        'black-and-white-image': [
          { q: '灰度和二值模式有什么区别？', a: '灰度保留深浅过渡，适合照片。二值模式把低于阈值的部分变黑，其余变白。浅色笔迹可能消失，暗影也可能变成黑块。' },
          { q: '为什么照片转黑白后还带有颜色？', a: '选择标准灰度并将强度调至 100%。较低的强度会混入原色，棕褐模式本身带有暖色。' },
          { q: '二值模式为什么只能下载 PNG？', a: 'PNG 能保留处理后的黑白分界。JPG 压缩可能在文字边缘引入灰色像素。黑白两种颜色无法说明文件内部的编码位深。' },
          { q: '图片尺寸和细节都会保留吗？', a: '转换保留原图的像素宽高。二值化会舍弃中间灰度，同尺寸的文件仍可能丢失细线。请保留彩色原图，便于重新调整。' },
          { q: '为什么改了阈值也分不开字迹和背景？', a: '如果纸张暗处比字迹还深，调高阈值会让纸面先变黑。请试用灰度模式，或在均匀光照下重拍。' },
        ],
      },
    },
  },
  'zh-TW': {
    tool: {
      presetLabel: '預設',
      compare: '對比',
      runToDownload: '點擊處理按鈕以產生下載檔案',
      resultReady: '處理完成',
      doneReady: '已完成，可立即下載結果。',
      zoom: '縮放',
    },
    compressImageHub: {
      to20: { title: '壓縮圖片至 20KB', desc: '適合考試簽名欄、嚴格表單與超小頭像上傳。' },
      to50: { title: '壓縮圖片至 50KB', desc: '適合證件照報名、護照系統與嚴格容量限制。' },
    },
    targetCompressor: {
      related20: '考試簽名、嚴格表單',
      related50: '證件照、護照系統',
    },
    toolsData: {
      'compress-image': {
        tips: ['網頁配圖優先使用 WebP，可在相近畫質下再省 25%–35% 體積。', '降低 JPG/WebP 品質可大幅減小檔案大小。'],
      },
      'resize-image': {
        tips: ['保持長寬比可避免圖片拉伸變形。', '可一鍵套用社群平台或證件照常見尺寸預設。'],
      },
      'crop-image': {
        tips: ['拖曳四個角落或邊緣控制點即可自由裁切。', '按住 Shift 鍵可鎖定長寬比例。'],
      },
      'batch-compress': {
        tips: ['照片建議使用 JPG 或 WebP；需要透明背景請選擇 PNG。', '一次最多可批次壓縮 50 張圖片並打包 ZIP 下載。'],
      },
    },
  },
  ja: {
    tool: {
      presetLabel: 'プリセット',
      compare: '比較',
      runToDownload: '処理を実行してダウンロードを準備',
      resultReady: '処理完了',
      doneReady: '完了しました。結果をダウンロードできます。',
      zoom: 'ズーム',
    },
    compressImageHub: {
      title: '指定ファイルサイズに圧縮',
      lead: 'アップロード制限に合わせる必要がありますか？目標サイズ専用の圧縮ツールで自動的に指定サイズ以下へ縮小します。',
      to20: { title: '画像を20KB以下に圧縮', desc: '署名画像や厳しい申請フォームの最小制限向け。' },
      to50: { title: '画像を50KB以下に圧縮', desc: '証明写真・試験ポータル・厳格なプロフィール制限向け。' },
      to100: { title: '画像を100KB以下に圧縮', desc: 'アイコン、Webフォーム、小容量アップロード向け。' },
      to200: { title: '画像を200KB以下に圧縮', desc: 'ビザ・パスポート・本人確認書類のスキャン向け。' },
      to500: { title: '画像を500KB以下に圧縮', desc: 'メール添付、ブログ画像、EC商品写真向け。' },
      to1m: { title: '画像を1MB以下に圧縮', desc: 'スマホ写真、SNS共有、履歴書・契約書スキャン向け。' },
    },
    targetCompressor: {
      drop: '画像をここにドロップ、またはクリックしてアップロード',
      formats: 'JPG・PNG・WebP 対応',
      targetSizePrefix: '目標サイズ:',
      modePrefix: 'モード: 最高画質を維持して以下へ:',
      compressing: '{label} 以下へ圧縮中… 最適な画質を自動探索しています。',
      resultsHeader: '結果 · 目標 {label}',
      reprocess: '現在の設定で再圧縮',
      download: 'ダウンロード',
      downloadAll: 'すべてダウンロード (ZIP)',
      clear: 'クリア',
      advanced: '詳細設定',
      outputFormat: '出力形式',
      allowResize: '必要に応じて自動リサイズを許可',
      removeMetadata: 'メタデータ(EXIF)を削除',
      preserveAlpha: '透過を維持 (PNG/WebP)',
      maxWidth: '最大幅 (px, 0 = 無制限)',
      qualityPref: '画質優先度',
      bestQuality: '高画質優先',
      smallerFile: '軽量優先',
      advNote: '変更はすぐに反映されます。上限の {label} を確認してください。',
      needDifferent: '別のサイズが必要ですか？',
      allTools: 'すべての画像圧縮ツール',
      allToolsDesc: '手動品質調整・一括圧縮など',
      related20: '署名・厳格なフォーム',
      related50: '試験・証明写真ポータル',
      related100: 'アイコン・Webフォーム',
      related200: 'ビザ・パスポート・書類',
      related500: 'メール・ブログ・商品画像',
      related1m: 'スマホ写真・HRアップロード',
    },
    toolsData: {
      'compress-image': {
        tips: ['Web用にはWebP形式を選ぶと最も軽量になります。', 'JPGやWebPの品質を下げることでファイルサイズを大幅に削減できます。'],
      },
      'resize-image': {
        tips: ['縦横比を維持すると画像の歪みを防げます。', 'SNSやサムネイル向けのワンクリックプリセットも利用できます。'],
      },
      'crop-image': {
        tips: ['角や辺をドラッグして切り抜き範囲を調整できます。', 'Shiftキーを押しながらドラッグすると縦横比を固定できます。'],
      },
    },
  },
  ko: {
    tool: {
      presetLabel: '프리셋',
      compare: '비교',
      runToDownload: '도구를 실행해 다운로드를 준비하세요',
      resultReady: '결과 준비 완료',
      doneReady: '완료되었습니다. 결과를 다운로드할 수 있습니다.',
      zoom: '확대/축소',
    },
    compressImageHub: {
      title: '특정 파일 용량으로 압축하기',
      lead: '업로드 용량 제한에 맞춰야 하나요? 전용 목표 용량 압축기로 지정 크기 이하로 자동 압축하세요.',
      to20: { title: '이미지를 20KB 이하로 압축', desc: '서명 이미지 및 엄격한 시험·관공서 양식용.' },
      to50: { title: '이미지를 50KB 이하로 압축', desc: '원서 증명사진, 여권 포털 및 소용량 제한용.' },
      to100: { title: '이미지를 100KB 이하로 압축', desc: '프로필 아바타, 온라인 양식, 소형 업로드용.' },
      to200: { title: '이미지를 200KB 이하로 압축', desc: '비자·여권·신분증 및 공식 문서 스캔용.' },
      to500: { title: '이미지를 500KB 이하로 압축', desc: '이메일 첨부, 블로그 이미지, 쇼핑몰 상품 사진용.' },
      to1m: { title: '이미지를 1MB 이하로 압축', desc: '스마트폰 사진, 이력서 첨부 및 계약서 스캔용.' },
    },
    targetCompressor: {
      drop: '여기에 이미지를 드롭하거나 클릭하여 업로드',
      formats: 'JPG, PNG, WebP 지원',
      targetSizePrefix: '목표 용량:',
      modePrefix: '모드: 최고 화질 유지하며 이하로 압축:',
      compressing: '{label} 이하로 압축 중… 최적의 화질을 찾고 있습니다.',
      resultsHeader: '결과 · 목표 {label}',
      reprocess: '현재 설정으로 다시 압축',
      download: '다운로드',
      downloadAll: '모두 다운로드 (ZIP)',
      clear: '초기화',
      advanced: '고급 설정',
      outputFormat: '출력 형식',
      allowResize: '필요 시 자동 크기 조절 허용',
      removeMetadata: '메타데이터(EXIF) 제거',
      preserveAlpha: '투명 배경 유지 (PNG/WebP)',
      maxWidth: '최대 너비 (px, 0 = 제한 없음)',
      qualityPref: '화질 우선순위',
      bestQuality: '최고 화질 우선',
      smallerFile: '더 작은 용량 우선',
      advNote: '변경 내용이 즉시 적용됩니다. 제한 값 {label}을 확인하세요.',
      needDifferent: '다른 용량이 필요하신가요?',
      allTools: '모든 이미지 압축 도구',
      allToolsDesc: '수동 화질, 일괄 압축 등',
      related20: '서명, 엄격한 양식',
      related50: '시험 사진, 여권 포털',
      related100: '아바타, 폼, 소형 업로드',
      related200: '신분증, 비자, 여권, 서류',
      related500: '이메일, 블로그, 상품 사진',
      related1m: '폰 사진, SNS, HR 업로드',
    },
    toolsData: {
      'compress-image-to-20kb': {
        name: '이미지를 20KB 이하로 압축',
        description: '브라우저에서 서명이나 썸네일을 20KB 이하로 자동 압축합니다. 필요 시 해상도를 자동 축소합니다.',
        tips: ['20KB 이하 제한이 있는 시험 서명란에 적합합니다.', '화질 조정만으로 부족할 경우 자동으로 해상도를 축소해 크기를 맞춥니다.'],
      },
      'compress-image-to-50kb': {
        name: '이미지를 50KB 이하로 압축',
        description: '원서 증명사진 및 신분증 이미지를 브라우저에서 50KB 이하로 안전하게 자동 압축합니다.',
        tips: ['원서·여권 포털의 50KB 인물 사진 규격에 적합합니다.', '인물 사진은 JPG 출력을 권장합니다.'],
      },
      'compress-image': {
        tips: ['웹용 이미지는 WebP를 선택하면 파일 크기를 가장 많이 줄일 수 있습니다.', '품질을 낮출수록 JPG와 WebP 용량이 더 작아집니다.'],
      },
      'resize-image': {
        tips: ['가로세로 비율 유지를 켜면 이미지가 늘어나지 않습니다.', '상단의 플랫폼별 원클릭 프리셋으로 빠르게 크기를 맞출 수 있습니다.'],
      },
      'crop-image': {
        tips: ['모서리나 가장자리를 드래그하여 자르기 영역을 조절하세요.', 'Shift 키를 누른 채 드래그하면 비율이 고정됩니다.'],
      },
    },
    faqs: {
      toolSections: {
        'object-remover': {
          introTitle: '브라우저에서 불필요한 사물·행인·잡티 로컬 지우기',
          desc: '개인 여행 사진, 인물 사진, 부동산·중고 거래 매물 사진을 외부 서버에 업로드하지 않고 브라우저 내에서 직접 정리하세요. 브러시로 불필요한 대상을 칠하면 주변 픽셀을 분석해 자연스럽게 복원합니다.',
          blocks: [
            { title: '자연스러운 결과를 위한 브러시 사용 팁', body: '제거할 물체와 그림자 경계보다 브러시를 약간 크게 설정하면 경계가 부드럽게 어우러집니다. 벽돌·잔디·물결처럼 복잡한 질감 위에서는 한 번에 크게 칠하기보다 2~3번에 나누어 지우는 것이 훨씬 자연스럽습니다.' },
            { title: '주요 활용 사례 및 로컬 개인정보 보호', body: '관광지 사진 속 행인 제거, 전선 및 쓰레기통 정리, 중고 상품 사진 잡티 제거에 최적화되어 있으며 모든 작업이 기기 메모리 안에서만 처리됩니다.' },
          ],
          howToTitle: '브라우저에서 사물 지우는 3단계 방법',
          howTo: [
            'JPG, PNG 또는 WebP 이미지를 업로드하세요 (서버 전송 없음).',
            '브러시 크기를 조절해 지울 사물과 그림자를 칠하세요.',
            '지우기 버튼을 눌러 전후 슬라이더로 확인한 뒤 원본 해상도 PNG로 다운로드하세요.',
          ],
        },
        'photo-restore': {
          introTitle: '오래된 사진 복원 및 흑백 사진 컬러화 (온디바이스)',
          desc: '빛바랜 가족사진과 흑백 옛 사진을 외부 클라우드에 업로드하지 않고 브라우저 내에서 선명하게 복원하고 자연스러운 색감을 입혀보세요.',
          blocks: [
            { title: '스캔 및 복원 전 준비 팁', body: '인화 사진은 300~600 DPI로 스캔하고 빛 반사를 피한 뒤, 먼저 자르기 도구로 흰 여백 테두리를 제거하면 훨씬 정확하게 복원됩니다.' },
            { title: '복원 vs 컬러화 vs 동시 적용 비교', body: '바랜 컬러 사진은 "복원" 모드로 대비와 디테일을 살리고, 흑백 사진은 "컬러화" 또는 "복원 + 컬러화" 모드로 자연스러운 피부 톤과 배경 색상을 복원하세요.' },
          ],
          howToTitle: '로컬에서 옛 사진 복원 및 컬러화하기',
          howTo: [
            '스캔한 오래된 사진이나 흑백 사진을 업로드하세요.',
            '복원, 컬러화 또는 동시 적용 모드를 선택하고 필요 시 색상 강도를 조절하세요.',
            '전후 비교 슬라이더로 결과를 확인한 뒤 PNG로 저장하세요.',
          ],
        },
        'invert-image-colors': {
          introTitle: '온라인 이미지 색상 반전 및 필름 네거티브 복원',
          desc: '사진의 모든 RGB 색상을 보색으로 즉시 반전합니다. 스캔한 필름 네거티브를 일반 사진으로 되돌리거나 야간 학습용 다크 모드 차트로 변환할 때 서버 업로드 없이 바로 사용할 수 있습니다.',
          blocks: [
            { title: '색상 반전 주요 활용법', body: '1) 35mm 필름 네거티브 스캔본을 정립 양화로 즉시 복원; 2) 밝은 흰 배경 문서·악보·도표를 눈이 편한 어두운 배경으로 반전; 3) 감각적인 네거티브 아트 그래픽 제작.' },
          ],
          howToTitle: '3단계 로컬 색상 반전 방법',
          howTo: [
            '반전할 JPG, PNG, WebP 또는 GIF 이미지를 업로드하세요.',
            '적용 버튼을 눌러 브라우저 Canvas에서 즉시 색상을 반전하세요.',
            '도표·텍스트는 PNG, 사진·필름 스캔본은 JPG로 선택해 다운로드하세요.',
          ],
        },
        'black-and-white-image': {
          introTitle: '예시 이력서의 임계값이 137에서 228 사이인 이유',
          desc: '400 × 260 예시에서 임계값이 136이면 일곱 번째 글머리표가 기준에 미달합니다. 137이면 기준을 충족합니다. 229이면 종이 표본에 검은 픽셀이 34개 생깁니다.',
          blocks: [
            {
              title: '가는 글씨부터 확인하세요',
              body: '각 글머리표의 5 × 5 영역에 검은 픽셀이 3개 이상이면 보이는 것으로 셌습니다. 일곱 영역에서 세 번째로 어두운 픽셀의 값은 각각 115, 117, 112, 124, 125, 121, 136입니다. 임계값보다 작은 값만 검은색이 되므로 일곱 개 모두 보이려면 임계값이 137 이상이어야 합니다.',
            },
            {
              title: '종이에 생긴 그림자를 확인하세요',
              body: '왼쪽 위에서 (125, 131)에 있는 40 × 40 종이 영역의 최솟값은 228입니다. 임계값과 같은 값은 흰색으로 남습니다. 다른 사진에서는 종이 그림자가 글자만큼 어둡거나 더 어두우면 그레이스케일로 바꾸거나 균일한 조명에서 다시 촬영하세요.',
            },
          ],
          tables: [
            {
              title: '임계값을 1씩 바꾸면 어떻게 될까요?',
              headers: ['임계값', '7번째 점의 검은 픽셀', '종이의 검은 픽셀', '결과'],
              rows: [
                ['136', '2 / 25', '0 / 1600', '7번째 점이 기준 미달'],
                ['137', '4 / 25', '0 / 1600', '점 7개 모두 확인'],
                ['228', '17 / 25', '0 / 1600', '종이 표본이 흰색'],
                ['229', '17 / 25', '34 / 1600', '검은 점이 나타남'],
              ],
            },
          ],
          howToTitle: '사진이나 문서를 흑백으로 변환하는 방법',
          howToStepNames: ['파일 열기', '모드 선택', '저장 후 확인'],
          howTo: [
            'JPG, PNG 또는 WebP 파일이나 예시 이력서를 엽니다.',
            '인물은 그레이스케일로, 문서는 이진화로 확인하세요. 문장 부호와 가는 선을 원본과 비교하세요.',
            '기본 형식은 PNG이며 이진화 모드에서는 PNG만 지원합니다. 저장 후 원본 크기로 작은 글씨를 확인하세요.',
          ],
        },
      },
      items: {
        'invert-image-colors': [
          { q: '필름 네거티브를 일반 사진으로 되돌릴 수 있나요?', a: '네, 스캔한 필름 네거티브를 업로드하면 즉시 반전되어 양화 이미지로 변환됩니다. 이후 이미지 향상 도구로 색감을 미세 조정할 수 있습니다.' },
          { q: '이미지가 서버로 업로드되나요?', a: '아니요. 모든 색상 반전 처리는 브라우저 내에서 로컬로 실행되며 파일은 기기를 벗어나지 않습니다.' },
        ],
        'black-and-white-image': [
          { q: '흑백 변환 후 해상도가 달라지나요?', a: '픽셀 너비와 높이는 유지됩니다. 이진화 과정에서 중간 명암이 사라져 가는 선이 지워질 수 있으므로 원본을 보관하세요.' },
          { q: '이진화 모드에서는 왜 PNG만 지원하나요?', a: 'PNG는 흑백 경계를 유지합니다. JPG로 압축하면 글자 주위에 회색 픽셀이 생길 수 있습니다.' },
        ],
      },
    },
  },
  ru: {
    tool: {
      presetLabel: 'Пресет',
      compare: 'Сравнить',
      runToDownload: 'Нажмите кнопку обработки для подготовки файла',
      resultReady: 'Готово',
      doneReady: 'Готово. Результат можно скачать.',
      zoom: 'Масштаб',
    },
    compressImageHub: {
      title: 'Сжатие до точного размера файла',
      lead: 'Нужно уложиться в жёсткий лимит загрузки? Выберите нужный предел, чтобы автоматически сжать фото без потери читаемости.',
      to20: { title: 'Сжать изображение до 20 КБ', desc: 'Для сканов подписей, миниатюр и строгих госформ.' },
      to50: { title: 'Сжать изображение до 50 КБ', desc: 'Для экзаменационных анкет, аватаров и порталов.' },
      to100: { title: 'Сжать изображение до 100 КБ', desc: 'Для аватаров, онлайн-форм и ограниченных загрузок.' },
      to200: { title: 'Сжать изображение до 200 КБ', desc: 'Для виз, загранпаспортов, ID и сканов документов.' },
      to500: { title: 'Сжать изображение до 500 КБ', desc: 'Для писем, блогов, карточек товаров и CMS.' },
      to1m: { title: 'Сжать изображение до 1 МБ', desc: 'Для фото со смартфона, резюме и читаемых договоров.' },
    },
    targetCompressor: {
      drop: 'Перетащите изображение сюда или нажмите для загрузки',
      formats: 'Поддержка JPG, PNG, WebP',
      targetSizePrefix: 'Целевой размер:',
      modePrefix: 'Режим: максимум качества до',
      compressing: 'Сжимаем до {label}… Подбираем оптимальное качество.',
      resultsHeader: 'Результат · Цель {label}',
      reprocess: 'Пересжать с текущими настройками',
      download: 'Скачать',
      downloadAll: 'Скачать все (ZIP)',
      clear: 'Очистить',
      advanced: 'Расширенные настройки',
      outputFormat: 'Формат вывода',
      allowResize: 'Разрешить авто-уменьшение разрешения',
      removeMetadata: 'Удалить метаданные EXIF',
      preserveAlpha: 'Сохранять прозрачность (PNG/WebP)',
      maxWidth: 'Макс. ширина (px, 0 = без лимита)',
      qualityPref: 'Приоритет качества',
      bestQuality: 'Лучшее качество',
      smallerFile: 'Меньший размер файла',
      advNote: 'Настройки применяются сразу. Проверьте лимит {label}.',
      needDifferent: 'Нужен другой размер?',
      allTools: 'Все инструменты сжатия',
      allToolsDesc: 'Ручное качество, пакетный режим и др.',
      related20: 'Подписи, строгие формы',
      related50: 'Фото на анкеты и порталы',
      related100: 'Аватары, формы, малые файлы',
      related200: 'Визы, паспорта, документы',
      related500: 'Почта, блоги, товары',
      related1m: 'Фото с телефона, резюме',
    },
    toolsData: {
      'compress-image-to-20kb': {
        name: 'Сжать изображение до 20 КБ',
        description: 'Автоматически сжимайте подписи и миниатюры до 20 КБ в браузере с авто-подбором разрешения. Без загрузки на сервер.',
        tips: ['Идеально для электронных подписей и жёстких лимитов 10–20 КБ.', 'Если снижения качества недостаточно, срабатывает автоматическое уменьшение разрешения.'],
      },
      'compress-image-to-50kb': {
        name: 'Сжать изображение до 50 КБ',
        description: 'Локальное сжатие портретов и фото для анкет до 50 КБ в браузере без потери узнаваемости.',
        tips: ['Подходит для фото на экзамены, пропуски и порталы с лимитом 50 КБ.', 'Для портретов выбирайте JPG.'],
      },
      'compress-image': {
        tips: ['Для веба выбирайте WebP — файлы обычно на 25–35% меньше JPG.', 'Снижение качества до ~80% заметно уменьшает вес без видимых артефактов.'],
      },
      'resize-image': {
        tips: ['Включите сохранение пропорций, чтобы избежать искажения фото.', 'Используйте быстрые пресеты размеров одним нажатием.'],
      },
      'crop-image': {
        tips: ['Перетаскивайте углы рамки для точной настройки кадра.', 'Удерживайте Shift для фиксации соотношения сторон.'],
      },
    },
    faqs: {
      toolSections: {
        'object-remover': {
          introTitle: 'Локальное удаление лишних объектов, прохожих и дефектов без загрузки',
          desc: 'Убирайте случайных прохожих, провода, пятна и визуальный шум прямо в памяти браузера — без отправки личных фотографий, снимков жилья или товарных фото на облачные ИИ-серверы.',
          blocks: [
            { title: 'Советы по аккуратной ретуши кистью', body: 'Закрашивайте объект с небольшим запасом вокруг тени и контура. На сложных текстурах (кирпич, трава, вода) лучше сделать 2–3 небольших локальных прохода кистью вместо одной большой заливки.' },
            { title: 'Основные сценарии и приватность', body: 'Отлично подходит для фото из путешествий, объявлений о недвижимости и товарах. Все вычисления проходят локально на вашем устройстве.' },
          ],
          howToTitle: 'Как удалить лишний объект за 3 шага',
          howTo: [
            'Загрузите изображение JPG, PNG или WebP — файл остаётся только в вашем браузере.',
            'Выберите размер кисти чуть больше объекта и закрасьте область удаления вместе с тенью.',
            'Нажмите «Удалить», сравните «До/После» ползунком и скачайте PNG в исходном разрешении.',
          ],
        },
        'photo-restore': {
          introTitle: 'Восстановление старых снимков и раскрашивание ч/б фото на устройстве',
          desc: 'Верните контрастность выцветшим семейным альбомам и добавьте естественные цвета чёрно-белым портретам без передачи личных архивов на сторонние серверы.',
          blocks: [
            { title: 'Как подготовить старое фото к восстановлению', body: 'Отсканируйте бумажный снимок с разрешением 300–600 DPI без бликов и предварительно обрежьте белые поля инструментом кадрирования.' },
            { title: 'Режимы: Восстановление, Колоризация или Оба сразу', body: 'Режим «Восстановление» возвращает глубину теней и контраст выцветшим фото, «Колоризация» раскрашивает ч/б кадры, а комбинированный режим подходит для старых тусклых снимков.' },
          ],
          howToTitle: 'Как восстановить и раскрасить фото локально',
          howTo: [
            'Загрузите отсканированную винтажную или чёрно-белую фотографию.',
            'Выберите режим восстановления, раскрашивания или оба сразу.',
            'Сравните результат на интерактивном слайдере и скачайте обновлённый снимок.',
          ],
        },
      },
    },
  },
  hi: {
    tool: {
      presetLabel: 'प्रीसेट',
      compare: 'तुलना करें',
      runToDownload: 'डाउनलोड तैयार करने के लिए टूल चलाएँ',
      resultReady: 'परिणाम तैयार है',
      doneReady: 'पूर्ण। आपका परिणाम डाउनलोड के लिए तैयार है।',
      zoom: 'ज़ूम',
    },
    compressImageHub: {
      to20: { title: 'इमेज को 20KB तक कंप्रेस करें', desc: 'परीक्षा हस्ताक्षर (Signature) और सख्त सरकारी फॉर्म के लिए।' },
      to50: { title: 'इमेज को 50KB तक कंप्रेस करें', desc: 'परीक्षा फ़ोटो, पासपोर्ट पोर्टल और सख्त अपलोड सीमा के लिए।' },
    },
    targetCompressor: {
      related20: 'परीक्षा हस्ताक्षर, सख्त फ़ॉर्म',
      related50: 'परीक्षा फ़ोटो, पासपोर्ट पोर्टल',
    },
    toolsData: {
      'compress-image-to-20kb': {
        name: 'इमेज को 20KB तक कंप्रेस करें',
        description: 'UPSC, SSC, NTA जैसे परीक्षा पोर्टल के लिए हस्ताक्षर और फ़ोटो को ब्राउज़र में 20KB से कम करें — ऑटो-रीसाइज़ के साथ, बिना अपलोड।',
        tips: ['20KB हस्ताक्षर (Signature) अपलोड नियम के लिए उपयुक्त।', 'केवल क्वालिटी घटाने से 20KB न हो तो यह अपने आप पिक्सेल साइज छोटा कर देता है।'],
      },
      'compress-image-to-50kb': {
        name: 'इमेज को 50KB तक कंप्रेस करें',
        description: 'सरकारी परीक्षा और एडमिशन फॉर्म के लिए पासपोर्ट या पोर्ट्रेट फ़ोटो को ब्राउज़र में 50KB से कम करें।',
        tips: ['परीक्षा फ़ोटो (20KB–50KB सीमा) के लिए आदर्श।', 'पोर्ट्रेट फ़ोटो के लिए JPG फ़ॉर्मेट चुनें।'],
      },
      'compress-image': {
        tips: ['वेबसाइट पर तेज़ लोडिंग के लिए WebP फ़ॉर्मेट चुनें।', 'JPG या WebP क्वालिटी कम करने से फ़ाइल का आकार काफी घटता है।'],
      },
      'resize-image': {
        tips: ['इमेज को खिंचने से बचाने के लिए Aspect Ratio लॉक रखें।', 'सोशल मीडिया और पासपोर्ट प्रीसेट से एक क्लिक में साइज चुनें।'],
      },
      'crop-image': {
        tips: ['क्रॉप क्षेत्र बदलने के लिए कोनों या किनारों को ड्रैग करें।', 'अनुपात लॉक रखने के लिए Shift दबाकर ड्रैग करें।'],
      },
    },
  },
  id: {
    tool: {
      presetLabel: 'Preset',
      compare: 'Bandingkan',
      runToDownload: 'Jalankan alat untuk menyiapkan unduhan',
      resultReady: 'Hasil siap',
      doneReady: 'Selesai. Hasil Anda siap diunduh.',
      zoom: 'Zoom',
    },
    compressImageHub: {
      to20: { title: 'Kompres Gambar ke 20KB', desc: 'Cocok untuk tanda tangan ujian dan formulir portal super ketat.' },
      to50: { title: 'Kompres Gambar ke 50KB', desc: 'Cocok untuk pasfoto pendaftaran, portal CPNS/ujian, dan avatar.' },
    },
    targetCompressor: {
      related20: 'Tanda tangan, formulir ketat',
      related50: 'Pasfoto ujian, portal resmi',
    },
    toolsData: {
      'compress-image-to-20kb': {
        name: 'Kompres Gambar ke 20KB',
        description: 'Kompres tanda tangan dan foto kecil hingga di bawah 20KB secara otomatis di browser dengan penyesuaian resolusi otomatis.',
        tips: ['Ideal untuk kolom tanda tangan di portal ujian (10–20KB).', 'Otomatis mengecilkan resolusi jika pengurangan kualitas saja belum cukup.'],
      },
      'compress-image-to-50kb': {
        name: 'Kompres Gambar ke 50KB',
        description: 'Kompres pasfoto atau foto profil hingga di bawah 50KB secara lokal di browser tanpa unggah ke server.',
        tips: ['Ideal untuk portal pendaftaran ujian dan dokumen resmi.', 'Pilih format JPG untuk hasil foto terbaik di bawah 50KB.'],
      },
      'compress-image': {
        tips: ['Gunakan WebP untuk ukuran file web terkecil.', 'Menurunkan kualitas JPG atau WebP menghasilkan ukuran file yang jauh lebih kecil.'],
      },
      'resize-image': {
        tips: ['Aktifkan kunci rasio aspek agar gambar tidak melar.', 'Gunakan preset satu klik untuk ukuran Instagram, YouTube, atau paspor.'],
      },
      'crop-image': {
        tips: ['Seret sudut atau tepi bingkai untuk menyesuaikan area potong.', 'Tahan tombol Shift saat menyeret untuk mengunci rasio aspek.'],
      },
    },
  },
  fr: {
    tool: {
      presetLabel: 'Préréglage',
      compare: 'Comparer',
      runToDownload: 'Lancez l’outil pour préparer le téléchargement',
      resultReady: 'Résultat prêt',
      doneReady: 'Terminé. Votre image est prête à être téléchargée.',
      zoom: 'Zoom',
    },
    compressImageHub: {
      title: 'Compresser à une taille exacte',
      lead: 'Besoin de respecter une limite d’envoi ? Compressez automatiquement votre image sous un poids précis dans le navigateur.',
      to20: { title: 'Compresser à 20 Ko', desc: 'Idéal pour signatures et formulaires très stricts.' },
      to50: { title: 'Compresser à 50 Ko', desc: 'Idéal pour portraits administratifs et avatars.' },
      to100: { title: 'Compresser à 100 Ko', desc: 'Idéal pour avatars, formulaires et petits envois.' },
      to200: { title: 'Compresser à 200 Ko', desc: 'Idéal pour visas, passeports et documents scannés.' },
      to500: { title: 'Compresser à 500 Ko', desc: 'Idéal pour e-mails, blogs et fiches produits.' },
      to1m: { title: 'Compresser à 1 Mo', desc: 'Idéal pour photos mobiles, CV et contrats.' },
    },
    targetCompressor: {
      drop: 'Déposez votre image ici ou cliquez pour importer',
      formats: 'Formats JPG, PNG, WebP pris en charge',
      targetSizePrefix: 'Taille cible :',
      modePrefix: 'Mode : meilleure qualité sous',
      compressing: 'Compression sous {label}… Recherche de la meilleure qualité.',
      resultsHeader: 'Résultats · Cible {label}',
      reprocess: 'Recompresser avec ces réglages',
      download: 'Télécharger',
      downloadAll: 'Tout télécharger (ZIP)',
      clear: 'Effacer',
      advanced: 'Paramètres avancés',
      outputFormat: 'Format de sortie',
      allowResize: 'Autoriser le redimensionnement si nécessaire',
      removeMetadata: 'Supprimer les métadonnées EXIF',
      preserveAlpha: 'Conserver la transparence (PNG/WebP)',
      maxWidth: 'Largeur max (px, 0 = illimitée)',
      qualityPref: 'Préférence de qualité',
      bestQuality: 'Meilleure qualité',
      smallerFile: 'Fichier plus léger',
      advNote: 'Les réglages sont immédiats. Vérifiez la limite de {label}.',
      needDifferent: 'Besoin d’une autre taille ?',
      allTools: 'Tous les outils de compression',
      allToolsDesc: 'Qualité manuelle, lot, plus d’options',
      related20: 'Signatures, formulaires stricts',
      related50: 'Portraits, portails officiels',
      related100: 'Avatars, formulaires web',
      related200: 'Visas, passeports, justificatifs',
      related500: 'E-mail, blog, e-commerce',
      related1m: 'Photos mobiles, dossiers RH',
    },
    toolsData: {
      'compress-image': {
        tips: ['Utilisez WebP pour obtenir les fichiers web les plus légers.', 'Baisser la qualité JPG ou WebP réduit fortement le poids du fichier.'],
      },
      'resize-image': {
        tips: ['Conservez les proportions pour éviter toute déformation.', 'Utilisez nos préréglages sociaux en un clic.'],
      },
    },
  },
  es: {
    tool: {
      presetLabel: 'Preajuste',
      compare: 'Comparar',
      runToDownload: 'Ejecuta la herramienta para preparar la descarga',
      resultReady: 'Resultado listo',
      doneReady: 'Listo. Tu archivo está preparado para descargar.',
      zoom: 'Zoom',
    },
    compressImageHub: {
      title: 'Comprimir a un tamaño de archivo específico',
      lead: '¿Necesitas cumplir un límite de subida? Reduce automáticamente tu imagen por debajo de un peso exacto en el navegador.',
      to20: { title: 'Comprimir imagen a 20 KB', desc: 'Ideal para firmas digitales y portales muy estrictos.' },
      to50: { title: 'Comprimir imagen a 50 KB', desc: 'Ideal para fotos de examen, pasaporte y avatares.' },
      to100: { title: 'Comprimir imagen a 100 KB', desc: 'Ideal para avatares, formularios y subidas pequeñas.' },
      to200: { title: 'Comprimir imagen a 200 KB', desc: 'Ideal para visas, pasaportes y documentos oficiales.' },
      to500: { title: 'Comprimir imagen a 500 KB', desc: 'Ideal para correo, blog y fotos de tienda online.' },
      to1m: { title: 'Comprimir imagen a 1 MB', desc: 'Ideal para fotos de móvil, currículums y contratos.' },
    },
    targetCompressor: {
      drop: 'Suelta tu imagen aquí o haz clic para subirla',
      formats: 'Compatible con JPG, PNG y WebP',
      targetSizePrefix: 'Tamaño objetivo:',
      modePrefix: 'Modo: máxima calidad por debajo de',
      compressing: 'Comprimiendo por debajo de {label}… Buscando la mejor calidad.',
      resultsHeader: 'Resultados · Objetivo {label}',
      reprocess: 'Recomprimir con ajustes actuales',
      download: 'Descargar',
      downloadAll: 'Descargar todo (ZIP)',
      clear: 'Limpiar',
      advanced: 'Ajustes avanzados',
      outputFormat: 'Formato de salida',
      allowResize: 'Permitir redimensionado automático si es necesario',
      removeMetadata: 'Eliminar metadatos EXIF',
      preserveAlpha: 'Conservar transparencia (PNG/WebP)',
      maxWidth: 'Ancho máx. (px, 0 = sin límite)',
      qualityPref: 'Preferencia de calidad',
      bestQuality: 'Mejor calidad',
      smallerFile: 'Archivo más ligero',
      advNote: 'Los cambios se aplican al instante. Comprueba el límite de {label}.',
      needDifferent: '¿Necesitas otro tamaño?',
      allTools: 'Todas las herramientas de compresión',
      allToolsDesc: 'Calidad manual, lotes y más opciones',
      related20: 'Firmas, formularios estrictos',
      related50: 'Fotos de examen, pasaportes',
      related100: 'Avatares y formularios web',
      related200: 'Visas, pasaportes y trámites',
      related500: 'Correo, blogs y productos',
      related1m: 'Fotos móviles y portales RR. HH.',
    },
    toolsData: {
      'compress-image': {
        tips: ['Usa WebP para obtener los archivos más ligeros en la web.', 'Reducir la calidad disminuye mucho el tamaño en JPG y WebP.'],
      },
      'resize-image': {
        tips: ['Mantén la proporción activada para no deformar la foto.', 'Aprovecha los preajustes rápidos para redes sociales.'],
      },
    },
  },
  pt: {
    tool: {
      presetLabel: 'Predefinição',
      compare: 'Comparar',
      runToDownload: 'Execute a ferramenta para preparar o download',
      resultReady: 'Resultado pronto',
      doneReady: 'Concluído. Seu arquivo está pronto para baixar.',
      zoom: 'Zoom',
    },
    compressImageHub: {
      title: 'Comprimir para um tamanho exato',
      lead: 'Precisa cumprir um limite de envio? Reduza automaticamente sua imagem abaixo do tamanho exigido direto no navegador.',
      to20: { title: 'Comprimir imagem para 20 KB', desc: 'Ideal para assinaturas e portais muito restritos.' },
      to50: { title: 'Comprimir imagem para 50 KB', desc: 'Ideal para fotos de exames, documentos e avatares.' },
      to100: { title: 'Comprimir imagem para 100 KB', desc: 'Ideal para avatares, formulários e uploads leves.' },
      to200: { title: 'Comprimir imagem para 200 KB', desc: 'Ideal para vistos, passaportes e documentos.' },
      to500: { title: 'Comprimir imagem para 500 KB', desc: 'Ideal para e-mail, blog e fotos de e-commerce.' },
      to1m: { title: 'Comprimir imagem para 1 MB', desc: 'Ideal para fotos de celular, currículos e contratos.' },
    },
    targetCompressor: {
      drop: 'Solte sua imagem aqui ou clique para enviar',
      formats: 'Suporta JPG, PNG e WebP',
      targetSizePrefix: 'Tamanho alvo:',
      modePrefix: 'Modo: melhor qualidade abaixo de',
      compressing: 'Comprimindo abaixo de {label}… Buscando a melhor qualidade.',
      resultsHeader: 'Resultados · Meta {label}',
      reprocess: 'Recomprimir com ajustes atuais',
      download: 'Baixar',
      downloadAll: 'Baixar tudo (ZIP)',
      clear: 'Limpar',
      advanced: 'Configurações avançadas',
      outputFormat: 'Formato de saída',
      allowResize: 'Permitir redimensionamento automático se necessário',
      removeMetadata: 'Remover metadados EXIF',
      preserveAlpha: 'Preservar transparência (PNG/WebP)',
      maxWidth: 'Largura máx. (px, 0 = sem limite)',
      qualityPref: 'Preferência de qualidade',
      bestQuality: 'Melhor qualidade',
      smallerFile: 'Arquivo menor',
      advNote: 'Os ajustes são imediatos. Confira o limite de {label}.',
      needDifferent: 'Precisa de outro tamanho?',
      allTools: 'Todas as ferramentas de compressão',
      allToolsDesc: 'Qualidade manual, lote e mais opções',
      related20: 'Assinaturas, formulários rígidos',
      related50: 'Fotos de concursos e portais',
      related100: 'Avatares e formulários web',
      related200: 'Vistos, passaportes, documentos',
      related500: 'E-mail, blog, fotos de produto',
      related1m: 'Fotos de celular e RH',
    },
    toolsData: {
      'compress-image': {
        tips: ['Use WebP para gerar os menores arquivos na web.', 'Diminuir a qualidade reduz bastante o tamanho em JPG e WebP.'],
      },
      'resize-image': {
        tips: ['Mantenha a proporção ativa para evitar distorções.', 'Use os tamanhos predefinidos com um clique.'],
      },
    },
  },
}

export function applyLocalePatch(langCode: string, baseObj: Record<string, unknown>): Translations {
  const base = baseObj as unknown as Translations
  const patch = LOCALE_PATCHES[langCode]
  if (!patch) return base

  const mergedToolsData = { ...base.toolsData } as Record<string, Record<string, unknown>>
  if (patch.toolsData) {
    for (const [slug, val] of Object.entries(patch.toolsData)) {
      mergedToolsData[slug] = { ...(mergedToolsData[slug] ?? {}), ...val }
    }
  }

  return {
    ...base,
    tool: patch.tool ? { ...base.tool, ...patch.tool } : base.tool,
    compressImageHub: patch.compressImageHub
      ? { ...(base as { compressImageHub?: Record<string, unknown> }).compressImageHub, ...patch.compressImageHub }
      : (base as { compressImageHub?: Record<string, unknown> }).compressImageHub,
    targetCompressor: patch.targetCompressor
      ? { ...(base as { targetCompressor?: Record<string, unknown> }).targetCompressor, ...patch.targetCompressor }
      : (base as { targetCompressor?: Record<string, unknown> }).targetCompressor,
    toolsData: mergedToolsData as Translations['toolsData'],
    faqs: {
      ...base.faqs,
      toolSections: patch.faqs?.toolSections
        ? { ...base.faqs.toolSections, ...patch.faqs.toolSections }
        : base.faqs.toolSections,
      items: patch.faqs?.items
        ? { ...base.faqs.items, ...patch.faqs.items }
        : base.faqs.items,
    },
  } as Translations
}
