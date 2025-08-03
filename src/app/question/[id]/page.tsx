import { notFound } from 'next/navigation';
import Image from 'next/image';
import { questions } from '@/lib/mock-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Clock, Paperclip, GraduationCap } from 'lucide-react';
import AnswerForm from '@/components/dashboard/answer-form';

export default function QuestionPage({ params }: { params: { id: string } }) {
  const question = questions.find(q => q.id === params.id);
  // This is a mock value, in a real app you'd get this from the session
  const userRole: 'student' | 'tutor' = 'tutor'; 

  if (!question) {
    notFound();
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Question Card */}
          <Card>
            <CardHeader>
              <Badge variant="secondary" className="w-fit mb-4">{question.subject}</Badge>
              <CardTitle className="font-headline text-3xl">{question.title}</CardTitle>
              <div className="flex items-center text-sm text-muted-foreground pt-2 space-x-4">
                <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>{question.studentName}</span></div>
                <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>{new Date(question.createdAt).toLocaleDateString()}</span></div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{question.description}</p>
              {question.fileUrl && (
                <div className="mt-6">
                    <a href={question.fileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                        <Paperclip className="w-4 h-4" />
                        View Attached File
                    </a>
                </div>
              )}
            </CardContent>
          </Card>
          
          {/* Answer Section */}
          <div id="answer">
            {question.answer ? (
              <Card className="bg-green-50/50 border-green-200">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl flex items-center gap-2"><GraduationCap className="w-6 h-6 text-green-600" /> Answer</CardTitle>
                   <div className="flex items-center text-sm text-muted-foreground pt-2 space-x-4">
                    <div className="flex items-center gap-2"><User className="w-4 h-4" /><span>{question.answer.tutorName}</span></div>
                    <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>{new Date(question.answer.createdAt).toLocaleDateString()}</span></div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap mb-6">{question.answer.content}</p>
                  {question.answer.imageUrl && (
                    <Image 
                      src={question.answer.imageUrl} 
                      alt="Answer illustration" 
                      width={600} 
                      height={300} 
                      className="rounded-lg border"
                      data-ai-hint="diagram solution"
                    />
                  )}
                </CardContent>
              </Card>
            ) : (
                userRole === 'tutor' 
                ? <AnswerForm />
                : <Card><CardContent className="pt-6 text-center text-muted-foreground">This question is still awaiting an answer.</CardContent></Card>
            )}
          </div>
        </div>

        {/* Info Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Question Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant={question.status === 'Answered' ? 'default' : 'secondary'} className={question.status === 'Answered' ? 'bg-green-100 text-green-800 text-lg py-1 px-3' : 'text-lg py-1 px-3'}>
                {question.status}
              </Badge>
              <p className="text-sm text-muted-foreground mt-2">
                {question.status === 'Answered' 
                  ? 'This question has been resolved.' 
                  : 'A tutor will answer this question soon.'}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
