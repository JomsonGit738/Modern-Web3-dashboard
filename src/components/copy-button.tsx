"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button, type ButtonProps } from "./ui/button";

type CopyButtonProps = ButtonProps & {
  value: string;
  label?: string;
  children?: React.ReactNode;
};

export function CopyButton({ value, label = "Copied", children, ...props }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(label);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error(error);
      toast.error("Failed to copy");
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label="Copy to clipboard"
      onClick={handleCopy}
      className="h-9 w-9"
      {...props}
    >
      {children ? children : copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
    </Button>
  );
}
