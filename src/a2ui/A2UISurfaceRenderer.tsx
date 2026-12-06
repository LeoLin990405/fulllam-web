import { useMemo, type ReactNode } from 'react';
import { renderCatalogWidget } from './catalog';
import type { A2UIComponentNode, A2UISurface, A2UIUserAction } from './schema';

export interface A2UISurfaceRendererProps {
  surface: A2UISurface;
  onUserAction?: (action: A2UIUserAction) => void;
  className?: string;
}

function renderNode(
  nodeId: string,
  nodeMap: Map<string, A2UIComponentNode>,
  surface: A2UISurface,
  visited: Set<string>,
  onUserAction?: (action: A2UIUserAction) => void
): ReactNode {
  if (visited.has(nodeId)) {
    return null;
  }

  const node = nodeMap.get(nodeId);
  if (!node) {
    return null;
  }

  const nextVisited = new Set(visited);
  nextVisited.add(nodeId);

  const renderedChildren = (node.children ?? [])
    .map((childId) => renderNode(childId, nodeMap, surface, nextVisited, onUserAction))
    .filter((child): child is Exclude<ReactNode, null | undefined | boolean> =>
      child !== null && child !== undefined && child !== false
    );

  return (
    <div key={node.id} data-a2ui-node={node.id} data-a2ui-type={node.type}>
      {renderCatalogWidget(node, {
        surfaceId: surface.surfaceId,
        dataModel: surface.dataModel,
        children: renderedChildren,
        onUserAction,
      })}
    </div>
  );
}

/**
 * Renders a validated A2UI v1.0 flat adjacency-list surface starting at `surface.rootId`
 * with a cycle guard on visited node ids.
 */
export function A2UISurfaceRenderer({
  surface,
  onUserAction,
  className = '',
}: A2UISurfaceRendererProps) {
  const nodeMap = useMemo(() => {
    const map = new Map<string, A2UIComponentNode>();
    for (const component of surface.components) {
      map.set(component.id, component);
    }
    return map;
  }, [surface.components]);

  return (
    <div className={`w-full ${className}`} data-a2ui-surface={surface.surfaceId}>
      {renderNode(surface.rootId, nodeMap, surface, new Set<string>(), onUserAction)}
    </div>
  );
}
