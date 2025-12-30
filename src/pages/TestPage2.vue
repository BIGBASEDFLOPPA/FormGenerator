<script setup lang="ts">
import {ref} from 'vue';
import FormGenerator from "../components/FormGenerator.vue";
import { useStore } from 'vuex';

const store = useStore();

const schema = {
  message: {label: 'Сообщение', type: 'textarea'},
  rating: {
    label: 'Селект',
    type: 'select',
    options: [
      {label: '5', value: 5},
      {label: '4', value: 4},
      {label: '3', value: 3},
      {label: '2', value: 2},
      {label: '1', value: 1},
    ],
  },
  agree: {label: 'Чекбокс', type: 'checkbox'},
};

const model = ref({
  message: '',
  rating: 5,
  agree: false,
});

const submit = (data: Record<string, any>) => {
  console.log(data);
  store.commit('saveForm', { formName: 'testpage2', data });
};
</script>

<template>
  <FormGenerator
      v-model="model"
      :schema="schema"
      @submit="submit"
      @cancel="console.log('cancel')"
  >
  </FormGenerator>
</template>
