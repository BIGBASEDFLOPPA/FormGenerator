<template>
  <div class="app">
    <nav class="app__nav">
      <RouterLink class="app__link" to="/">TestPage1</RouterLink>
      <RouterLink class="app__link" to="/TestPage2">TestPage2</RouterLink>
    </nav>
    <RouterView />
  </div>
</template>

<style scoped lang="scss">
.app {
  min-height: 100vh;
  background:black;
}

.app__nav {
  display: flex;
  gap: 16px;
  padding: 16px;
  margin-bottom: 16px;
  background: #1e1e1e;
}

.app__link {
  color: #ffffff;
  text-decoration: none;
}
</style>
