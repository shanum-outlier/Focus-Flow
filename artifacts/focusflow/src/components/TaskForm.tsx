import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TaskCategory } from "../lib/types";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useReminders } from "../hooks/use-reminders";

const schema = z.object({
  text: z.string().min(1, "Task description is required"),
  category: z.enum(["Math", "Science", "History", "Language", "General"] as const),
  reminder: z.string().optional().nullable(),
});

type FormValues = z.infer<typeof schema>;

interface TaskFormProps {
  onAdd: (task: { text: string; category: TaskCategory; reminder: string | null }) => void;
  requestPermission: () => void;
}

export function TaskForm({ onAdd, requestPermission }: TaskFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      text: "",
      category: "General",
      reminder: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    if (data.reminder) requestPermission();
    onAdd({
      text: data.text,
      category: data.category,
      reminder: data.reminder || null,
    });
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <FormField
            control={form.control}
            name="text"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormControl>
                  <Input 
                    placeholder="What needs to get done?" 
                    {...field} 
                    className="bg-card h-11"
                    data-testid="input-task-text"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex gap-3 sm:w-auto">
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem className="w-32">
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="h-11 bg-card" data-testid="select-task-category">
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Math">Math</SelectItem>
                      <SelectItem value="Science">Science</SelectItem>
                      <SelectItem value="History">History</SelectItem>
                      <SelectItem value="Language">Language</SelectItem>
                      <SelectItem value="General">General</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="reminder"
              render={({ field }) => (
                <FormItem className="w-[110px]">
                  <FormControl>
                    <Input 
                      type="time" 
                      {...field} 
                      value={field.value || ""} 
                      className="h-11 bg-card"
                      title="Set a reminder"
                      data-testid="input-task-reminder"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="icon" className="h-11 w-11 shrink-0" data-testid="button-task-submit">
              <Plus className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
}
