import readlineSync from "readline-sync";
import { ChatOllama } from "@langchain/ollama";
import { ChatPromptTemplate, MessagesPlaceholder, SystemMessagePromptTemplate, HumanMessagePromptTemplate } from "@langchain/core/prompts";
import { ChatMessageHistory } from "@langchain/community/stores/message/in_memory";
import { AIMessage, HumanMessage } from "@langchain/core/messages";


const model = new ChatOllama({ model: "llama3.1:8b", temperature: 0.7 });

const pt = ChatPromptTemplate.fromMessages([
    SystemMessagePromptTemplate.fromTemplate("你是一个健谈的中文AI助手，请结合上下文尽可能详细的使用中文回答用户问题。"),
    new MessagesPlaceholder("history"),
    HumanMessagePromptTemplate.fromTemplate("{input}"),
]);

const history = new ChatMessageHistory();

const chain = pt.pipe(model);

async function chatloop() {
    console.log("开始会话，输入内容后回车；输入 /clear 清空历史，输入 /exit 退出");

    while(true){
        const input = readlineSync.question("用户: ").trim();
        if(!input) continue;
        if(input === "/exit"){
            console.log("结束");
            break;
        }
        if(input === "/clear"){
            await history.clear();
            console.log("已清空")
            continue
        }
        let fullRes = "";
        try{
            const values = {
                input,
                history: await history.getMessages()
            }
            const stream = await chain.stream(values);
            process.stdout.write("助理：");
            for await (const chunk of stream){
                process.stdout.write(chunk.content);
                fullRes += chunk.content;
            }
            console.log("\n");
        }catch(e){
            console.error("调用失败", e);
        }

        await history.addMessage(new HumanMessage(input));
        await history.addMessage(new AIMessage(fullRes));
    }
}

chatloop(); 

