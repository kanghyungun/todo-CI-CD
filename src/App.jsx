import { useState, useEffect } from 'react'
import {
  createTask,
  toggleTask,
  removeTask,
  filterTasks,
  countRemaining,
  loadTasks,
} from './lib/todo'

export default function App() {
  const [tasks, setTasks] = useState(() => loadTasks())
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(tasks))
  }, [tasks])

  function handleAdd(e) {
    e.preventDefault()
    try {
      const newTask = createTask(input)
      setTasks((prev) => [...prev, newTask])
      setInput('')
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  const visibleTasks = filterTasks(tasks, filter)
  const remaining = countRemaining(tasks)

  return (
    <main style={{ maxWidth: 500, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Quản lý công việc</h1>

      <form onSubmit={handleAdd}>
        <label htmlFor="task-input">Tên công việc</label>
        <input
          id="task-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Thêm</button>
      </form>

      {error && <p role="alert" style={{ color: 'red' }}>{error}</p>}

      <div style={{ margin: '1rem 0', display: 'flex', gap: '0.5rem' }}>
        <button type="button" onClick={() => setFilter('all')}>Tất cả</button>
        <button type="button" onClick={() => setFilter('active')}>Chưa xong</button>
        <button type="button" onClick={() => setFilter('done')}>Đã xong</button>
      </div>

      <p>Còn {remaining} việc</p>

      <ul>
        {visibleTasks.map((task) => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => setTasks((prev) => toggleTask(prev, task.id))}
              />
              {task.title}
            </label>
            <button
              type="button"
              onClick={() => setTasks((prev) => removeTask(prev, task.id))}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}