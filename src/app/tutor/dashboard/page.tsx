import { questions } from '@/lib/mock-data';
import QuestionList from '@/components/dashboard/question-list';

export default function TutorDashboard() {
  const pendingQuestions = questions.filter(q => q.status === 'Pending');

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Tutor Dashboard</h1>
        <p className="text-muted-foreground">Help students by answering their questions. Here are the latest pending requests.</p>
      </div>
      <QuestionList questions={pendingQuestions} perspective="tutor" />
    </div>
  );
}
