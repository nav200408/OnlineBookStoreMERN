require("dotenv").config();
const { ChromaClient } = require('chromadb')
const {GoogleGeminiEmbeddingFunction} = require('@chroma-core/google-gemini');

const client = new ChromaClient({ path: "http://localhost:8000" });


const collection = client.getOrCreateCollection({
    name: "books_db",
    embeddingFunction: new GoogleGeminiEmbeddingFunction({
        apiKey: process.env.GEMINI,
        taskType: "RETRIEVAL_QUERY",
        modelName:"gemini-embedding-001"
    })
});

module.exports = collection;



