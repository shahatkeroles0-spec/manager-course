# إدارة مواعيد الكورسات

## محتويات المشروع
- `index.html`: واجهة الموقع.
- `functions/index.js`: تحقق آمن من كلمة المرور المشتركة وإصدار Firebase custom token.
- `functions/package.json`: اعتماديات Cloud Functions.
- `firestore.rules`: قواعد حماية Firestore.

## مهم قبل النشر
1. انشر `index.html` في جذر مستودع GitHub.
2. انشر مجلد `functions` وقواعد `firestore.rules` باستخدام Firebase CLI من جهاز كمبيوتر عليه Node.js.
3. يتطلب نشر Cloud Functions تفعيل خطة Blaze (قد تترتب تكاليف حسب الاستخدام).
4. اضبط سر كلمة المرور باستخدام:
   `firebase functions:secrets:set SHARED_PASSWORD`
   ثم أدخل كلمة المرور في الطرفية، ولا تضعها داخل ملفات الموقع.
5. انشر الوظيفة والقواعد:
   `firebase deploy --only functions,firestore:rules`
6. فعّل GitHub Pages من إعدادات المستودع واختر الفرع `main` والمجلد `/root`.

## ملاحظات
- واجهة الدخول لا تطلب بريدًا من المستخدمين؛ تطلب كلمة المرور المشتركة فقط.
- لا تفتح Firestore للقراءة والكتابة العامة. استخدم القواعد المرفقة بعد نشر وظيفة الدخول.
- عنوان الوظيفة في `index.html` مضبوط على المنطقة `us-central1` والمشروع `manager-cours`.
