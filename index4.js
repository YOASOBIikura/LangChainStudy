import { Ollama, OllamaEmbeddings } from "@langchain/ollama";
import cosineSimilarity from "cosine-similarity";


const model = new Ollama({
    model: "llama3.1:8b",
    stream: true
});

const embedder = new OllamaEmbeddings({
    model: 'nomic-embed-text-v2-moe',
})

const cache = []

async function callLLM(inputText, threshold = 0.7) {
    const queryEmbedding = await embedder.embedQuery(inputText)

    for (const item of cache) {
        const score = cosineSimilarity(queryEmbedding, item.embedding);
        if (score >= threshold) {
            process.stdout.write(item.response);
            return;
        }
    }

    const fullRes = ""

    const stream = await model.stream(inputText);

    for await (const chunk of stream) {
        process.stdout.write(chunk);
        fullRes += chunk;
    }

    cache.push({
        query: inputText,
        response: fullRes,
        embedding: queryEmbedding
    })

}
