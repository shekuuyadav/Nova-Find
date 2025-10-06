"use client";

import React, { useState } from "react";
import { Search, Loader2 } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type TrackingFormProps = {
  onSearch: (identifier: string) => void;
  isLoading: boolean;
};

export function TrackingForm({ onSearch, isLoading }: TrackingFormProps) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(inputValue);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full flex items-center gap-2">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
        <Input
          placeholder="Enter IP, phone, or IMEI to track..."
          className="pl-10 h-12 text-base"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={isLoading}
        />
      </div>
      <Button type="submit" disabled={isLoading || !inputValue} className="h-12 text-base" size="lg">
        {isLoading ? <Loader2 className="animate-spin" /> : <span>NOVAFind</span>}
      </Button>
    </form>
  );
}
