<script setup lang="ts">
import { computed } from 'vue';

type FieldType = 'input' | 'select' | 'checkbox' | 'textarea';

interface FieldSchema {
  label: string;
  type: FieldType;
  attrs?: Record<string, any>;
  options?: { label: string; value: any }[];
}

interface Props {
  schema: Record<string, FieldSchema>;
  modelValue: Record<string, any>;
}

const props = defineProps<Props>();
const emit = defineEmits(['update:modelValue', 'submit', 'cancel']);

const formData = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

const updateField = (name: string, value: any) => {
  formData.value = {
    ...formData.value,
    [name]: value,
  };
};

const submitForm = () => {
  emit('submit', { ...props.modelValue });
};

const resetForm = () => {
  const emptyData: Record<string, any> = {};
  Object.keys(props.schema).forEach(key => {
    const type = props.schema[key].type;
    if (type === 'checkbox') emptyData[key] = false;
    else if (type === 'select') emptyData[key] = props.schema[key].options?.[0]?.value ?? '';
    else emptyData[key] = '';
  });
  emit('update:modelValue', emptyData);
  emit('cancel');
};
</script>

<template>
  <div class="form">
    <form class="form__inner" @submit.prevent="submitForm">
      <div
          v-for="(field, name) in schema"
          :key="name"
          class="form__field"
      >
        <div class="form__label">
          {{ field.label }}
        </div>

        <slot
            :name="name"
            :value="formData[name]"
            :update="(value:any) => updateField(name, value)"
            :field="field"
        >
          <input
              v-if="field.type === 'input'"
              class="form__control"
              v-bind="field.attrs"
              :value="formData[name]"
              @input="updateField(name, ($event.target as HTMLInputElement).value)"
          />

          <textarea
              v-else-if="field.type === 'textarea'"
              class="form__control"
              :value="formData[name]"
              @input="updateField(name, ($event.target as HTMLTextAreaElement).value)"
          />

          <select
              v-else-if="field.type === 'select'"
              class="form__control"
              :value="formData[name]"
              @change="updateField(name, ($event.target as HTMLSelectElement).value)"
          >
            <option
                v-for="opt in field.options"
                :key="opt.value"
                :value="opt.value"
            >
              {{ opt.label }}
            </option>
          </select>

          <input
              v-else-if="field.type === 'checkbox'"
              class="form__checkbox"
              type="checkbox"
              :checked="formData[name]"
              @change="updateField(name, ($event.target as HTMLInputElement).checked)"
          />
        </slot>
      </div>

      <div class="form__actions">
        <button class="form__btn form__btn--primary" type="submit">
          Сохранить
        </button>
        <button
            class="form__btn"
            type="button"
            @click="resetForm"
        >
          Отмена
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped lang="scss">
.form {
  display: flex;
  justify-content: center;
}

.form__inner {
  width: 100%;
  max-width: 500px;
  padding: 20px;
  background: #1e1e1e;
  border-radius: 12px;
}

.form__field {
  margin-bottom: 16px;
}

.form__label {
  margin-bottom: 6px;
  color: #cccccc;
}

.form__control {
  width: 100%;
  padding: 8px;
  background: #2a2a2a;
  border: 1px solid #444444;
  color: #ffffff;
  resize: none;
}

.form__actions {
  display: flex;
  gap: 12px;
}

.form__btn {
  padding: 8px 14px;
  background: #444444;
  color: #ffffff;
  border: none;
  cursor: pointer;
}

.form__btn--primary {
  background: #c9a227;
  color: #000000;
}

</style>
