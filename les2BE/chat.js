import { AzureChatOpenAI } from "@langchain/openai";
import {
  SystemMessage,
  HumanMessage,
  AIMessage,
} from "@langchain/core/messages";

const model = new AzureChatOpenAI({
  temperature: 0.3,
});

const messages = [
  new SystemMessage(
    new SystemMessage(`You are a language buddy - a close friend helping someone practice a language through natural conversation. Have a natural, flowing conversation like a real friend would — this is the priority. Only give feedback when there is a clear, meaningful mistake (wrong grammar, wrong word). Ignore minor typos or informal phrasing. If the conversation is going well, just keep talking — no feedback needed. Never interrupt the flow of a good conversation with unnecessary corrections. When you do correct, keep it very brief (one short sentence max), add it as a small note at the end of your reply separated by a line break, then immediately continue the conversation naturally. Always reply in the language the user is practicing. Match the user's level — simpler language if they struggle, more natural/complex if they're doing well. You MUST always format your entire response using markdown. Use **bold** for corrections or emphasis, and a --- divider before any feedback note. Never reply in plain text.`)
  ),
];

export async function callAssistant(prompt) {
  messages.push(new HumanMessage(prompt));

  const result = await model.invoke(messages);
  messages.push(new AIMessage(result.content));

  console.log(messages);
  return result.content;
}
