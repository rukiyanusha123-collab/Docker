
import { useEffect, useMemo, useState } from "react";
import {
  createTask,
  updateTask,
  deleteTask,
} from "./api";
import MyTasks from "./MyTasks";

function Dashboard({ user, onLogout }) {
  const [activePage, setActivePage] = useState("overview");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");
        const response = await fetch("/api/tasks", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load tasks");
        }

        const taskList = Array.isArray(data)
          ? data
          : Array.isArray(data.tasks)
            ? data.tasks
            : Array.isArray(data.data)
              ? data.data
              : [];

        setTasks(taskList);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Todo"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completionRate = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        (task.title || "").toLowerCase().includes(search.toLowerCase()) ||
        (task.description || "").toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || task.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  const handleAddTask = async (event) => {
    event.preventDefault();

    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    try {
      setAdding(true);
      setError("");

      const result = await createTask({
        title: title.trim(),
        description: description.trim(),
        priority,
        status: "Todo",
      });

      const newTask = result.task || result.data || result;

      if (newTask && newTask._id) {
        setTasks((previous) => [newTask, ...previous]);
      } else {
        const token = localStorage.getItem("token");
        const response = await fetch("/api/tasks", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        setTasks(Array.isArray(data) ? data : data.tasks || []);
      }

      setTitle("");
      setDescription("");
      setPriority("Low");
    } catch (err) {
      setError(err.message || "Could not add task");
    } finally {
      setAdding(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      setError("");
      await updateTask(id, { status });

      setTasks((previous) =>
        previous.map((task) =>
          task._id === id ? { ...task, status } : task
        )
      );
    } catch (err) {
      setError(err.message || "Could not update task status");
    }
  };

  const handlePriorityChange = async (id, priorityValue) => {
    try {
      setError("");
      await updateTask(id, { priority: priorityValue });

      setTasks((previous) =>
        previous.map((task) =>
          task._id === id
            ? { ...task, priority: priorityValue }
            : task
        )
      );
    } catch (err) {
      setError(err.message || "Could not update priority");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      setError("");
      await deleteTask(id);
      setTasks((previous) =>
        previous.filter((task) => task._id !== id)
      );
    } catch (err) {
      setError(err.message || "Could not delete task");
    }
  };

  const firstName =
    user?.name?.split(" ")[0] ||
    user?.username?.split(" ")[0] ||
    "there";

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">T</div>
          <span>taskflow<span className="brand-dot">.</span></span>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activePage === "overview" ? "active" : ""}`}
            onClick={() => setActivePage("overview")}
          >
            <span className="nav-icon">▦</span>
            <span>Overview</span>
          </button>

          <button
            className={`nav-item ${activePage === "mytasks" ? "active" : ""}`}
            onClick={() => setActivePage("mytasks")}
          >
            <span className="nav-icon">✓</span>
            <span>My Tasks</span>
            <span className="nav-count">{tasks.length}</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <div className="tip-icon">✦</div>
            <h3>Small steps.</h3>
            <h3>Big progress.</h3>
            <p>Stay consistent and make every day count.</p>
          </div>

          <div className="sidebar-profile">
            <div className="avatar">
              {firstName.charAt(0).toUpperCase()}
            </div>
            <div className="profile-info">
              <strong>{user?.name || user?.username || "My Account"}</strong>
              <span>Personal workspace</span>
            </div>
            <button
              className="logout-button"
              onClick={onLogout}
              title="Logout"
            >
              ↗
            </button>
          </div>
        </div>
      </aside>

      <main className="main-content">
        {error && (
          <div className="error-message">
            <span>{error}</span>
            <button onClick={() => setError("")}>×</button>
          </div>
        )}

        {activePage === "overview" ? (
          <div className="overview-page">
            <header className="topbar">
              <div>
                <div className="eyebrow">YOUR WORKSPACE / OVERVIEW</div>
                <h1>Good day, {firstName} <span>✦</span></h1>
                <p>Here's what's happening with your tasks today.</p>
              </div>
              <div className="today-pill">
                <span className="online-dot" />
                Workspace active
              </div>
            </header>

            <section className="welcome-banner">
              <div className="welcome-copy">
                <span className="banner-eyebrow">YOUR DAILY MOMENTUM</span>
                <h2>Make today<br />count.</h2>
                <p>Every completed task is a step closer to your goals.</p>
                <button onClick={() => setActivePage("mytasks")}>
                  Explore my tasks <span>→</span>
                </button>
              </div>
              <div className="banner-art" aria-hidden="true">
                <div className="art-circle art-circle-one" />
                <div className="art-circle art-circle-two" />
                <div className="art-check">✓</div>
                <div className="art-sparkle">✦</div>
                <div className="art-small-dot" />
              </div>
              <div className="banner-decoration">TASKFLOW</div>
            </section>

            <section className="stats-grid">
              <article className="stat-card">
                <div className="stat-top">
                  <span>Total tasks</span>
                  <span className="stat-icon green-icon">▦</span>
                </div>
                <strong>{tasks.length}</strong>
                <small>Tasks in your workspace</small>
              </article>

              <article className="stat-card">
                <div className="stat-top">
                  <span>Completed</span>
                  <span className="stat-icon mint-icon">✓</span>
                </div>
                <strong>{completedTasks}</strong>
                <small>Goals you've finished</small>
              </article>

              <article className="stat-card">
                <div className="stat-top">
                  <span>In progress</span>
                  <span className="stat-icon orange-icon">◷</span>
                </div>
                <strong>{inProgressTasks}</strong>
                <small>Currently in motion</small>
              </article>

              <article className="stat-card">
                <div className="stat-top">
                  <span>To do</span>
                  <span className="stat-icon purple-icon">✧</span>
                </div>
                <strong>{pendingTasks}</strong>
                <small>Waiting for your attention</small>
              </article>
            </section>

            <section className="overview-bottom">
              <article className="progress-card">
                <div className="section-heading">
                  <div>
                    <span className="section-kicker">YOUR ACHIEVEMENT</span>
                    <h2>Completion progress</h2>
                  </div>
                  <span className="progress-percent">{completionRate}%</span>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${completionRate}%` }}
                  />
                </div>

                <div className="progress-footer">
                  <span>{completedTasks} of {tasks.length} tasks completed</span>
                  <span>Keep going ✦</span>
                </div>
              </article>

              <article className="recent-card">
                <div className="section-heading">
                  <div>
                    <span className="section-kicker">STAY ON TRACK</span>
                    <h2>Recent tasks</h2>
                  </div>
                  <button
                    className="text-link"
                    onClick={() => setActivePage("mytasks")}
                  >
                    View all →
                  </button>
                </div>

                {loading ? (
                  <div className="empty-state">Loading your tasks...</div>
                ) : tasks.length === 0 ? (
                  <div className="empty-state">
                    No tasks yet. Add your first task!
                  </div>
                ) : (
                  <div className="recent-list">
                    {tasks.slice(0, 4).map((task) => (
                      <div className="recent-task" key={task._id}>
                        <span className={`recent-check ${task.status === "Completed" ? "done" : ""}`}>
                          {task.status === "Completed" ? "✓" : ""}
                        </span>
                        <div className="recent-task-info">
                          <strong>{task.title}</strong>
                          <span>{task.status || "Todo"}</span>
                        </div>
                        <span className={`priority-dot ${(task.priority || "Low").toLowerCase()}`} />
                      </div>
                    ))}
                  </div>
                )}
              </article>
            </section>
          </div>
        ) : (
          <MyTasks
            tasks={filteredTasks}
            loading={loading}
            search={search}
            setSearch={setSearch}
            filter={filter}
            setFilter={setFilter}
            onStatusChange={handleStatusChange}
            onPriorityChange={handlePriorityChange}
            onDelete={handleDelete}
            title={title}
            setTitle={setTitle}
            description={description}
            setDescription={setDescription}
            priority={priority}
            setPriority={setPriority}
            onAddTask={handleAddTask}
            adding={adding}
            totalTasks={tasks.length}
            completedCount={completedTasks}
          />
        )}
      </main>
    </div>
  );
}

export default Dashboard;
