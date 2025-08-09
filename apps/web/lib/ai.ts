
export type ScriptInput = {
  title: string;
  hook?: string;
  style?: string;
  duration?: string;
};

export async function draftScript(input: ScriptInput) {
  // TODO: wire to your model provider (OpenAI etc.)
  return `## ${input.title}\n\n[OST:] Cold open...`;
}
