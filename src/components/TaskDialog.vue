<template>
  <div>
    <el-dialog
      v-model="model"
      :title="isEditMode ? 'Edit Task' : 'Create New Task'"
      width="500"
      :before-close="handleClose"
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-position="top"
        class="task-form"
      >
        <el-form-item label="Task Name" prop="taskName">
          <el-input v-model="form.taskName" placeholder="e.g. Learn Vue" />
        </el-form-item>

        <el-form-item label="Description" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            placeholder="Brief details about the task..."
          />
        </el-form-item>

        <el-row :gutter="15">
          <el-col :span="12">
            <el-form-item label="Due Date" prop="date">
              <el-date-picker
                v-model="form.date"
                type="date"
                placeholder="Select date"
                format="DD-MM-YYYY"
                value-format="DD-MM-YYYY"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="Priority" prop="priority">
              <el-select
                v-model="form.priority"
                placeholder="Select"
                style="width: 100%"
              >
                <el-option label="High" value="High" />
                <el-option label="Medium" value="Medium" />
                <el-option label="Low" value="Low" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="Current Status" prop="statusId">
          <el-select
            v-model="form.statusId"
            placeholder="Select"
            style="width: 100%"
          >
            <el-option
              v-for="statusToSelect in status"
              :key="statusToSelect.id"
              :label="statusToSelect.statusName"
              :value="statusToSelect.id"
            />
          </el-select>
        </el-form-item>
      </el-form>

      <template #footer>
        <div class="dialog-footer">
          <el-button @click="closeModal">Cancel</el-button>
          <el-button type="primary" @click="submitForm">Save Task</el-button>
        </div>
      </template>
    </el-dialog>
    
  </div>
</template>
<script setup>
import { computed, reactive, ref, watch } from "vue";
import { ElMessageBox } from "element-plus";
import { useStore } from "vuex";

const model = defineModel();
const props = defineProps(["defaultStatus", "taskToEdit"]);
const store = useStore();

const status = computed(() => store.state.statuses);

const isEditMode = computed(() => !!props.taskToEdit);

const formRef = ref(null);

const form = reactive({
  taskName: "",
  description: "",
  date: "",
  priority: "Medium",
  statusId: "",
});

const rules = reactive({
  taskName: [
    { required: true, message: "Please enter task name", trigger: "blur" },
  ],
  description: [
    { required: true, message: "Please enter description", trigger: "blur" },
  ],
  date: [{ required: true, message: "Please select date", trigger: "change" }],
  priority: [
    { required: true, message: "Please select priority", trigger: "change" },
  ],
  statusId: [
    { required: true, message: "Please select status", trigger: "change" },
  ],
});

const resetForm = () => {
  form.taskName = "";
  form.description = "";
  form.date = "";
  form.priority = "Medium";
  form.statusId = "";

  if (formRef.value) {
    formRef.value.clearValidate();
  }
};
const closeModal = () => {
  model.value = false;
  resetForm();
};

const submitForm = async () => {
  if (!formRef.value) return;

  await formRef.value.validate((valid) => {
    if (valid) {
      store.dispatch("saveTask", {
        taskData: { ...form },
        editTaskId: props.taskToEdit ? props.taskToEdit.id : null,
      });
      closeModal();
    }
  });
};

const handleClose = (done) => {
  ElMessageBox.confirm("Are you sure to close this dialog?")
    .then(() => {
      resetForm();
      done();
    })
    .catch(() => {
      // catch error
    });
};

watch(
  () => [props.taskToEdit, props.defaultStatus],
  ([newTask, newDefaultStatus]) => {
    if (newTask) {
      form.taskName = newTask.taskName || "";
      form.description = newTask.description || "";
      form.date = newTask.date || "";
      form.priority = newTask.priority || "Medium";
      form.statusId = newTask.statusId;
    } else {
      resetForm();
      form.statusId = newDefaultStatus || "";
    }
  },
  { immediate: true },
);
</script>

<style scoped>
:deep(.el-dialog) {
  background-color: #222222 !important;
  border: 1px solid #333333;
  border-radius: 10px;
}
:deep(.el-input__inner) {
  color: #ffffff !important;
}

:deep(.el-dialog__title) {
  color: #ffffff !important;
  font-size: 1.1rem;
}

:deep(.el-form-item__label) {
  color: #fcfcfc !important;
}

:deep(.el-input__wrapper),
:deep(.el-textarea__inner),
:deep(.el-select__wrapper) {
  background-color: #181818 !important;
  border: 1px solid #333333 !important;
  box-shadow: none !important;
  color: #ffffff !important;
}
:deep(.el-select__placeholder) {
  color: #ffffff;
}

:deep(.el-input__wrapper.is-focus),
:deep(.el-textarea__inner:focus) {
  border-color: #409eff !important;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
