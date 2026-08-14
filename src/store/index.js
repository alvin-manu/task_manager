import { createStore } from 'vuex'

export const store = createStore({
    state() {
        return {
            statuses: [
                { id: 1, statusName: "Not-Started" },
                { id: 2, statusName: "In-progress" },
                { id: 3, statusName: "Done" },
            ],
            task: [
                {
                    id: 1,
                    taskName: "Task 1",
                    description: "description 1",
                    date: "07-08-2026",
                    priority: "Low",
                    statusId: 1,
                },
                {
                    id: 2,
                    taskName: "Task 2",
                    description: "description 2",
                    date: "07-08-2026",
                    priority: "Urgent",
                    statusId: 2,
                },
                {
                    id: 3,
                    taskName: "Task 3",
                    description: "description 3",
                    date: "07-08-2026",
                    priority: "Medium",
                    statusId: 3,
                },
                {
                    id: 4,
                    taskName: "Task 4",
                    description: "description 4",
                    date: "07-08-2026",
                    priority: "Low",
                    statusId: 1,
                },
            ]

        }
    },
    mutations: {
        ADD_STATUS(state, statusName) {
            state.statuses.push({
                id: Date.now(),
                statusName,
            });
        },
        RENAME_STATUS(state, { id, newName }) {
            const target = state.statuses.find((c) => c.id === id);
            if (target) {
                target.statusName = newName;
            }
        },
        DELETE_STATUS(state, containerId) {
            state.task = state.task.filter((task) => task.statusId !== containerId);
            state.statuses = state.statuses.filter((item) => item.id !== containerId);
        },
        
        ADD_TASK(state, taskData) {
            state.task.push({
                id: Date.now(),
                ...taskData,
            });
        },
        UPDATE_TASK(state, updatedTask) {
            const index = state.task.findIndex((t) => t.id === updatedTask.id);
            if (index !== -1) {
                state.task[index] = { ...state.task[index], ...updatedTask };
            }
        },
        DELETE_TASK(state, taskId) {
            state.task = state.task.filter((task) => task.id !== taskId);
        },
    },
    actions: {
        saveTask({ commit }, { taskData, editTaskId }) {
            if (editTaskId) {
                commit('UPDATE_TASK', { id: editTaskId, ...taskData });
            } else {
                commit('ADD_TASK', taskData);
            }
        },
    }
})