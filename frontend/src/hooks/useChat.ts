import { useState, useCallback } from 'react';
import { sendChatMessage } from '../services/api';
import type { Message } from '../types';

const uid = () => crypto.randomUUID();

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([{
    id: uid(), role: 'assistant',
    content: "Hi! I am Tejas's AI assistant. Ask me about his skills, experience, or projects!",
    timestamp: new Date(),
  }]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;
    setMessages(prev => [...prev, { id: uid(), role: 'user', content: text.trim(), timestamp: new Date() }]);
    setIsLoading(true);
    setError(null);
    try {
      const data = await sendChatMessage(text.trim(), sessionId);
      setSessionId(data.session_id);
      setMessages(prev => [...prev, { id: uid(), role: 'assistant', content: data.reply, timestamp: new Date() }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Connection error');
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, sessionId]);

  const suggestions = ["What tech stack do you use?", "Tell me about your DevOps projects", "What is your work experience?", "What cloud tools do you know?"];
  return { messages, isLoading, error, sendMessage, suggestions };
}