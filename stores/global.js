// store/global.js
import { defineStore } from "pinia";
const { response } = responseApi();
const axios = useApi();

export const useGlobalStore = defineStore("global", {
  id: "global",

  state: () => ({
    page_name: null,
    car_have_driver: false,
    carId: null,
    driverId: null,
    have_draft: false
  }),
  actions: {
    set_page_name(name) {
      this.page_name = name;
    },
    set_car_have_driver(value) {
      this.car_have_driver = value;
    },
    set_carId(id) {
      this.carId = id;
    },
    set_driverId(id) {
      this.driverId = id;
    },
    set_have_draft(value) {
      this.have_draft = value;
    }
  },

  persist: {
    storage: persistedState.cookiesWithOptions({
      sameSite: "strict",
    }),
  },
});
