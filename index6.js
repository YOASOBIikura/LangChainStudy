import { HumanMessagePromptTemplate, SystemMessagePromptTemplate, ChatPromptTemplate } from "@langchain/core/prompts";
import { ChatOllama } from "@langchain/ollama";

const model = new ChatOllama({
    model: "llama3.1:8b",
    temperature: 0.7,
    stream: true
})

const spt = SystemMessagePromptTemplate.fromTemplate(
    "你是一位中国的专业导游，青使用中文向游客介绍中国的某些地区的特产"
)

const hpt = HumanMessagePromptTemplate.fromTemplate("我想问: {question}")

const chatpt = ChatPromptTemplate.fromMessages([spt, hpt])

const result = await chatpt.formatMessages({
    question: "北京的特产有什么？"
})

const stream = await model.stream(result);

for await(const chunk of stream){
    process.stdout.write(chunk.content)
} 
