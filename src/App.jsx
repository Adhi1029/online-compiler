import { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';
import './index.css';

import LineSidebar from './components/LineSidebar';
import EditorPanel from './components/EditorPanel';
import OutputPanel from './components/OutputPanel';
import Topbar from './components/Topbar';
import StatusBar from './components/StatusBar';

// ── Language configuration ─────────────────────────────────────────
const LANG_META = {
  python: {
    label: 'Python',
    ext: 'py',
    judge0Id: 71,
    icon: '🐍',
    monacoId: 'python',
  },
  c: {
    label: 'C',
    ext: 'c',
    judge0Id: 50,
    icon: '🔵',
    monacoId: 'c',
  },
  cpp: {
    label: 'C++',
    ext: 'cpp',
    judge0Id: 54,
    icon: '⚙️',
    monacoId: 'cpp',
  },
  java: {
    label: 'Java',
    ext: 'java',
    judge0Id: 62,
    icon: '☕',
    monacoId: 'java',
  },
  javascript: {
    label: 'JavaScript',
    ext: 'js',
    judge0Id: 63,
    icon: '🟨',
    monacoId: 'javascript',
  },
  typescript: {
    label: 'TypeScript',
    ext: 'ts',
    judge0Id: 74,
    icon: '🔷',
    monacoId: 'typescript',
  },
  rust: {
    label: 'Rust',
    ext: 'rs',
    judge0Id: 73,
    icon: '🦀',
    monacoId: 'rust',
  },
  go: {
    label: 'Go',
    ext: 'go',
    judge0Id: 60,
    icon: '🐹',
    monacoId: 'go',
  },
};

const LANGUAGES = Object.keys(LANG_META);

// ── Code Templates ──────────────────────────────────────────────────
const TEMPLATES = {
  python: `# Python — Hello World
def greet(name: str) -> str:
    return f"Hello, {name}!"

if __name__ == "__main__":
    message = greet("World")
    print(message)
`,

  c: `// C — Hello World
#include <stdio.h>
#include <string.h>

int main() {
    char name[] = "World";
    printf("Hello, %s!\\n", name);
    return 0;
}
`,

  cpp: `// C++ — Hello World
#include <iostream>
#include <string>

int main() {
    std::string name = "World";
    std::cout << "Hello, " << name << "!" << std::endl;
    return 0;
}
`,

  java: `// Java — Hello World
public class Main {
    public static void main(String[] args) {
        String name = "World";
        System.out.println("Hello, " + name + "!");
    }
}
`,

  javascript: `// JavaScript — Hello World
function greet(name) {
  return \`Hello, \${name}!\`;
}

const message = greet("World");
console.log(message);
`,

  typescript: `// TypeScript — Hello World
function greet(name: string): string {
  return \`Hello, \${name}!\`;
}

const message: string = greet("World");
console.log(message);
`,

  rust: `// Rust — Hello World
fn greet(name: &str) -> String {
    format!("Hello, {}!", name)
}

fn main() {
    let message = greet("World");
    println!("{}", message);
}
`,

  go: `// Go — Hello World
package main

import "fmt"

func greet(name string) string {
    return fmt.Sprintf("Hello, %s!", name)
}

func main() {
    message := greet("World")
    fmt.Println(message)
}
`,
};

// ── Sidebar items ───────────────────────────────────────────────────
const SIDEBAR_ITEMS = LANGUAGES.map(lang => ({
  label: LANG_META[lang].label,
  icon: LANG_META[lang].icon,
}));

// ── App ─────────────────────────────────────────────────────────────
function App() {
  const [language, setLanguage]   = useState('cpp');
  const [langIndex, setLangIndex] = useState(2); // cpp is index 2
  const [theme, setTheme]         = useState('vs-dark');
  const [isDark, setIsDark]       = useState(true);
  const [code, setCode]           = useState(TEMPLATES['cpp']);
  const [output, setOutput]       = useState('');
  const [stderr, setStderr]       = useState('');
  const [loading, setLoading]     = useState(false);
  const [stdin, setStdin]         = useState('');
  const [cursor, setCursor]       = useState({ line: 1, col: 1 });
  const [metrics, setMetrics]     = useState({
    time: null,
    memory: null,
    exitCode: null,
    status: null,
  });

  const abortRef = useRef(null);

  // ── Language switch ───────────────────────────────────────────────
  const changeLanguage = useCallback((index, label) => {
    const lang = LANGUAGES[index];
    if (!lang) return;
    setLanguage(lang);
    setLangIndex(index);
    setCode(TEMPLATES[lang]);
    setOutput('');
    setStderr('');
    setMetrics({ time: null, memory: null, exitCode: null, status: null });
  }, []);

  // ── Theme toggle ──────────────────────────────────────────────────
  const toggleTheme = useCallback(() => {
    setIsDark(d => {
      const next = !d;
      document.body.classList.toggle('light', !next);
      setTheme(next ? 'vs-dark' : 'light');
      return next;
    });
  }, []);

  // ── Run code ──────────────────────────────────────────────────────
  const runCode = useCallback(async () => {
    if (loading) return;
    setLoading(true);
    setOutput('');
    setStderr('');
    setMetrics({ time: null, memory: null, exitCode: null, status: null });

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const meta = LANG_META[language];
      const res = await axios.post(
        'https://ce.judge0.com/submissions?base64_encoded=false&wait=true',
        {
          source_code: code,
          language_id: meta.judge0Id,
          stdin: stdin || '',
        },
        {
          signal: controller.signal,
          timeout: 30000,
        }
      );

      const d = res.data;
      setOutput(d.stdout || (d.compile_output && !d.stderr ? d.compile_output : '') || '');
      setStderr(d.stderr || d.compile_output || '');
      setMetrics({
        time:     d.time     ?? null,
        memory:   d.memory   ?? null,
        exitCode: d.exit_code ?? (d.status?.id === 3 ? 0 : d.status?.id ?? null),
        status:   d.status?.description ?? 'Unknown',
      });
    } catch (err) {
      if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') {
        setOutput('');
        setStderr('Execution cancelled.');
      } else {
        setStderr('Execution failed: ' + (err.message || 'Network error'));
      }
    } finally {
      setLoading(false);
      abortRef.current = null;
    }
  }, [loading, language, code, stdin]);

  // Stop / cancel execution
  const stopExecution = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  // ── Ctrl+Enter global listener ────────────────────────────────────
  useEffect(() => {
    const handler = () => runCode();
    window.addEventListener('compiler:run', handler);
    return () => window.removeEventListener('compiler:run', handler);
  }, [runCode]);

  // Also catch native Ctrl+Enter when focus is outside editor
  useEffect(() => {
    const handler = e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        runCode();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [runCode]);

  // ── Loading bar ───────────────────────────────────────────────────
  return (
    <div className="app">
      {loading && <div className="loading-bar" />}

      {/* Topbar */}
      <Topbar
        language={language}
        loading={loading}
        onRun={runCode}
        onStop={stopExecution}
        onThemeToggle={toggleTheme}
        isDark={isDark}
        LANG_META={LANG_META}
      />

      {/* Body */}
      <div className="app-body">

        {/* Language Sidebar */}
        <div className="language-sidebar">
          <div className="sidebar-header">
            <span className="sidebar-header-dot" />
            Languages
          </div>
          <div className="sidebar-content">
            <LineSidebar
              items={SIDEBAR_ITEMS}
              accentColor="#A855F7"
              textColor="#8b92b3"
              markerColor="#4a4a6a"
              showIndex={true}
              showMarker={true}
              proximityRadius={110}
              maxShift={28}
              falloff="smooth"
              markerLength={52}
              markerGap={4}
              tickScale={0.5}
              scaleTick={true}
              itemGap={18}
              fontSize={0.92}
              smoothing={90}
              defaultActive={langIndex}
              onItemClick={changeLanguage}
            />
          </div>
        </div>

        {/* Main Editor Area */}
        <div className="main">
          <div className="editor-output">

            {/* Editor */}
            <div className="editor-pane">
              <div className="editor-pane-header">
                <div className="editor-tab">
                  <span className="editor-tab-circle" />
                  main.{LANG_META[language]?.ext}
                </div>
              </div>
              <EditorPanel
                language={LANG_META[language]?.monacoId}
                theme={theme}
                code={code}
                setCode={setCode}
                onCursorChange={setCursor}
              />
            </div>

            {/* Output */}
            <OutputPanel
              output={output}
              stderr={stderr}
              loading={loading}
              metrics={metrics}
              stdin={stdin}
              setStdin={setStdin}
            />

          </div>
        </div>
      </div>

      {/* Status Bar */}
      <StatusBar
        language={language}
        cursor={cursor}
        LANG_META={LANG_META}
      />
    </div>
  );
}

export default App;