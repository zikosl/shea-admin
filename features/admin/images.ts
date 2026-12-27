import * as ImagePicker from 'expo-image-picker';
import { validSession } from '@/lib/session';

function imageOrigin() {
  const candidates = [process.env.EXPO_PUBLIC_SRC_URL, process.env.EXPO_PUBLIC_APP_URL, 'http://localhost:4000'];
  for (const candidate of candidates) {
    if (!candidate?.trim()) continue;
    try {
      const url = new URL(candidate.trim());
      if (url.protocol === 'https:' || url.protocol === 'http:') return url.origin;
    } catch { /* Try the next configured endpoint. */ }
  }
  return '';
}

export function imageUrl(value?: string | null): string {
  const path = value?.trim();
  if (!path) return '';
  if (/^(file:|data:|content:)/i.test(path)) return path;
  if (path.startsWith('//')) return 'https:' + path;
  const origin = imageOrigin();
  if (/^https?:\/\//i.test(path)) {
    try {
      const url = new URL(path);
      if (url.origin === origin) url.pathname = url.pathname.replace(/^\/api\/uploads\//, '/uploads/');
      return url.toString();
    } catch { return ''; }
  }
  const normalized = path.replace(/^\/?api\/uploads\//, '/uploads/').replace(/^\/+/, '');
  const servedPath = normalized.startsWith('uploads/') ? '/' + normalized : '/uploads/' + normalized;
  return origin + servedPath;
}

export async function pickAndUploadImage(): Promise<string | null> {
  const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });
  if (result.canceled) return null;
  const asset = result.assets[0];
  const session = await validSession();
  if (!session) throw new Error('Sign in to upload an image.');
  const body = new FormData();
  body.append('operations', JSON.stringify({
    query: 'mutation Upload($file: File!) { uploadFile(file: $file) { url } }',
    variables: { file: null },
  }));
  body.append('map', JSON.stringify({ '0': ['variables.file'] }));
  body.append('0', { uri: asset.uri, name: asset.fileName || 'image.jpg', type: asset.mimeType || 'image/jpeg' } as unknown as Blob);
  const response = await fetch(process.env.EXPO_PUBLIC_APP_URL ?? 'http://localhost:4000/graphql', {
    method: 'POST', headers: { Authorization: 'Bearer ' + session.accessToken }, body,
  });
  const json = await response.json() as { data?: { uploadFile?: { url: string } }; errors?: { message: string }[] };
  if (!response.ok || !json.data?.uploadFile?.url) throw new Error(json.errors?.[0]?.message || 'Image upload failed.');
  return json.data.uploadFile.url;
}

