export default function StatusBar({ language, cursor, LANG_META }) {
  const meta = LANG_META[language] || {};

  return (
    <div className="status-bar">
      <div className="status-left">
        <span className="status-item">
          <span className="status-icon">⚡</span>
          <span>CodeRun IDE</span>
        </span>

        <span className="status-item">
          <span className="status-icon">🌿</span>
          <span>main</span>
        </span>
      </div>

      <div className="status-right">
        <span className="status-item">
          <span>Ln {cursor.line}, Col {cursor.col}</span>
        </span>

        <span className="status-item">
          <span>UTF-8</span>
        </span>

        <span className="status-item">
          <span>LF</span>
        </span>

        <span className="status-item">
          <span>{meta.label || language.toUpperCase()}</span>
        </span>

        <span className="status-item">
          <span>Spaces: 4</span>
        </span>
      </div>
    </div>
  );
}
