import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
	completedTasksCleared,
	selectActiveTasks,
	selectAllTasks,
	selectCompletedTasks,
	taskAdded,
	taskDeleted,
	taskStatusToggled,
} from './features/tasks/tasksSlice'

function Stats() {
	const totalTasks = useSelector(selectAllTasks).length
	const activeTasks = useSelector(selectActiveTasks).length
	const completedTasks = useSelector(selectCompletedTasks).length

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

function TaskForm() {
	const dispatch = useDispatch()
	const [taskText, setTaskText] = useState('')

	const addTask = (event) => {
		event.preventDefault()

		if (!taskText.trim()) {
			return
		}

		dispatch(taskAdded(taskText.trim()))
		setTaskText('')
	}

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

function SearchPanel({ searchText, setSearchText }) {
	const dispatch = useDispatch()

	return (
		<div className="search-panel">
			<input
				type="text"
				placeholder="Поиск задачи"
				value={searchText}
				onChange={(event) => setSearchText(event.target.value)}
			/>
			<button type="button" onClick={() => dispatch(completedTasksCleared())}>
				Очистить выполненные
			</button>
		</div>
	)
}

function TaskItem({ task }) {
	const dispatch = useDispatch()

	return (
		<div className={`task-card ${task.completed ? 'completed' : ''}`}>
			<div>
				<h3>{task.text}</h3>
				<p>Дата создания: {task.createdAt}</p>
				<p>Статус: {task.completed ? '✓ выполнено' : '⭕ не выполнено'}</p>
			</div>
			<div className="task-actions">
				<button
					type="button"
					onClick={() => dispatch(taskStatusToggled(task.id))}
				>
					{task.completed ? 'Сделать активной' : 'Выполнено'}
				</button>
				<button type="button" onClick={() => dispatch(taskDeleted(task.id))}>
					Удалить
				</button>
			</div>
		</div>
	)
}

function TaskList({ searchText }) {
	const tasks = useSelector(selectAllTasks)

	const filteredTasks = tasks.filter((task) =>
		task.text.toLowerCase().includes(searchText.toLowerCase())
	)

	if (filteredTasks.length === 0) {
		return <p className="empty">Задачи не найдены</p>
	}

	return (
		<div className="task-list">
			{filteredTasks.map((task) => (
				<TaskItem key={task.id} task={task} />
			))}
		</div>
	)
}

function App() {
	const [searchText, setSearchText] = useState('')
	const tasks = useSelector(selectAllTasks)

	useEffect(() => {
		localStorage.setItem('studyTasks', JSON.stringify(tasks))
	}, [tasks])

	return (
		<div className="app">
			<div className="container">
				<header className="header">
					<h1>Менеджер учебных задач</h1>
					<p>Приложение для планирования и контроля учебных дел</p>
				</header>

				<Stats />
				<TaskForm />
				<SearchPanel searchText={searchText} setSearchText={setSearchText} />
				<TaskList searchText={searchText} />
			</div>
		</div>
	)
}

export default App