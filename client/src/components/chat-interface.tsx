import { useState, useRef, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bot, Send, ThumbsUp, ThumbsDown } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  confidence?: number;
}

interface ChatInterfaceProps {
  assessment?: any;
  initialMessage?: string | null;
  onMessageSent?: () => void;
}

export default function ChatInterface({ assessment, initialMessage, onMessageSent }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: "Hi! I'm your nutrition advisor. I can help you with questions about your meal planning, macro targets, or any nutrition science topics. What would you like to know?",
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (initialMessage) {
      handleInitialMessage(initialMessage);
      onMessageSent?.();
    }
  }, [initialMessage]);

  const handleInitialMessage = (message: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: message,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    askQuestionMutation.mutate(message);
  };

  const askQuestionMutation = useMutation({
    mutationFn: async (question: string) => {
      const response = await apiRequest("POST", "/api/advisor/ask", { question });
      return response.json();
    },
    onSuccess: (data) => {
      const aiMessage: Message = {
        id: Date.now().toString(),
        type: 'ai',
        content: data.answer,
        timestamp: new Date(),
        confidence: data.confidence,
      };
      setMessages(prev => [...prev, aiMessage]);
    },
    onError: (error) => {
      console.error("AI question error:", error);
      toast({
        title: "Error",
        description: "Failed to get response. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    askQuestionMutation.mutate(inputValue);
    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Card className="h-96 flex flex-col">
      {/* Chat Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-3">
            <Bot className="text-white text-sm" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Primal Wisdom AI</h3>
            <p className="text-xs text-muted-foreground">Powered by Gemini • Online</p>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-start space-x-3 ${
              message.type === 'user' ? 'justify-end' : ''
            }`}
          >
            {message.type === 'ai' && (
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Bot className="text-white text-xs" />
              </div>
            )}
            
            <div
              className={`rounded-lg p-3 max-w-md ${
                message.type === 'user'
                  ? 'bg-primary text-white'
                  : 'bg-muted border border-border text-foreground'
              }`}
            >
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              <span className={`text-xs mt-1 block ${
                message.type === 'user' ? 'text-primary-200' : 'text-muted-foreground'
              }`}>
                {message.timestamp.toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
                {message.confidence && (
                  <span className="ml-2">• {Math.round(message.confidence * 100)}% confident</span>
                )}
              </span>
              {message.type === 'ai' && (
                <div className="flex items-center space-x-2 mt-2">
                  <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                    <ThumbsUp className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                    <ThumbsDown className="h-3 w-3" />
                  </Button>
                </div>
              )}
            </div>

            {message.type === 'user' && (
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">U</AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}
        
        {askQuestionMutation.isPending && (
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Bot className="text-white text-xs" />
            </div>
            <div className="bg-muted border border-border rounded-lg p-3">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <div className="p-4 border-t border-border">
        <div className="flex space-x-3">
          <Input
            placeholder="Ask about primal nutrition, metabolic health, or your goals..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={askQuestionMutation.isPending}
            className="bg-background text-foreground border-input"
          />
          <Button 
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || askQuestionMutation.isPending}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          AI responses are for educational purposes only. Consult healthcare providers for medical advice.
        </p>
      </div>
    </Card>
  );
}
