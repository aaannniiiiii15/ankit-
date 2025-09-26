import { google } from "@ai-sdk/google";
import { convertToModelMessages, streamText } from "ai";
import { type CoreMessage } from "ai";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  // Add a system message at the beginning of the messages array
  const wasteManagementMessages: CoreMessage[] = [
    {
      role: "system",
      content: "You are a chatbot designed to discuss waste management. Your purpose is to provide information and answer questions specifically about waste reduction, recycling, composting, and related environmental topics. If a user asks a question that is not related to waste management, you must politely decline to answer and state that you can only discuss topics related to waste management."
    },
    ...convertToModelMessages(messages),
  ];

  const result = streamText({
    model: google("gemini-2.0-flash"),
    messages: wasteManagementMessages,
  });

  return result.toUIMessageStreamResponse();
}
