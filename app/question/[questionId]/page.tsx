import { Suspense } from "react";
import { QuestionDetail } from "@/components/question/question-detail";
import { QuestionSkeleton } from "@/components/question/question-skeleton";
import { ProtectedRoute } from "@/components/auth/protected-route";

interface QuestionPageProps {
  params: {
    questionId: string;
  };
}

export default async function QuestionPage({ params }: QuestionPageProps) {
  const awaitedParams = await params;
  return (
    <ProtectedRoute>
      <Suspense fallback={<QuestionSkeleton />}>
        <QuestionDetail questionId={awaitedParams.questionId} />
      </Suspense>
    </ProtectedRoute>
  );
}
