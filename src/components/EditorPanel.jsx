import Editor from '@monaco-editor/react';

const EDITOR_OPTIONS = {
  fontFamily: '"JetBrains Mono", "Fira Code", "Cascadia Code", ui-monospace, monospace',
  fontSize: 14,
  fontLigatures: true,
  lineHeight: 1.7,

  // Auto-complete & suggestions
  suggestOnTriggerCharacters: true,
  quickSuggestions: {
    other: true,
    comments: false,
    strings: true,
  },
  acceptSuggestionOnEnter: 'on',
  tabCompletion: 'on',
  wordBasedSuggestions: 'currentDocument',

  // Auto-closing brackets and pairs — the {} auto-fill feature
  autoClosingBrackets: 'always',
  autoClosingQuotes: 'always',
  autoClosingDelete: 'always',
  autoSurround: 'languageDefined',
  matchBrackets: 'always',
  bracketPairColorization: { enabled: true },

  // Code quality
  formatOnPaste: true,
  formatOnType: true,
  wordWrap: 'on',
  wrappingIndent: 'indent',

  // UI
  lineNumbers: 'on',
  glyphMargin: true,
  folding: true,
  foldingHighlight: true,
  showFoldingControls: 'mouseover',
  lineDecorationsWidth: 8,
  lineNumbersMinChars: 3,
  renderLineHighlight: 'line',
  renderLineHighlightOnlyWhenFocus: false,
  cursorBlinking: 'expand',
  cursorSmoothCaretAnimation: 'on',
  cursorStyle: 'line',
  smoothScrolling: true,
  mouseWheelZoom: true,

  // Minimap
  minimap: {
    enabled: true,
    scale: 1,
    showSlider: 'mouseover',
    renderCharacters: false,
  },

  // Performance
  scrollBeyondLastLine: false,
  scrollbar: {
    verticalScrollbarSize: 6,
    horizontalScrollbarSize: 6,
    useShadows: false,
  },

  // Padding
  padding: { top: 16, bottom: 16 },

  // Error squiggles via semantic tokens
  semanticHighlighting: { enabled: true },
  'semanticTokenColors': {},
};

export default function EditorPanel({ language, theme, code, setCode, onCursorChange }) {
  function handleEditorDidMount(editor, monaco) {
    // Register cursor position change
    if (onCursorChange) {
      editor.onDidChangeCursorPosition(e => {
        onCursorChange({
          line: e.position.lineNumber,
          col: e.position.column,
        });
      });
    }

    // Add Ctrl+Enter shortcut (propagated to parent via custom event)
    editor.addAction({
      id: 'run-code',
      label: 'Run Code',
      keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter],
      run: () => {
        window.dispatchEvent(new CustomEvent('compiler:run'));
      },
    });
  }

  return (
    <div className="editor-wrapper">
      <Editor
        height="100%"
        language={language === 'cpp' ? 'cpp' : language}
        value={code}
        theme={theme}
        onChange={val => setCode(val ?? '')}
        options={EDITOR_OPTIONS}
        onMount={handleEditorDidMount}
        loading={
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            height: '100%', color: '#8b92b3', fontFamily: 'Inter, sans-serif', fontSize: 13
          }}>
            Loading editor…
          </div>
        }
      />
    </div>
  );
}