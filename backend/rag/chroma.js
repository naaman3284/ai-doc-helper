// import { ChromaClient } from "chromadb";

// // כאן אנחנו מגדירים ללקוח לעבוד מול שרת מקומי בזיכרון או בתיקייה
// const client = new ChromaClient({
//     path: "http://localhost:8000" // זה ברירת המחדל, אבל...
// });

// /* הערה חשובה: אם את לא רוצה להריץ שרת נפרד בטרמינל (chroma run), 
//   בגרסת ה-JS של Chroma חייב להיות שרת רץ ברקע. 
// */

// export const collection = await client.getOrCreateCollection({
//   name: "docs"
// });


import { ChromaClient } from "chromadb";

const client = new ChromaClient({
    path: "http://127.0.0.1:8000"
});

// פונקציית דמי שלא עושה כלום כדי להשקיט את השגיאה
const emptyEmbedder = {
    generate: async (texts) => Array(texts.length).fill(Array(768).fill(0))
};

export const collection = await client.getOrCreateCollection({
    name: "ai_docs",
    embeddingFunction: emptyEmbedder
});