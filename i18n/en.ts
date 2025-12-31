export default {
  nav: {
    title: "Image ↔ TIFF",
    pro: "PRO"
  },
  hero: {
    title: "Image ↔ TIFF Professional Converter",
    subtitle: "Bidirectional high-quality conversion between JPG/PNG and TIFF formats. Lossless, privacy focused."
  },
  dropzone: {
    dragDrop: "Drag & drop JPG, PNG or TIFF files here, or click to browse",
    dropHere: "Release files to start processing",
    formats: "JPG, PNG & TIFF",
    maxSize: "Max 50MB per file"
  },
  queue: {
    title: "Files in Queue",
    convertAll: "Convert All",
    converting: "Processing...",
    download: "Download Result",
    ready: "Ready",
    tiffOutput: "TIFF →"
  },
  features: {
    bidirectional: {
      title: "Bidirectional",
      desc: "Instantly switch between archival TIFF and sharable JPG/PNG with one tool."
    },
    fast: {
      title: "Fast Decoding",
      desc: "High-performance decoder handles complex TIFF compression algorithms."
    },
    local: {
      title: "100% Local",
      desc: "No data leaves your device. Perfect for sensitive professional work."
    }
  },
  faq: {
    title: "Frequently Asked Questions",
    jpgToTiff: {
      title: "JPG to TIFF FAQ",
      q1: "Will JPG to TIFF conversion lose quality?",
      a1: "No. JPG to TIFF conversion is completely lossless - every pixel is preserved. However, note that JPG is already a lossy format, so conversion won't restore original quality.",
      q2: "Why convert JPG to TIFF?",
      a2: "TIFF is the standard format for printing and publishing, supporting lossless editing. If you need to edit images multiple times in Photoshop or submit to print shops, TIFF is the better choice.",
      q3: "Will file size increase after JPG to TIFF?",
      a3: "Yes, TIFF files are usually much larger than JPG because TIFF uses uncompressed storage. A 1MB JPG might become 10-20MB TIFF after conversion."
    },
    pngToTiff: {
      title: "PNG to TIFF FAQ",
      q1: "Is PNG to TIFF conversion lossless?",
      a1: "Yes, 100% lossless. Both PNG and TIFF are lossless formats, so no pixel information is lost during conversion.",
      q2: "Will PNG transparency be preserved?",
      a2: "Yes, our generated TIFF files support RGBA format, so the alpha channel (transparency) is fully preserved.",
      q3: "What's the difference between PNG and TIFF?",
      a3: "PNG is better for web use with smaller files. TIFF is the professional printing standard, supports more color modes (like CMYK), and is widely supported by Photoshop, InDesign, and other professional software."
    },
    tiffToJpg: {
      title: "TIFF to JPG FAQ",
      q1: "Why do we output PNG instead of JPG?",
      a1: "To ensure 100% lossless quality, we output PNG format. JPG uses lossy compression which degrades quality. If you need JPG, you can convert the PNG to JPG using other tools.",
      q2: "When do I need to convert TIFF to other formats?",
      a2: "When you need to display images on web, send via email, or share on social media, TIFF files are too large. Converting to PNG or JPG significantly reduces file size.",
      q3: "Which TIFF compression formats are supported?",
      a3: "We support uncompressed, PackBits, LZW, and JPEG-in-TIFF formats. Most TIFF files from cameras and scanners can be converted successfully."
    },
    tiffToPng: {
      title: "TIFF to PNG FAQ",
      q1: "Is TIFF to PNG conversion lossless?",
      a1: "Yes, completely lossless. PNG uses lossless compression, so the converted image is pixel-identical to the original TIFF.",
      q2: "Will file size change after TIFF to PNG?",
      a2: "Usually smaller. PNG uses efficient lossless compression, while the TIFF files we process are typically uncompressed, so PNG files are generally much smaller.",
      q3: "Can Photoshop open the converted PNG?",
      a3: "Absolutely. PNG is a universal format supported by all image editing software, including Photoshop, GIMP, Affinity Photo, and more."
    },
    general: {
      title: "General Questions",
      q1: "Is this converter really free?",
      a1: "Yes, 100% free with no hidden costs. All conversions happen in your browser - we have no server costs.",
      q2: "Are my files uploaded to a server?",
      a2: "No. Your files never leave your device. All processing happens locally in your browser using JavaScript, ensuring complete privacy.",
      q3: "Can I convert multiple files at once?",
      a3: "Yes! You can drag and drop up to 20 files at once. Click \"Convert All\" to process them in batch. Each file can be up to 50MB.",
      q4: "Does it work on mobile devices?",
      a4: "Yes. This converter works on all modern browsers, including Chrome, Safari, and Firefox on mobile phones and tablets."
    }
  },
  footer: {
    copyright: "© 2024 Image ↔ TIFF Pro. All rights reserved.",
    terms: "Terms & Privacy"
  },
  modal: {
    title: "Terms & Privacy Policy",
    termsTitle: "Terms of Service",
    terms: [
      "Use of this service is at your own risk",
      "You are fully responsible for any data processed",
      "You agree not to process any illegal materials",
      "You may use this service for personal or commercial purposes",
      "We reserve the right to modify or discontinue the service",
      "This service is provided \"as is\" without warranties"
    ],
    privacyTitle: "Privacy Policy",
    privacy: {
      dataCollectionLabel: "Data Collection",
      dataCollection: "We do not collect, store, or transmit any of your personal data or files. All conversions are performed locally in your browser.",
      fileProcessingLabel: "File Processing",
      fileProcessing: "Your files never leave your device. All processing is done locally using JavaScript.",
      cookiesLabel: "Cookies",
      cookies: "This website does not use cookies or tracking technologies.",
      thirdPartyLabel: "Third-Party Services",
      thirdParty: "We use CDNs to load fonts and icons, which may log basic access information."
    }
  }
};
