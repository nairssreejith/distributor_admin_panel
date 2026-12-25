export const MAX_SHOP_PHOTO_BASE64_CHARS = 700_000;

export interface EncodedImage {
  base64: string;
  mimeType: 'image/jpeg';
  width: number;
  height: number;
  sizeBytes: number;
}

interface EncodeOptions {
  maxDimension?: number;
  maxBase64Chars?: number;
}

const QUALITY_STEPS = [0.82, 0.72, 0.62, 0.52];

const loadImage = (file: File): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Unable to read this image.'));
    };
    img.src = url;
  });

export const toDataUrl = (mimeType: string, base64: string): string => `data:${mimeType};base64,${base64}`;

// Resizes and re-encodes an image as JPEG base64 small enough for a Firestore document.
export async function encodeImageFile(file: File, options: EncodeOptions = {}): Promise<EncodedImage> {
  if (!file.type.startsWith('image/')) throw new Error('Select an image file.');
  const maxChars = options.maxBase64Chars ?? MAX_SHOP_PHOTO_BASE64_CHARS;
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Image processing is not supported on this device.');

  let maxDimension = options.maxDimension ?? 1280;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const scale = Math.min(1, maxDimension / Math.max(img.naturalWidth, img.naturalHeight));
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, 0, 0, canvas.width, canvas.height);
    for (const quality of QUALITY_STEPS) {
      const dataUrl = canvas.toDataURL('image/jpeg', quality);
      const base64 = dataUrl.slice(dataUrl.indexOf(',') + 1);
      if (base64.length <= maxChars) {
        return {
          base64,
          mimeType: 'image/jpeg',
          width: canvas.width,
          height: canvas.height,
          sizeBytes: Math.floor((base64.length * 3) / 4),
        };
      }
    }
    maxDimension = Math.round(maxDimension * 0.75);
  }
  throw new Error('This image is too large even after compression.');
}
