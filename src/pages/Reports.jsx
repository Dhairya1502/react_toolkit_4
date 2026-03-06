import { useDispatch, useSelector } from "react-redux";
import { addTask, toggleTask, deleteTask } from "../redux/slices/taskSlice";
import { useState, useMemo } from "react";

const Reports = () => {

  const [text, setText] = useState("");

  const tasks = useSelector((state) => state.tasks.tasks);
  const dispatch = useDispatch();

  // useMemo for derived data
  const completedTasks = useMemo(() => {
    return tasks.filter(t => t.completed).length;
  }, [tasks]);

  const pendingTasks = useMemo(() => {
    return tasks.filter(t => !t.completed).length;
  }, [tasks]);

  const completionPercentage = useMemo(() => {
    if (tasks.length === 0) return 0;
    return Math.round((completedTasks / tasks.length) * 100);
  }, [tasks, completedTasks]);

  const handleAdd = () => {
    if (text.trim() !== "") {
      dispatch(addTask(text));
      setText("");
    }
  };

  return (
    <div className="report-container">

      <h1 className="report-title">Task Reports</h1>

      {/* REPORT SUMMARY */}
      <div className="report-grid">

        <div className="report-card">
          <p className="report-label">Total Tasks</p>
          <p className="report-number">{tasks.length}</p>
        </div>

        <div className="report-card">
          <p className="report-label">Completed Tasks</p>
          <p className="report-number">{completedTasks}</p>
        </div>

        <div className="report-card">
          <p className="report-label">Pending Tasks</p>
          <p className="report-number">{pendingTasks}</p>
        </div>

        <div className="report-card">
          <p className="report-label">Completion Rate</p>
          <p className="report-number">{completionPercentage}%</p>

          <div className="report-progress">
            <div
              className="report-progress-bar"
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
        </div>

      </div>

      {/* ADD TASK SECTION */}
      <div style={{ marginTop: "40px", display: "flex", gap: "10px" }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter task"
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            flex: 1
          }}
        />

        <button className="btn btn-complete" onClick={handleAdd}>
          Add Task
        </button>
      </div>

      {/* TASK LIST */}
      <div className="grid" style={{ marginTop: "30px" }}>

        {tasks.map((task) => (
          <div className="card" key={task.id}>

            <h3 className={task.completed ? "completed-text" : ""}>
              {task.text}
            </h3>

            <div className="task-actions">

              <button
                className="btn btn-complete"
                onClick={() => dispatch(toggleTask(task.id))}
              >
                Toggle
              </button>

              <button
                className="btn btn-delete"
                onClick={() => dispatch(deleteTask(task.id))}
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Reports;