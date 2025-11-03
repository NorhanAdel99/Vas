
importScripts("https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js");
importScripts(
    "https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js"
);

firebase.initializeApp({
    apiKey: "AIzaSyB59IujLbQoywTJQ_Sk14wpcQMBzRNALLI",
    authDomain: "vas-project-fba57.firebaseapp.com",
    projectId: "vas-project-fba57",
    storageBucket: "vas-project-fba57.firebasestorage.app",
    messagingSenderId: "1038915016327",
    appId: "1:1038915016327:web:006390e5e14fdec52eca22",
    measurementId: "G-VCZQS91PX1"
});
// messages.
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    console.log(
        "[firebase-messaging-sw.js] Received background message ",
        payload
    );
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
     
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
});
