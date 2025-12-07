const Book = require("../models/Book");
const collectionPromise = require("../config/vectorbd.js")
async function initializedDataForTest() {
    const books = await Book.find({}); 
    
    if (books.length === 0) {
        console.log("No books found in MongoDB to initialize.");
        return;
    }

    const collection = await collectionPromise;
    let idList = [];
    let documents = [];
    let metadatas = [];
    let embeddingList = [];
    for (let i = 0; i < books.length; i++) {
        const book = books[i];
        idList.push(book._id.toString());
        documents.push(
            `${book.bookTitle} by ${book.author}. ${book.description}.Price:${book.price}`
        );
        metadatas.push({
            publisher: book.publisher,
            price: book.price, 
            quantity: book.quantity,
            category: book.bookCategory.join(", ") 
        });
    }
    await collection.add({
        ids: idList,
        // embeddings:embeddingList,
        documents: documents,
        metadatas: metadatas
    });

    console.log(`✅ Successfully added ${idList.length} books to vector DB.`);
}
module.exports = initializedDataForTest;
