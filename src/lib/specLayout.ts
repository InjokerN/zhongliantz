export type SpecPair = [string, string];

export interface SpecGroup {
  id: 'core' | 'perf' | 'elec' | 'struct' | 'install';
  title: string;
  items: SpecPair[];
}

export interface MatrixFilter {
  key: string;
  index: number;
  values: string[];
}

const PERF_RE =
  /制热|制冷|产水|产量|流量|扬程|供水|能效|HSPF|IPLV|出水温度|热水温度|环温|环境温度|压力损失|制冷剂|容量|容积|集热|峰值功率|电池|输出功率|控制回路/i;
const ELEC_RE =
  /电源|电压|频率|输入功率|消耗功率|输入电流|增压泵功率|输出电压|输出类型|控制方式/i;
const STRUCT_RE =
  /水箱|水泵型号|增压泵型号|口径|接头|接管|进口|出口|管径|材质|保温|拼装|底座|支撑|附件|结构|工艺|主机|通信接口|定制方式/i;

const HIGHLIGHT_PRIORITY: RegExp[] = [
  /制热量|额定热负荷/,
  /产水量|供水量/,
  /配套水箱|参考容积|容积/,
  /额定流量|流量/,
  /额定扬程|扬程/,
  /输入功率|消耗功率|峰值功率/,
  /能效等级|HSPF|IPLV/,
  /出水温度|热水温度/,
  /进出口口径|接管口径|接口口径/,
  /适用环境温度|环境温度|环温/,
  /额定电压\/频率|电源规格|电源/,
  /净重|重量/,
  /尺寸/,
];

const FILTER_PRIORITY = [
  '电源',
  '电源规格',
  '额定电压/频率',
  '进出口口径',
  '配套水箱',
  '制冷剂型号',
  '能效等级',
];

export function groupSpecs(specs: SpecPair[]): SpecGroup[] {
  if (specs.length <= 6) {
    return [{ id: 'core', title: '技术参数', items: specs }];
  }
  const buckets: Record<'perf' | 'elec' | 'struct' | 'install', SpecPair[]> = {
    perf: [],
    elec: [],
    struct: [],
    install: [],
  };
  for (const pair of specs) {
    const key = pair[0];
    if (PERF_RE.test(key)) buckets.perf.push(pair);
    else if (ELEC_RE.test(key)) buckets.elec.push(pair);
    else if (STRUCT_RE.test(key)) buckets.struct.push(pair);
    else buckets.install.push(pair);
  }
  const defs: { id: 'perf' | 'elec' | 'struct' | 'install'; title: string }[] = [
    { id: 'perf', title: '性能与工况' },
    { id: 'elec', title: '电气参数' },
    { id: 'struct', title: '结构与接口' },
    { id: 'install', title: '外形与安装' },
  ];
  return defs
    .map((d) => ({ id: d.id, title: d.title, items: buckets[d.id] }))
    .filter((g) => g.items.length > 0);
}

export function pickHighlightSpecs(specs: SpecPair[], max = 4): SpecPair[] {
  const picked: SpecPair[] = [];
  const used = new Set<number>();
  for (const re of HIGHLIGHT_PRIORITY) {
    if (picked.length >= max) break;
    const idx = specs.findIndex(([k], i) => !used.has(i) && re.test(k));
    if (idx >= 0) {
      used.add(idx);
      picked.push(specs[idx]);
    }
  }
  for (let i = 0; i < specs.length && picked.length < max; i += 1) {
    if (!used.has(i)) {
      used.add(i);
      picked.push(specs[i]);
    }
  }
  return picked;
}

function columnRank(col: string): number {
  if (PERF_RE.test(col)) return 0;
  if (ELEC_RE.test(col)) return 1;
  if (STRUCT_RE.test(col)) return 2;
  return 3;
}

export function orderMatrixColumns(
  variants: { specs?: SpecPair[] }[],
): { allColumns: string[]; coreColumns: string[] } {
  const seen = new Set<string>();
  const raw: { key: string; idx: number }[] = [];
  for (const v of variants) {
    for (const [k] of v.specs ?? []) {
      if (!seen.has(k)) {
        seen.add(k);
        raw.push({ key: k, idx: raw.length });
      }
    }
  }
  raw.sort((a, b) => {
    const diff = columnRank(a.key) - columnRank(b.key);
    return diff !== 0 ? diff : a.idx - b.idx;
  });
  const allColumns = raw.map((item) => item.key);
  const coreColumns = allColumns.length <= 7 ? allColumns : allColumns.slice(0, 6);
  return { allColumns, coreColumns };
}

export function extractMatrixFilters(
  variants: { specs?: SpecPair[] }[],
  allColumns: string[],
): MatrixFilter[] {
  if (variants.length < 4) return [];
  const colSet = new Set(allColumns);
  const filters: MatrixFilter[] = [];
  for (const key of FILTER_PRIORITY) {
    if (filters.length >= 2) break;
    if (!colSet.has(key)) continue;
    const vals: string[] = [];
    const seen = new Set<string>();
    for (const v of variants) {
      const val = v.specs?.find(([k]) => k === key)?.[1]?.trim();
      if (val && !seen.has(val)) {
        seen.add(val);
        vals.push(val);
      }
    }
    if (vals.length >= 2 && vals.length <= 6) {
      filters.push({ key, index: filters.length, values: vals });
    }
  }
  return filters;
}
