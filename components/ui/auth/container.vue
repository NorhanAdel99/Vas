<template>
  <div :class="[{ 'contain_auth': auth } , { 'contain_otp': otp }]" >
    <ui_main_card >
      <slot></slot>
    </ui_main_card>
  </div>
</template>
<script setup>
const props = defineProps({
  auth: {
    type: Boolean,
    default: false,
  },
  otp: {
    type: Boolean,
    default: false
  }
});
</script>
<style lang="scss">
@use "../../../assets/css/helpers/_mixins" as *;
.contain_auth {
  min-height: calc(100vh - 113px);
 @include center;
  .main_card {
    margin: auto;
    flex-basis: 40%;
    padding:50px  30px;
    margin: 30px;
    @media (max-width: 768px) {
      flex-basis: 100%;
    }
  }
}

</style>
