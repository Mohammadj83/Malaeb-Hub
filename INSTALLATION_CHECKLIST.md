# قائمة التحقق من التثبيت - Malaeb Hub

استخدم هذه القائمة للتأكد من أن كل شيء مثبت وجاهز بشكل صحيح.

## المرحلة 1️⃣: المتطلبات الأساسية

- [ ] تثبيت Node.js 16+ 
  - تحقق: `node --version` → يجب أن يكون `v16.0.0` أو أحدث
  
- [ ] تثبيت npm 8+
  - تحقق: `npm --version` → يجب أن يكون `8.0.0` أو أحدث
  
- [ ] تثبيت Git
  - تحقق: `git --version` → يجب أن يكون مثبتاً

---

## المرحلة 2️⃣: الإعداد الأساسي للمشروع

- [ ] نسخ المشروع أو فتح المجلد
  ```bash
  cd Malaeb-Hub
  ```

- [ ] التحقق من وجود الملفات الأساسية:
  - [ ] `package.json` موجود
  - [ ] `App.tsx` موجود
  - [ ] `app.json` موجود
  - [ ] `babel.config.js` موجود
  - [ ] `tsconfig.json` موجود

- [ ] تثبيت الحزم:
  ```bash
  npm install
  ```
  - إذا فشل التثبيت بسبب شهادة:
    ```bash
    npm config set strict-ssl false
    npm install
    ```

- [ ] التحقق من التثبيت:
  ```bash
  npm list expo react react-native
  ```

---

## المرحلة 3️⃣: الإعداد لـ iOS (Mac فقط)

### 3.1: الفحوصات الأساسية

- [ ] التحقق من Xcode:
  ```bash
  xcode-select -p
  ```
  يجب أن يطبع: `/Applications/Xcode.app/Contents/Developer`

- [ ] تثبيت Xcode Command Line Tools إذا لم تكن مثبتة:
  ```bash
  xcode-select --install
  ```

- [ ] التحقق من CocoaPods:
  ```bash
  pod --version
  ```
  إذا لم تكن مثبتة:
  ```bash
  sudo gem install cocoapods
  ```

### 3.2: الاختبار على المحاكي

- [ ] تشغيل التطبيق على iOS:
  ```bash
  npm run ios
  ```

- [ ] تحقق من:
  - [ ] فتح محاكي iOS تلقائياً
  - [ ] تثبيت التطبيق
  - [ ] ظهور الشاشة الرئيسية للتطبيق

---

## المرحلة 4️⃣: الإعداد لـ Android

### 4.1: تثبيت Android Studio

- [ ] تنزيل Android Studio من [developer.android.com](https://developer.android.com/studio)
- [ ] تثبيت Android Studio
- [ ] فتح Android Studio وتثبيت SDK:
  - [ ] SDK Platform Android 13+ (API 33+)
  - [ ] Android SDK Build Tools
  - [ ] Android Emulator

### 4.2: إعداد متغيرات البيئة

**على Windows (PowerShell):**
```bash
$env:ANDROID_HOME = "C:\Users\<YourUsername>\AppData\Local\Android\Sdk"
```

**على Mac:**
```bash
echo 'export ANDROID_HOME=$HOME/Library/Android/Sdk' >> ~/.zprofile
source ~/.zprofile
```

**على Linux:**
```bash
echo 'export ANDROID_HOME=$HOME/Android/Sdk' >> ~/.bashrc
source ~/.bashrc
```

- [ ] التحقق من إعداد المتغيرات:
  ```bash
  echo $ANDROID_HOME
  ```

### 4.3: إنشاء محاكي Android

- [ ] فتح Android Studio
- [ ] اذهب إلى: Tools → Device Manager
- [ ] انقر على: Create Device
- [ ] اختر: Pixel 4 (أو جهاز آخر)
- [ ] اختر API Level: 33 أو أحدث
- [ ] اكمل الإنشاء

أو من سطر الأوامر:
```bash
sdkmanager "system-images;android-33;google_apis;x86_64"
avdmanager create avd -n "Pixel4" -k "system-images;android-33;google_apis;x86_64"
```

### 4.4: الاختبار على المحاكي

- [ ] بدء محاكي Android:
  ```bash
  emulator -avd Pixel4 &
  ```

- [ ] التحقق من الاتصال:
  ```bash
  adb devices
  ```
  يجب أن تظهر قائمة بالأجهزة/المحاكيات

- [ ] تشغيل التطبيق:
  ```bash
  npm run android
  ```

- [ ] تحقق من:
  - [ ] تثبيت التطبيق
  - [ ] ظهور الشاشة الرئيسية للتطبيق

---

## المرحلة 5️⃣: اختبار على جهاز حقيقي (اختياري)

### 5.1: iPhone/iPad

- [ ] توصيل الجهاز بـ USB
- [ ] فتح Xcode
- [ ] اختيار الجهاز من Device Manager
- [ ] تشغيل:
  ```bash
  npm run ios -- --device
  ```

### 5.2: Android Phone/Tablet

- [ ] تفعيل Developer Mode:
  - [ ] اذهب إلى: Settings → About Phone
  - [ ] اضغط على Build Number 7 مرات
  - [ ] اذهب إلى: Settings → Developer Options
  - [ ] فعّل: USB Debugging

- [ ] توصيل الجهاز بـ USB

- [ ] التحقق من الاتصال:
  ```bash
  adb devices
  ```

- [ ] تشغيل التطبيق:
  ```bash
  npm run android
  ```

---

## المرحلة 6️⃣: الاختبار الشامل

- [ ] اختبر جميع الشاشات:
  - [ ] الشاشة الرئيسية
  - [ ] قائمة الملاعب
  - [ ] تفاصيل الملعب
  - [ ] التقييمات
  - [ ] الإدارة
  - [ ] المدير

- [ ] اختبر جميع الميزات:
  - [ ] البحث والفلترة
  - [ ] الاتصال الهاتفي (اختياري)
  - [ ] فتح الخرائط (اختياري)
  - [ ] إضافة ملعب جديد
  - [ ] حذف الملعب
  - [ ] إضافة تقييم

- [ ] اختبر على كلا المنصتين:
  - [ ] iOS
  - [ ] Android

---

## المرحلة 7️⃣: الأذونات والتكوينات

- [ ] تحقق من الأذونات على iOS:
  - [ ] Settings → Your App → Permissions
  - [ ] اختبر: Camera, Photo Library, Location

- [ ] تحقق من الأذونات على Android:
  - [ ] Settings → Apps → Your App → Permissions
  - [ ] اختبر: Camera, Storage, Location, Phone

---

## المرحلة 8️⃣: البناء للإصدار

### 8.1: إعداد EAS

- [ ] تثبيت EAS CLI:
  ```bash
  npm install -g eas-cli
  ```

- [ ] تسجيل الدخول:
  ```bash
  eas login
  ```

- [ ] تهيئة المشروع:
  ```bash
  eas build:configure
  ```

### 8.2: البناء

**لـ iOS:**
- [ ] بناء APK للاختبار:
  ```bash
  eas build --platform ios --local
  ```

**لـ Android:**
- [ ] بناء APK:
  ```bash
  eas build --platform android
  ```

---

## المرحلة 9️⃣: النشر (اختياري)

### 9.1: متطلبات النشر

**لـ App Store:**
- [ ] حساب Apple Developer
- [ ] شهادة التوقيع
- [ ] Provisioning Profile

**لـ Google Play:**
- [ ] حساب Google Play Developer
- [ ] ملف الـ Release Key

### 9.2: خطوات النشر

- [ ] قراءة `BUILD_GUIDE.md` بالكامل
- [ ] تحضير المعلومات المطلوبة
- [ ] ملء نموذج التقديم
- [ ] إرسال للمراجعة

---

## الفحصات النهائية ✅

- [ ] التطبيق يعمل على iOS
- [ ] التطبيق يعمل على Android
- [ ] جميع الشاشات تعمل بشكل صحيح
- [ ] جميع الميزات تعمل بشكل صحيح
- [ ] لا توجد رسائل خطأ في console
- [ ] البيانات محفوظة بشكل صحيح
- [ ] الأذونات تعمل بشكل صحيح

---

## الملاحظات والمشاكل

### إذا واجهت مشكلة:

1. **قبل كل شيء**: اقرأ `SETUP_GUIDE.md`
2. **ابحث عن الحل** في `BUILD_GUIDE.md`
3. **راجع الأذونات** في `PERMISSIONS_AND_FEATURES.md`
4. **نظف الـ cache**:
   ```bash
   npm cache clean --force
   rm -rf node_modules
   npm install
   ```

---

## الأوامر المهمة

```bash
# البدء
npm start

# iOS
npm run ios

# Android
npm run android

# الويب
npm run web

# تنظيف وإعادة بناء
npm cache clean --force
rm -rf node_modules
npm install

# عرض السجلات
npm start -- --verbose
```

---

## ملفات مفيدة

- 📄 `README.md` - الدليل الرئيسي
- 🛠️ `BUILD_GUIDE.md` - دليل البناء
- 📝 `SETUP_GUIDE.md` - دليل الإعداد
- 🔒 `PERMISSIONS_AND_FEATURES.md` - الأذونات
- 📊 `COMPLETION_SUMMARY.md` - ملخص الإنجاز

---

## ✅ النتيجة النهائية

عند الانتهاء من جميع الخطوات:

```
✅ Node.js و npm مثبتة
✅ الحزم مثبتة بنجاح
✅ iOS جاهز (Mac)
✅ Android جاهز
✅ التطبيق يعمل على المحاكيات
✅ التطبيق يعمل على الأجهزة الفعلية
✅ جميع الميزات تعمل بشكل صحيح
✅ الأذونات معروفة ومفهومة
✅ جاهز للنشر على الـ Stores
```

---

**تم آخر تحديث**: April 2026  
**الإصدار**: 1.0.0  
**الحالة**: ✅ اتبع هذه القائمة لضمان إعداد صحيح!
