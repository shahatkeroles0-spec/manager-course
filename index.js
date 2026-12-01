const { onRequest } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");
const admin = require("firebase-admin");
const cors = require("cors");

admin.initializeApp();
const sharedPassword = defineSecret("SHARED_PASSWORD");
const corsHandler = cors({ origin: true });

exports.loginWithSharedPassword = onRequest(
  { region: "us-central1", secrets: [sharedPassword] },
  (req, res) => {
    corsHandler(req, res, async () => {
      if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
      try {
        const supplied = String((req.body && req.body.password) || "");
        const expected = sharedPassword.value();
        if (!supplied || supplied !== expected) {
          return res.status(401).json({ error: "كلمة المرور غير صحيحة." });
        }
        const token = await admin.auth().createCustomToken("shared-course-admin");
        return res.status(200).json({ token });
      } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "حدث خطأ في الخادم." });
      }
    });
  }
);
