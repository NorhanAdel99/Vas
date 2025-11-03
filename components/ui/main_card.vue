<template>
    <NuxtLink
      :class="[no_padding ? 'main_card no_padding' : 'main_card']"
      v-if="link"
      :to="to"
    >
      <slot></slot>
    </NuxtLink>
    <div v-else class="main_card">
      <slot></slot>
    </div>
</template>

<script setup>
// Define the props properly with types and optional default values
const props = defineProps({
  link: {
    type: Boolean,
    default: false, // Defaults to false if not provided
  },
  to: {
    type: String,
    required: true, // Makes 'to' prop required
  },
  no_padding: {
    type: Boolean,
    default: false,
    required: false,
  },
});
</script>

<style lang="scss">
.main_card {
  border-radius: 8px;
  background: #fff;
  box-shadow: 0px 4px 66px 0px rgba(0, 0, 0, 0.08);
  position: relative;
  display: block;
  padding: 20px;
  .no_padding{
    padding: 0px;
  }
}
</style>
