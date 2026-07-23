import { useState } from 'react'

export default function TaskForm({ addTask }) {
  const [inputValue, setInputValue] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!inputValue.trim()) return
    addTask(inputValue)
    setInputValue('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="What needs to be done?"
        aria-label="New task title"
      />
      <button type="submit">Add</button>
    </form>
  )
}
