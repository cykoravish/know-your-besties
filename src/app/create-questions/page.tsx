// app/create-question/page.tsx
"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Poppins } from "next/font/google";

const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["400", "600", "700"] 
});

type QuestionType = "mcq" | "yesno" | "open";

type Question = {
  type: QuestionType;
  text: string;
  options?: string[];
};

export default function CreateQuestionPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQ, setCurrentQ] = useState<Question>({
    type: "mcq",
    text: "",
    options: [""],
  });
  const [links, setLinks] = useState<{ share?: string; results?: string }>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  // const handleBackButton = () => {
  //   if (showPopup) {
  //     setShowPopup(false);
  //     return;
  //   }
  // };

  const handleAddOption = () => {
    setCurrentQ((prev) => ({
      ...prev,
      options: [...(prev.options || []), ""],
    }));
  };

  const handleSaveQuestion = () => {
    if (!currentQ.text.trim()) return;
    
    // For MCQ, check if at least one non-empty option exists
    if (currentQ.type === "mcq") {
      const validOptions = currentQ.options?.filter(opt => opt.trim()) || [];
      if (validOptions.length === 0) {
        toast.error("MCQ ke liye kam se kam ek option add karo!");
        return;
      }
      // Save only non-empty options
      setQuestions((prev) => [...prev, { ...currentQ, options: validOptions }]);
    } else {
      setQuestions((prev) => [...prev, currentQ]);
    }
    
    setCurrentQ({ type: "mcq", text: "", options: [""] });
  };

  const handleGenerateLink = async () => {
    if (isGenerating || links.share) return;
    
    setIsGenerating(true);
    try {
      const res = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(questions),
      });
      const data = await res.json();
      setLinks({
        share: data.shareLink,
        results: data.resultsLink,
      });
      setShowPopup(true);
    } catch (err) {
      console.error(err);
      toast.error("Link nahi bana!");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = async (text: string, type: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        toast.success(`${type} copy ho gaya!`);
      } else {
        // Fallback for older browsers or non-HTTPS
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
        toast.success(`${type} copy ho gaya!`);
      }
    } catch (err) {
      console.error('Copy failed:', err);
      toast.error("Copy nahi hua! Link manually select karke copy karo");
    }
  };

  // Handle popup close with escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showPopup) {
        setShowPopup(false);
      }
    };

    if (showPopup) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden'; // Prevent background scroll
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [showPopup]);

  return (
    <main className={`min-h-screen bg-gradient-to-br from-yellow-100 to-yellow-300 p-4 ${poppins.className}`}>
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-4">
        
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-amber-900 mb-2">
            Questions Banao
          </h1>
          <p className="text-sm text-amber-700">
            Bestie ke liye sawaal tayar karo
          </p>
        </div>

        {/* Question Type */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            Question Type
          </label>
          <select
            value={currentQ.type}
            onChange={(e) =>
              setCurrentQ({
                type: e.target.value as QuestionType,
                text: "",
                options: e.target.value === "mcq" ? [""] : [],
              })
            }
            disabled={!!links.share}
            className="w-full p-3 rounded-lg border border-yellow-300 focus:outline-none focus:border-yellow-500 text-sm disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
          >
            <option value="mcq">Multiple Choice</option>
            <option value="yesno">Haan / Nahi</option>
            <option value="open">Khula Jawab</option>
          </select>
        </div>

        {/* Question Input */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            Sawal Likho
          </label>
          <input
            type="text"
            value={currentQ.text}
            onChange={(e) => setCurrentQ({ ...currentQ, text: e.target.value })}
            placeholder="Apna sawal yahan likho..."
            disabled={!!links.share}
            className="w-full p-3 rounded-lg border border-yellow-300 focus:outline-none focus:border-yellow-500 text-sm disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
          />
        </div>

        {/* MCQ Options */}
        {currentQ.type === "mcq" && (
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-800 mb-2">
              Options
            </label>
            {currentQ.options?.map((opt, i) => (
              <input
                key={i}
                type="text"
                value={opt}
                onChange={(e) => {
                  const newOpts = [...(currentQ.options || [])];
                  newOpts[i] = e.target.value;
                  setCurrentQ({ ...currentQ, options: newOpts });
                }}
                placeholder={`Option ${i + 1}`}
                disabled={!!links.share}
                className="w-full p-2 rounded-lg border border-yellow-200 focus:outline-none focus:border-yellow-400 mb-2 text-sm disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
              />
            ))}
            <button
              onClick={handleAddOption}
              disabled={!!links.share}
              className="px-4 py-2 bg-yellow-400 text-yellow-900 font-medium rounded-lg text-sm hover:bg-yellow-300 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
            >
              Option Add Karo
            </button>
          </div>
        )}

        {/* Question Type Info */}
        {currentQ.type === "yesno" && (
          <p className="text-gray-600 text-sm mb-4 bg-gray-50 p-3 rounded-lg">
            Yeh <strong>Haan/Nahi</strong> wala sawal hoga
          </p>
        )}

        {currentQ.type === "open" && (
          <p className="text-gray-600 text-sm mb-4 bg-gray-50 p-3 rounded-lg">
            Isme apna jawab likh sakte hai
          </p>
        )}

        {/* Save Button */}
        <button
          onClick={handleSaveQuestion}
          disabled={!currentQ.text.trim() || !!links.share}
          className="w-full py-3 bg-yellow-500 text-white font-semibold rounded-lg hover:bg-yellow-400 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed text-sm"
        >
          {links.share ? "Quiz Ban Gaya!" : "Sawal Save Karo"}
        </button>

        {/* Questions List */}
        {questions.length > 0 && (
          <div className="mt-6">
            <h3 className="font-bold text-amber-900 mb-3 text-sm">
              Tumhare Questions ({questions.length})
            </h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {questions.map((q, i) => (
                <div
                  key={i}
                  className="p-3 bg-yellow-50 rounded-lg border border-yellow-200 text-xs"
                >
                  <span className="font-medium text-gray-900">
                    {i + 1}. {q.text}
                  </span>
                  <span className="text-gray-500 ml-2">({q.type})</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Generate Link */}
        {questions.length > 0 && !links.share && (
          <button
            onClick={handleGenerateLink}
            disabled={isGenerating}
            className="w-full py-3 mt-4 bg-amber-600 text-white font-semibold rounded-lg hover:bg-amber-500 disabled:bg-gray-400 text-sm"
          >
            {isGenerating ? "Link Ban Raha Hai..." : "Link Banao"}
          </button>
        )}

        {/* Show Links Available Button */}
        {links.share && !showPopup && (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-center">
            <p className="text-sm font-medium text-green-800 mb-2">
              Links tayar hai!
            </p>
            <button
              onClick={() => setShowPopup(true)}
              className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm hover:bg-green-400"
            >
              Links Dekho
            </button>
          </div>
        )}

      </div>

      {/* Popup Modal */}
      {showPopup && links.share && (
        <div 
          className="fixed inset-0 flex items-center justify-center p-4 z-50"
          style={{ 
            background: "rgba(251, 191, 36, 0.3)",
            backdropFilter: "blur(4px)"
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowPopup(false);
            }
          }}
        >
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-4 w-full max-w-sm max-h-[85vh] overflow-y-auto shadow-2xl border border-yellow-200 relative">
            
            {/* Close X button */}
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-3 right-3 w-8 h-8 bg-yellow-200 hover:bg-yellow-300 rounded-full flex items-center justify-center text-yellow-800 font-bold text-lg"
            >
              ×
            </button>

            <div className="text-center mb-4 pr-8">
              <h3 className="text-lg font-bold text-amber-900 mb-2">
                Links Tayar Hai!
              </h3>
              <p className="text-sm text-amber-700">
                Dono links save kar lo future ke liye
              </p>
            </div>

            {/* Share Link */}
            <div className="mb-4 p-3 bg-blue-50 border-2 border-blue-200 rounded-xl">
              <p className="font-semibold text-blue-900 mb-2 text-sm">
                🔗 Bestie ko bhejo (Quiz Link)
              </p>
              <div className="bg-white p-2 rounded-lg border text-xs text-gray-700 mb-3 break-all font-mono">
                {window.location.origin + links.share}
              </div>
              <button
                onClick={() => copyToClipboard(window.location.origin + links.share, "Quiz link")}
                className="w-full py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-400 font-medium"
              >
                📋 Copy Quiz Link
              </button>
            </div>

            {/* Results Link */}
            <div className="mb-4 p-3 bg-green-50 border-2 border-green-200 rounded-xl">
              <p className="font-semibold text-green-900 mb-2 text-sm">
                👀 Jawab dekho yahan (Results Link)
              </p>
              <p className="text-xs text-green-700 mb-2 bg-green-100 p-2 rounded">
                💡 <strong>Tip:</strong> Jab bestie quiz complete kar le, tab is link ko khol ke unke jawab dekh lena
              </p>
              <div className="bg-white p-2 rounded-lg border text-xs text-gray-700 mb-3 break-all font-mono">
                {window.location.origin + links.results}
              </div>
              <button
                onClick={() => copyToClipboard(window.location.origin + links.results, "Results link")}
                className="w-full py-2 bg-green-500 text-white rounded-lg text-sm hover:bg-green-400 font-medium"
              >
                📋 Copy Results Link
              </button>
            </div>

            {/* Instructions */}
            <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-3 mb-4">
              <p className="text-xs text-yellow-800 text-center">
                <strong>Kaise use kare:</strong><br/>
                1️⃣ Quiz link copy karke bestie ko bhejo<br/>
                2️⃣ Results link apne paas save kar lo<br/>
                3️⃣ Bestie ke jawab ka wait karo! 😊
              </p>
            </div>

            {/* Bottom actions */}
            <div className="flex gap-2">
              <button
                onClick={() => setShowPopup(false)}
                className="flex-1 py-2 bg-yellow-500 text-yellow-900 rounded-lg text-sm hover:bg-yellow-400 font-semibold"
              >
                ✅ Ho Gaya
              </button>
              <button
                onClick={() => {
                  // Create new quiz
                  setQuestions([]);
                  setLinks({});
                  setShowPopup(false);
                  setCurrentQ({ type: "mcq", text: "", options: [""] });
                }}
                className="flex-1 py-2 bg-amber-500 text-white rounded-lg text-sm hover:bg-amber-400 font-semibold"
              >
                🆕 Naya Quiz
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}