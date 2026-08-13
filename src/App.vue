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

      <el-button
        type="primary"
        :icon="Plus"
        @click="openModal({ mode: 'create' })"
      >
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
          @editContainer="openRenameModal"
        />
      </div>
    </div>

    <TaskDialog
      v-model="dialogVisible"
      @save="createTask"
      :default-status="selectedStatusForNewTask"
      :task-to-edit="selectedTaskToEdit"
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
import { useStore } from "vuex";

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

const onSubmit = () => {
  store.commit("ADD_STATUS", formInline.status);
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
  store.commit("RENAME_STATUS", {
    id: editingContainerId.value,
    newName: trimmed,
  });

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
