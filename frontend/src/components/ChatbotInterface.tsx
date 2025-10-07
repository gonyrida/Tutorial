import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, X, Bot, User, Minimize2, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { sendChat } from "@/lib/ai";
import { MessageContent } from "./MessageContent";
import { useIsMobile } from "@/hooks/use-mobile";
import Editor from "@monaco-editor/react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatbotInterfaceProps {
  onClose: () => void;
  position?: { x: number; y: number };
}

type ParsedChunk =
  | { type: "code"; language: string; code: string }
  | { type: "text"; text: string };

function parseContentToChunks(content: string): ParsedChunk[] {
  const chunks: ParsedChunk[] = [];
  const codeFenceRegex = /```(\w+)?\n([\s\S]*?)```/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = codeFenceRegex.exec(content)) !== null) {
    const [full, langRaw, code] = match;
    const start = match.index;
    if (start > lastIndex) {
      const text = content.slice(lastIndex, start);
      if (text.trim().length) chunks.push({ type: "text", text });
    }
    const language = (langRaw || "plaintext").toLowerCase();
    chunks.push({ type: "code", language, code });
    lastIndex = start + full.length;
  }

  if (lastIndex < content.length) {
    const text = content.slice(lastIndex);
    if (text.trim().length) chunks.push({ type: "text", text });
  }

  return chunks.length ? chunks : [{ type: "text", text: content }];
}

export const ChatbotInterface = ({ onClose, position = { x: 24, y: 24 } }: ChatbotInterfaceProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm Rida's Assistance. Ask me anything about programming, tutorials, or developer resources!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // On mobile, blur the input to hide keyboard
    if (isMobile) {
      const inputElement = document.querySelector('input[placeholder*="Ask me"]') as HTMLInputElement;
      inputElement?.blur();
    }

    try {
      const { message } = await sendChat([...messages, userMessage]);
      const assistantMessage: Message = {
        role: "assistant",
        content: message || "I'm having trouble responding right now.",
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error: unknown) {
      console.error("Chat error:", error);
      toast({
        title: "Error",
        description:
          error instanceof Error ? error.message : "Failed to get response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Mobile: Full screen overlay, Desktop: Floating window
  const containerClasses = isMobile
    ? "fixed inset-0 z-40 bg-background flex flex-col"
    : `fixed z-40 bg-background/95 backdrop-blur-sm border border-border/50 shadow-2xl flex flex-col transition-all duration-300 ${
        isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
      }`;

  const containerStyle = isMobile
    ? {}
    : {
        right: '24px',
        bottom: '24px',
      };

  return (
    <Card className={containerClasses} style={containerStyle}>
      {/* Header */}
      <div className={`p-4 border-b border-border/50 flex items-center justify-between ${
        isMobile ? 'bg-primary text-primary-foreground' : ''
      }`}>
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full bg-gradient-to-r from-primary to-primary/80 flex items-center justify-center ${
            isMobile ? 'bg-primary-foreground/20' : ''
          }`}>
            <Bot className={`w-4 h-4 ${
              isMobile ? 'text-primary-foreground' : 'text-primary-foreground'
            }`} />
          </div>
          <div>
            <h3 className={`font-semibold text-lg ${
              isMobile ? 'text-primary-foreground' : ''
            }`}>Rida Assistance</h3>
            <p className={`text-xs ${
              isMobile ? 'text-primary-foreground/70' : 'text-muted-foreground'
            }`}>AI-powered help</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {!isMobile && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMinimized(!isMinimized)}
              className="h-8 w-8 hover:bg-muted/10"
            >
              {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className={`h-8 w-8 ${
              isMobile ? 'hover:bg-primary-foreground/10 text-primary-foreground' : 'hover:bg-destructive/10'
            }`}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      {!isMinimized && (
        <ScrollArea ref={scrollRef} className={`flex-1 p-4 ${
          isMobile ? 'pb-safe' : ''
        }`}>
          <div className="space-y-4">
            {messages.map((message, index) => {
              const chunks = parseContentToChunks(message.content);
              return (
                <div
                  key={index}
                  className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.role === "assistant" && (
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary to-primary/80 flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot className="w-3 h-3 text-primary-foreground" />
                    </div>
                  )}
                  <div
                    className={`${isMobile ? 'max-w-[85%]' : 'max-w-[80%]'} p-3 rounded-lg ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground ml-auto"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {chunks.map((chunk, i) =>
                      chunk.type === "text" ? (
                        <MessageContent key={i} content={chunk.text} />
                      ) : (
                        <div key={i} className="my-2 border rounded-md overflow-hidden">
                          <Editor
                            height={isMobile ? "120px" : "200px"}
                            defaultLanguage={chunk.language}
                            value={chunk.code}
                            theme={document.documentElement.classList.contains("dark") ? "vs-dark" : "light"}
                            options={{
                              readOnly: true,
                              minimap: { enabled: false },
                              wordWrap: "on",
                              scrollBeyondLastLine: false,
                              fontSize: isMobile ? 12 : 14,
                              lineHeight: isMobile ? 16 : 20,
                            }}
                          />
                        </div>
                      )
                    )}
                  </div>
                  {message.role === "user" && (
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 mt-1">
                      <User className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>
              );
            })}
            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary to-primary/80 flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot className="w-3 h-3 text-primary-foreground" />
                </div>
                <div className="bg-muted text-muted-foreground p-3 rounded-lg">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      )}

      {/* Input */}
      {!isMinimized && (
        <div className={`p-4 border-t border-border/50 bg-background/50 ${
          isMobile ? 'pb-safe-offset-4' : ''
        }`}>
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
              placeholder={isMobile ? "Ask me anything..." : "Ask me anything about programming..."}
              disabled={isLoading}
              className={`flex-1 bg-background/80 border-border/50 focus:border-primary/50 ${
                isMobile ? 'text-base' : ''
              }`}
              style={isMobile ? { fontSize: '16px' } : {}} // Prevent zoom on iOS
            />
            <Button 
              onClick={handleSend} 
              disabled={isLoading || !input.trim()} 
              size={isMobile ? "default" : "icon"}
              className={`bg-primary hover:bg-primary/90 text-primary-foreground ${
                isMobile ? 'px-4' : ''
              }`}
            >
              <Send className={`${isMobile ? 'w-4 h-4 mr-2' : 'w-4 h-4'}`} />
              {isMobile && 'Send'}
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
};
