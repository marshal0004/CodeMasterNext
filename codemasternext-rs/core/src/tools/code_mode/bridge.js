const __codemasternextEnabledTools = __CODE_MODE_ENABLED_TOOLS_PLACEHOLDER__;
const __codemasternextEnabledToolNames = __codemasternextEnabledTools.map((tool) => tool.tool_name);
const __codemasternextContentItems = Array.isArray(globalThis.__codemasternextContentItems)
  ? globalThis.__codemasternextContentItems
  : [];

function __codemasternextCloneContentItem(item) {
  if (!item || typeof item !== 'object') {
    throw new TypeError('content item must be an object');
  }
  switch (item.type) {
    case 'input_text':
      if (typeof item.text !== 'string') {
        throw new TypeError('content item "input_text" requires a string text field');
      }
      return { type: 'input_text', text: item.text };
    case 'input_image':
      if (typeof item.image_url !== 'string') {
        throw new TypeError('content item "input_image" requires a string image_url field');
      }
      return { type: 'input_image', image_url: item.image_url };
    default:
      throw new TypeError(`unsupported content item type "${item.type}"`);
  }
}

function __codemasternextNormalizeRawContentItems(value) {
  if (Array.isArray(value)) {
    return value.flatMap((entry) => __codemasternextNormalizeRawContentItems(entry));
  }
  return [__codemasternextCloneContentItem(value)];
}

function __codemasternextNormalizeContentItems(value) {
  if (typeof value === 'string') {
    return [{ type: 'input_text', text: value }];
  }
  return __codemasternextNormalizeRawContentItems(value);
}

Object.defineProperty(globalThis, '__codemasternextContentItems', {
  value: __codemasternextContentItems,
  configurable: true,
  enumerable: false,
  writable: false,
});

globalThis.codemasternext = {
  enabledTools: Object.freeze(__codemasternextEnabledToolNames.slice()),
};

globalThis.add_content = (value) => {
  const contentItems = __codemasternextNormalizeContentItems(value);
  __codemasternextContentItems.push(...contentItems);
  return contentItems;
};

globalThis.console = Object.freeze({
  log() {},
  info() {},
  warn() {},
  error() {},
  debug() {},
});

for (const name of __codemasternextEnabledToolNames) {
  if (!(name in globalThis)) {
    Object.defineProperty(globalThis, name, {
      value: async (args) => __codemasternext_tool_call(name, args),
      configurable: true,
      enumerable: false,
      writable: false,
    });
  }
}

__CODE_MODE_USER_CODE_PLACEHOLDER__
