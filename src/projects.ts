import { getCollection, type CollectionEntry } from 'astro:content';
import { localNumbers, type Lang } from './i18n';

export interface Project { id: string; data: CollectionEntry<'projects'>['data']; entry: CollectionEntry<'projects'> | CollectionEntry<'projectsTr'> }

// 78.5%, %78,5 and 16,214 / 16.214 compare as the same digits.
const digits = (text = '') => (text.match(/\d+(?:[.,]\d+)*/g) ?? []).map((n) => n.replace(/[.,]/g, '')).sort().join(' ');

/**
 * All projects in one language, in order. Numbers, links and skills come from the English file; the Turkish one only
 * holds text. A missing translation, or one whose numbers differ from the English text, fails the build.
 */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const english = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  if (lang === 'en') return english.map((entry) => ({ id: entry.id, data: entry.data, entry }));
  const turkish = new Map((await getCollection('projectsTr')).map((e) => [e.id, e]));

  return english.map((source) => {
    const { id, data } = source;
    const entry = turkish.get(id);
    if (!entry) throw new Error(`No Turkish text for "${id}" (src/content/projects-tr/${id}.md)`);
    const tr = entry.data;
    const same = (field: string, en: string | undefined, text: string | undefined) => {
      if (Boolean(en) !== Boolean(text)) throw new Error(`${id}: "${field}" is only in one language`);
      if (digits(en) !== digits(text)) throw new Error(`${id}: numbers differ in "${field}": ${digits(en)} / ${digits(text)}`);
    };
    const pair = (field: string, en: string[] = [], text: string[] = []) => {
      if (en.length !== text.length) throw new Error(`${id}: "${field}" has ${en.length} items in English, ${text.length} in Turkish`);
      en.forEach((item, i) => same(`${field} ${i + 1}`, item, text[i]));
    };
    same('summary', data.summary, tr.summary);
    same('metric', data.metric?.label, tr.metric);
    same('problem', data.problem, tr.problem);
    same('repoNote', data.repoNote, tr.repoNote);
    same('chart title', data.chart?.title, tr.chart?.title);
    same('chart note', data.chart?.note, tr.chart?.note);
    same('caption', data.shot?.caption, tr.shot?.caption);
    same('text', source.body, entry.body);
    pair('flow', data.flow?.map((s) => `${s.step} ${s.detail}`), tr.flow?.map((s) => `${s.step} ${s.detail}`));
    pair('chart bars', data.chart?.bars.map((b) => b.label), tr.chart?.bars);

    return {
      id,
      entry,
      data: {
        ...data,
        title: tr.title ?? data.title,
        summary: tr.summary,
        date: tr.date,
        context: tr.context,
        problem: tr.problem,
        repoNote: tr.repoNote,
        metric: data.metric && { value: localNumbers(data.metric.value, lang), label: tr.metric! },
        flow: data.flow?.map((s, i) => ({ by: s.by, ...tr.flow![i]! })),
        chart: data.chart && { title: tr.chart!.title, note: tr.chart!.note, bars: data.chart.bars.map((b, i) => ({ ...b, label: tr.chart!.bars[i]! })) },
        shot: data.shot && { src: data.shot.src, ...tr.shot! },
      },
    };
  });
}
