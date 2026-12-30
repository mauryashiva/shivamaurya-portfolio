"use client";

import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FloatingResume() {
  return (
    <div className="fixed bottom-20 right-4 z-50">
      <Button
        className="shadow-lg gap-2 rounded-full px-4 max-sm:size-11 max-sm:p-0"
        title="Resume"
        onClick={() => window.open("/Shiva_Maurya_Resume.pdf?v3", "_blank")}
      >
        <FileText size={16} />
        <span className="max-sm:sr-only">Resume</span>
      </Button>
    </div>
  );
}
