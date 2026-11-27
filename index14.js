import readlineSync from "readline-sync";
import { ChatOllama } from "@langchain/ollama";
import { ChatPromptTemplate, MessagesPlaceholder, SystemMessagePromptTemplate, HumanMessagePromptTemplate } from "@langchain/core/prompts";
import { ChatMessageHistory } from "@langchain/community/stores/message/in_memory";
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { RunnableWithMessageHistory } from "@langchain/core/runnables";

const model = new ChatOllama({ model: "llama3.1:8b", temperature: 0.7 });

const pt = ChatPromptTemplate.fromMessages([
    SystemMessagePromptTemplate.fromTemplate("你是一个健谈的中文AI助手，请结合上下文尽可能详细的使用中文回答用户问题。"),
    new MessagesPlaceholder("history"),
    HumanMessagePromptTemplate.fromTemplate("{input}"),
]);

const parser = new StringOutputParser();

const chain = pt.pipe(model).pipe(parser);

const store = new Map();

function getStore(id) {
    if (!store.has(id)) {
        store.set(id, new ChatMessageHistory());
    }
    return store.get(id);
}

const cfg = {
    configurable: { sessionId: "zhangsan-sessions" },
}

const withHistoryChain = new RunnableWithMessageHistory({
    runnable: chain,
    getMessageHistory: getStore,
    inputMessagesKey: "input",
    historyMessagesKey: "history",
});

await withHistoryChain.invoke({
    input: "你好啊",
}, cfg)

