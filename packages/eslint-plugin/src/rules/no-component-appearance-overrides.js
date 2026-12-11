const parts =
  /^(?:Button|Input|InputGroup(?:Addon|Button|Input|Textarea|Text)?|Card(?:Header|Title|Description|Content|Footer|Action|Meta|Row)?|Dialog(?:Trigger|Close|Portal|Overlay|Content|Header|Title|Description|Body|Footer)?)$/;
const source =
  /^(?:@nxds\/react(?:\/.*)?|.*\/components\/(?:button|input|input-group|card|dialog)\/(?:button|input|input-group|card|dialog)(?:\.tsx?)?)$/;

function layoutOnly(token) {
  // Only responsive prefixes can precede a layout utility. Selectors and state
  // variants could otherwise reach a component's private descendants.
  const value = token.replace(/^nx:(?:(?:sm|md|lg|xl|2xl):)*/, '');
  if (value === token) return false;
  if (/^(?:block|inline-block|flex|inline-flex|grid|inline-grid)$/.test(value))
    return true;
  if (
    /^-?(?:m[trblxyse]?|w|min-w|max-w|flex|grow|shrink|basis|gap(?:-[xy])?|grid-cols|grid-rows|col-(?:span|start|end)|row-(?:span|start|end)|order|items|justify|self|content|place-(?:items|content|self))-[\w./%()-]+$/.test(
      value
    )
  )
    return true;
  // Explicit layout properties are useful with the identity's fixed spacing.
  return /^\[(?:width|min-width|max-width|margin(?:-(?:top|right|bottom|left|inline|block)(?:-(?:start|end))?)?|gap|row-gap|column-gap|flex-basis|grid-template-columns|grid-template-rows):[\w.%(),_+*/ -]+\]$/.test(
    value
  );
}

function strings(node) {
  if (!node) return [];
  if (node.type === 'Literal')
    return typeof node.value === 'string'
      ? [node.value]
      : node.value == null || node.value === false
        ? []
        : null;
  if (node.type === 'JSXExpressionContainer') return strings(node.expression);
  if (node.type === 'TemplateLiteral' && node.expressions.length === 0)
    return [node.quasis[0].value.cooked];
  if (node.type === 'ConditionalExpression') {
    const yes = strings(node.consequent),
      no = strings(node.alternate);
    return yes && no ? [...yes, ...no] : null;
  }
  if (node.type === 'LogicalExpression' && node.operator === '&&')
    return strings(node.right);
  return null;
}

export default {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Keep covered screen components free of per-instance appearance repairs.',
    },
    schema: [],
    messages: {
      appearance:
        'Component appearance belongs in the shared recipe. Only explicit layout classes are allowed here (found "{{value}}").',
      dynamic:
        'Use explicit layout class strings so the component appearance gate can check them.',
      style:
        'Use layout className utilities; inline style can override the shared recipe.',
      spread:
        'Pass component props explicitly so className/style cannot bypass the appearance gate.',
    },
  },
  create(context) {
    function binding(name, node) {
      for (
        let scope = context.sourceCode.getScope(node);
        scope;
        scope = scope.upper
      ) {
        const variable = scope.set.get(name);
        if (variable)
          return variable.defs.find((def) => def.type === 'ImportBinding');
      }
    }
    function covered(node) {
      const name = node.name;
      const local =
        name.type === 'JSXIdentifier'
          ? name.name
          : name.type === 'JSXMemberExpression' &&
              name.object.type === 'JSXIdentifier'
            ? name.object.name
            : null;
      if (!local) return false;
      const def = binding(local, node);
      if (!def || !source.test(def.parent.source.value)) return false;
      if (name.type === 'JSXMemberExpression')
        return (
          def.node.type === 'ImportNamespaceSpecifier' &&
          parts.test(name.property.name)
        );
      return (
        def.node.type === 'ImportSpecifier' &&
        parts.test(def.node.imported.name)
      );
    }
    function checkAttributes(node) {
      for (const attr of node.attributes) {
        if (attr.type === 'JSXSpreadAttribute') {
          context.report({ node: attr, messageId: 'spread' });
          continue;
        }
        if (attr.name.name === 'style') {
          context.report({ node: attr, messageId: 'style' });
          continue;
        }
        if (attr.name.name !== 'className') continue;
        const values = strings(attr.value);
        if (!values) {
          context.report({ node: attr, messageId: 'dynamic' });
          continue;
        }
        const invalid = values
          .flatMap((value) => value.split(/\s+/))
          .filter(Boolean)
          .find((token) => !layoutOnly(token));
        if (invalid)
          context.report({
            node: attr,
            messageId: 'appearance',
            data: { value: invalid },
          });
      }
    }
    return {
      JSXOpeningElement(node) {
        if (!covered(node)) return;
        checkAttributes(node);
        // Slot merges the direct child's props into the component root.
        if (
          node.attributes.some(
            (attr) =>
              attr.type === 'JSXAttribute' && attr.name.name === 'asChild'
          )
        ) {
          for (const child of node.parent.children)
            if (child.type === 'JSXElement' && !covered(child.openingElement))
              checkAttributes(child.openingElement);
        }
      },
    };
  },
};
