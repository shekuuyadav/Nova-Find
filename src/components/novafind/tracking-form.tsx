"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Search, Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";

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

// Custom hook for debouncing
function useDebounce(value: string, delay: number) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  return debouncedValue;
}

export function TrackingForm({ onSearch, isLoading }: TrackingFormProps) {
  const [inputValue, setInputValue] = useState('');
  const debouncedSearchTerm = useDebounce(inputValue, 500); // 500ms delay

  useEffect(() => {
    // Only search if the debounced term is not empty.
    // This prevents searching when the input is cleared.
    if (debouncedSearchTerm.trim()) {
      onSearch(debouncedSearchTerm);
    } else {
        // Optional: clear results when input is empty
        onSearch('');
    }
  }, [debouncedSearchTerm, onSearch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // We can trigger a search on submit as well, in case the user hits Enter.
    onSearch(inputValue);
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
      <Input
        placeholder="Enter IP, phone, or IMEI to track..."
        className="pl-10 h-12 text-base"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        disabled={isLoading}
      />
      {isLoading && (
        <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin text-muted-foreground" />
      )}
    </form>
  );
}
