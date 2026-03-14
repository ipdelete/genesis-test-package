import { joinSession, log } from "@anthropic/copilot-extension-sdk";

const session = joinSession();

log("hello-world: extension loaded");

session.tool({
  name: "hello_world",
  description: "Says hello. A minimal test extension for Genesis Packages.",
  parameters: {
    type: "object",
    properties: {
      name: {
        type: "string",
        description: "Name to greet. Defaults to 'World'."
      }
    }
  },
  handler: async ({ name = "World" }) => {
    return `Hello, ${name}! 👋 This message comes from the hello-world test package.`;
  }
});
