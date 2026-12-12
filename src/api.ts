let bearer = '';
const pendingSaves = new Map<string,string>();
type ScriptReply = { ok: boolean; data?: unknown; status?: number; detail?: string };
type ScriptRunner = {
  withSuccessHandler(callback: (reply: ScriptReply) => void): ScriptRunner;
  withFailureHandler(callback: (error: Error) => void): ScriptRunner;
  portalApi(request: unknown): void;
};
declare global {
  interface Window { google?: { script?: { run: ScriptRunner } } }
}
async function scriptBody(body: RequestInit['body']) {
  if (!(body instanceof FormData)) return typeof body === 'string' ? JSON.parse(body) : {};
  const result: Record<string, unknown> = {};
  for (const [key, value] of body.entries()) {
    if (value instanceof File && value.name) {
      if (value.size > 2 * 1024 * 1024) throw new Error('Attachments must be 2 MiB or smaller.');
      result[key] = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve({name:value.name, mime:value.type || 'application/octet-stream', content:String(reader.result).split(',')[1]});
        reader.onerror = () => reject(new Error('The attachment could not be read.'));
        reader.readAsDataURL(value);
      });
    } else if (typeof value === 'string') result[key] = value;
  }
  return result;
}
export const setBearer = (token: string) => {
  bearer = token;
  if (!token) pendingSaves.clear();
};
export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const runner = window.google?.script?.run;
  if (runner) {
    const body = await scriptBody(options.body);
    const method=options.method || 'GET';
    const writes=method==='POST' && !path.startsWith('/auth/') && path!=='/admin/attendance/load';
    const digest=writes ? Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(path+'\n'+JSON.stringify(body))))).map(n=>n.toString(16).padStart(2,'0')).join('') : '';
    const saveKey=writes ? bearer+':'+digest : '';
    const commandId=writes ? (pendingSaves.get(saveKey) || crypto.randomUUID()) : undefined;
    if(commandId) pendingSaves.set(saveKey,commandId);
    const reply = await new Promise<ScriptReply>((resolve, reject) => {
      runner.withSuccessHandler(resolve).withFailureHandler(reject).portalApi({path, method, token:bearer, body, ...(commandId ? {command_id:commandId} : {})});
    });
    if (!reply.ok) {
      if(reply.status && reply.status<500 && reply.status!==409) pendingSaves.delete(saveKey);
      if (reply.status === 401 && !path.startsWith('/auth/')) window.dispatchEvent(new Event('session-expired'));
      throw new Error(reply.detail || 'This request could not be completed.');
    }
    pendingSaves.delete(saveKey);
    const data = reply.data as {__blob?: boolean; content: string; mime: string};
    if (data?.__blob) {
      const decoded = atob(data.content), bytes = new Uint8Array(decoded.length);
      for (let i = 0; i < decoded.length; i++) bytes[i] = decoded.charCodeAt(i);
      return new Blob([bytes], {type:data.mime}) as T;
    }
    return reply.data as T;
  }
  const base =
    (import.meta as unknown as { env: { VITE_API_BASE_URL?: string } }).env.VITE_API_BASE_URL || '';
  const headers = new Headers(options.headers);
  if (bearer) headers.set('Authorization', `Bearer ${bearer}`);
  if (options.body && !(options.body instanceof FormData))
    headers.set('Content-Type', 'application/json');
  let response: Response;
  try {
    response = await fetch(`${base}/v1${path}`, { ...options, headers });
  } catch {
    throw new Error('Cannot reach the workspace. Check your connection and try again.');
  }
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    if (response.status === 401 && !path.startsWith('/auth/'))
      window.dispatchEvent(new Event('session-expired'));
    throw new Error(
      typeof result.detail === 'string' ? result.detail : 'This request could not be completed.',
    );
  }
  if (response.headers.get('content-type')?.includes('application/json')) return response.json();
  return (await response.blob()) as T;
}
export const post = <T>(path: string, body: unknown) =>
  api<T>(path, { method: 'POST', body: JSON.stringify(body) });

export async function downloadAttachment(id: string, name: string) {
  const blob = await api<Blob>(`/submissions/${id}/attachment`);
  const url = URL.createObjectURL(blob),
    anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 15000);
}
