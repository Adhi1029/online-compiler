export default function OutputPanel({ output }) {
  return (
    <div style={outputStyle}>
      <h4>Output</h4>
      <pre>{output}</pre>
    </div>
  );
}

const outputStyle = {
  width: "30%",
  background: "var(--panel)",
  padding: "10px",
  overflowY: "auto"
};