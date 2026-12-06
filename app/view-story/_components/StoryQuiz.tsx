"use client";

import React, { useState } from "react";

type QuizQuestion = {
  question: string;
  options: string[];
  answerIndex: number;
};

type StoryQuizProps = {
  story: string;
  ageGroup?: string | null;
};

function StoryQuiz({ story, ageGroup }: StoryQuizProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const startQuiz = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/story-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ story, ageGroup }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "The quiz could not be loaded. Please try again.");
      }

      setQuestions(result.questions);
      setQuestionIndex(0);
      setSelectedOption(null);
      setScore(0);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The quiz could not be loaded. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const chooseOption = (optionIndex: number) => {
    const question = questions[questionIndex];
    if (selectedOption !== null || !question) return;

    setSelectedOption(optionIndex);
    if (optionIndex === question.answerIndex) {
      setScore((currentScore) => currentScore + 1);
    }
  };

  const advance = () => {
    setQuestionIndex((currentIndex) => currentIndex + 1);
    setSelectedOption(null);
  };

  const currentQuestion = questions[questionIndex];
  const isFinished = questions.length > 0 && questionIndex >= questions.length;

  return (
    <div className="flex h-full min-h-0 flex-col overflow-y-auto rounded-xl bg-amber-50 p-4 text-slate-800 sm:p-6">
      <div className="mb-3 text-center">
        <p className="text-sm font-bold uppercase tracking-wide text-amber-700">
          Story Detective
        </p>
        <h2 className="mt-1 text-2xl font-extrabold text-primary sm:text-3xl">
          {isFinished ? "Great reading!" : "Story Quiz"}
        </h2>
      </div>

      {!questions.length && (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
          <p className="max-w-sm text-base leading-relaxed sm:text-lg">
            Ready to test your story memory? Answer five fun questions and see
            how many you get right!
          </p>
          {error && (
            <p className="text-sm text-red-700" role="alert">
              {error}
            </p>
          )}
          <button
            type="button"
            className="rounded-full bg-primary px-6 py-3 font-bold text-white transition hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
            onClick={startQuiz}
            disabled={isLoading}
          >
            {isLoading ? "Making your quiz..." : error ? "Try again" : "Play the quiz"}
          </button>
        </div>
      )}

      {currentQuestion && (
        <div className="flex flex-1 flex-col">
          <p className="mb-2 text-center text-sm font-semibold text-slate-600">
            Question {questionIndex + 1} of {questions.length}
          </p>
          <p className="mb-4 text-center text-lg font-bold leading-snug sm:text-xl">
            {currentQuestion.question}
          </p>
          <div className="grid gap-2">
            {currentQuestion.options.map((option, index) => {
              const isCorrect = index === currentQuestion.answerIndex;
              const isSelected = selectedOption === index;
              const answerStyle =
                selectedOption === null
                  ? "border-slate-200 bg-white hover:border-primary"
                  : isCorrect
                    ? "border-green-600 bg-green-100 text-green-900"
                    : isSelected
                      ? "border-red-500 bg-red-100 text-red-900"
                      : "border-slate-200 bg-white opacity-70";

              return (
                <button
                  key={`${questionIndex}-${index}`}
                  type="button"
                  className={`rounded-lg border-2 px-3 py-2 text-left text-sm font-medium transition sm:text-base ${answerStyle}`}
                  onClick={() => chooseOption(index)}
                  disabled={selectedOption !== null}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="mt-3 text-center" aria-live="polite">
              <p className="font-bold">
                {selectedOption === currentQuestion.answerIndex
                  ? "That’s right! Nice work."
                  : `Not quite! The answer is: ${currentQuestion.options[currentQuestion.answerIndex]}`}
              </p>
              <button
                type="button"
                className="mt-3 rounded-full bg-primary px-5 py-2 font-bold text-white hover:opacity-90"
                onClick={advance}
              >
                {questionIndex === questions.length - 1
                  ? "See my score"
                  : "Next question"}
              </button>
            </div>
          )}
        </div>
      )}

      {isFinished && (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
          <p className="text-5xl" aria-hidden="true">
            {score >= 4 ? "🌟" : score >= 2 ? "🎉" : "💪"}
          </p>
          <p className="text-xl font-bold">
            You got {score} out of {questions.length} correct!
          </p>
          <p>
            {score === questions.length
              ? "Amazing! You remembered every detail."
              : "Great job reading! Try again to see what else you remember."}
          </p>
          <button
            type="button"
            className="rounded-full bg-primary px-6 py-3 font-bold text-white hover:opacity-90"
            onClick={() => {
              setQuestionIndex(0);
              setSelectedOption(null);
              setScore(0);
            }}
          >
            Play again
          </button>
        </div>
      )}
    </div>
  );
}

export default StoryQuiz;
