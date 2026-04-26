// import { collection } from "./chroma.js";
// import { GoogleGenerativeAI } from "@google/generative-ai";

// // אתחול Gemini
// // בראש הקובץ, איפה שאת יוצרת את genAI
// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// async function searchRelevantChunks(question) {
 
// // בלי "models/", רק השם נטו
// const embedModel = genAI.getGenerativeModel({ model: "embedding-001" }, { apiVersion: "v1" });

//   const embeddingRes = await embedModel.embedContent(question);
  
//   const embedding = embeddingRes.embedding.values;

//   // חיפוש ב-ChromaDB נשאר כמעט אותו דבר
//   const results = await collection.query({
//     queryEmbeddings: [embedding],
//     nResults: 5
//   });

//   return results.documents.flat();
// }

// export async function askQuestion(question) {
//   const relevantChunks = await searchRelevantChunks(question);
//   const context = relevantChunks.join("\n---\n");

//   // יצירת תשובה בעזרת Gemini-1.5-Flash (מהיר וחינמי)
//  const model = genAI.getGenerativeModel({ 
//   model: "gemini-1.5-flash" // השם המלא
// }, { apiVersion: "v1" }); // גם כאן כדאי להוסיף את הגרסה היציבה

//   const prompt = `
// Question:
// ${question}

// Documentation:
// ${context}
//   `;

//   const result = await model.generateContent(prompt);
//   const response = await result.response;
  
//   return response.text();
// }


// import { collection } from "./chroma.js";
// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// export async function askQuestion(question) {
//   // ChromaDB עושה את ה-Embedding לבד מהטקסט
//   const results = await collection.query({
//     queryTexts: [question], 
//     nResults: 5
//   });

//   const context = results.documents.flat().join("\n---\n");
//   const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

//   const prompt = `ענה על השאלה על בסיס המידע הבא בלבד:
//   ${context}
  
//   שאלה: ${question}`;

//   const result = await model.generateContent(prompt);
//   return result.response.text();
// }

// import { collection } from "./chroma.js";
// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// export async function askQuestion(question) {
//   // חיפוש טקסטואלי בתוך המסמכים
//   const results = await collection.query({
//     queryTexts: [question],
//     nResults: 5
//   });

//   const context = results.documents.flat().join("\n---\n");
  
//   // בדיקה אם ה-context ריק או מכיל רק רווחים
//   if (!context || context.trim() === "") {
//     return "לא נמצא מידע רלוונטי במסמכים שהועלו.";
//   }

//   // עדכון המודל לשימוש בגרסה v1 היציבה
//   // בלי אובייקט הגדרות נוסף, פשוט השם נטו
// const model = genAI.getGenerativeModel({ model: "gemini-pro" });

//   const prompt = `ענה על השאלה על בסיס המידע הבא בלבד:
//   ${context}
  
//   שאלה: ${question}`;

//   try {
//     const result = await model.generateContent(prompt);
//     const response = await result.response;
//     return response.text();
//   } catch (error) {
//     console.error("Gemini Error:", error);
//     return "מצטער, אירעה שגיאה בחיבור ל-Gemini. בדקי את הטרמינל.";
//   }
// }

// import { collection } from "./chroma.js";
// import { GoogleGenerativeAI } from "@google/generative-ai";

// console.log("Checking API Key:", process.env.GEMINI_API_KEY ? "Key exists" : "Key is MISSING!");
// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// export async function askQuestion(question) {
//   const results = await collection.query({
//     queryTexts: [question],
//     nResults: 5
//   });

//   const context = results.documents.flat().join("\n---\n");
  
//   if (!context || context.trim() === "") {
//     return "לא נמצא מידע רלוונטי במסמכים שהועלו.";
//   }

//   // הפתרון: שימוש בגרסה v1beta - שם המודל תמיד נמצא
//   // const model = genAI.getGenerativeModel(
//   //   { model: "gemini-1.5-flash" },
//   //   { apiVersion: "v1beta" }
//   // );
//   const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

//   const prompt = `ענה על השאלה על בסיס המידע הבא בלבד:
//   ${context}
  
//   שאלה: ${question}`;

//   try {
//     console.log("מנסה ליצור תשובה דרך v1beta...");
//     const result = await model.generateContent(prompt);
//     return result.response.text();
//   } catch (error) {
//     console.error("Gemini Error:", error);
//     return "שגיאה בחיבור ל-Gemini. בדקי את הטרמינל.";
//   }
// }

import { collection } from "./chroma.js";

export async function askQuestion(question) {
  const apiKey = process.env.GEMINI_API_KEY;

  // שלב א': בדיקה איזה מודלים קיימים עבור המפתח הזה
  try {
    console.log("בודק רשימת מודלים זמינים...");
    const listResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    const listJson = await listResponse.json();
    
    if (listJson.models) {
        console.log("המודלים שמצאתי:");
        listJson.models.forEach(m => console.log(`- ${m.name}`));
    } else {
        console.log("לא הצלחתי למשוך רשימת מודלים:", listJson);
    }
  } catch (e) {
    console.error("שגיאה בבדיקת מודלים:", e);
  }

  // שלב ב': שליפת ההקשר מהמסמכים
  const results = await collection.query({
    queryTexts: [question],
    nResults: 5
  });

  const context = results.documents.flat().join("\n---\n");
  
  if (!context || context.trim() === "") {
    return "לא נמצא מידע רלוונטי במסמכים שהועלו.";
  }

  // שלב ג': ניסיון שליחה עם השם המלא שגוגל לפעמים דורשת
  //const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
  // השתמשי בשם המדויק שמופיע אצלך ברשימה בטרמינל
   const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`;

  const data = {
    contents: [{ parts: [{ text: `הקשר:\n${context}\n\nשאלה: ${question}` }] }]
  };

  try {
    console.log("שולח בקשה למודל gemini-1.5-flash...");
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const json = await response.json();

    if (json.error) {
      console.error("Google API Error:", json.error);
      return `שגיאת גוגל: ${json.error.message}`;
    }

    return json.candidates[0].content.parts[0].text;
  } catch (error) {
    return "שגיאה בתקשורת.";
  }
}