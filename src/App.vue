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

      <el-button type="primary" :icon="Plus" @click="openModal({ mode: 'create'})">
        Add Task
      </el-button>
    </div>

    <div class="status-container">
      <div
        v-for="container in status"
        :key="container.id"
        class="container-wrapper"
      >
        <TaskColumnVue
          :task="tasks.filter((t) => t.statusId === container.id)"
          :statusContainer="container"
          @handleOpenModal="openModal"
          @deleteTask="removeTask"
          @deleteContainer="handleDeleteContainer"
          @editContainer="openRenameModal"
        />
      </div>
    </div>

    <TaskDialog
      v-model="dialogVisible"
      @save="createTask"
      :default-status="selectedStatusForNewTask"
      :task-to-edit="selectedTaskToEdit"
      :status-to-select="status"
    />

    <el-dialog
      v-model="renameDialogVisible"
      title="Edit Container Name"
      width="400px"
    >
      <el-form @submit.prevent="saveContainerName">
        <el-form-item>
          <el-input
            v-model="editingContainerName"
            placeholder="e.g. In Progress"
            ref="renameInputRef"
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="renameDialogVisible = false">Cancel</el-button>
        <el-button
          type="primary"
          :disabled="!editingContainerName.trim()"
          @click="saveContainerName"
        >
          Save
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import TaskColumnVue from "./components/TaskColumn.vue";
import TaskDialog from "./components/TaskDialog.vue";
import { Plus } from "@element-plus/icons-vue";
import { useStore } from 'vuex';

import { computed, reactive, ref } from "vue";

const dialogVisible = ref(false);
const selectedStatusForNewTask = ref(1);
const selectedTaskToEdit = ref(null);

const store = useStore();

const status = computed(() => store.state.statuses);
const tasks = computed(() => store.state.task);

const formInline = reactive({
  status: "",
});
// const tasks = ref([
//   {
//     id: 1,
//     taskName: "Task 1",
//     description: "description 1",
//     date: "07-08-2026",
//     priority: "Low",
//     statusId: 1,
//   },
//   {
//     id: 2,
//     taskName: "Task 2",
//     description: "description 2",
//     date: "07-08-2026",
//     priority: "Urgent",
//     statusId: 2,
//   },
//   {
//     id: 3,
//     taskName: "Task 3",
//     description: "description 3",
//     date: "07-08-2026",
//     priority: "Medium",
//     statusId: 3,
//   },
//   {
//     id: 4,
//     taskName: "Task 4",
//     description: "description 4",
//     date: "07-08-2026",
//     priority: "Low",
//     statusId: 1,
//   },
// ]);

// const status = ref([
//   { id: 1, statusName: "Not-Started" },
//   { id: 2, statusName: "In-progress" },
//   { id: 3, statusName: "Done" },
// ]);

const onSubmit = () => {
  status.value.push({
    id: Date.now(),
    statusName: formInline.status,
  });
  formInline.status = "";
};

const openModal = (payload) => {
  if (payload.mode === "edit") {
    selectedTaskToEdit.value = payload.task;
    selectedStatusForNewTask.value = payload.task.statusId;
  } else {
    selectedTaskToEdit.value = null;
    selectedStatusForNewTask.value = payload.id;
  }
  dialogVisible.value = true;
};

const removeTask = (taskId) => {
  tasks.value = tasks.value.filter((task) => task.id !== taskId);
};

const createTask = (formData) => {
  if (selectedTaskToEdit.value) {
    const index = tasks.value.findIndex(
      (t) => t.id === selectedTaskToEdit.value.id,
    );
    if (index !== -1) {
      tasks.value[index] = {
        ...tasks.value[index],
        ...formData,
      };
    }
  } else {
    console.log(formData);
    tasks.value.push({
      id: Date.now(),
      ...formData,
    });
  }
};

const handleDeleteContainer = (containerid) => {
  tasks.value = tasks.value.filter((task) => task.statusId !== containerid);
  status.value = status.value.filter((item) => item.id !== containerid);
};

const renameDialogVisible = ref(false);
const editingContainerId = ref(null);
const editingContainerName = ref("");

const openRenameModal = (container) => {
  editingContainerId.value = container.id;
  editingContainerName.value = container.statusName;
  renameDialogVisible.value = true;
};

const saveContainerName = () => {
  const trimmed = editingContainerName.value.trim();
  if (!trimmed) return;

  const target = status.value.find((c) => c.id === editingContainerId.value);
  if (target) {
    target.statusName = trimmed;
  }

  renameDialogVisible.value = false;
};
</script>

<style scoped>
.status-creator-bar {
  display: flex;
  gap: 20px;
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

.status-container {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  padding-bottom: 16px;
  align-items: flex-start;
  width: 100%;
}

.container-wrapper {
  min-width: 360px;
}

.status-container::-webkit-scrollbar {
  height: 8px;
}

.status-container::-webkit-scrollbar-thumb {
  background: #333333;
  border-radius: 4px;
}

.status-container::-webkit-scrollbar-thumb:hover {
  background: #444444;
}


</style>
