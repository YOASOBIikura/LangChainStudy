import { ChatOllama } from "@langchain/ollama";
import { PromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";

const pt = PromptTemplate.fromTemplate("请用中文帮我解释一下什么是：{question}");

const model = new ChatOllama({ model: "llama3.1:8b", temperature: 0.7 });

const parser = new StringOutputParser();

const chain = pt.pipe(model).pipe(parser);

const result = await chain.stream({ question: "JS闭包" });

for await (const chunk of result) {
    process.stdout.write(chunk);
}
