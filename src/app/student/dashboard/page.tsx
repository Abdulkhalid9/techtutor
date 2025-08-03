import { questions } from '@/lib/mock-data';
import QuestionList from '@/components/dashboard/question-list';
import QuestionForm from '@/components/dashboard/question-form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ListChecks, PlusCircle } from 'lucide-react';

export default function StudentDashboard() {
  // In a real app, this would be the logged-in user's ID
  const currentUserId = 'user-1'; 
  const myQuestions = questions.filter(q => q.studentId === currentUserId);

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Student Dashboard</h1>
        <p className="text-muted-foreground">Manage your questions and get the help you need.</p>
      </div>

      <Tabs defaultValue="my-questions" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="my-questions"><ListChecks className="mr-2 h-4 w-4" />My Questions</TabsTrigger>
          <TabsTrigger value="post-question"><PlusCircle className="mr-2 h-4 w-4" />Post a Question</TabsTrigger>
        </TabsList>
        <TabsContent value="my-questions">
            <QuestionList questions={myQuestions} perspective="student" />
        </TabsContent>
        <TabsContent value="post-question">
            <QuestionForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}
