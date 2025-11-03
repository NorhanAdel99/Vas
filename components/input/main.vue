<template>
  <div class="mb-4" v-if="textarea">
    <label :for="id" class="form-label">
      <span class="m-end-5">
        <slot></slot>
      </span>
    </label>
    <textarea
      :class="mode"
      :id="id"
      :placeholder="placeholder"
      :readonly="readonly"
      rows="5"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
    ></textarea>
  </div>
  <div :class="[icon ? 'contain_input_icon mb-4' : 'mb-4']" v-else>
    <label :for="id" class="form-label">
      <span class="m-end-5">
        <slot></slot>
      </span>
      <span class="m-end-5" v-if="required">
        <slot></slot>
        <span class="text-danger ms-2">*</span>
      </span>
    </label>
    <input
      :min="min"
      :type="type"
      :class="mode"
      :placeholder="placeholder"
      :readonly="readonly"
      :id="id"
      ref="theInput"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      :disabled="disabled"
      @focus="$emit('focus', $event)"
    />
    <div class="input_icon" v-if="icon">
      <slot name="icon"></slot>
    </div>
  </div>
</template>
<script>
export default {
  emits: ["update:modelValue"],
  props: {
    modelValue: {
      type: String,
      required: true,
      default: "",
    },
    type: {
      type: String,
      required: false,
      default: null,
    },
    mode: {
      type: String,
      required: false,
      default: "form-control",
    },
    id: {
      type: String,
      required: true,
      default: null,
    },
    textarea: {
      type: Boolean,
      required: false,
      default: false,
    },
    readonly: {
      type: Boolean,
      required: false,
      default: false,
    },
    placeholder: {
      required: false,
      default: null,
    },
    name: {
      type: String,
      required: false,
      default: null,
    },
    rules: {
      type: String,
      required: false,
      default: null,
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false,
    },
    required: {
      type: Boolean,
      required: false,
      default: false,
    },
    icon: {
      type: Boolean,
      required: false,
      default: false,
    },
  min: {
      type: Number,
      required: false,
      default: null,
    },
  },
};
</script>
