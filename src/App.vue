<template>
  <div>
    <div class="status-creator-bar">
      <el-form
        :inline="true"
        :model="formInline"
        class="status-form"
        @submit.prevent="onSubmit"
      >
        <el-form-item class="input-item">
          <el-input
            v-model="formInline.status"
            placeholder="e.g. Code Review, QA, Testing..."
            clearable
            @keyup.enter="onSubmit"
          />
        </el-form-item>

        <el-form-item class="button-item">
          <el-button
            type="primary"
            :icon="Plus"
            :disabled="!formInline.status.trim()"
            @click="onSubmit"
          >
            Create Container
          </el-button>
        </el-form-item>
      </el-form>
    </div>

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
import { Plus } from "@element-plus/icons-vue";

import { reactive, ref } from "vue";

const dialogVisible = ref(false);
const selectedStatusForNewTask = ref("Not-started");

const formInline = reactive({
  status: "",
});

const onSubmit = () => {
  status.value.push({
    id: Date.now(),
    statusName: formInline.status,
  });

  formInline.status =""
};

const openModal = (status) => {
  selectedStatusForNewTask.value = status;
  dialogVisible.value = true;
};

const removeTask = (taskId) => {
  tasks.value = tasks.value.filter((task) => task.id !== taskId);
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

const status = ref([
  { id: 1, statusName: "Not-Started" },
  { id: 2, statusName: "In-progress" },
  { id: 3, statusName: "Done" },
]);

const createTask = (newTask) => {
  tasks.value.push({
    id: Date.now(),
    ...newTask,
  });
};
</script>

<style scoped>
.status-creator-bar {
  background-color: #222222;
  border: 1px solid #333333;
  border-radius: 10px;
  padding: 12px 20px;
  margin-bottom: 24px;
  width: 100%;
  box-sizing: border-box;
}

.status-form {
  display: flex;
  align-items: center;
  width: 100%;
}

.status-form .input-item {
  flex: 1;
  display: flex;
  margin-right: 16px;
  margin-bottom: 0;
}

.status-form .input-item :deep(.el-input) {
  width: 100%;
}

.status-form .button-item {
  margin-right: 0;
  margin-bottom: 0;
}

.status-form :deep(.el-input__wrapper) {
  background-color: #181818;
  border: 1px solid #333333;
  box-shadow: none;
  width: 100%;
}

.status-form :deep(.el-input__inner) {
  color: #ffffff;
}
</style>
