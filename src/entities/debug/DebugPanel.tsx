import LogItem from '@/entities/debug/LogItem';
import { useLog } from '@/entities/debug/context/LogContext';
import type { LogEntry } from '@/entities/debug/context/LogContext';
import styles from './DebugPanel.module.scss';

export default function DebugPanel() {
  const { logs } = useLog();

  return (
    <div className={styles.debugPanel}>
      <div className={styles.debugHeader}>Debug Panel</div>
      <ul className={styles.logs}>
        {logs.map((log: LogEntry) => (
          <li key={`${log.time.toISOString()}-${log.text}`}>
            <LogItem log={log} />
          </li>
        ))}
      </ul>
    </div>
  );
}
