<template>
  <div class="form-group" v-if="commercial_register_copy">
    <label :for="id" class="form-label">
      <slot></slot>
    </label>
    <label
      :for="id"
      :class="[
        imageUrl
          ? ' form-control h_fitContent position-relative'
          : 'form-control d-flex align-items-center ',
      ]"
    >
      <img
        v-if="imageUrl || newImages"
        :src="imageUrl"
        alt="Image"
        class="preview_img"
      />
      <span
        v-if="imageUrl || newImages"
        class="remove-btn"
        @click.stop.prevent="removeImage"
      >
        <font-awesome-icon :icon="['fas', 'trash-can']" />
      </span>
      <div v-else class="flex_between w-100 grow-1">
        <span class="select">
          {{ $t("table.transfer_image_placeholder") }}
        </span>
        <img src="@/assets/imgs/camera.svg" alt="" class="img_icon" />
      </div>

      <input
        type="file"
        @change="handleFileChange"
        hidden
        :id="id"
        :key="key"
        :name="name"
        accept="image/*"
      />
    </label>
  </div>
  <div class="d-flex align-items-center justify-content-center gap-1" v-else>
    <label :for="id" class="base-image-input">
      <span
        v-if="(imageUrl || newImages) && remove"
        class="editIcon remove-btn"
        @click.stop.prevent="removeImage"
      >
        <font-awesome-icon :icon="['fas', 'trash-can']" />
      </span>
      <img v-if="imageUrl" :src="imageUrl" alt="Image Preview" />

      <span v-if="!imageUrl" class="select">
        <!-- <img src="@/assets/imgs/profile_g.jpg" alt="" class="" /> -->
        <!-- <img src="@/assets/imgs/arrow.png" alt="" class="" /> -->
      </span>
      <div v-if="!imageUrl" class="editIcon text-light">
        <font-awesome-icon :icon="['fas', 'camera']" />
      </div>
      <input
        type="file"
        @change="handleFileChange"
        hidden
        :id="id"
        :name="name"
        accept="image/*"
      />
    </label>
  </div>
</template>

<script setup>
import { ref, onMounted, defineProps, defineEmits } from "vue";

const props = defineProps({
  modelValue: {
    type: String,
    required: true,
  },
  additionalValue: {
    type: String,
    default: "",
  },
  identifier: {
    type: Boolean,
    default: false,
  },
  id: {
    type: String,
    default: "",
  },
  id: {
    type: String,
    required: true,
    default: null,
  },
  index: {
    type: Number,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  multiple: {
    type: Boolean,
    required: true,
  },
  edit: {
    type: Boolean,
    default: false,
  },
  upload: {
    type: Boolean,
    default: false,
  },
  imageUrl: {
    type: String,
    default: "",
  },
  key: {
    type: String,
    default: "",
  },
  newImages: {
    type: String,
    default: "",
  },
  commercial_register_copy: {
    type: Boolean,
    default: false,
  },
  remove: {
    type: Boolean,
    default: false,
  },
});

const emits = defineEmits([
  "update:modelValue",
  "updateMyImgs",
  "removeImage",
  "updateMyImgs2",
]);

const imageUrl = ref(props.modelValue);

const handleFileChange = (e) => {
  const file = e.target.files[0];
  if (file && validateImageFile(file)) {
    const reader = new FileReader();
    reader.onload = (event) => {
      imageUrl.value = event.target.result;
      emits("updateMyImgs", imageUrl.value);
      emits("update:modelValue", imageUrl.value);
    };
    reader.readAsDataURL(file);
  } else {
    console.error("Invalid file type");
    imageUrl.value = require("@/assets/imgs/profile.svg");
  }
};

const validateImageFile = (file) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/jpg",
    "image/webp",
    "image/avif",
    "image/svg+xml",
  ];
  return allowedTypes.includes(file.type);
};

watch(
  () => props.modelValue,
  (newVal) => {
    imageUrl.value = newVal;
  },
  { immediate: true }
);

const removeImage = () => {
  imageUrl.value = null;
  emits("update:modelValue", null);
  emits("removeImage");
};
</script>

<style lang="scss">
.base-image-input {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  -o-object-fit: cover;
  object-fit: cover;
  border: 2px solid #1676a9;
  position: relative;
  display: flex;
  margin-bottom: 15px;
  align-items: center;
  justify-content: center;
  padding: 5px;
  &.identifier {
    background: #f6f6f6;
    border: 1px solid #f6f6f6;
  }
  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }
  .select {
    background: #ebebeb;
    width: 100%;
    height: 100%;
    border-radius: 50%;
  }
}

.editIcon {
  top: unset !important;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  right: -5px;
  bottom: -5px;
  background-color: #1676a9;
  cursor: pointer;
  box-shadow: rgba(0, 0, 0, 0.2) 0px 12px 28px 0px,
    rgba(0, 0, 0, 0.358) 0px 2px 15px 0px,
    rgba(255, 255, 255, 0.05) 0px 0px 0px 1px inset;
  border-radius: 50%;

  img {
    width: 70%;
    height: 70%;
  }
}

.choose_btn {
  padding: 2px 25px;
  font-size: 10px !important;
  font-weight: bold;
  color: white;
  background-color: #0b0156;
  border-radius: 5px;
}

.camera {
  width: 35px;
  height: 35px;
  object-fit: contain;
}
.remove-btn {
  position: absolute;
  top: 5px;
  right: 5px;
  background: #e74c3c;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.2);

  img {
    width: 12px;
    height: 12px;
  }
}
.w_fitContent {
  width: fit-content;
}
.h_fitContent {
  height: fit-content !important;
}
.preview_img {
  width: 100px;
  height: 100px;
  border-radius: 10px;
  overflow: auto;
  object-fit: cover;
  object-position: center;
}
</style>
