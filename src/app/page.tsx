import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BookOpen, BrainCircuit, Code, UploadCloud, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const features = [
  {
    icon: <UploadCloud className="w-8 h-8 text-primary" />,
    title: 'Post Questions Easily',
    description: 'Stuck on a problem? Just upload your question, add details, and our tutors will get right on it.',
  },
  {
    icon: <BrainCircuit className="w-8 h-8 text-primary" />,
    title: 'Expert Tutors',
    description: 'Get help from verified tutors across a wide range of STEM and programming subjects.',
  },
  {
    icon: <CheckCircle className="w-8 h-8 text-primary" />,
    title: 'Clear, Concise Answers',
    description: 'Receive detailed, step-by-step solutions to help you understand the concepts, not just the answer.',
  },
];

const testimonials = [
  {
    name: 'Sarah J.',
    role: 'University Student',
    testimonial: "Techtutorin Lite was a lifesaver for my Digital Signal Processing class. The tutor's explanation was clearer than my textbook!",
    avatar: 'https://placehold.co/100x100',
    dataAiHint: 'woman student',
  },
  {
    name: 'Mike R.',
    role: 'High School Student',
    testimonial: "I was struggling with my C++ homework, but I got a detailed answer with code examples in just a few hours. A+",
    avatar: 'https://placehold.co/100x100',
    dataAiHint: 'man student',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-20 md:py-32 lg:py-40 bg-card">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none font-headline">
                  Unlock Your Potential with Expert Homework Help
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Techtutorin Lite connects you with expert tutors for fast, reliable solutions in engineering, math, and programming.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="/register">Get Started</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="#features">Learn More</Link>
                </Button>
              </div>
            </div>
            <Image
              src="https://placehold.co/600x400"
              width={600}
              height={400}
              alt="Hero"
              data-ai-hint="collaboration learning"
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full"
            />
          </div>
        </div>
      </section>

      <section id="features" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Key Features</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">How It Works</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our platform is designed to be simple and effective. Get from question to solution in just a few easy steps.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
            {features.map((feature, index) => (
              <Card key={index} className="text-center transform hover:scale-105 transition-transform duration-300 shadow-lg">
                <CardHeader className="items-center">
                  {feature.icon}
                  <CardTitle className="font-headline">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-card">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tighter text-center sm:text-5xl font-headline">
            What Our Users Say
          </h2>
          <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name} className="p-6">
                <CardContent className="p-0">
                  <div className="flex items-start space-x-4">
                    <Avatar>
                      <AvatarImage src={testimonial.avatar} data-ai-hint={testimonial.dataAiHint}/>
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-2">
                      <p className="text-sm italic text-muted-foreground">"{testimonial.testimonial}"</p>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
