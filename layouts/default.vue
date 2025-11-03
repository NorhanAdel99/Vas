<template>
  <div>
    <layout-aside />

    <div id="main" :class="{ active: isMenuActive }">
      <layout-header />
      <NuxtPage />
    </div>
  </div>
</template>

<script setup>
const isMenuActive = ref(false);
function toggleSideMenu() {
  isMenuActive.value = !isMenuActive.value;
}

// Provide the state and method to child components
provide("isMenuActive", isMenuActive);
provide("toggleSideMenu", toggleSideMenu);
</script>

<style>
#main.active .side_menu {
  transform: translateX(0);
}
</style>
