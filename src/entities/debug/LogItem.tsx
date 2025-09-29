import type { LogEntry } from '@/entities/debug/context/LogContext';
import styles from './DebugPanel.module.scss';

interface LogItemProps {
  log: LogEntry;
}

export default function LogItem({ log }: LogItemProps) {
  return (
    <div className={styles.log__item + log.level}>
      <span className={styles.logTime}>{log.time.toLocaleTimeString()}: </span>
      <span className={styles.logText}>{log.text}</span>
    </div>
  );
}
