export interface InquiryPayload {
  brand: string;
  topic: string;
  person?: string;
  method?: string;
  message: string;
}

export function buildPrefillText(item?: string | null): string {
  const clean = (item || '').trim();
  return clean ? '我想了解' + clean.slice(0, 1400) + '。' : '';
}

export function mergePrefillMessage(
  currentValue: string,
  previousGenerated: string,
  nextItem?: string | null,
): { value: string; generated: string } {
  const note = currentValue.startsWith(previousGenerated)
    ? currentValue.slice(previousGenerated.length).trimStart()
    : currentValue;
  const generated = buildPrefillText(nextItem);
  const value = [generated, note].filter(Boolean).join('\n');
  return { value, generated };
}

export function applyTopicOption(
  selectEl: HTMLSelectElement,
  requested?: string | null,
): boolean {
  if (
    requested &&
    Array.from(selectEl.options).some((o) => o.value === requested)
  ) {
    selectEl.value = requested;
    return true;
  }
  return false;
}

export function validateInquiryMessage(message: string): string | null {
  return message.trim() ? null : '请填写需求描述';
}

export function formatInquiryText(payload: InquiryPayload): string {
  const person = (payload.person || '').trim();
  const method = (payload.method || '').trim();
  const message = payload.message.trim();
  return [
    '【' + payload.brand + ' · ' + payload.topic + '】',
    person && '联系人：' + person,
    method && '联系方式：' + method,
    '需求描述：' + message,
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildMailtoHref(
  email: string | undefined,
  subject: string,
  body: string,
): string | null {
  const cleanEmail = (email || '').trim();
  if (!cleanEmail) return null;
  return (
    'mailto:' +
    cleanEmail +
    '?subject=' +
    encodeURIComponent(subject) +
    '&body=' +
    encodeURIComponent(body)
  );
}

export async function copyInquiryPreview(
  preview: HTMLTextAreaElement,
): Promise<string> {
  try {
    await navigator.clipboard.writeText(preview.value);
    return '已复制，请粘贴给您的业务联系人。';
  } catch {
    preview.select();
    return '已选中需求单，请手动复制。';
  }
}

export interface InquirySubmitPayload {
  topic: string;
  person?: string;
  method?: string;
  message: string;
  pageUrl?: string;
  website?: string;
}

export type InquirySubmitResult =
  | { ok: true }
  | { ok: false; error: string; isServerError?: boolean };

export async function submitInquiry(
  endpoint: string | undefined,
  payload: InquirySubmitPayload,
): Promise<InquirySubmitResult> {
  const url = (endpoint || '').trim();
  if (!url) {
    return {
      ok: false,
      error: '在线提交暂不可用，已为您整理好需求单，可直接复制或通过邮箱发送：',
    };
  }
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const data = (await res.json().catch(() => null)) as {
      ok?: boolean;
      error?: string;
    } | null;
    if (res.ok && data && data.ok === true) {
      return { ok: true };
    }
    return {
      ok: false,
      error:
        (data && data.error) ||
        '在线提交暂不可用，已为您整理好需求单，可直接复制或通过邮箱发送：',
      isServerError: Boolean(data && data.error),
    };
  } catch {
    return {
      ok: false,
      error: '在线提交暂不可用，已为您整理好需求单，可直接复制或通过邮箱发送：',
    };
  } finally {
    window.clearTimeout(timer);
  }
}
