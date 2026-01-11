import './App.css';
import StudentCrud from "./components/StudentCrud";

function App() {
  return (
    <div className="App center-screen">
      <div className="card">
        <h2 className="title">Student CRUD Application</h2>
        <p className="subtitle">Manage students — add, edit, or remove records</p>
        <StudentCrud />
      </div>
    </div>
  );
}

export default App;
