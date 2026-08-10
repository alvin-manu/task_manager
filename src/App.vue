<template>
  <div>
    <el-row :gutter="20">
      <el-col
        :span="8"
        v-for="status in ['Not-started', 'In-progress', 'Done']"
        :key="status"
      >
        <TaskColumnVue
          :task="tasks.filter((t) => t.status === status)"
          :statusTitle="status"
          @handleOpenModal="openModal"
          @deleteTask="removeTask"
        />
      </el-col>
    </el-row>

    <TaskDialog
      v-model="dialogVisible"
      @save="createTask"
      :default-status="selectedStatusForNewTask"
    />
  </div>
</template>

<script setup>
import TaskColumnVue from "./components/TaskColumn.vue";
import TaskDialog from "./components/TaskDialog.vue";

import { ref } from "vue";

const dialogVisible = ref(false);
const selectedStatusForNewTask = ref("Not-started");

const openModal = (status) => {
  selectedStatusForNewTask.value = status;
  dialogVisible.value = true;
};

const removeTask = (taskId) => {
  tasks.value = tasks.value.filter(task => task.id !== taskId);
};

const tasks = ref([
  {
    id: 1,
    taskName: "Task 1",
    description: "description 1",
    date: "07-08-2026",
    priority: "Low",
    status: "In-progress",
  },
  {
    id: 2,
    taskName: "Task 2",
    description: "description 2",
    date: "07-08-2026",
    priority: "Urgent",
    status: "Done",
  },
  {
    id: 3,
    taskName: "Task 3",
    description: "description 3",
    date: "07-08-2026",
    priority: "Medium",
    status: "Not-started",
  },
  {
    id: 4,
    taskName: "Task 4",
    description: "description 4",
    date: "07-08-2026",
    priority: "Low",
    status: "In-progress",
  },
]);

const createTask = (newTask) => {
  tasks.value.push({
    id: Date.now(),
    ...newTask,
  });
};
</script>

<style scoped></style>
