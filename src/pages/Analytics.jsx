import { useSelector } from "react-redux";
import { useMemo } from "react";

function Analytics() {

  const tasks = useSelector((state) => state.tasks.tasks);

  const totalTasks = tasks.length;

  const completedTasks = useMemo(() => {
    return tasks.filter(task => task.completed).length;
  }, [tasks]);

  const pendingTasks = useMemo(() => {
    return tasks.filter(task => !task.completed).length;
  }, [tasks]);

  return (
    <div className="container">

      <h1 className="analytics-title">Task Analytics</h1>

      <div className="analytics-grid">

        <div className="analytics-card">
          <h3>Total Tasks</h3>
          <p>{totalTasks}</p>
        </div>

        <div className="analytics-card">
          <h3>Completed Tasks</h3>
          <p>{completedTasks}</p>
        </div>

        <div className="analytics-card">
          <h3>Pending Tasks</h3>
          <p>{pendingTasks}</p>
        </div>

      </div>

    </div>
  );
}

export default Analytics;