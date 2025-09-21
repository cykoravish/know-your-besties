"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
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

type Answer = {
  _id: string;
  responses: Record<string, string>;
  submittedAt?: string;
};

export default function ResultsPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedResponse, setSelectedResponse] = useState<number>(0);

  useEffect(() => {
    if (!id) return;
    async function fetchResults() {
      try {
        const res = await fetch(`/api/results/${id}`);
        const data = await res.json();
        setQuestions(data.questionnaire.questions || []);
        setAnswers(data.answers || []);
      } catch (err) {
        console.error('Failed to fetch results:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchResults();
  }, [id]);

  if (loading) {
    return (
      <main className={`min-h-screen bg-gradient-to-br from-yellow-100 to-yellow-300 flex items-center justify-center p-4 ${poppins.className}`}>
        <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
          <div className="animate-spin w-8 h-8 border-4 border-yellow-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-amber-800 font-medium">Results load ho rahe hai...</p>
        </div>
      </main>
    );
  }

  // No answers state
  if (answers.length === 0) {
    return (
      <main className={`min-h-screen bg-gradient-to-br from-yellow-100 to-yellow-300 flex items-center justify-center p-4 ${poppins.className}`}>
        <div className="bg-white rounded-2xl p-6 text-center shadow-lg max-w-sm mx-auto">
          <div className="text-6xl mb-4">😴</div>
          <h2 className="text-xl font-bold text-amber-900 mb-2">
            Abhi Koi Jawab Nahi Aaya
          </h2>
          <p className="text-amber-700 text-sm mb-4">
            Bestie ko quiz link bheja hai? Wait karo, jawab aa jayenge!
          </p>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <p className="text-xs text-yellow-800">
              💡 <strong>Tip:</strong> Quiz link share karo aur bestie ko complete karne ko kaho
            </p>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-yellow-500 text-white rounded-lg text-sm hover:bg-yellow-400 font-medium"
          >
            🔄 Refresh Karo
          </button>
        </div>
      </main>
    );
  }

  const currentAnswer = answers[selectedResponse];
  const answeredQuestions = questions.filter(q => currentAnswer?.responses[q._id]);
  const completionRate = (answeredQuestions.length / questions.length) * 100;

  return (
    <main className={`min-h-screen bg-gradient-to-br from-yellow-100 to-yellow-300 pb-6 ${poppins.className}`}>
      <div className="max-w-md mx-auto p-4">
        
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-4 text-center">
          <h1 className="text-lg sm:text-xl font-bold text-amber-900 mb-2">
            Bestie Ke Jawab! 🎉
          </h1>
          <p className="text-sm text-amber-700 mb-3">
            Dekho kitna jaante hai tumhe
          </p>
          
          {/* Stats */}
          <div className="flex justify-center gap-4 text-xs">
            <div className="bg-green-100 px-3 py-1 rounded-full">
              <span className="text-green-800 font-medium">
                {answers.length} Response{answers.length > 1 ? 's' : ''}
              </span>
            </div>
            <div className="bg-blue-100 px-3 py-1 rounded-full">
              <span className="text-blue-800 font-medium">
                {Math.round(completionRate)}% Complete
              </span>
            </div>
          </div>
        </div>

        {/* Response Selector */}
        {answers.length > 1 && (
          <div className="bg-white rounded-2xl shadow-md p-4 mb-4">
            <p className="text-sm font-semibold text-gray-800 mb-3">
              Kaunsa Response Dekho:
            </p>
            <div className="flex gap-2 overflow-x-auto">
              {answers.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedResponse(i)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedResponse === i
                      ? 'bg-yellow-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Response {i + 1}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Progress */}
        <div className="bg-white rounded-2xl shadow-md p-4 mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-800">Completion</span>
            <span className="text-sm text-gray-600">{answeredQuestions.length}/{questions.length}</span>
          </div>
          <div className="bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-green-400 to-green-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        {/* Questions & Answers */}
        <div className="space-y-4">
          {questions.map((q, index) => {
            const userAnswer = currentAnswer?.responses[q._id];
            const isAnswered = Boolean(userAnswer);
            
            return (
              <div 
                key={q._id} 
                className={`bg-white rounded-2xl shadow-md p-4 border-l-4 ${
                  isAnswered 
                    ? 'border-green-500' 
                    : 'border-gray-300'
                }`}
              >
                {/* Question */}
                <div className="flex items-start gap-3 mb-3">
                  <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    isAnswered 
                      ? 'bg-green-500 text-white' 
                      : 'bg-gray-300 text-gray-600'
                  }`}>
                    {index + 1}
                  </div>
                  <p className="font-semibold text-gray-900 text-sm leading-relaxed flex-1">
                    {q.text}
                  </p>
                </div>

                {/* Answer */}
                <div className="ml-9">
                  {isAnswered ? (
                    <div className="space-y-2">
                      {/* Answer content */}
                      <div className={`p-3 rounded-lg ${
                        q.type === 'yesno' 
                          ? userAnswer === 'Yes' 
                            ? 'bg-green-50 border border-green-200' 
                            : 'bg-red-50 border border-red-200'
                          : 'bg-blue-50 border border-blue-200'
                      }`}>
                        <div className="flex items-center gap-2">
                          {q.type === 'yesno' && (
                            <span className="text-lg">
                              {userAnswer === 'Yes' ? '✅' : '❌'}
                            </span>
                          )}
                          {q.type !== 'yesno' && (
                            <span className="text-lg">💬</span>
                          )}
                          <p className={`font-medium text-sm ${
                            q.type === 'yesno' 
                              ? userAnswer === 'Yes' 
                                ? 'text-green-800' 
                                : 'text-red-800'
                              : 'text-blue-800'
                          }`}>
                            {userAnswer}
                          </p>
                        </div>
                      </div>
                      
                      {/* Answer type indicator */}
                      <p className="text-xs text-green-600 font-medium">
                        ✅ Jawab Diya
                      </p>
                    </div>
                  ) : (
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">😶</span>
                        <p className="text-sm text-gray-600 font-medium">
                          Jawab Nahi Diya
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="mt-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl shadow-md p-4 border border-purple-200">
          <h3 className="font-bold text-purple-900 text-sm mb-3 text-center">
            📊 Summary
          </h3>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-white rounded-lg p-3">
              <div className="text-xl font-bold text-green-600">
                {answeredQuestions.length}
              </div>
              <div className="text-xs text-gray-600">
                Answered
              </div>
            </div>
            <div className="bg-white rounded-lg p-3">
              <div className="text-xl font-bold text-red-600">
                {questions.length - answeredQuestions.length}
              </div>
              <div className="text-xs text-gray-600">
                Skipped
              </div>
            </div>
          </div>
          
          <div className="mt-3 text-center">
            <p className="text-sm text-purple-800">
              {completionRate === 100 
                ? "🎉 Sab kuch answer diya! Perfect bestie hai!" 
                : completionRate >= 70 
                  ? "👏 Accha jaanta hai tumhe!" 
                  : completionRate >= 40 
                    ? "😊 Theek thaak pata hai" 
                    : "🤔 Aur jaanna padega tumhe!"
              }
            </p>
          </div>
        </div>

        {/* Refresh Button */}
        <div className="mt-4 text-center">
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-yellow-500 text-white rounded-full text-sm hover:bg-yellow-400 font-medium shadow-md"
          >
            🔄 Refresh Karo
          </button>
        </div>
      </div>
    </main>
  );
}