import { source } from '@/lib/source';
import { buildGraphFromPages } from './build-graph';
import type { Graph } from '../components/graph-view';

// Server-side function to build the graph
export function buildGraph(): Graph {
  const pages = source.getPages();
  return buildGraphFromPages(pages);
}
