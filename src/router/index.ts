import { createRouter, createWebHistory } from 'vue-router';
import TestPage1 from "../pages/TestPage1.vue";
import TestPage2 from "../pages/TestPage2.vue";

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: TestPage1 },
    { path: '/TestPage2', component: TestPage2 },
  ],
});
