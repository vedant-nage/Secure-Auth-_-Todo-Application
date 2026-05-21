import { useEffect, useState } from "react";
import API from "../api/axios";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const token = localStorage.getItem("accessToken");

  // FETCH TASKS
  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(res.data.tasks);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ADD TASK
  const addTask = async () => {
    if (!title.trim()) return;

    try {
      await API.post(
        "/tasks",
        { title },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTitle("");

      fetchTasks();

    } catch (err) {
      console.log(err);
    }
  };

  // DELETE TASK
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchTasks();

    } catch (err) {
      console.log(err);
    }
  };

  // COMPLETE / UNDO TASK
  const toggleTask = async (task) => {
    try {
      await API.put(
        `/tasks/${task._id}`,
        {
          completed: !task.completed,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchTasks();

    } catch (err) {
      console.log(err);
    }
  };

  // LOGOUT
  const handleLogout = async () => {
    try {
      await API.post("/auth/logout");

      localStorage.removeItem("accessToken");

      window.location.href = "/";

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* HEADER */}
      <div className="flex justify-between items-center max-w-4xl mx-auto mb-8">

        <h1 className="text-4xl font-bold text-gray-800">
          Task Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
        >
          Logout
        </button>
      </div>

      {/* ADD TASK */}
      <div className="bg-white shadow-lg rounded-xl p-6 max-w-4xl mx-auto mb-8">

        <div className="flex gap-4">

          <input
            type="text"
            placeholder="Enter task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={addTask}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition"
          >
            Add Task
          </button>
        </div>
      </div>

      {/* TASK LIST */}
      <div className="max-w-4xl mx-auto grid gap-4">

        {tasks.length === 0 ? (

          <div className="text-center text-gray-500 text-lg">
            No tasks yet
          </div>

        ) : (

          tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white shadow-md rounded-xl p-5 flex justify-between items-center hover:shadow-xl transition"
            >

              <div>
                <h3
                  className={`text-xl font-semibold ${
                    task.completed
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }`}
                >
                  {task.title}
                </h3>

                <p
                  className={`mt-1 text-sm ${
                    task.completed
                      ? "text-green-500"
                      : "text-yellow-500"
                  }`}
                >
                  {task.completed
                    ? "Completed"
                    : "Pending"}
                </p>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex gap-3">

                <button
                  onClick={() => toggleTask(task)}
                  className={`px-4 py-2 rounded-lg text-white transition ${
                    task.completed
                      ? "bg-yellow-500 hover:bg-yellow-600"
                      : "bg-green-500 hover:bg-green-600"
                  }`}
                >
                  {task.completed
                    ? "Undo"
                    : "Complete"}
                </button>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;