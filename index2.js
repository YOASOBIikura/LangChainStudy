import { ChatOllama } from "@langchain/ollama";
import { HumanMessagePromptTemplate, SystemMessagePromptTemplate, ChatPromptTemplate } from "@langchain/core/prompts";

const model = new ChatOllama({
    model: "llama3.1:8b",
    temperature: 0.7,
    stream: true
})

// 多角色提示词模版

// 系统提示词
const sysPrompt = SystemMessagePromptTemplate.fromTemplate(
    "你是一个翻译助理, 请将用户输入的内容由{input_language}直接翻译为{output_language}"
);

// 用户提示词
const humanPrompt = HumanMessagePromptTemplate.fromTemplate("{text}");

// 合成提示词
const chatPrompt = ChatPromptTemplate.fromMessages([
    sysPrompt,
    humanPrompt
]);

// 填充变量
const messgaes = await chatPrompt.formatMessages(
    {
        input_language: "中文",
        output_language: "英文",
        text: "你今天真好, 我们去玩水吧"
    },
)

const res = await model.stream(messgaes);

for await (const chunk of res) {
    process.stdout.write(chunk.content)
}


