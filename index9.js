import { ChatOllama } from "@langchain/ollama";
import { PromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { RunnableLambda, RunnableMap } from "@langchain/core/runnables";

const model = new ChatOllama({ model: "llama3.1:8b", temperature: 0.7 });

const parser = new StringOutputParser();

const chain1 = PromptTemplate.fromTemplate(
    "请用中文用 2-3 句话总结下以下主题的核心含义：{input}"
).pipe(model).pipe(parser);


const chain2 = PromptTemplate.fromTemplate(
    "请用中文从以下主题中提取 5 个关键词，以逗号分隔：{input}"
).pipe(model).pipe(parser);

// let chain = RunnableLambda.from((x) => x);

// chain = chain.pipe({
//     summary: chain1,
//     keywords: chain2,
// });

const chain = RunnableMap.from({
    summery: chain1,
    keywords: chain2
});

const result = await chain.invoke({ input: "咒术回战" });

console.log(result);

