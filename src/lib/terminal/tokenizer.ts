export type TerminalToken =
  | { type: "word"; value: string }
  | { type: "quoted"; value: string };

export function tokenize(input: string): {
  tokens: TerminalToken[];
  error?: string;
} {
  const tokens: TerminalToken[] = [];
  let index = 0;

  while (index < input.length) {
    if (/\s/.test(input[index])) {
      index += 1;
      continue;
    }

    if (input[index] === '"') {
      index += 1;
      let value = "";
      let closed = false;
      while (index < input.length) {
        if (input[index] === '"') {
          index += 1;
          closed = true;
          break;
        }
        if (input[index] === "\\" && input[index + 1] === '"') {
          value += '"';
          index += 2;
          continue;
        }
        value += input[index];
        index += 1;
      }
      if (!closed) return { tokens: [], error: "error: tanda kutip ganda belum tertutup." };
      tokens.push({ type: "quoted", value });
      continue;
    }

    let value = "";
    while (index < input.length && !/\s/.test(input[index])) {
      if (input[index] === '"') break;
      value += input[index];
      index += 1;
    }
    if (value) tokens.push({ type: "word", value });
  }

  return { tokens };
}
