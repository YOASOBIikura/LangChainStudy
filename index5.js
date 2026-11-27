import { PromptTemplate, FewShotPromptTemplate } from "@langchain/core/prompts";

const examples = [
    { input: "这个产品真不错，用得很顺手！", output: "情感：正面" },
    { input: "完全失望，质量太差了。", output: "情感：负面" },
    { input: "快递到了。", output: "情感：中性" }
]

const examplePt = PromptTemplate.fromTemplate(
    "{input} -> {output}"
)

const examplePrompt = new FewShotPromptTemplate({
    examples,
    examplePrompt: examplePt,
    suffix: "{input} -> ",
    inputVariables: ["input"]
})

const result = await examplePrompt.format({
    input: "这个手机信号真差！"
})
console.log(result)


