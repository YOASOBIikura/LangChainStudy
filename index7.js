import { PromptTemplate, PipelinePromptTemplate } from "@langchain/core/prompts";

const getDate = () => new Date().toLocaleString();

const mainPt = PromptTemplate.fromTemplate(
    "你是一个智能助理，今天是 {date}，主人的信息是 {userInfo}，请根据上下文完成以下任务：{todo}"
)

const timePl = PromptTemplate.fromTemplate("{date}，现在是 {time}");
const userTpl = PromptTemplate.fromTemplate("姓名：{name}，性别：{gender}");
const taskTpl = PromptTemplate.fromTemplate("请根据上下文完成以下任务：{todo}");

const finalPt = new PipelinePromptTemplate({
    pipelinePrompts: [
        { name: 'timePl', prompt: timePl },
        { name: 'userTpl', prompt: userTpl },
        { name: 'taskTpl', prompt: taskTpl },
    ],
    finalPrompt: mainPt
})

const result = await finalPt.format({
    date: "2025/1/1",
    time: "12:01",
    name: "张三",
    gender: "男",
    todo: "看动漫"
})

console.log(result)
