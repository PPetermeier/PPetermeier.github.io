import { saigeProject } from './research';

export interface Writing {
  id: string;
  kind: 'Project report' | 'Essay' | 'Review';
  title: string;
  date: string;
  datetime: string;
  url: string;
  summary: string;
  description: string;
  tags?: string[];
  related?: { label: string; path: string };
}

// Newest first. The homepage shows the first entries; the projects page lists all of them.
export const writings: Writing[] = [
  {
    id: saigeProject.report.id,
    kind: 'Project report',
    title: saigeProject.report.title,
    date: saigeProject.report.date,
    datetime: saigeProject.report.datetime,
    url: saigeProject.report.url,
    summary: 'Beliefs about AI’s future, practical career decisions, and the limits of a model.',
    description: 'A reflection on my Safe AI Germany incubator project: how beliefs about AI’s future shape economic decisions, how we translated that reasoning into Career Compass, and where simplifying assumptions expose tensions between economic modeling and personal values. Includes the presentation material and questions left open for further work.',
    related: { label: 'Related research project', path: saigeProject.path },
  },
  {
    id: 'whats-in-a-job-anyway',
    kind: 'Essay',
    title: "What's in a job, anyway?",
    date: '28 May 2026',
    datetime: '2026-05-28',
    url: 'https://infornomics.substack.com/p/whats-in-a-job-anyway',
    summary: 'AI’s impact on work, seen through the interconnected tasks that make up a job.',
    description: 'An exploration of AI’s impact on work through the interconnected tasks that make up a job. Examines how workflow bottlenecks and differences between human and AI capabilities can lead to displacement, changing roles, or higher productivity.',
  },
  {
    id: 'time-and-the-generations',
    kind: 'Review',
    title: 'Review of “Time and the Generations” by Partha Dasgupta',
    date: '2024, ongoing',
    datetime: '2024',
    url: 'https://infornomics.substack.com/p/reading-partha-dasgupta-time-and',
    summary: 'An ongoing reading of Dasgupta’s lecture on sustainable development and intergenerational equity.',
    description: 'An in-depth review and analysis of Partha Dasgupta’s lecture “Time and the Generations”, focusing on its implications for sustainable development and intergenerational equity. The review is also a window into my own thinking: it shares how I approached the book over time.',
    tags: ['Sustainability', 'Economics', 'Mathematical modeling', 'Political Philosophy', 'Ethics'],
  },
];
