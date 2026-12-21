import { tokenize } from "./tokenizer";

export type ParsedCommand =
  | { name: string; args: string[]; options: string[] }
  | { error: string };

export function parseCommand(input: string): ParsedCommand {
  if (/[|><`]/.test(input)) {
    return { error: "error: pipe, redirect, wildcard, dan backtick tidak didukung." };
  }
  if (/\*/.test(input)) {
    return { error: "error: wildcard tidak didukung." };
  }

  const result = tokenize(input);
  if (result.error) return { error: result.error };
  const values = result.tokens.map((token) => token.value);
  if (values.length === 0) return { error: "error: perintah kosong." };

  const [name, ...rest] = values;
  const options = rest.filter((value) => value.startsWith("-"));
  const args = rest.filter((value) => !value.startsWith("-"));
  return { name: name.toLocaleLowerCase("id-ID"), args, options };
}
