import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

const firebaseConfig = {
  apiKey: "AIzaSyAGVVUKpldx4r8OGoeSfSVtiHg2cneh8n",
  projectId: "rootcircuits-9ee4b",
  storageBucket: "rootcircuits-9ee4b.firebasestorage.app",
  messagingSenderId: "940680962419",
  appId: "1:940680962419:web:0c6a24987d600aa8cfa506",
  measurementId: "G-KYKTHPR2C7"
};

const firebaseApp = initializeApp(firebaseConfig);
let analyticsInstance = null;
let analyticsImport = null;
let analyticsQueue = Promise.resolve();

async function updateAnalyticsConsent(allowed) {
  if (!allowed) {
    if (analyticsInstance && analyticsImport) {
      const analytics = await analyticsImport;
      await analytics.setAnalyticsCollectionEnabled(analyticsInstance, false);
      await analytics.resetAnalyticsData(analyticsInstance);
      analyticsInstance = null;
    }
    return;
  }

  if (!analyticsImport) {
    analyticsImport = import("https://www.gstatic.com/firebasejs/11.10.0/firebase-analytics.js");
  }
  const analytics = await analyticsImport;
  if (!analyticsInstance) analyticsInstance = analytics.getAnalytics(firebaseApp);
  await analytics.setAnalyticsCollectionEnabled(analyticsInstance, true);
}

window.addEventListener("rc:cookie-consent-change", event => {
  const allowed = !!(event.detail && event.detail.analytics === true);
  analyticsQueue = analyticsQueue
    .then(() => updateAnalyticsConsent(allowed))
    .catch(error => {
      console.error("Firebase Analytics consent update failed:", error);
    });
});
