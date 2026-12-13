import type { Metadata } from "next";
import { QuizFlow } from "@/components/quiz/QuizFlow";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.lionessesdaily.com/quiz" },
  title: "Find Your Perfect Supplement — Lionesses Daily",
  description:
    "Take our 60-second quiz to find the best supplement for your health goals.",
};

export default function QuizPage() {
  return <QuizFlow />;
}
