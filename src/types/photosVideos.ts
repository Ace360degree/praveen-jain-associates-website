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

const isSafePhotoSource = (value: unknown): value is string => {
  if (!isPlainText(value, 2048) || value.trim() !== value || value === '') return false;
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
  return value.items.every((item) => {
    if (!isRecord(item) ||
      !hasExactKeys(item, ['id', 'kind', 'title', 'caption', 'src', 'altText']) ||
      typeof item.id !== 'string' ||
      !/^[A-Za-z0-9_-]{1,80}$/.test(item.id) ||
      ids.has(item.id) ||
      !['photo', 'video'].includes(String(item.kind)) ||
      !isPlainText(item.title, 160) ||
      item.title.trim() === '' ||
      !isPlainText(item.caption, 1000) ||
      !isPlainText(item.altText, 200) ||
      (item.kind === 'photo' && item.altText.trim() === '') ||
      !(item.kind === 'photo' ? isSafePhotoSource(item.src) : isSafeVideoSource(item.src))) {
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
