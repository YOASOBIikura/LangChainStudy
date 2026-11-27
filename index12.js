import { ChatMessageHistory } from "@langchain/community/stores/message/in_memory";
import { HumanMessage, AIMessage } from "@langchain/core/messages";

const history = new ChatMessageHistory();

await history.addMessage(new HumanMessage("你好，我叫小明"));
await history.addMessage(new AIMessage("哦哦，这样啊"));

console.log(history);


