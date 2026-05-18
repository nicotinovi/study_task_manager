import { createSlice, nanoid } from '@reduxjs/toolkit'

const savedTasks = localStorage.getItem('studyTasks')

const initialState = savedTasks ? JSON.parse(savedTasks) : []

const tasksSlice = createSlice({
	name: 'tasks',
	initialState,
	reducers: {
		taskAdded: {
			reducer(state, action) {
				state.unshift(action.payload)
			},
			prepare(text) {
				return {
					payload: {
						id: nanoid(),
						text,
						completed: false,
						createdAt: new Date().toLocaleDateString('ru-RU'),
					},
				}
			},
		},
		taskStatusToggled(state, action) {
			const task = state.find((task) => task.id === action.payload)

			if (task) {
				task.completed = !task.completed
			}
		},
		taskDeleted(state, action) {
			return state.filter((task) => task.id !== action.payload)
		},
		completedTasksCleared(state) {
			return state.filter((task) => !task.completed)
		},
	},
})

export const {
	taskAdded,
	taskStatusToggled,
	taskDeleted,
	completedTasksCleared,
} = tasksSlice.actions

export const selectAllTasks = (state) => state.tasks
export const selectActiveTasks = (state) =>
	state.tasks.filter((task) => !task.completed)
export const selectCompletedTasks = (state) =>
	state.tasks.filter((task) => task.completed)

export default tasksSlice.reducer