import { createContext, useContext, useState, type ReactNode } from 'react';

export type LogLevel = 'info' | 'warn' | 'error';

export interface LogEntry {
  text: string;
  level: LogLevel;
  time: Date;
}

interface LogContextType {
  logs: LogEntry[];
  addLog: (text: string, level?: LogLevel, time?: Date) => void;
}

const LogContext = createContext<LogContextType | null>(null);

export const useLog = (): LogContextType => {
  const context = useContext(LogContext);
  if (!context) {
    throw new Error('useLog must be used within a LogProvider');
  }
  return context;
};

interface LogProviderProps {
  children: ReactNode;
}

export const LogProvider = ({ children }: LogProviderProps) => {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const addLog = (text: string, level: LogLevel = 'info', time: Date = new Date()) => {
    setLogs((prev) => [...prev, { text, level, time }]);
  };

  return <LogContext.Provider value={{ logs, addLog }}>{children}</LogContext.Provider>;
};
