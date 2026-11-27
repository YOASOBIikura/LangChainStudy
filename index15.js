import { createAgent } from "langchain";
import { ChatOpenAI } from "@langchain/openai";
import { weatherTool, weekdayTool } from "./utils/tools2.js";

const model = new ChatOpenAI({
    model: "gpt-4o-mini",
    temperature: 0.3,
});

// 工具
const tools = [weatherTool, weekdayTool];

const agent = createAgent({
    model,
    tools,
    systemPrompt: "你是一个乐于助人的助手，请根据需要调用工具回答用户的问题。",
});

const result = await agent.invoke({
    messages: [{ role: "user", content: "今天星期几？北京天气怎么样？" }],
});

console.log(result.messages.at(-1).content);
