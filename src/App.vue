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
        />
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import TaskColumnVue from "./components/TaskColumn.vue";
import { ref } from "vue";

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
</script>

<style scoped></style>
