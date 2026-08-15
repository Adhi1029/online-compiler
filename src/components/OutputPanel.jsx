import { useState } from 'react';

const TABS = ['Output', 'Errors', 'Metrics'];

export default function OutputPanel({
  output,
  stderr,
  loading,
  metrics,
  stdin,
  setStdin,
}) {
  const [activeTab, setActiveTab] = useState(0);
  const [stdinOpen, setStdinOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const hasErrors = !!stderr;
  const hasOutput = !!output;

  function handleCopy() {
    const text = activeTab === 0 ? output : stderr;
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const statusBadge = () => {
    if (loading) return <span className="exec-status-badge running">● Running</span>;
    if (!metrics.status) return null;
    const isOk = metrics.exitCode === '0' || metrics.exitCode === 0 || metrics.status?.toLowerCase().includes('accepted');
    return (
      <span className={`exec-status-badge ${isOk && !stderr ? 'success' : 'error'}`}>
        {metrics.status}
      </span>
    );
  };

  return (
    <div className="output-pane">
      {/* Tabs */}
      <div className="output-tabs">
        {TABS.map((tab, i) => (
          <button
            key={tab}
            className={`output-tab${activeTab === i ? ' active' : ''}`}
            onClick={() => setActiveTab(i)}
          >
            {tab === 'Errors' && hasErrors
              ? <span className="output-tab-badge error">!</span>
              : null}
            {tab}
            {tab === 'Metrics' && metrics.time
              ? <span className="output-tab-badge">{(parseFloat(metrics.time) * 1000).toFixed(0)}ms</span>
              : null}
          </button>
        ))}

        {(activeTab === 0 || activeTab === 1) && (
          <button
            className={`copy-btn${copied ? ' copied' : ''}`}
            onClick={handleCopy}
            title="Copy to clipboard"
          >
            {copied ? '✓ Copied' : '⎘ Copy'}
          </button>
        )}
      </div>

      {/* Body */}
      <div className="output-body">
        {/* Output Tab */}
        {activeTab === 0 && (
          <div className="terminal fade-in">
            {loading ? (
              <div className="terminal-placeholder">
                <span className="terminal-placeholder-icon">⚙</span>
                <span style={{ color: '#a855f7' }}>Compiling &amp; executing…</span>
              </div>
            ) : !hasOutput ? (
              <div className="terminal-placeholder">
                <span className="terminal-placeholder-icon">▶</span>
                <span>Run code to see output</span>
                <span style={{ fontSize: 11, opacity: 0.6 }}>Ctrl + Enter</span>
              </div>
            ) : (
              <div className="terminal-prompt">
                <span className="terminal-prompt-symbol">$</span>
                <pre className="terminal-output stdout">{output}</pre>
              </div>
            )}
          </div>
        )}

        {/* Errors Tab */}
        {activeTab === 1 && (
          <div className="terminal fade-in">
            {loading ? (
              <div className="terminal-placeholder">
                <span className="terminal-placeholder-icon">⚙</span>
                <span style={{ color: '#a855f7' }}>Compiling…</span>
              </div>
            ) : !hasErrors ? (
              <div className="terminal-placeholder">
                <span className="terminal-placeholder-icon">✓</span>
                <span style={{ color: '#22d3ee' }}>No errors detected</span>
              </div>
            ) : (
              <div className="terminal-prompt">
                <span className="terminal-prompt-symbol" style={{ color: '#f87171' }}>✗</span>
                <pre className="terminal-output stderr">{stderr}</pre>
              </div>
            )}
          </div>
        )}

        {/* Metrics Tab */}
        {activeTab === 2 && (
          <div className="fade-in" style={{ overflow: 'auto', flex: 1 }}>
            {!metrics.time && !metrics.memory ? (
              <div className="metrics-empty">
                <span style={{ fontSize: 28 }}>📊</span>
                <span>Run code to see performance metrics</span>
              </div>
            ) : (
              <div className="metrics-grid">
                <div className={`metric-card ${metrics.time ? 'has-data highlight' : ''}`}>
                  <span className="metric-card-icon">⚡</span>
                  <span className="metric-card-label">Runtime</span>
                  <span className="metric-card-value">
                    {metrics.time ? (parseFloat(metrics.time) * 1000).toFixed(1) : '—'}
                  </span>
                  <span className="metric-card-unit">milliseconds</span>
                </div>

                <div className={`metric-card ${metrics.memory ? 'has-data' : ''}`}>
                  <span className="metric-card-icon">💾</span>
                  <span className="metric-card-label">Memory</span>
                  <span className="metric-card-value">
                    {metrics.memory ? Math.round(metrics.memory) : '—'}
                  </span>
                  <span className="metric-card-unit">kilobytes</span>
                </div>

                <div className={`metric-card ${metrics.exitCode !== null ? 'has-data' : ''} ${metrics.exitCode !== '0' && metrics.exitCode !== 0 ? 'error' : 'highlight'}`}>
                  <span className="metric-card-icon">🔢</span>
                  <span className="metric-card-label">Exit Code</span>
                  <span className="metric-card-value">
                    {metrics.exitCode ?? '—'}
                  </span>
                  <span className="metric-card-unit">
                    {metrics.exitCode === '0' || metrics.exitCode === 0 ? 'success' : metrics.exitCode !== null ? 'error' : ''}
                  </span>
                </div>

                <div className={`metric-card ${metrics.status ? 'has-data' : ''}`}>
                  <span className="metric-card-icon">📋</span>
                  <span className="metric-card-label">Status</span>
                  <span className="metric-card-value" style={{ fontSize: 13 }}>
                    {metrics.status ?? '—'}
                  </span>
                  <span className="metric-card-unit">judge0</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Execution status strip */}
      <div className="exec-status">
        {statusBadge()}
        {metrics.time && !loading && (
          <span style={{ color: 'var(--text-muted)', fontSize: 11, marginLeft: 4 }}>
            {(parseFloat(metrics.time) * 1000).toFixed(1)}ms · {Math.round(metrics.memory ?? 0)}KB
          </span>
        )}
      </div>

      {/* Stdin Panel */}
      <div className="stdin-panel">
        <div className="stdin-header" onClick={() => setStdinOpen(o => !o)}>
          <span className="stdin-header-left">
            <span>⌨</span>
            <span>Standard Input (stdin)</span>
          </span>
          <span className={`stdin-chevron${stdinOpen ? ' open' : ''}`}>▼</span>
        </div>
        {stdinOpen && (
          <textarea
            className="stdin-textarea"
            placeholder="Provide input for your program here…"
            value={stdin}
            onChange={e => setStdin(e.target.value)}
            spellCheck={false}
          />
        )}
      </div>
    </div>
  );
}