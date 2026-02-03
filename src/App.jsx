import { useState } from "react";
import axios from "axios";
import Editor from "@monaco-editor/react";
import "./index.css";

function App() {
  const [language, setLanguage] = useState("cpp");
  const [theme, setTheme] = useState("vs-dark");
  const [code, setCode] = useState(getTemplate("cpp"));
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const languageMap = {
    python: 71,
    c: 50,
    cpp: 54,
    java: 62,
    javascript: 63,
  };

  function getTemplate(lang) {
    switch (lang) {
      case "cpp":
        return `#include <iostream>
using namespace std;

int main() {
    cout << "Hello World";
    return 0;
}`;
      case "python":
        return `print("Hello World")`;
      case "c":
        return `#include <stdio.h>

int main() {
    printf("Hello World");
    return 0;
}`;
      case "java":
        return `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}`;
      case "javascript":
        return `console.log("Hello World");`;
      default:
        return "";
    }
  }

  const changeLanguage = (lang) => {
    setLanguage(lang);
    setCode(getTemplate(lang));
  };

  const toggleTheme = () => {
    const isLight = document.body.classList.toggle("light");
    setTheme(isLight ? "light" : "vs-dark");
  };

  const runCode = async () => {
    setLoading(true);
    setOutput("Running...");

    try {
      const res = await axios.post(
        "https://ce.judge0.com/submissions?base64_encoded=false&wait=true",
        {
          source_code: code,
          language_id: languageMap[language],
        }
      );

      setOutput(
        res.data.stdout ||
        res.data.stderr ||
        res.data.compile_output ||
        "No Output"
      );
    } catch {
      setOutput("Execution failed.");
    }

    setLoading(false);
  };

  return (
    <div className="app">

      {/* Sidebar */}
      <div className="sidebar">
        <div onClick={() => changeLanguage("python")}>🐍</div>
        <div onClick={() => changeLanguage("c")}>C</div>
        <div onClick={() => changeLanguage("cpp")}>C++</div>
        <div onClick={() => changeLanguage("java")}>☕</div>
        <div onClick={() => changeLanguage("javascript")}>JS</div>
      </div>

      {/* Main Area */}
      <div className="main">

        {/* Toolbar */}
        <div className="toolbar">
          <div className="file-tab">main.{language}</div>

          <div className="toolbar-right">
            <label className="toggle">
              <input type="checkbox" onChange={toggleTheme} />
              <span></span>
            </label>

            <button className="run-btn" onClick={runCode}>
              Run
            </button>
          </div>
        </div>

        {/* Editor + Output */}
        <div className="editor-output">

          <div className="editor">
            <Editor
              height="100%"
              language={language}
              value={code}
              theme={theme}
              onChange={(val) => setCode(val)}
            />
          </div>

          <div className="output">
            <div className="output-header">Output</div>
            <pre>{loading ? "Executing..." : output}</pre>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;