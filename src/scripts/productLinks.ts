// 同时更新弹窗和普通链接，保证在新标签页打开时也能带上需求。
export function setInquiry(link: HTMLAnchorElement, item: string) {
  const target = new URL(link.href);
  if (item) target.searchParams.set('item', item);
  else target.searchParams.delete('item');
  link.dataset.item = item;
  link.href = target.href;
}

export function productContext(item: string, firm?: string, scene?: string) {
  return [item, firm && '意向企业：' + firm, scene && '应用场景：' + scene]
    .filter(Boolean)
    .join('，');
}

export function readCatalogParams() {
  const params = new URLSearchParams(location.search);
  const clean = new URLSearchParams();
  for (const key of ['category', 'company', 'sub', 'q', 'scene', 'page']) {
    const value = params.get(key)?.trim().slice(0, 80);
    if (value) clean.set(key, value);
  }
  return clean;
}
export function withQuery(path: string, params: URLSearchParams) {
  const q = params.toString();
  return path + (q ? '?' + q : '');
}
