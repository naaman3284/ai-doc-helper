import { useState } from "react";

export default function App() {
  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  // העלאת קובץ
  const handleUpload = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const res = await fetch("http://localhost:5000/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok) {
        setFile(selectedFile.name);
        alert("📄 הקובץ הועלה בהצלחה!");
      } else {
        alert(data.error || "שגיאה בהעלאת הקובץ 😕");
      }
    } catch (err) {
      alert("שגיאה בהעלאת הקובץ 😕");
    } finally {
      setUploading(false);
    }
  };

  // שליחת שאלה
  const handleAsk = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setAnswer("");

    try {
      const res = await fetch("http://localhost:5000/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();
      setAnswer(data.answer || "לא נמצאה תשובה מתאימה 😅");
    } catch (err) {
      setAnswer("שגיאה בעת שליחת הבקשה לשרת 😕");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 flex flex-col items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-3xl p-8 max-w-lg w-full text-center border border-pink-200">
        <h1 className="text-3xl font-bold text-pink-600 mb-4">
          🤖 AI Helper for Documentation
        </h1>
        <p className="text-gray-600 mb-6">
          העלי קובץ דוקומנטציה ושאלי כל שאלה 💡
        </p>

        {/* העלאת קובץ */}
        <div className="mb-4">
          <label className="block mb-2 text-gray-700 font-medium">
            בחרי קובץ להעלאה:
          </label>
          <input
            type="file"
            accept=".txt,.md,.js,.py,.cs,.json,.html"
            onChange={handleUpload}
            disabled={uploading}
            className="block w-full text-sm text-gray-700 border border-purple-200 rounded-lg cursor-pointer bg-purple-50 hover:bg-purple-100 focus:outline-none"
          />
          {file && (
            <p className="text-green-600 mt-2 text-sm">
              ✅ {file} הועלה בהצלחה!
            </p>
          )}
        </div>

        {/* שאלה */}
        <textarea
          className="w-full h-24 p-3 rounded-xl border-2 border-purple-200 focus:outline-none focus:border-purple-400 resize-none"
          placeholder="לדוגמה: איך מייצרים טוקן זמני?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <button
          onClick={handleAsk}
          disabled={loading}
          className="mt-4 bg-gradient-to-r from-pink-400 to-purple-400 text-white font-semibold px-6 py-2 rounded-full hover:opacity-90 transition disabled:opacity-60"
        >
          {loading ? "טוען..." : "שאלי את ה-AI"}
        </button>

        {answer && (
          <div className="mt-6 text-left bg-purple-50 border border-purple-200 rounded-xl p-4 text-gray-700">
            <strong className="text-purple-600">תשובה:</strong>
            <p className="mt-2 whitespace-pre-line">{answer}</p>
          </div>
        )}
      </div>

      <footer className="mt-6 text-gray-500 text-sm">
        נבנה באהבה 💕 על ידי נעמה
      </footer>
    </div>
  );
}
