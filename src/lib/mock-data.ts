import { Question, User } from './types';

export const subjects: string[] = [
    'Maths',
    'Physics',
    'Signals and Systems',
    'Digital Logic Design',
    'Circuit Theory',
    'Electronic Devices and Electronic Circuits',
    'Electromagnetic Theory and Waves',
    'Transmission Lines',
    'Control Systems',
    'Digital Signal Processing',
    'C and C++',
    'Java',
    'Python Programming',
];

export const users: User[] = [
    { id: 'user-1', name: 'Alice Student', email: 'alice@example.com', role: 'student' },
    { id: 'user-2', name: 'Bob Tutor', email: 'bob.tutor@example.com', role: 'tutor' },
    { id: 'user-3', name: 'Charlie Student', email: 'charlie@example.com', role: 'student' },
];

export const questions: Question[] = [
    {
        id: 'q-1',
        studentId: 'user-1',
        studentName: 'Alice Student',
        title: 'Help with Python list comprehension',
        subject: 'Python Programming',
        description: 'I am having trouble understanding how to use list comprehensions with conditional logic. Can you provide an example of creating a list of even numbers from 0 to 20?',
        status: 'Answered',
        createdAt: '2023-10-26T10:00:00Z',
        answer: {
            id: 'a-1',
            questionId: 'q-1',
            tutorId: 'user-2',
            tutorName: 'Bob Tutor',
            content: "Certainly! A list comprehension is a concise way to create lists. To get even numbers from 0 to 20, you can use the modulo operator (`%`). Here's the code: `evens = [x for x in range(21) if x % 2 == 0]`. This reads as 'for each number x in the range 0-20, if x is even, add it to the list'.",
            imageUrl: 'https://placehold.co/600x300',
            createdAt: '2023-10-26T12:30:00Z'
        }
    },
    {
        id: 'q-2',
        studentId: 'user-3',
        studentName: 'Charlie Student',
        title: 'Nodal Analysis Problem in Circuit Theory',
        subject: 'Circuit Theory',
        description: 'I have attached an image of a circuit. I need to find the voltage at node V2 using nodal analysis. I am stuck on setting up the KCL equation for the supernode.',
        fileUrl: '/mock-circuit.png',
        status: 'Pending',
        createdAt: '2023-10-27T14:00:00Z'
    },
    {
        id: 'q-3',
        studentId: 'user-1',
        studentName: 'Alice Student',
        title: 'Understanding pointers in C++',
        subject: 'C and C++',
        description: 'What is the difference between a pointer and a reference in C++? When should I use one over the other?',
        status: 'Pending',
        createdAt: '2023-10-28T09:00:00Z'
    }
];
