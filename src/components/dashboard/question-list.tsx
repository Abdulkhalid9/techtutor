import Link from 'next/link';
import { Question } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Clock } from 'lucide-react';

interface QuestionListProps {
  questions: Question[];
  perspective: 'student' | 'tutor';
}

export default function QuestionList({ questions, perspective }: QuestionListProps) {
  if (questions.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p>No questions to display at the moment.</p>
        {perspective === 'student' && <p>Try posting a new question!</p>}
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {questions.map((question) => (
        <Link href={`/question/${question.id}`} key={question.id} className="block group">
          <Card className="h-full flex flex-col transition-all duration-300 ease-in-out group-hover:border-primary group-hover:shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline leading-tight">{question.title}</CardTitle>
              <CardDescription className="pt-2">{question.subject}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
               {perspective === 'tutor' && <p className="text-sm text-muted-foreground">Asked by: {question.studentName}</p>}
            </CardContent>
            <CardFooter className="flex justify-between items-center">
              <Badge variant={question.status === 'Answered' ? 'default' : 'secondary'} className={question.status === 'Answered' ? 'bg-green-100 text-green-800' : ''}>
                {question.status}
              </Badge>
              <div className='flex items-center text-sm text-muted-foreground'>
                View <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
              </div>
            </CardFooter>
          </Card>
        </Link>
      ))}
    </div>
  );
}
