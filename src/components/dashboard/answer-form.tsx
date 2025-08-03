'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  answer: z.string().min(20, 'Your answer must be at least 20 characters.'),
  file: z.any().optional(),
});

export default function AnswerForm() {
    const { toast } = useToast();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            answer: '',
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
        toast({
            title: "Answer Submitted!",
            description: "The student has been notified.",
        });
        form.reset();
        // In a real app, you would likely redirect or update the page state.
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Provide Your Answer</CardTitle>
                <CardDescription>Explain the solution clearly and concisely. You can attach an image for diagrams or handwritten notes.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="answer"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Your Explanation</FormLabel>
                                    <FormControl>
                                        <Textarea rows={8} placeholder="Provide a step-by-step solution..." {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="file"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Attach an image (optional)</FormLabel>
                                    <FormControl>
                                        <Input type="file" accept="image/*" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit">Submit Answer</Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
