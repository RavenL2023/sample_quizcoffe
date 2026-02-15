"use client";

import { useState } from "react";
import { questions, personalities, PersonalityType } from "./quizData";

type Screen = "start" | "quiz" | "result";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityType[]>([]);

  const handleStart = () => {
    setScreen("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
  };

  const handleAnswer = (type: PersonalityType) => {
    const newAnswers = [...answers, type];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("result");
    }
  };

  const calculateResults = () => {
    const counts: Record<PersonalityType, number> = { bold: 0, cozy: 0, sweet: 0 };
    answers.forEach((type) => counts[type]++);
    const total = answers.length;

    const results = (Object.keys(counts) as PersonalityType[])
      .map((type) => ({
        type,
        percentage: Math.round((counts[type] / total) * 100),
        ...personalities[type],
      }))
      .sort((a, b) => b.percentage - a.percentage);

    return results;
  };

  // Start Screen
  if (screen === "start") {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-lg text-center">
          <div className="rounded-2xl border border-white/10 bg-[#151515] p-10">
            <div className="mx-auto mb-8 h-1 w-24 rounded-full bg-gradient-to-r from-[#FF4444] via-[#FF8844] to-[#FFAA00]" />
            <h1 className="mb-4 text-4xl font-bold tracking-tight">
              Coffee Personality Quiz
            </h1>
            <p className="mb-8 text-lg text-zinc-400">
              5개의 질문으로 알아보는 나만의 커피 성격
            </p>
            <button
              onClick={handleStart}
              className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#FF4444] via-[#FF8844] to-[#FFAA00] px-8 py-4 text-lg font-semibold text-white transition-opacity hover:opacity-90"
            >
              시작하기
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Screen
  if (screen === "quiz") {
    const q = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-lg">
          <div className="rounded-2xl border border-white/10 bg-[#151515] p-10">
            <div className="mx-auto mb-6 h-1 w-full rounded-full bg-gradient-to-r from-[#FF4444] via-[#FF8844] to-[#FFAA00]" />

            {/* Progress */}
            <div className="mb-2 text-sm font-medium text-zinc-400">
              Question {currentQuestion + 1} of {questions.length}
            </div>
            <div className="mb-8 h-1 w-full rounded-full bg-white/10">
              <div
                className="h-1 rounded-full bg-gradient-to-r from-[#FF4444] via-[#FF8844] to-[#FFAA00] transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Question */}
            <h2 className="mb-8 text-2xl font-bold">{q.question}</h2>

            {/* Answers */}
            <div className="flex flex-col gap-3">
              {q.answers.map((answer, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(answer.type)}
                  className="cursor-pointer rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-left text-lg transition-all hover:border-[#FF8844]/50 hover:bg-white/10"
                >
                  {answer.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Result Screen
  const results = calculateResults();

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-lg">
        <div className="rounded-2xl border border-white/10 bg-[#151515] p-10">
          <div className="mx-auto mb-6 h-1 w-full rounded-full bg-gradient-to-r from-[#FF4444] via-[#FF8844] to-[#FFAA00]" />

          <h2 className="mb-2 text-3xl font-bold">당신의 커피 성격은?</h2>
          <p className="mb-8 text-zinc-400">모든 성격 유형의 비율을 확인하세요</p>

          <div className="flex flex-col gap-6">
            {results.map((result, i) => (
              <div key={result.type}>
                {/* Personality name + percentage */}
                <div className="mb-2 flex items-baseline justify-between">
                  <span className={`text-xl font-bold ${i === 0 ? "text-[#FFAA00]" : "text-zinc-300"}`}>
                    {result.name}
                  </span>
                  <span className={`text-2xl font-bold ${i === 0 ? "text-[#FFAA00]" : "text-zinc-500"}`}>
                    {result.percentage}%
                  </span>
                </div>

                {/* Bar */}
                <div className="mb-2 h-2 w-full rounded-full bg-white/10">
                  <div
                    className={`h-2 rounded-full transition-all duration-700 ${
                      i === 0
                        ? "bg-gradient-to-r from-[#FF4444] via-[#FF8844] to-[#FFAA00]"
                        : "bg-zinc-600"
                    }`}
                    style={{ width: `${result.percentage}%` }}
                  />
                </div>

                {/* Coffee recommendation */}
                <div className="text-sm text-zinc-400">
                  <span className="font-medium text-zinc-300">{result.coffee}</span>
                  {" — "}
                  {result.tagline}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleStart}
            className="mt-10 w-full cursor-pointer rounded-xl border border-white/10 bg-white/5 px-8 py-4 text-lg font-semibold transition-all hover:border-[#FF8844]/50 hover:bg-white/10"
          >
            다시 하기
          </button>
        </div>
      </div>
    </div>
  );
}
