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
        increment(state) {
            state.count++
        }
    }
})