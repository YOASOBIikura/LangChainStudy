import { DocxLoader } from "@langchain/community/document_loaders/fs/docx";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

const loader = new DocxLoader("./data/need.docx");

const result = await loader.load();

const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 300,
    chunkOverlap: 50
});

const splitresult = await splitter.splitDocuments(result);

async function getEmbedding(text) {
    const res = await fetch("http://localhost:11434/api/embeddings", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: "nomic-embed-text-v2-moe:latest",
            prompt: text
        })
    })
    const result = await res.json();
    return result.embedding;
}

const resultTensor = [];
for (const doc of splitresult) {
    const embedding = await getEmbedding(doc.pageContent);
    resultTensor.push({
        ...doc,
        embedding
    })
}

console.log(resultTensor);




