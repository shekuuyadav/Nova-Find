"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Search, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  identifier: z.string().min(1, {
    message: "Please enter an identifier.",
  }),
});

type TrackingFormProps = {
  onSearch: (identifier: string) => void;
  isLoading: boolean;
};

export function TrackingForm({ onSearch, isLoading }: TrackingFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      identifier: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    onSearch(values.identifier);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="identifier"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sidebar-foreground">Identifier</FormLabel>
              <FormControl>
                <Input 
                  placeholder="Enter phone, IP, or IMEI..." 
                  {...field} 
                  className="bg-sidebar-accent border-sidebar-border text-sidebar-foreground placeholder:text-sidebar-foreground/50"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isLoading} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          {isLoading ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Search />
          )}
          <span>{isLoading ? "Searching..." : "Search Location"}</span>
        </Button>
      </form>
    </Form>
  );
}
