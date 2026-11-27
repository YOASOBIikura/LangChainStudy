import { RunnablePassthrough, RunnableSequence } from "@langchain/core/runnables";
import { PromptTemplate } from "@langchain/core/prompts";
import { ChatOllama } from "@langchain/ollama";
import { StringOutputParser } from "@langchain/core/output_parsers";


const logFunc = new RunnablePassthrough({
    func: async (input) => {
        console.log("用户提的问题为：", input.query);
    }
})

const injector = RunnablePassthrough.assign({
    userId: async () => "user-12345"
})

const pt = PromptTemplate.fromTemplate(
    "请使用中文帮用户 {userId} 解答问题：{query}，回答问题时以亲爱的{userId}开头"
)

const model = new ChatOllama({ model: "llama3.1:8b", temperature: 0.7 });

const parser = new StringOutputParser();

const chain = RunnableSequence.from([logFunc, injector, pt, model, parser]);

const res = await chain.stream({
    query: "时间对于宇宙有意义吗？"
})

for await (const chunk of res) {
    process.stdout.write(chunk);
}

