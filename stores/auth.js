import { defineStore } from "pinia";

// Axios
const axios = useApi();

// success response
const { response } = responseApi();
// Utility to generate a random MAC address

export const useAuthStore = defineStore("auth", {
  state: () => ({
    profile: null,
    token: null,
    isLoggedIn: false,
    notificationToken: null,
    notStutus: false,
    device_id: null,
    isNavigatingToLogin: false,
    from_index: null,
    count: "",
    phone: "",
    first_car_added: true
  }),
  getters: {
    user: (state) => state.profile,
    isCount: (state) => state.count,
  },
  actions: {
    setIndex(index) {
      this.from_index = index;
    },

    async updateDeviceId(data) {
      this.device_id = data;
    },
    // Sign In
    async handellogin(formData) {
      try {
        const res = await axios.post("company/login", formData);
        let status = res.data.key;
        let msg = res.data.msg;
        let data = res.data.data;
        if (status == "success") {
          return { status: "success", msg, data };
        } else if (status == "needVerification") {
          return { status: "needVerification", msg, data };
        } else {
          return { status: "error", msg };
        }
      } catch (error) {
        const msg =
          error.response?.data?.message ||
          "An unexpected error occurred during login.";
        return { status: "error", msg };
      }
    },
    // Verification Code
    async handelVerification(formData) {
      try {
        const res = await axios.post("company/verify-login", formData);

        let status = res.data.key;
        let msg = res.data.msg;
        let data = res.data.data;

        if (status === "success") {
          this.profile = data;
          this.phone = this.profile.phone;
          this.token = data.token;
          this.first_car_added = data.is_first_car_added;
          this.isLoggedIn = true;
          return { status: "success", msg, data };
        } else {
          return { status: "error", msg };
        }
      } catch (error) {
        const msg =
          error.response?.data?.message ||
          "An unexpected error occurred during verification.";
        return { status: "error", msg };
      }
    },
    // update profile
    set_profile(profile) {
      this.profile = profile;
    },
    // Logout
    async handelLogout() {
      try {
        const res = await axios.post(
          "company/logout",
          {},
          {
            headers: {
              Authorization: `Bearer ${this.token}`,
            },
          }
        );

        let status = res.data.key;
        let msg = res.data.msg;

        if (
          status == "success" ||
          status == "blocked" ||
          status == "unauthenticated"
        ) {
          this.isLoggedIn = false;
          this.token = null;
          this.profile = null;
          this.notStutus = false;

          return { status: "success", msg: msg };
        } else {
          return { status: "error", msg: msg };
        }
      } catch (error) {
        return { status: "error", msg: error.msg };
      }
    },

    // delete account
    async deleteAccountHandler() {
      const res = await axios.delete("company/delete-account", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.token}`,
        },
      });
      let status = res.data.key;
      let msg = res.data.message;
      if (
        status == "success" ||
        status == "blocked" ||
        status == "unauthenticated"
      ) {
        this.token = null;
        this.isLoggedIn = false;
        this.profile = null;
        navigateTo("/");
        return { status: "success", msg: msg };
      } else {
        return { status: "error", msg: msg };
      }
    },
    // Verification Code
    async handelVerificationPhone(code) {
      const config = {
        headers: {
          Authorization: `Bearer ${this.token}`,
          "Content-Type": "application/json",
        },
      };
      const res = await axios.patch(
        "company/ConfirmCodeByPhone",
        {
          code: code,
          phone: this.phone,
        },
        config
      );
      let status = res.data.key;
      let msg = res.data.message;
      let data = res.data.data;
      if (status == "success") {
        return { status: "success", msg: msg, data: data };
      } else {
        return { status: "error", msg: msg };
      }
    },

    // Activation Phone Code
    async handelActivationPhone(phone, code) {
      const res = await axios.patch(
        `company/ConfirmCodeByPhone`,
        {
          phone: phone,
          code: code,
        },
        {
          headers: {
            Authorization: `Bearer ${this.token}`,
            "Content-Type": "application/json",
          },
        }
      );
      let status = res.data.key;
      let msg = res.data.message;
      let data = res.data.data;
      if (status == "success") {
        return { status: "success", msg: msg, data: data };
      } else {
        return { status: "error", msg: msg };
      }
    },
    // New Phone
    async updatePhone(phone) {
      const config = {
        headers: {
          Authorization: `Bearer ${this.token}`,
          "Content-Type": "application/json",
        },
      };
      const resData = await axios.get(
        `company/CkeckPhone?phone=${phone}`,
        config
      );
      if (response(resData) == "success") {
        // this.profile = resData.data.data.user;
        this.phone = resData.data.data.phone;
        return { status: "success", msg: resData.data.message };
      } else {
        return { status: "error", msg: resData.data.message };
      }
    },

    async GetCount() {
      try {
        await axios
          .get("/notifications/count", {
            headers: {
              Authorization: `Bearer ${this.token}`,
            },
          })
          .then((res) => {
            this.count = res.data?.data?.count || 0;
            if(res.data.key === "unauthenticated"){
              this.handelLogout();
            }
          });
      } catch (error) {
        console.error(error);
      }
    },

    // Update FCM token
    async updateFCMToken(token) {
      try {
        // Store token locally
        this.notificationToken = token;
        
        // Send to backend
        await axios.post(
          "/company/update-fcm-token",
          {
            fcm_token: token,
            device_type: "web",
          },
          {
            headers: {
              Authorization: `Bearer ${this.token}`,
            },
          }
        );
        console.log("FCM token updated successfully:", token);
      } catch (error) {
        console.error("Failed to update FCM token:", error);
      }
    },

    set_phone(phone) {
      this.phone = phone;
    },
    set_profile(profile) {
      this.profile = profile;
    },
    set_first_car_added(first_car_added) {
      this.first_car_added = first_car_added;
    }
  },
  persist: {
    storage: persistedState.cookiesWithOptions({
      sameSite: "strict",
    }),
  },
});
