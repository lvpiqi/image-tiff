export default {
  nav: {
    title: "图片 ↔ TIFF",
    pro: "PRO"
  },
  hero: {
    title: "图片 ↔ TIFF 专业转换器",
    subtitle: "JPG/PNG 与 TIFF 格式之间的高质量双向转换。无损、隐私优先。"
  },
  dropzone: {
    dragDrop: "拖放 JPG、PNG 或 TIFF 文件到此处，或点击浏览",
    dropHere: "松开文件开始处理",
    formats: "JPG, PNG & TIFF",
    maxSize: "每个文件最大 50MB"
  },
  queue: {
    title: "队列中的文件",
    convertAll: "全部转换",
    converting: "处理中...",
    download: "下载结果",
    ready: "就绪",
    tiffOutput: "TIFF →"
  },
  features: {
    bidirectional: {
      title: "双向转换",
      desc: "一个工具即可在存档级 TIFF 和可分享的 JPG/PNG 之间切换。"
    },
    fast: {
      title: "快速解码",
      desc: "高性能解码器处理复杂的 TIFF 压缩算法。"
    },
    local: {
      title: "100% 本地",
      desc: "数据不离开您的设备。适合敏感的专业工作。"
    }
  },
  faq: {
    title: "常见问题",
    jpgToTiff: {
      title: "JPG 转 TIFF 常见问题",
      q1: "JPG 转 TIFF 会损失质量吗？",
      a1: "不会。JPG 转 TIFF 是完全无损的，每个像素都会被完整保留。但请注意，JPG 本身已经是有损压缩格式，转换不会恢复原始质量。",
      q2: "为什么要把 JPG 转成 TIFF？",
      a2: "TIFF 是印刷和出版行业的标准格式，支持无损编辑。如果您需要在 Photoshop 中多次编辑图片，或需要提交给印刷厂，TIFF 是更好的选择。",
      q3: "JPG 转 TIFF 后文件会变大吗？",
      a3: "是的，TIFF 文件通常比 JPG 大很多，因为 TIFF 使用无压缩格式存储。一个 1MB 的 JPG 可能转换后变成 10-20MB 的 TIFF。"
    },
    pngToTiff: {
      title: "PNG 转 TIFF 常见问题",
      q1: "PNG 转 TIFF 是无损的吗？",
      a1: "是的，100% 无损。PNG 和 TIFF 都是无损格式，转换过程中不会丢失任何像素信息。",
      q2: "PNG 的透明通道会保留吗？",
      a2: "是的，我们生成的 TIFF 文件支持 RGBA 格式，透明通道会被完整保留。",
      q3: "PNG 和 TIFF 有什么区别？",
      a3: "PNG 更适合网页使用，文件较小。TIFF 是专业印刷标准，支持更多色彩模式（如 CMYK），被 Photoshop、InDesign 等专业软件广泛支持。"
    },
    tiffToJpg: {
      title: "TIFF 转 JPG 常见问题",
      q1: "为什么我们输出 PNG 而不是 JPG？",
      a1: "为了保证 100% 无损质量，我们选择输出 PNG 格式。JPG 是有损压缩，会导致质量下降。如果您需要 JPG 格式，可以用其他工具将 PNG 转为 JPG。",
      q2: "什么时候需要把 TIFF 转成其他格式？",
      a2: "当您需要在网页上显示图片、通过邮件发送、或在社交媒体分享时，TIFF 文件太大不适合。转换为 PNG 或 JPG 可以大大减小文件大小。",
      q3: "支持哪些 TIFF 压缩格式？",
      a3: "我们支持无压缩、PackBits、LZW 和 JPEG-in-TIFF 等常见格式。大多数相机和扫描仪生成的 TIFF 都可以正常转换。"
    },
    tiffToPng: {
      title: "TIFF 转 PNG 常见问题",
      q1: "TIFF 转 PNG 是无损的吗？",
      a1: "是的，完全无损。PNG 是无损压缩格式，转换后的图片与原 TIFF 像素完全一致。",
      q2: "TIFF 转 PNG 后文件大小会变化吗？",
      a2: "通常会变小。PNG 使用高效的无损压缩算法，而我们处理的 TIFF 通常是无压缩的，所以 PNG 文件一般会小很多。",
      q3: "Photoshop 能打开转换后的 PNG 吗？",
      a3: "当然可以。PNG 是通用格式，所有图像编辑软件都支持，包括 Photoshop、GIMP、Affinity Photo 等。"
    },
    general: {
      title: "通用问题",
      q1: "这个转换器真的免费吗？",
      a1: "是的，100% 免费，没有隐藏费用。所有转换都在您的浏览器中完成，我们没有服务器成本。",
      q2: "我的文件会被上传到服务器吗？",
      a2: "不会。您的文件永远不会离开您的设备。所有处理都在浏览器本地使用 JavaScript 完成，确保完全隐私。",
      q3: "可以批量转换多个文件吗？",
      a3: "可以！您可以一次拖放最多 20 个文件，点击「全部转换」即可批量处理。每个文件最大支持 50MB。",
      q4: "手机上能用吗？",
      a4: "可以。本转换器支持所有现代浏览器，包括手机和平板上的 Chrome、Safari、Firefox。"
    }
  },
  footer: {
    copyright: "© 2024 图片 ↔ TIFF Pro. 保留所有权利。",
    terms: "条款和隐私政策"
  },
  modal: {
    title: "条款和隐私政策",
    termsTitle: "服务条款",
    terms: [
      "使用本服务需自行承担风险",
      "您对处理的任何数据承担全部责任",
      "您同意不使用本服务处理任何非法材料",
      "您可以将本服务用于个人或商业用途",
      "我们保留随时更改或停止服务的权利",
      "本服务按「原样」提供，不提供任何保证"
    ],
    privacyTitle: "隐私政策",
    privacy: {
      dataCollectionLabel: "数据收集",
      dataCollection: "我们不收集、存储或传输您的任何个人数据或文件。所有转换均在您的浏览器本地完成。",
      fileProcessingLabel: "文件处理",
      fileProcessing: "您的文件永远不会离开您的设备。所有处理都使用 JavaScript 在本地进行。",
      cookiesLabel: "Cookies",
      cookies: "本网站不使用 cookies 或任何跟踪技术。",
      thirdPartyLabel: "第三方服务",
      thirdParty: "我们使用 CDN 加载字体和图标，这些服务可能会记录基本访问信息。"
    }
  }
};
