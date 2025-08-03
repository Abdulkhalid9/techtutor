export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'tutor';
}

export interface Answer {
  id: string;
  questionId: string;
  tutorId: string;
  tutorName: string;
  content: string;
  imageUrl?: string;
  createdAt: string;
}

export interface Question {
  id: string;
  studentId: string;
  studentName: string;
  title: string;
  subject: string;
  description: string;
  fileUrl?: string;
  status: 'Pending' | 'Answered';
  createdAt: string;
  answer?: Answer;
}
