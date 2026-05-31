import React, { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Plus, Check, X } from "lucide-react";
import { useReminders } from "../hooks/use-reminders";

const schema = z.object({
  text: z.string().min(1, "Task description is required"),
  category: z.string().min(1, "Category is required"),
  reminder: z.string().optional().nullable(),
  dueDate: z.string().optional().nullable(),
});

type FormValues = z.infer<typeof schema>;

interface TaskFormProps {
  categories: string[];
  onAdd: (task: { text: string; category: string; reminder: string | null; dueDate: string | null }) => void;
  onAddCategory: (name: string) => boolean;
  requestPermission: () => void;
}

export function TaskForm({ categories, onAdd, onAddCategory, requestPermission }: TaskFormProps) {
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const newCategoryInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { text: "", category: "General", reminder: "", dueDate: "" },
  });

  const onSubmit = (data: FormValues) => {
    if (data.reminder) requestPermission();
    onAdd({
      text: data.text,
      category: data.category,
      reminder: data.reminder || null,
      dueDate: data.dueDate || null,
    });
    form.reset();
  };

  const handleAddCategory = () => {
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;
    const added = onAddCategory(trimmed);
    if (added) form.setValue("category", trimmed);
    setNewCategoryName("");
    setShowNewCategory(false);
  };

  const handleCategoryKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") { e.preventDefault(); handleAddCategory(); }
    if (e.key === "Escape") { setNewCategoryName(""); setShowNewCategory(false); }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
        <FormField
          control={form.control}
          name="text"
          render={({ field }) => (
            <FormItem>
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
        <div className="flex flex-col sm:flex-row gap-3">
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem className="flex-1">
                {showNewCategory ? (
                  <div className="flex gap-1 h-11">
                    <Input
                      ref={newCategoryInputRef}
                      autoFocus
                      value={newCategoryName}
                      onChange={e => setNewCategoryName(e.target.value)}
                      onKeyDown={handleCategoryKeyDown}
                      placeholder="Subject name"
                      className="h-11 bg-card text-sm"
                      data-testid="input-new-category"
                    />
                    <Button type="button" size="icon" variant="ghost" className="h-11 w-9 shrink-0 text-primary hover:text-primary" onClick={handleAddCategory} data-testid="button-confirm-category">
                      <Check className="w-4 h-4" />
                    </Button>
                    <Button type="button" size="icon" variant="ghost" className="h-11 w-9 shrink-0" onClick={() => { setShowNewCategory(false); setNewCategoryName(""); }} data-testid="button-cancel-category">
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="h-11 bg-card" data-testid="select-task-category">
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {categories.map(cat => (
                        <SelectItem key={cat} value={cat} data-testid={`option-category-${cat}`}>{cat}</SelectItem>
                      ))}
                      <div className="border-t border-border/50 mt-1 pt-1">
                        <button
                          type="button"
                          className="flex items-center gap-2 w-full px-2 py-1.5 text-sm text-primary font-medium hover:bg-accent rounded-sm transition-colors"
                          onClick={() => { setShowNewCategory(true); setTimeout(() => newCategoryInputRef.current?.focus(), 0); }}
                          data-testid="button-add-new-subject"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add new subject
                        </button>
                      </div>
                    </SelectContent>
                  </Select>
                )}
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="dueDate"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormControl>
                  <Input
                    type="date"
                    min={today}
                    {...field}
                    value={field.value || ""}
                    className="h-11 bg-card"
                    title="Due date (optional)"
                    data-testid="input-task-due-date"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="reminder"
            render={({ field }) => (
              <FormItem className="w-[110px] shrink-0">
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
      </form>
    </Form>
  );
}
