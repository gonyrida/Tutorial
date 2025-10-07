import React from 'react';

interface MessageContentProps {
  content: string;
}

export const MessageContent = ({ content }: MessageContentProps) => {
  // Function to format the message content with proper markdown-like formatting
  const formatMessage = (text: string) => {
    // Split by double newlines to create paragraphs
    const paragraphs = text.split('\n\n');
    
    return paragraphs.map((paragraph, index) => {
      // Check if paragraph contains bullet points
      if (paragraph.includes('*') && paragraph.includes('*')) {
        const lines = paragraph.split('\n');
        return (
          <div key={index} className="space-y-2">
            {lines.map((line, lineIndex) => {
              if (line.trim().startsWith('*')) {
                // Bullet point
                const cleanLine = line.replace(/^\*\s*/, '').trim();
                return (
                  <div key={lineIndex} className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span className="text-sm">{cleanLine}</span>
                  </div>
                );
              } else if (line.trim().startsWith('**') && line.trim().endsWith('**')) {
                // Bold text
                const cleanLine = line.replace(/\*\*/g, '').trim();
                return (
                  <div key={lineIndex} className="font-semibold text-sm">{cleanLine}</div>
                );
              } else if (line.trim()) {
                // Regular text
                return (
                  <div key={lineIndex} className="text-sm">{line.trim()}</div>
                );
              }
              return null;
            })}
          </div>
        );
      } else {
        // Regular paragraph
        return (
          <div key={index} className="text-sm leading-relaxed">
            {paragraph.trim()}
          </div>
        );
      }
    });
  };

  return (
    <div className="space-y-2">
      {formatMessage(content)}
    </div>
  );
};
