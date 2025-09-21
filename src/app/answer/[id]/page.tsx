"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { Poppins } from "next/font/google";

const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["400", "600", "700"] 
});

type Question = {
  _id: string;
  type: "mcq" | "yesno" | "open";
  text: string;
  options?: string[];
};

export default function AnswerPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    async function fetchData() {
      try {
        const res = await fetch(`/api/questions/${id}`);
        const data = await res.json();
        setQuestions(data.questions);
      } catch (err) {
        console.error("error: ", err)
        toast.error("Questions load nahi hue!");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  const handleChange = (qid: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [qid]: value }));
  };

  const handleSubmit = async () => {
    if (isSubmitting || isSubmitted) return;
    
    // Check if at least one question is answered
    if (answeredCount === 0) {
      toast.error("Kam se kam ek question ka jawab do!");
      return;
    }

    setIsSubmitting(true);
    try {
      await fetch(`/api/answers/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      setIsSubmitted(true);
      toast.success("Jawab submit ho gaye! 🎉");
    } catch {
      toast.error("Submit nahi hua, phir try karo!");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className={`min-h-screen bg-gradient-to-br from-yellow-100 to-yellow-300 flex items-center justify-center p-4 ${poppins.className}`}>
        <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
          <div className="animate-spin w-8 h-8 border-4 border-yellow-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-amber-800 font-medium">Questions load ho rahe hai...</p>
        </div>
      </main>
    );
  }

  if (isSubmitted) {
    return (
      <main className={`min-h-screen bg-gradient-to-br from-green-100 to-green-300 flex items-center justify-center p-4 ${poppins.className}`}>
        <div className="bg-white rounded-2xl p-6 text-center shadow-lg max-w-sm mx-auto">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-xl font-bold text-green-800 mb-2">
            Jawab Submit Ho Gaye!
          </h2>
          <p className="text-green-700 text-sm mb-4">
            Tumhare friend ko results mil jayenge
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
            <p className="text-xs text-green-700">
              Quiz banane wale ko batao ki tumne complete kar diya hai! 😊
            </p>
          </div>
          
          {/* Call to Action */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800 font-medium mb-3">
              Tumhe bhi mazaa aaya? 
            </p>
            <p className="text-xs text-yellow-700 mb-3">
              Apne bestie ke liye bhi aise hi questions bana sakte ho!
            </p>
            <button
              onClick={() => window.location.href = '/'}
              className="w-full py-2 bg-yellow-500 text-white rounded-lg text-sm hover:bg-yellow-400 font-medium"
            >
              🔥 Apna Quiz Banao
            </button>
          </div>
        </div>
      </main>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = questions.length;

  return (
    <main className={`min-h-screen bg-gradient-to-br from-yellow-100 to-yellow-300 pb-20 ${poppins.className}`}>
      <div className="max-w-md mx-auto p-4">
        
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-4 text-center">
          <h1 className="text-lg sm:text-xl font-bold text-amber-900 mb-2">
            Bestie Quiz Time! 🤔
          </h1>
          <p className="text-sm text-amber-700 mb-3">
            Tumhare friend ne quiz banaya hai
          </p>
          
          {/* Progress */}
          <div className="bg-yellow-100 rounded-full p-1">
            <div 
              className="bg-yellow-500 rounded-full h-2 transition-all duration-300"
              style={{ width: `${(answeredCount / totalQuestions) * 100}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-600 mt-2">
            {answeredCount}/{totalQuestions} questions complete
          </p>
        </div>

        {/* Questions */}
        <div className="space-y-4">
          {questions.map((q, index) => (
            <div key={q._id} className="bg-white rounded-2xl shadow-md p-4">
              
              {/* Question Header */}
              <div className="flex items-start gap-3 mb-3">
                <div className="flex-shrink-0 w-6 h-6 bg-yellow-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  {index + 1}
                </div>
                <p className="font-semibold text-gray-900 text-sm leading-relaxed flex-1">
                  {q.text}
                </p>
              </div>

              {/* MCQ Options */}
              {q.type === "mcq" && (
                <div className="space-y-2 ml-9">
                  {q.options?.map((opt, i) => (
                    <label key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-yellow-50 cursor-pointer">
                      <input
                        type="radio"
                        name={q._id}
                        value={opt}
                        checked={answers[q._id] === opt}
                        onChange={(e) => handleChange(q._id, e.target.value)}
                        className="w-4 h-4 text-yellow-500 focus:ring-yellow-400"
                      />
                      <span className="text-sm text-gray-800">{opt}</span>
                    </label>
                  ))}
                </div>
              )}

              {/* Yes/No Options */}
              {q.type === "yesno" && (
                <div className="flex gap-3 ml-9">
                  {[
                    { value: "Yes", label: "Haan", color: "bg-green-500" },
                    { value: "No", label: "Nahi", color: "bg-red-500" }
                  ].map((opt) => (
                    <label key={opt.value} className="flex-1">
                      <input
                        type="radio"
                        name={q._id}
                        value={opt.value}
                        checked={answers[q._id] === opt.value}
                        onChange={(e) => handleChange(q._id, e.target.value)}
                        className="sr-only"
                      />
                      <div className={`p-3 rounded-lg text-center text-white font-medium text-sm cursor-pointer transition-all ${
                        answers[q._id] === opt.value 
                          ? opt.color 
                          : 'bg-gray-300 hover:bg-gray-400'
                      }`}>
                        {opt.label}
                      </div>
                    </label>
                  ))}
                </div>
              )}

              {/* Open Text */}
              {q.type === "open" && (
                <div className="ml-9">
                  <textarea
                    value={answers[q._id] || ''}
                    onChange={(e) => handleChange(q._id, e.target.value)}
                    className="w-full p-3 border border-yellow-300 rounded-lg focus:outline-none focus:border-yellow-500 text-sm resize-none"
                    placeholder="Yahan apna jawab likho..."
                    rows={3}
                  />
                </div>
              )}

              {/* Answered indicator */}
              {answers[q._id] && (
                <div className="ml-9 mt-2 text-xs text-green-600 font-medium">
                  ✅ Answered
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Fixed Submit Button */}
      <div className="fixed bottom-0 left-0 w-full bg-gradient-to-r from-yellow-200 to-yellow-300 border-t-2 border-yellow-400 p-4 shadow-lg">
        <div className="max-w-md mx-auto">
          <button
            onClick={handleSubmit}
            disabled={isSubmitting || answeredCount === 0}
            className={`w-full py-3 font-bold rounded-full text-sm transition-all shadow-md ${
              answeredCount === totalQuestions
                ? 'bg-green-500 text-white hover:bg-green-400 shadow-lg'
                : 'bg-yellow-500 text-white hover:bg-yellow-400'
            } disabled:bg-gray-300 disabled:text-gray-500`}
          >
            {isSubmitting 
              ? "Submit Ho Raha Hai..." 
              : answeredCount === totalQuestions
                ? "🎯 Submit Kar Do!"
                : `Submit Karo (${answeredCount}/${totalQuestions})`
            }
          </button>
        </div>
      </div>
    </main>
  );
}