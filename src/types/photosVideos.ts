export interface PhotosVideosItem {
  id: string;
  kind: 'photo' | 'video';
  title: string;
  caption: string;
  src: string;
  altText: string;
}

export interface PhotosVideosContent {
  heading: string;
  description: string;
  items: PhotosVideosItem[];
}

export interface CMSPhotosVideosPage {
  id: number | string;
  title: string;
  slug: 'photos-videos';
  meta_title?: string;
  meta_description?: string;
  status: 'published';
  template: 'photos-videos';
  blocks_json: [{
    id: 'photos-videos-content';
    type: 'photosVideos';
    data: PhotosVideosContent;
    visibility?: boolean;
    order?: number;
  }];
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

const hasExactKeys = (value: Record<string, unknown>, keys: string[]): boolean =>
  Object.keys(value).length === keys.length && keys.every((key) => Object.hasOwn(value, key));

const isPlainText = (value: unknown, maxLength: number): value is string =>
  typeof value === 'string' &&
  value.length <= maxLength &&
  !/[<>]/.test(value) &&
  !Array.from(value).some((character) => {
    const code = character.charCodeAt(0);
    return code <= 8 || code === 11 || code === 12 || (code >= 14 && code <= 31) || code === 127;
  });

const INLINE_PNG_DATA_URL_PREFIX = 'data:image/png;base64,';
const MAX_INLINE_PNG_BYTES = 2 * 1024 * 1024;
const MAX_TOTAL_INLINE_PNG_BYTES = 6 * 1024 * 1024;
const PNG_BASE64_PATTERN = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;

const getInlinePngBytes = (value: string): number | null => {
  if (!value.startsWith(INLINE_PNG_DATA_URL_PREFIX)) return 0;
  const encoded = value.slice(INLINE_PNG_DATA_URL_PREFIX.length);
  if (!encoded || encoded.length % 4 !== 0 || !PNG_BASE64_PATTERN.test(encoded) || !encoded.startsWith('iVBORw0KGgo')) return null;
  const padding = encoded.endsWith('==') ? 2 : encoded.endsWith('=') ? 1 : 0;
  const byteLength = encoded.length * 3 / 4 - padding;
  return byteLength <= MAX_INLINE_PNG_BYTES ? byteLength : null;
};

const isSafePhotoSource = (value: unknown): value is string => {
  if (typeof value !== 'string' || value.trim() !== value || value === '') return false;
  if (value.startsWith(INLINE_PNG_DATA_URL_PREFIX)) return getInlinePngBytes(value) !== null;
  if (!isPlainText(value, 2048)) return false;
  if (value.startsWith('/') && !value.startsWith('//') && !value.includes('\\')) return true;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname !== '' && !url.username && !url.password;
  } catch {
    return false;
  }
};

const isSafeVideoSource = (value: unknown): value is string => {
  if (!isPlainText(value, 2048) || value.trim() !== value || value === '') return false;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol !== 'https:' || !url.hostname || url.username || url.password) return false;
  if (/\.(mp4|webm|ogg)$/i.test(url.pathname)) return true;
  if (['youtube.com', 'www.youtube.com', 'youtube-nocookie.com', 'www.youtube-nocookie.com'].includes(url.hostname)) {
    return /^\/embed\/[A-Za-z0-9_-]+$/.test(url.pathname);
  }
  return url.hostname === 'player.vimeo.com' && /^\/video\/\d+$/.test(url.pathname);
};

const isPhotosVideosContent = (value: unknown): value is PhotosVideosContent => {
  if (!isRecord(value) ||
    !hasExactKeys(value, ['heading', 'description', 'items']) ||
    !isPlainText(value.heading, 255) ||
    !isPlainText(value.description, 2000) ||
    !Array.isArray(value.items) ||
    value.items.length === 0 ||
    value.items.length > 60) return false;

  const ids = new Set<string>();
  let totalInlinePngBytes = 0;
  return value.items.every((item) => {
    if (!isRecord(item) ||
      !hasExactKeys(item, ['id', 'kind', 'title', 'caption', 'src', 'altText']) ||
      typeof item.id !== 'string' ||
      !/^[A-Za-z0-9_-]{1,80}$/.test(item.id) ||
      ids.has(item.id) ||
      (item.kind !== 'photo' && item.kind !== 'video') ||
      !isPlainText(item.title, 160) ||
      item.title.trim() === '' ||
      !isPlainText(item.caption, 1000) ||
      !isPlainText(item.altText, 200) ||
      (item.kind === 'photo' && item.altText.trim() === '')) {
      return false;
    }
    if (item.kind === 'photo') {
      if (!isSafePhotoSource(item.src)) return false;
      const inlinePngBytes = getInlinePngBytes(item.src);
      if (inlinePngBytes === null) return false;
      totalInlinePngBytes += inlinePngBytes;
      if (totalInlinePngBytes > MAX_TOTAL_INLINE_PNG_BYTES) return false;
    } else if (!isSafeVideoSource(item.src)) {
      return false;
    }
    ids.add(item.id);
    return true;
  });
};

export const isValidCMSPhotosVideosPage = (page: unknown): page is CMSPhotosVideosPage => {
  if (!isRecord(page) ||
    (typeof page.id !== 'string' && typeof page.id !== 'number') ||
    page.slug !== 'photos-videos' ||
    page.status !== 'published' ||
    page.template !== 'photos-videos' ||
    !isPlainText(page.title, 255) ||
    page.title.trim() === '' ||
    (page.meta_title !== undefined && !isPlainText(page.meta_title, 255)) ||
    (page.meta_description !== undefined && !isPlainText(page.meta_description, 2000)) ||
    !Array.isArray(page.blocks_json) ||
    page.blocks_json.length !== 1) return false;

  const [block] = page.blocks_json;
  return isRecord(block) &&
    block.id === 'photos-videos-content' &&
    block.type === 'photosVideos' &&
    block.visibility !== false &&
    (block.visibility === undefined || typeof block.visibility === 'boolean') &&
    (block.order === undefined || block.order === 0) &&
    isPhotosVideosContent(block.data);
};
