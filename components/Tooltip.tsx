import React, { useState } from "react";
import { Info } from "lucide-react";

interface TooltipProps {
  content: string;
  children?: React.ReactNode;
}

export function Tooltip({ content, children }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div 
      className="group relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children || (
        <Info className="h-4 w-4 cursor-help text-gray-400 hover:text-primary" strokeWidth={2} />
      )}
      
      {isVisible && (
        <div className="tooltip">
          {content}
        </div>
      )}
    </div>
  );
}

