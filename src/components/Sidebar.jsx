import Editor from "@monaco-editor/react";

export default function EditorPanel({ language, theme, code, setCode }) {
  return (
    <Editor
      height="100%"
      language={language}
      value={code}
      theme={theme}
      onChange={(value) => setCode(value)}
    />
  );
}