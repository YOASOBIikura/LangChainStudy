import { Ollama } from "@langchain/ollama";

const model = new Ollama({
    model: "llama3.1:8b",
    cache: true
});

const res = await model.stream("你知道咒术回战这个动漫嘛?");

for await (const chunk of res) {
    process.stdout.write(chunk)
}


