export default function Topbar({
  language,
  loading,
  onRun,
  onStop,
  onThemeToggle,
  isDark,
  LANG_META,
}) {
  const meta = LANG_META[language] || {};
  const ext = meta.ext || language;

  return (
    <div className="topbar">
      {/* Left */}
      <div className="topbar-left">
        <div className="topbar-logo">
          <span className="topbar-logo-icon">⚡</span>
          <span>CodeRun</span>
        </div>

        <div className="topbar-divider" />

        <div className="file-tab">
          <span className="file-tab-dot" />
          <span>main.{ext}</span>
        </div>

        <div className="lang-badge">{meta.label || language.toUpperCase()}</div>
      </div>

      {/* Right */}
      <div className="topbar-right">
        {/* Theme toggle */}
        <label className="theme-toggle" title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
          <input type="checkbox" checked={!isDark} onChange={onThemeToggle} />
          <span className="theme-toggle-track" />
          <span className="theme-toggle-thumb" />
        </label>

        {/* Stop button (only while loading) */}
        {loading && (
          <button className="stop-btn" onClick={onStop}>
            <span>■</span> Stop
          </button>
        )}

        {/* Run button */}
        <button
          id="run-code-btn"
          className="run-btn"
          onClick={onRun}
          disabled={loading}
          title="Run code (Ctrl+Enter)"
        >
          {loading ? (
            <>
              <span className="spinner" />
              <span>Running…</span>
            </>
          ) : (
            <>
              <span className="run-btn-icon">▶</span>
              <span>Run</span>
              <span className="run-shortcut">Ctrl+↵</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
