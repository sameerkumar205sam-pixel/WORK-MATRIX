
import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'https://work-matrix-backend.onrender.com/api/tasks'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')
  const [newDescription, setNewDescription] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const [editingId, setEditingId] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editDescription, setEditDescription] = useState('')

  // Load tasks
  useEffect(() => {
    fetch(API_URL)
      .then(response => {
        if (!response.ok) throw new Error('Failed to load tasks')
        return response.json()
      })
      .then(data => setTasks(data))
      .catch(error => console.error(error))
  }, [])

  // Add task
  async function addTask(e) {
    e.preventDefault()

    if (!newTask.trim()) return

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTask.trim(),
          description: newDescription.trim()
        })
      })

      if (!response.ok) throw new Error('Could not add task')

      const task = await response.json()

      setTasks(prev => [task, ...prev])
      setNewTask('')
      setNewDescription('')
    } catch (error) {
      alert('Task add nahi hua.')
      console.error(error)
    }
  }

  // Start editing
  function startEdit(task) {
    setEditingId(task.id)
    setEditTitle(task.title)
    setEditDescription(task.description || '')
  }

  // Save edited task
  async function saveEdit(id) {
    if (!editTitle.trim()) {
      alert('Task title empty nahi ho sakta.')
      return
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: editTitle.trim(),
          description: editDescription.trim()
        })
      })

      if (!response.ok) {
        throw new Error('Could not edit task')
      }

      const updatedTask = await response.json()

      setTasks(prev =>
        prev.map(task =>
          task.id === id ? updatedTask : task
        )
      )

      setEditingId(null)
      setEditTitle('')
      setEditDescription('')

    } catch (error) {
      alert('Task edit nahi hua.')
      console.error(error)
    }
  }

  // Cancel editing
  function cancelEdit() {
    setEditingId(null)
    setEditTitle('')
    setEditDescription('')
  }

  // Delete task
  async function deleteTask(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Could not delete task')
      }

      setTasks(prev => prev.filter(task => task.id !== id))

    } catch (error) {
      alert('Task delete nahi hua.')
      console.error(error)
    }
  }

  // Update task status
  async function updateStatus(id, newStatus) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: newStatus
        })
      })

      if (!response.ok) {
        throw new Error('Could not update status')
      }

      const updatedTask = await response.json()

      setTasks(prev =>
        prev.map(task =>
          task.id === id ? updatedTask : task
        )
      )

    } catch (error) {
      alert('Status update nahi hua.')
      console.error(error)
    }
  }

  // Search and filter
  const filteredTasks = tasks.filter(task => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase())

    const matchesFilter =
      filter === 'All' || task.status === filter

    return matchesSearch && matchesFilter
  })

  // Calculate progress
  const completedCount = tasks.filter(
    task => task.status === 'Completed'
  ).length

  const pendingCount = tasks.filter(
    task => task.status === 'Pending'
  ).length

  const progress = tasks.length === 0
    ? 0
    : Math.round((completedCount / tasks.length) * 100)

  return (
    <div className="app">

      <aside className="sidebar">
        <h2>WorkSpace</h2>
        <p>Dashboard</p>
        <p>My Projects</p>
        <p>My Tasks</p>
        <p>Team Members</p>
        <p>Settings</p>
      </aside>

      <main className="main">

        <h1>Project Management Tool</h1>
        <p>Welcome! Manage your work in one place.</p>

        <div className="stats">

          <div className="card">
            <h3>Total Tasks</h3>
            <h2>{tasks.length}</h2>
          </div>

          <div className="card">
            <h3>Completed</h3>
            <h2>{completedCount}</h2>
          </div>

          <div className="card">
            <h3>Pending</h3>
            <h2>{pendingCount}</h2>
          </div>

        </div>

        <div className="progress-section">
          <div className="progress-info">
            <span>Project Progress</span>
            <span>{progress}%</span>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <h2>My Tasks</h2>

        {/* Add Task */}
        <form onSubmit={addTask}>

          <input
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
            placeholder="Enter task title..."
          />

          <textarea
            value={newDescription}
            onChange={e => setNewDescription(e.target.value)}
            placeholder="Enter task description..."
            rows="2"
          />

          <button type="submit">Add Task</button>

        </form>

        {/* Search and Filter */}
        <div className="task-controls">

          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="All">All Tasks</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

        </div>

        {/* Task List */}
        <div className="task-list">

          {filteredTasks.length === 0 ? (

            <p className="empty-message">No tasks found.</p>

          ) : (

            filteredTasks.map(task => (

              <div className="task" key={task.id}>

                <div className="task-details">

                  {editingId === task.id ? (

                    <div className="edit-area">

                      <input
                        value={editTitle}
                        onChange={e => setEditTitle(e.target.value)}
                        placeholder="Task title"
                      />

                      <textarea
                        value={editDescription}
                        onChange={e => setEditDescription(e.target.value)}
                        placeholder="Task description"
                        rows="2"
                      />

                      <div className="edit-buttons">

                        <button
                          type="button"
                          onClick={() => saveEdit(task.id)}
                        >
                          Save
                        </button>

                        <button
                          type="button"
                          onClick={cancelEdit}
                        >
                          Cancel
                        </button>

                      </div>

                    </div>

                  ) : (

                    <>

                      <h3>{task.title}</h3>

                      {task.description && (
                        <p className="task-description">
                          {task.description}
                        </p>
                      )}

                      <select
                        value={task.status}
                        onChange={e =>
                          updateStatus(task.id, e.target.value)
                        }
                      >
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>

                    </>

                  )}

                </div>

                {editingId !== task.id && (

                  <div className="task-actions">

                    <button
                      type="button"
                      onClick={() => startEdit(task)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteTask(task.id)}
                    >
                      Delete
                    </button>

                  </div>

                )}

              </div>

            ))

          )}

        </div>

      </main>

    </div>
  )
}

export default App
