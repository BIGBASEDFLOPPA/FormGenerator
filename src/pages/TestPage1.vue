<script setup lang="ts">
import { ref } from 'vue';
import { useStore } from 'vuex';
import FormGenerator from "../components/FormGenerator.vue";


const store = useStore();

const schema = {
  name: { label: 'Имя', type: 'input' },
  email: { label: 'Email', type: 'input', attrs: { type: 'email' } },
  age: { label: 'Возраст', type: 'input', attrs: { type: 'number' } },
};

const model = ref({
  name: '',
  email: '',
  age: '',
});
const submit = (data: Record<string, any>) => {
  console.log(data);
  store.commit('saveForm', { formName: 'testpage1', data });
};

</script>

<template>
  <FormGenerator
      v-model="model"
      :schema="schema"
      @submit="submit"
      @cancel="console.log('cancel')"
  />
</template>
