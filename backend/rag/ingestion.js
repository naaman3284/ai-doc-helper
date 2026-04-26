// import { collection } from "./chroma.js";
// import { v4 as uuidv4 } from "uuid";
// import { GoogleGenerativeAI } from "@google/generative-ai";

// // אתחול Gemini (וודאי שהוספת GEMINI_API_KEY ל-.env)
// // בראש הקובץ, איפה שאת יוצרת את genAI
// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// function chunkText(text, chunkSize = 500, overlap = 100) {
//   const chunks = [];
//   for (let i = 0; i < text.length; i += chunkSize - overlap) {
//     chunks.push(text.slice(i, i + chunkSize));
//   }
//   return chunks;
// }

// export async function addDocument(text, fileName) {
//   const chunks = chunkText(text);
  
//   // שימוש בפורמט האובייקט המלא - זה הכי בטוח בגרסה 0.24.1
// const model = genAI.getGenerativeModel({ model: "embedding-001" }, { apiVersion: "v1" });
//   for (const chunk of chunks) {
//     // יצירת ה-Embedding
//     const result = await model.embedContent(chunk);
//     const embedding = result.embedding.values;

//     await collection.add({
//       ids: [uuidv4()],
//       embeddings: [embedding], // כאן נכנס המערך של גוגל
//       documents: [chunk],
//       metadatas: [{ fileName }]
//     });
//   }
// }




// import { collection } from "./chroma.js";
// import { v4 as uuidv4 } from "uuid";

// // כאן אין צורך בגוגל בשלב ההעלאה
// export async function addDocument(text, fileName) {
//   const chunks = text.match(/[^.!?]+[.!?]+/g) || [text]; // חלוקה פשוטה למשפטים
  
//   await collection.add({
//     ids: chunks.map(() => uuidv4()),
//     documents: chunks,
//     metadatas: chunks.map(() => ({ fileName }))
//   });
// }


import { collection } from "./chroma.js";
import { v4 as uuidv4 } from "uuid";

export async function addDocument(text, fileName) {
  const chunks = text.split('\n').filter(line => line.trim().length > 0);
  
  await collection.add({
    ids: chunks.map(() => uuidv4()),
    documents: chunks,
    metadatas: chunks.map(() => ({ fileName }))
  });
  console.log("✅ הנתונים נשמרו בהצלחה!");
}