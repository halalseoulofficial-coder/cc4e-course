"use client";

import { useState } from "react";
import Image from "next/image";

type Personality = "bold" | "cozy" | "sweet" | "indulgent";

interface Answer {
  emoji: string;
  text: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

interface PersonalityResult {
  name: string;
  coffee: string;
  tagline: string;
  image: string;
}

const questions: Question[] = [
  {
    question: "Your ideal weekend morning looks like...",
    answers: [
      { emoji: "\u{1F97E}", text: "Hiking a new trail before sunrise", personality: "bold" },
      { emoji: "\u{1F4D6}", text: "Curled up with a book and a blanket", personality: "cozy" },
      { emoji: "\u{1F9C1}", text: "Baking something sweet with music on", personality: "sweet" },
      { emoji: "\u{1F6C1}", text: "Sleeping in, then a long bath and treats", personality: "indulgent" },
    ],
  },
  {
    question: "You're picking a vacation. Where are you going?",
    answers: [
      { emoji: "\u{1F3D4}\uFE0F", text: "Backpacking through rugged mountains", personality: "bold" },
      { emoji: "\u{1F3E1}", text: "A quiet cabin by a lake", personality: "cozy" },
      { emoji: "\u{1F3A1}", text: "A charming town with amazing bakeries", personality: "sweet" },
      { emoji: "\u{1F3E8}", text: "A luxury resort with room service", personality: "indulgent" },
    ],
  },
  {
    question: "Your friends would describe you as...",
    answers: [
      { emoji: "\u{1F525}", text: "The one who's always up for anything", personality: "bold" },
      { emoji: "\u{1F917}", text: "The reliable, comforting one", personality: "cozy" },
      { emoji: "\u{1F338}", text: "The one who remembers everyone's birthday", personality: "sweet" },
      { emoji: "\u2728", text: "The one who knows all the best restaurants", personality: "indulgent" },
    ],
  },
  {
    question: "Pick a way to unwind after a long day:",
    answers: [
      { emoji: "\u{1F3C3}", text: "An intense workout or run", personality: "bold" },
      { emoji: "\u{1F56F}\uFE0F", text: "Couch, candle, favorite show", personality: "cozy" },
      { emoji: "\u{1F370}", text: "Making (or eating) dessert", personality: "sweet" },
      { emoji: "\u{1F36B}", text: "A glass of wine and fancy chocolate", personality: "indulgent" },
    ],
  },
  {
    question: "What matters most in a coffee shop?",
    answers: [
      { emoji: "\u26A1", text: "Strong coffee, no frills", personality: "bold" },
      { emoji: "\u2615", text: "A warm, familiar spot where they know your order", personality: "cozy" },
      { emoji: "\u{1F9CB}", text: "Creative flavors and seasonal specials", personality: "sweet" },
      { emoji: "\u{1F369}", text: "Amazing pastries and over-the-top drinks", personality: "indulgent" },
    ],
  },
];

const personalities: Record<Personality, PersonalityResult> = {
  bold: {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    image: "/images/bold-adventurer.jpg",
  },
  cozy: {
    name: "Cozy Classic",
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    image: "/images/cozy-classic.jpg",
  },
  sweet: {
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    image: "/images/sweet-enthusiast.jpg",
  },
  indulgent: {
    name: "Indulgent Treat",
    coffee: "Mocha with Whip",
    tagline: "Coffee is dessert",
    image: "/images/indulgent-treat.jpg",
  },
};

function getResult(answers: Personality[]): PersonalityResult {
  const counts: Record<Personality, number> = { bold: 0, cozy: 0, sweet: 0, indulgent: 0 };
  for (const a of answers) {
    counts[a]++;
  }
  const max = Math.max(...Object.values(counts));
  const winners = (Object.keys(counts) as Personality[]).filter((k) => counts[k] === max);
  if (winners.length === 1) {
    return personalities[winners[0]];
  }
  // Tiebreaker: last question's answer
  const lastAnswer = answers[answers.length - 1];
  return personalities[lastAnswer];
}

export default function Home() {
  const [screen, setScreen] = useState<"welcome" | "quiz" | "result">("welcome");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);
  const [result, setResult] = useState<PersonalityResult | null>(null);
  const [fadeClass, setFadeClass] = useState("animate-fadeIn");

  function startQuiz() {
    setScreen("quiz");
    setCurrentQ(0);
    setAnswers([]);
    setResult(null);
    setFadeClass("animate-fadeIn");
  }

  function selectAnswer(personality: Personality) {
    const newAnswers = [...answers, personality];
    if (currentQ < questions.length - 1) {
      setFadeClass("animate-fadeOut");
      setTimeout(() => {
        setAnswers(newAnswers);
        setCurrentQ(currentQ + 1);
        setFadeClass("animate-fadeIn");
      }, 200);
    } else {
      setAnswers(newAnswers);
      const r = getResult(newAnswers);
      setResult(r);
      setFadeClass("animate-fadeIn");
      setScreen("result");
    }
  }

  function retakeQuiz() {
    startQuiz();
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-5">
      <div
        className="w-full max-w-[520px] rounded-[20px] border px-8 py-12 sm:px-12 sm:py-13"
        style={{
          background: "var(--card-bg)",
          borderColor: "var(--card-border)",
          boxShadow: "0 12px 40px rgba(120, 80, 40, 0.1)",
        }}
      >
        {/* Welcome Screen */}
        {screen === "welcome" && (
          <div className={`text-center ${fadeClass}`}>
            <p
              className="mb-5 text-[13px] font-medium uppercase tracking-[2px]"
              style={{ color: "var(--accent)" }}
            >
              Basecamp Coffee
            </p>
            <h1
              className="mb-2 text-3xl font-bold"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", color: "var(--foreground)" }}
            >
              What&apos;s Your Coffee Personality?
            </h1>
            <p className="mb-9 text-[15px] italic" style={{ color: "var(--text-muted)" }}>
              Discover the brew that matches your soul
            </p>
            <p className="mb-8 text-[15px] leading-7" style={{ color: "var(--text-body)" }}>
              Answer 5 quick questions about your lifestyle and we&apos;ll reveal your perfect
              coffee match.
            </p>
            <button
              onClick={startQuiz}
              className="cursor-pointer rounded-xl px-8 py-4 text-[15px] font-medium text-white transition-all duration-200 hover:brightness-110"
              style={{ background: "var(--accent)", border: "none" }}
            >
              Start Quiz
            </button>
          </div>
        )}

        {/* Question Screen */}
        {screen === "quiz" && (
          <div className={fadeClass}>
            <p
              className="mb-5 text-[13px] font-medium uppercase tracking-[2px]"
              style={{ color: "var(--accent)" }}
            >
              Question {currentQ + 1} of {questions.length}
            </p>
            <h1
              className="mb-2 text-[28px] font-bold"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", color: "var(--foreground)" }}
            >
              What&apos;s Your Coffee Personality?
            </h1>
            <p className="mb-9 text-[15px] italic" style={{ color: "var(--text-muted)" }}>
              Discover the brew that matches your soul
            </p>
            <p className="mb-6 text-[17px] font-medium" style={{ color: "var(--text-question)" }}>
              {questions[currentQ].question}
            </p>
            <div className="flex flex-col gap-2.5">
              {questions[currentQ].answers.map((answer, i) => (
                <button
                  key={i}
                  onClick={() => selectAnswer(answer.personality)}
                  className="cursor-pointer rounded-xl border px-5 py-4 text-left text-[15px] transition-all duration-200"
                  style={{
                    background: "var(--option-bg)",
                    borderColor: "var(--option-border)",
                    color: "var(--text-body)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--accent)";
                    e.currentTarget.style.background = "var(--option-hover-bg)";
                    e.currentTarget.style.color = "var(--foreground)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--option-border)";
                    e.currentTarget.style.background = "var(--option-bg)";
                    e.currentTarget.style.color = "var(--text-body)";
                  }}
                >
                  {answer.emoji} {answer.text}
                </button>
              ))}
            </div>
            {/* Progress dots */}
            <div className="mt-9 flex justify-center gap-2.5">
              {questions.map((_, i) => (
                <div
                  key={i}
                  className="h-2 w-2 rounded-full"
                  style={{
                    background: i <= currentQ ? "var(--accent)" : "var(--dot-inactive)",
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Result Screen */}
        {screen === "result" && result && (
          <div className={`text-center ${fadeClass}`}>
            <p
              className="mb-5 text-[13px] font-medium uppercase tracking-[2px]"
              style={{ color: "var(--accent)" }}
            >
              Your Result
            </p>
            <h1
              className="mb-2 text-3xl font-bold"
              style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", color: "var(--foreground)" }}
            >
              You&apos;re a {result.name}!
            </h1>
            <p className="mb-8 text-[15px] italic" style={{ color: "var(--text-muted)" }}>
              &ldquo;{result.tagline}&rdquo;
            </p>
            <div className="mb-8 overflow-hidden rounded-2xl">
              <Image
                src={result.image}
                alt={result.coffee}
                width={440}
                height={300}
                className="h-auto w-full object-cover"
              />
            </div>
            <div
              className="mb-8 rounded-xl p-4"
              style={{ background: "var(--highlight-bg)" }}
            >
              <p
                className="text-[13px] font-medium uppercase tracking-[1px]"
                style={{ color: "var(--accent)" }}
              >
                Your perfect brew
              </p>
              <p
                className="mt-1 text-xl font-bold"
                style={{
                  fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                  color: "var(--foreground)",
                }}
              >
                {result.coffee}
              </p>
            </div>
            <button
              onClick={retakeQuiz}
              className="cursor-pointer rounded-xl px-8 py-4 text-[15px] font-medium text-white transition-all duration-200 hover:brightness-110"
              style={{ background: "var(--accent)", border: "none" }}
            >
              Retake Quiz
            </button>
          </div>
        )}
      </div>

      {/* Inline animation styles */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeOut {
          from { opacity: 1; transform: translateY(0); }
          to { opacity: 0; transform: translateY(-10px); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .animate-fadeOut {
          animation: fadeOut 0.2s ease-in forwards;
        }
      `}</style>
    </div>
  );
}
