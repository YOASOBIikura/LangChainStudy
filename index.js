import { Ollama } from "@langchain/ollama";

const model = new Ollama({
    model: "llama3.1:8b"
});

const prompt = "怎么确定自己是不是真的喜欢一个人呢？"

// const res = await model.invoke(prompt);
const res = await model.stream(prompt);

for await (const chunk of res) {
    process.stdout.write(chunk);
}
