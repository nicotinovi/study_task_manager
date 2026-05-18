import { useEffect, useState } from 'react'

function Stats({ tasks }) {
	const totalTasks = tasks.length
	const completedTasks = tasks.filter((task) => task.completed).length
	const activeTasks = totalTasks - completedTasks

	return (
		<div className="stats">
			<div className="stat-card">
				<span>Всего задач</span>
				<strong>{totalTasks}</strong>
			</div>
			<div className="stat-card">
				<span>Активных</span>
				<strong>{activeTasks}</strong>
			</div>
			<div className="stat-card">
				<span>Выполненных</span>
				<strong>{completedTasks}</strong>
			</div>
		</div>
	)
}

function TaskForm({ taskText, setTaskText, addTask }) {
	return (
		<form className="task-form" onSubmit={addTask}>
			<input
				type="text"
				placeholder="Введите учебную задачу"
				value={taskText}
				onChange={(event) => setTaskText(event.target.value)}
			/>
			<button type="submit">Добавить</button>
		</form>
	)
}

function SearchPanel({ searchText, setSearchText, clearCompletedTasks }) {
	return (
		<div className="search-panel">
			<input
				type="text"
				placeholder="Поиск задачи"
				value={searchText}
				onChange={(event) => setSearchText(event.target.value)}
			/>
			<button type="button" onClick={clearCompletedTasks}>
				Очистить выполненные
			</button>
		</div>
	)
}

function TaskItem({ task, toggleTaskStatus }) {
	return (
		<div className={`task-card ${task.completed ? 'completed' : ''}`}>
			<div>
				<h3>{task.text}</h3>
				<p>Дата создания: {task.createdAt}</p>
				<p>Статус: {task.completed ? '✓ выполнено' : '⭕ не выполнено'}</p>
			</div>
			<button type="button" onClick={() => toggleTaskStatus(task.id)}>
				{task.completed ? 'Сделать активной' : 'Выполнено'}
			</button>
		</div>
	)
}

function TaskList({ tasks, toggleTaskStatus }) {
	if (tasks.length === 0) {
		return <p className="empty">Задачи не найдены</p>
	}

	return (
		<div className="task-list">
			{tasks.map((task) => (
				<TaskItem
					key={task.id}
					task={task}
					toggleTaskStatus={toggleTaskStatus}
				/>
			))}
		</div>
	)
}

function App() {
	const [tasks, setTasks] = useState(() => {
		const savedTasks = localStorage.getItem('studyTasks')
		return savedTasks ? JSON.parse(savedTasks) : []
	})

	const [taskText, setTaskText] = useState('')
	const [searchText, setSearchText] = useState('')

	useEffect(() => {
		localStorage.setItem('studyTasks', JSON.stringify(tasks))
	}, [tasks])

	const addTask = (event) => {
		event.preventDefault()

		if (!taskText.trim()) {
			return
		}

		const newTask = {
			id: Date.now(),
			text: taskText.trim(),
			completed: false,
			createdAt: new Date().toLocaleDateString('ru-RU'),
		}

		setTasks([newTask, ...tasks])
		setTaskText('')
	}

	const toggleTaskStatus = (taskId) => {
		setTasks(
			tasks.map((task) =>
				task.id === taskId ? { ...task, completed: !task.completed } : task
			)
		)
	}

	const clearCompletedTasks = () => {
		setTasks(tasks.filter((task) => !task.completed))
	}

	const filteredTasks = tasks.filter((task) =>
		task.text.toLowerCase().includes(searchText.toLowerCase())
	)

	return (
		<div className="app">
			<div className="container">
				<header className="header">
					<h1>Менеджер учебных задач</h1>
					<p>Приложение для планирования и контроля учебных дел</p>
				</header>

				<Stats tasks={tasks} />

				<TaskForm
					taskText={taskText}
					setTaskText={setTaskText}
					addTask={addTask}
				/>

				<SearchPanel
					searchText={searchText}
					setSearchText={setSearchText}
					clearCompletedTasks={clearCompletedTasks}
				/>

				<TaskList tasks={filteredTasks} toggleTaskStatus={toggleTaskStatus} />
			</div>
		</div>
	)
}

export default App