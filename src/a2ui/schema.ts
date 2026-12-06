export type A2UIValue = string | number | boolean | { path: string };

export const A2UI_WIDGET_TYPES = [
  'Stack',
  'Grid',
  'Card',
  'Heading',
  'Text',
  'MetricTile',
  'Badge',
  'KeyValueList',
  'Divider',
  'Callout',
  'ActionButton',
] as const;

export type A2UIWidgetType = (typeof A2UI_WIDGET_TYPES)[number];

export interface A2UIComponentNode {
  id: string;
  type: A2UIWidgetType;
  props?: Record<string, unknown>;
  children?: string[];
}

export interface A2UISurface {
  messageType: 'createSurface';
  version: '1.0';
  surfaceId: string;
  catalogId: 'fulllam.optical.v1';
  rootId: string;
  components: A2UIComponentNode[];
  dataModel: Record<string, unknown>;
}

export interface A2UIUserAction {
  surfaceId: string;
  componentId: string;
  name: string;
  context?: Record<string, unknown>;
}

const ALLOWED_WIDGET_SET = new Set<string>(A2UI_WIDGET_TYPES);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Validates an untrusted A2UI v1.0 surface payload against the strict FullLam optical catalog allowlist.
 */
export function validateA2UISurface(
  input: unknown
): { ok: true; surface: A2UISurface } | { ok: false; error: string } {
  if (!isPlainObject(input)) {
    return { ok: false, error: 'Surface payload must be a JSON object.' };
  }

  if (input.messageType !== 'createSurface') {
    return { ok: false, error: 'Invalid messageType: expected "createSurface".' };
  }

  if (input.version !== '1.0') {
    return { ok: false, error: 'Unsupported A2UI version: expected "1.0".' };
  }

  if (typeof input.surfaceId !== 'string' || input.surfaceId.trim().length === 0) {
    return { ok: false, error: 'Missing or invalid surfaceId.' };
  }

  if (input.catalogId !== 'fulllam.optical.v1') {
    return { ok: false, error: 'Unsupported catalogId: expected "fulllam.optical.v1".' };
  }

  if (typeof input.rootId !== 'string' || input.rootId.trim().length === 0) {
    return { ok: false, error: 'Missing or invalid rootId.' };
  }

  if (!Array.isArray(input.components) || input.components.length === 0) {
    return { ok: false, error: 'components must be a non-empty array.' };
  }

  if (!isPlainObject(input.dataModel)) {
    return { ok: false, error: 'dataModel must be a plain JSON object.' };
  }

  const seenIds = new Set<string>();
  const validatedComponents: A2UIComponentNode[] = [];

  for (let i = 0; i < input.components.length; i++) {
    const rawNode = input.components[i];
    if (!isPlainObject(rawNode)) {
      return { ok: false, error: `Component at index ${i} must be an object.` };
    }

    if (typeof rawNode.id !== 'string' || rawNode.id.trim().length === 0) {
      return { ok: false, error: `Component at index ${i} has an invalid id.` };
    }

    if (seenIds.has(rawNode.id)) {
      return { ok: false, error: `Duplicate component id "${rawNode.id}".` };
    }
    seenIds.add(rawNode.id);

    if (typeof rawNode.type !== 'string' || !ALLOWED_WIDGET_SET.has(rawNode.type)) {
      return {
        ok: false,
        error: `Component "${rawNode.id}" uses disallowed widget type "${String(rawNode.type)}".`,
      };
    }

    if (rawNode.props !== undefined && !isPlainObject(rawNode.props)) {
      return { ok: false, error: `Component "${rawNode.id}" props must be a plain object.` };
    }

    if (rawNode.children !== undefined) {
      if (
        !Array.isArray(rawNode.children) ||
        rawNode.children.some((child) => typeof child !== 'string' || child.trim().length === 0)
      ) {
        return {
          ok: false,
          error: `Component "${rawNode.id}" children must be an array of non-empty string ids.`,
        };
      }
    }

    validatedComponents.push({
      id: rawNode.id,
      type: rawNode.type as A2UIWidgetType,
      props: rawNode.props as Record<string, unknown> | undefined,
      children: rawNode.children as string[] | undefined,
    });
  }

  if (!seenIds.has(input.rootId)) {
    return { ok: false, error: `rootId "${input.rootId}" does not exist in components.` };
  }

  return {
    ok: true,
    surface: {
      messageType: 'createSurface',
      version: '1.0',
      surfaceId: input.surfaceId,
      catalogId: 'fulllam.optical.v1',
      rootId: input.rootId,
      components: validatedComponents,
      dataModel: input.dataModel,
    },
  };
}
