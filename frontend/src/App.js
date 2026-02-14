import React, { useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // The Voice Engine
  const speak = (text) => {
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text);
    synth.speak(utterance);
  };

  const addTask = () => {
    const newTask = { title: input, deadline: "Tonight" };
    setTasks([...tasks, newTask]);
    speak(`New task added: ${input}. Get to work.`);
    setInput("");
  };

  return (
    <div style={{ padding: "50px", fontFamily: "Arial" }}>
      <h1>Student Assistant Bot 🤖</h1>

      <div className="card">
        <h2>Add Assignment</h2>
        <input 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="What do you need to do?" 
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="list">
        <h3>Your Grind:</h3>
        {tasks.map((t, index) => (
          <p key={index}>🔴 {t.title} (Due: {t.deadline})</p>
        ))}
      </div>
    </div>
  );
}
// Example inside App.js
useEffect(() => {
  fetch('http://127.0.0.1:8000/tasks')
    .then(response => response.json())
    .then(data => setTasks(data));
}, []);

export default App;
