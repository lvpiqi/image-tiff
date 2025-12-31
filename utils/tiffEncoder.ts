
import * as UTIF from 'utif2';

/**
 * 使用 utif2 库编码 TIFF，生成标准兼容的 TIFF 文件
 * 支持更好的兼容性和可选的压缩
 */
export function encodeTIFF(imageData: ImageData): ArrayBuffer {
  const { width, height, data } = imageData;
  
  // utif2.encodeImage 需要 RGBA 数据
  const rgba = new Uint8Array(data.buffer);
  
  // 使用 utif2 编码，生成未压缩的 TIFF
  const tiffData = UTIF.encodeImage(rgba, width, height);
  
  return tiffData;
}
