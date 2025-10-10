import type { Graph } from '../components/graph-view';

// This function will be called server-side and the result passed to client components
export function buildGraphFromPages(pages: any[]): Graph {
  const graph: Graph = { links: [], nodes: [] };

  for (const page of pages) {
    graph.nodes.push({
      id: page.url,
      url: page.url,
      text: page.data.title,
      description: page.data.description,
    });

    const { extractedReferences = [] } = page.data;
    for (const ref of extractedReferences) {
      // We'll need to find the referenced page from the pages array
      const refPage = pages.find(p => p.url === ref.href);
      if (!refPage) continue;

      graph.links.push({
        source: page.url,
        target: refPage.url,
      });
    }
  }

  return graph;
}

// Note: Do not import this file in client components!
// Use the server-side buildGraph function from lib/graph-server.ts instead
