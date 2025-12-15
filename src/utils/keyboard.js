const keyAliases = {
  " ": "Space",
  space: "Space",
  esc: "Escape",
  m: "KeyM",
  f: "KeyF",
};

export const normalizeKey = (event) => {
  if (event.code) return event.code;
  const alias = keyAliases[event.key.toLowerCase()];
  return alias ?? event.key;
};

export const bindShortcuts = (
  shortcuts,
  options = {},
) => {
  const handler = (event) => {
    if (
      options.stopWhenInputFocused !== false &&
      ["INPUT", "TEXTAREA"].includes(
        (document.activeElement?.tagName ?? "").toUpperCase(),
      )
    ) {
      return;
    }
    const normalized = normalizeKey(event);
    const action = shortcuts[normalized];
    if (action) {
      event.preventDefault();
      action();
    }
  };
  window.addEventListener("keydown", handler);
  return () => window.removeEventListener("keydown", handler);
};

