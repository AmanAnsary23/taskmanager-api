import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../utils/api'

export default function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [form, setForm] = useState({ title: '', description: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks/')
      setTasks(res.data)
    } catch (err) {
      setError('Failed to fetch tasks')
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  const createTask = async (e) => {
    e.preventDefault()
    try {
      await API.post('/tasks/', form)
      setForm({ title: '', description: '' })
      setSuccess('Task created!')
      setTimeout(() => setSuccess(''), 2000)
      fetchTasks()
    } catch (err) {
      setError('Failed to create task')
    }
  }

  const toggleComplete = async (task) => {
    try {
      await API.put(`/tasks/${task.id}`, { is_completed: !task.is_completed })
      fetchTasks()
    } catch (err) {
      setError('Failed to update task')
    }
  }

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`)
      fetchTasks()
    } catch (err) {
      setError('Failed to delete task')
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-blue-600">Task Manager</h1>
          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        {/* Messages */}
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        {success && <p className="text-green-500 text-sm mb-4">{success}</p>}

        {/* Create Task Form */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-lg font-semibold mb-4">Create New Task</h2>
          <form onSubmit={createTask} className="space-y-3">
            <input
              type="text"
              placeholder="Task title"
              value={form.title}
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Description (optional)"
              value={form.description}
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 font-semibold"
            >
              Add Task
            </button>
          </form>
        </div>

        {/* Task List */}
        <div className="space-y-3">
          {tasks.length === 0 && (
            <p className="text-center text-gray-500">No tasks yet. Create one!</p>
          )}
          {tasks.map((task) => (
            <div key={task.id} className="bg-white p-4 rounded-xl shadow-md flex items-center justify-between">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={task.is_completed}
                  onChange={() => toggleComplete(task)}
                  className="w-5 h-5 cursor-pointer"
                />
                <div>
                  <p className={`font-semibold ${task.is_completed ? 'line-through text-gray-400' : ''}`}>
                    {task.title}
                  </p>
                  {task.description && (
                    <p className="text-sm text-gray-500">{task.description}</p>
                  )}
                </div>
              </div>
              <button
                onClick={() => deleteTask(task.id)}
                className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 text-sm"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}