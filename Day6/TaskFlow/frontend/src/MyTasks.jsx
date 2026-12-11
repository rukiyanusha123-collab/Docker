
function MyTasks({
  tasks = [],
  loading,
  search,
  setSearch,
  filter,
  setFilter,
  onStatusChange,
  onPriorityChange,
  onDelete,
  title,
  setTitle,
  description,
  setDescription,
  priority,
  setPriority,
  onAddTask,
  adding,
  totalTasks,
  completedCount,
}) {
  const safeTasks = Array.isArray(tasks) ? tasks : [];

  const handleToggle = (task) => {
    const nextStatus =
      task.status === "Completed" ? "Todo" : "Completed";

    onStatusChange(task._id, nextStatus);
  };

  return (
    <div className="my-tasks-page">
      <header className="topbar tasks-topbar">
        <div>
          <div className="eyebrow">YOUR WORKSPACE / TASKS</div>
          <h1>My Tasks<span className="heading-sparkle">.</span></h1>
          <p>Plan your day, stay organised and get things done.</p>
        </div>

        <div className="task-total-pill">
          <strong>{totalTasks}</strong>
          <span>total tasks</span>
        </div>
      </header>

      <section className="task-overview-strip">
        <div>
          <span className="section-kicker">YOUR TASK OVERVIEW</span>
          <h2>{totalTasks} Tasks</h2>
          <p>{completedCount} completed so far. Keep it up!</p>
        </div>
        <div className="overview-check">✓</div>
      </section>

      <section className="task-form-card">
        <div className="form-heading">
          <div className="form-icon">＋</div>
          <div>
            <span className="section-kicker">ADD SOMETHING NEW</span>
            <h2>Create a New Task</h2>
            <p>Write down your next goal and get started.</p>
          </div>
        </div>

        <form onSubmit={onAddTask} className="task-create-form">
          <div className="form-field">
            <label htmlFor="task-title">Task title</label>
            <input
              id="task-title"
              type="text"
              placeholder="e.g. Complete my project..."
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="task-description">Description</label>
            <textarea
              id="task-description"
              placeholder="Add a few details about this task..."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={3}
            />
          </div>

          <div className="task-form-bottom">
            <div className="priority-input">
              <label htmlFor="new-task-priority">Priority</label>
              <select
                id="new-task-priority"
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
              </select>
            </div>

            <button type="submit" disabled={adding}>
              {adding ? "Adding task..." : "＋ Add New Task"}
            </button>
          </div>
        </form>
      </section>

      <section className="my-task-list-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">YOUR WORKLOAD</span>
            <h2>All My Tasks</h2>
          </div>
          <span className="task-count-label">
            {safeTasks.length} showing
          </span>
        </div>

        <div className="task-toolbar">
          <div className="search-wrap">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search your tasks..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            aria-label="Filter tasks by status"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All tasks</option>
            <option value="Todo">To do</option>
            <option value="In Progress">In progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        {loading ? (
          <div className="empty-state">
            <div className="loading-spinner" />
            Loading your tasks...
          </div>
        ) : safeTasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">✦</div>
            <h3>No tasks found</h3>
            <p>
              Try another search or filter, or create a new task above.
            </p>
          </div>
        ) : (
          <div className="my-task-list">
            {safeTasks.map((task, index) => {
              const isCompleted = task.status === "Completed";
              const taskPriority = task.priority || "Low";

              return (
                <article className="my-task-card" key={task._id}>
                  <div className="my-task-card-top">
                    <span className="my-task-number">
                      TASK {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={`priority-badge ${taskPriority.toLowerCase()}`}>
                      {taskPriority} priority
                    </span>
                  </div>

                  <div className="my-task-title-row">
                    <button
                      type="button"
                      className={`task-complete-button ${isCompleted ? "is-completed" : ""}`}
                      onClick={() => handleToggle(task)}
                      aria-label={isCompleted ? "Mark as todo" : "Mark as completed"}
                      title={isCompleted ? "Mark as Todo" : "Mark as Completed"}
                    >
                      {isCompleted ? "✓" : ""}
                    </button>

                    <div className="my-task-title-content">
                      <h3 className={isCompleted ? "completed-title" : ""}>
                        {task.title}
                      </h3>
                      {task.description && (
                        <p>{task.description}</p>
                      )}
                    </div>
                  </div>

                  <div className="my-task-card-bottom">
                    <span className={`status-badge ${isCompleted ? "completed" : task.status === "In Progress" ? "in-progress" : "todo"}`}>
                      <span className="status-dot" />
                      {task.status || "Todo"}
                    </span>

                    <div className="my-task-actions">
                      <select
                        aria-label={`Change status for ${task.title}`}
                        value={task.status || "Todo"}
                        onChange={(event) =>
                          onStatusChange(task._id, event.target.value)
                        }
                      >
                        <option value="Todo">To do</option>
                        <option value="In Progress">In progress</option>
                        <option value="Completed">Completed</option>
                      </select>

                      <select
                        aria-label={`Change priority for ${task.title}`}
                        value={taskPriority}
                        onChange={(event) =>
                          onPriorityChange(task._id, event.target.value)
                        }
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                      </select>

                      <button
                        type="button"
                        className="delete-task-button"
                        onClick={() => onDelete(task._id)}
                        title="Delete task"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default MyTasks;
