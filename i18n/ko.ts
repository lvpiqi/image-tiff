export default {
  nav: {
    title: "이미지 ↔ TIFF",
    pro: "PRO"
  },
  hero: {
    title: "이미지 ↔ TIFF 프로 변환기",
    subtitle: "JPG/PNG와 TIFF 형식 간의 고품질 양방향 변환. 무손실, 프라이버시 중심."
  },
  dropzone: {
    dragDrop: "JPG, PNG 또는 TIFF 파일을 여기에 드래그 앤 드롭하거나 클릭하여 찾아보기",
    dropHere: "파일을 놓아 처리 시작",
    formats: "JPG, PNG & TIFF",
    maxSize: "파일당 최대 50MB"
  },
  queue: {
    title: "대기열의 파일",
    convertAll: "모두 변환",
    converting: "처리 중...",
    download: "결과 다운로드",
    ready: "준비됨",
    tiffOutput: "TIFF →"
  },
  features: {
    bidirectional: {
      title: "양방향",
      desc: "하나의 도구로 아카이브용 TIFF와 공유용 JPG/PNG 간 즉시 전환."
    },
    fast: {
      title: "빠른 디코딩",
      desc: "고성능 디코더가 복잡한 TIFF 압축 알고리즘을 처리."
    },
    local: {
      title: "100% 로컬",
      desc: "데이터가 기기를 떠나지 않습니다. 민감한 전문 작업에 완벽."
    }
  },
  faq: {
    title: "자주 묻는 질문",
    jpgToTiff: {
      title: "JPG→TIFF FAQ",
      q1: "JPG를 TIFF로 변환하면 품질이 손실되나요?",
      a1: "아니요. JPG에서 TIFF로의 변환은 완전히 무손실입니다 - 모든 픽셀이 보존됩니다. 단, JPG는 이미 손실 형식이므로 변환으로 원본 품질이 복원되지는 않습니다.",
      q2: "왜 JPG를 TIFF로 변환하나요?",
      a2: "TIFF는 인쇄 및 출판의 표준 형식으로 무손실 편집을 지원합니다. Photoshop에서 여러 번 편집하거나 인쇄소에 제출해야 하는 경우 TIFF가 더 좋은 선택입니다.",
      q3: "JPG를 TIFF로 변환하면 파일 크기가 커지나요?",
      a3: "네, TIFF는 비압축 저장을 사용하므로 일반적으로 JPG보다 훨씬 큽니다. 1MB JPG가 변환 후 10-20MB TIFF가 될 수 있습니다."
    },
    pngToTiff: {
      title: "PNG→TIFF FAQ",
      q1: "PNG에서 TIFF로의 변환은 무손실인가요?",
      a1: "네, 100% 무손실입니다. PNG와 TIFF 모두 무손실 형식이므로 변환 중 픽셀 정보가 손실되지 않습니다.",
      q2: "PNG 투명도가 유지되나요?",
      a2: "네, 생성된 TIFF 파일은 RGBA 형식을 지원하므로 알파 채널(투명도)이 완전히 보존됩니다.",
      q3: "PNG와 TIFF의 차이점은 무엇인가요?",
      a3: "PNG는 파일 크기가 작아 웹용으로 적합합니다. TIFF는 전문 인쇄 표준으로 더 많은 색상 모드(CMYK 등)를 지원하며 Photoshop, InDesign 등에서 널리 지원됩니다."
    },
    tiffToJpg: {
      title: "TIFF→JPG FAQ",
      q1: "왜 JPG 대신 PNG를 출력하나요?",
      a1: "100% 무손실 품질을 보장하기 위해 PNG 형식을 출력합니다. JPG는 손실 압축을 사용하여 품질이 저하됩니다. JPG가 필요하면 다른 도구로 PNG를 JPG로 변환할 수 있습니다.",
      q2: "TIFF를 다른 형식으로 변환해야 하는 경우는 언제인가요?",
      a2: "웹에서 이미지를 표시하거나 이메일로 보내거나 소셜 미디어에서 공유할 때 TIFF 파일은 너무 큽니다. PNG나 JPG로 변환하면 파일 크기가 크게 줄어듭니다.",
      q3: "어떤 TIFF 압축 형식이 지원되나요?",
      a3: "비압축, PackBits, LZW, JPEG-in-TIFF 형식을 지원합니다. 대부분의 카메라와 스캐너에서 생성된 TIFF를 성공적으로 변환할 수 있습니다."
    },
    tiffToPng: {
      title: "TIFF→PNG FAQ",
      q1: "TIFF에서 PNG로의 변환은 무손실인가요?",
      a1: "네, 완전히 무손실입니다. PNG는 무손실 압축을 사용하므로 변환된 이미지는 원본 TIFF와 픽셀 단위로 동일합니다.",
      q2: "TIFF를 PNG로 변환하면 파일 크기가 변하나요?",
      a2: "보통 작아집니다. PNG는 효율적인 무손실 압축을 사용하고, 처리하는 TIFF는 일반적으로 비압축이므로 PNG 파일이 훨씬 작습니다.",
      q3: "Photoshop에서 변환된 PNG를 열 수 있나요?",
      a3: "물론입니다. PNG는 Photoshop, GIMP, Affinity Photo 등 모든 이미지 편집 소프트웨어에서 지원하는 범용 형식입니다."
    },
    general: {
      title: "일반 질문",
      q1: "이 변환기는 정말 무료인가요?",
      a1: "네, 100% 무료이며 숨겨진 비용이 없습니다. 모든 변환은 브라우저에서 이루어지므로 서버 비용이 없습니다.",
      q2: "파일이 서버에 업로드되나요?",
      a2: "아니요. 파일은 기기를 떠나지 않습니다. 모든 처리는 JavaScript를 사용하여 브라우저에서 로컬로 이루어지며 완전한 프라이버시가 보장됩니다.",
      q3: "여러 파일을 한 번에 변환할 수 있나요?",
      a3: "네! 최대 20개 파일을 한 번에 드래그 앤 드롭할 수 있습니다. \"모두 변환\"을 클릭하여 일괄 처리하세요. 각 파일은 최대 50MB까지 가능합니다.",
      q4: "모바일 기기에서 작동하나요?",
      a4: "네. 이 변환기는 스마트폰과 태블릿의 Chrome, Safari, Firefox를 포함한 모든 최신 브라우저에서 작동합니다."
    }
  },
  footer: {
    copyright: "© 2024 이미지 ↔ TIFF Pro. All rights reserved.",
    terms: "이용약관 및 개인정보처리방침"
  },
  modal: {
    title: "이용약관 및 개인정보처리방침",
    termsTitle: "이용약관",
    terms: [
      "본 서비스 이용은 본인 책임하에 이루어집니다",
      "처리되는 모든 데이터에 대한 전적인 책임은 사용자에게 있습니다",
      "불법 자료 처리에 본 서비스를 사용하지 않을 것에 동의합니다",
      "개인 또는 상업적 목적으로 본 서비스를 사용할 수 있습니다",
      "당사는 서비스를 수정하거나 중단할 권리를 보유합니다",
      "본 서비스는 보증 없이 \"있는 그대로\" 제공됩니다"
    ],
    privacyTitle: "개인정보처리방침",
    privacy: {
      dataCollectionLabel: "데이터 수집",
      dataCollection: "개인 데이터나 파일을 수집, 저장 또는 전송하지 않습니다. 모든 변환은 브라우저에서 로컬로 수행됩니다.",
      fileProcessingLabel: "파일 처리",
      fileProcessing: "파일은 기기를 떠나지 않습니다. 모든 처리는 JavaScript를 사용하여 로컬에서 이루어집니다.",
      cookiesLabel: "쿠키",
      cookies: "이 웹사이트는 쿠키나 추적 기술을 사용하지 않습니다.",
      thirdPartyLabel: "제3자 서비스",
      thirdParty: "폰트와 아이콘 로드를 위해 CDN을 사용하며, 기본적인 접속 정보가 기록될 수 있습니다."
    }
  }
};
