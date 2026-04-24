# دليل البناء والنشر - Malaeb Hub

هذا الدليل يحتوي على تعليمات مفصلة لبناء وتشغيل التطبيق على iOS و Android.

## جدول المحتويات

1. [التشغيل على المحاكيات](#التشغيل-على-المحاكيات)
2. [التشغيل على أجهزة فعلية](#التشغيل-على-أجهزة-فعلية)
3. [البناء للإصدار](#البناء-للإصدار)
4. [النشر على الـ Stores](#النشر-على-الـ-stores)

---

## التشغيل على المحاكيات

### iOS (Mac فقط)

#### المتطلبات:
- Mac مع Xcode 14+
- Simulator أو جهاز عضو في Apple Developer

#### الخطوات:

```bash
# 1. التحقق من Xcode
xcode-select --install

# 2. تثبيت المتطلبات
npm install

# 3. تشغيل iOS
npm run ios
```

#### المشاكل الشائعة:

```bash
# إعادة بناء Pods
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..

# تنظيف الـ cache
npm cache clean --force
rm -rf node_modules
npm install
```

### Android

#### المتطلبات:
- Android Studio 2023+
- Android SDK 31+ (API Level)
- محاكي Android أو جهاز متصل

#### الخطوات:

```bash
# 1. التحقق من Android SDK
$ANDROID_HOME/tools/bin/sdkmanager --list

# 2. تشغيل المحاكي (إختياري)
emulator -avd Pixel_4_API_31 &

# 3. التحقق من الجهاز/المحاكي
adb devices

# 4. تشغيل Android
npm run android
```

#### إنشاء محاكي جديد:

```bash
# قائمة الأجهزة المتاحة
emulator -list-avds

# بدء محاكي
emulator -avd "Pixel_4_API_33"
```

---

## التشغيل على أجهزة فعلية

### iPhone/iPad (iOS)

#### المتطلبات:
- Apple Developer Account (مدفوع)
- Provisioning Profile
- Signing Certificate

#### الخطوات:

```bash
# 1. توصيل الجهاز عبر USB

# 2. تشغيل عبر Xcode
npm run ios -- --device="iPhone Name"

# أو بدون تحديد (سيختار أول جهاز):
npm run ios -- --device
```

### هاتف/جهلوب Android

#### المتطلبات:
- تفعيل Developer Mode على الجهاز
- USB Debugging مفعل

#### الخطوات:

```bash
# 1. توصيل الجهاز عبر USB

# 2. التحقق من الاتصال
adb devices

# 3. التشغيل
npm run android
```

### استخدام Expo Go (الأسهل)

```bash
# 1. ثبّت تطبيق Expo Go من:
# - App Store (iOS)
# - Google Play (Android)

# 2. ابدأ المشروع
npm start

# 3. امسح QR Code من التطبيق
```

---

## البناء للإصدار

### التثبيت الأولي لـ EAS

```bash
# تثبيت EAS CLI
npm install -g eas-cli

# تسجيل الدخول
eas login

# تهيئة المشروع
eas build:configure
```

### بناء iOS

```bash
# بناء للـ Simulator
eas build --platform ios --local

# بناء للـ Device (يحتاج App Store Connect)
eas build --platform ios

# التحقق من الحالة
eas build:list
```

### بناء Android

```bash
# بناء APK (للاختبار)
eas build --platform android --local

# بناء AAB (للـ Play Store)
eas build --platform android

# التحقق من الحالة
eas build:list
```

---

## النشر على الـ Stores

### App Store (iOS)

#### المتطلبات:
- Apple Developer Account ($99/سنة)
- App ID فريد
- Signing Certificate & Provisioning Profile

#### الخطوات:

```bash
# 1. تحضير المعلومات:
# - App Name
# - Bundle ID: com.malaebhub.app
# - Screenshots
# - Privacy Policy

# 2. تحديث app.json
{
  "expo": {
    "ios": {
      "bundleIdentifier": "com.malaebhub.app",
      "buildNumber": "1.0.0"
    }
  }
}

# 3. بناء للإصدار
eas build --platform ios --release

# 4. رفع عبر App Store Connect
# (يتم تلقائيًا من خلال EAS)

# 5. ملء نموذج التقديم (App Review)
```

### Google Play (Android)

#### المتطلبات:
- Google Play Developer Account ($25 دفعة واحدة)
- Release Key
- Screenshots & Description

#### الخطوات:

```bash
# 1. تحضير:
# - App Name
# - Package: com.malaebhub.app
# - Screenshots (4.7" و 5.5")
# - Privacy Policy

# 2. تحديث app.json
{
  "expo": {
    "android": {
      "package": "com.malaebhub.app",
      "versionCode": 1
    }
  }
}

# 3. بناء AAB
eas build --platform android --release

# 4. رفع على Google Play Console
# رابط: https://play.google.com/console

# 5. ملء تفاصيل الاستعراض
```

---

## الإعدادات المتقدمة

### تحديد إصدار React Native

```json
{
  "expo": {
    "runtimeVersion": "53.0.0"
  }
}
```

### إضافة ملحقات مخصصة (Plugins)

```json
{
  "expo": {
    "plugins": [
      [
        "expo-location",
        {
          "locationAlwaysAndWhenInUsePermission": "Show a message"
        }
      ]
    ]
  }
}
```

### تحديد الأيقونات والصور

```bash
# iOS
- Icon: 1024×1024 PNG
- Splash: 1242×2436 PNG

# Android
- Adaptive Icon Foreground: 1080×1080 PNG
- Adaptive Icon Background: لون HTML
- Splash: 1080×1920 PNG
```

---

## متطلبات الأيقونات والصور

ضع هذه الملفات في مجلد `assets/`:

```
assets/
├── icon.png              # 1024×1024 (جميع الأنظمة)
├── splash.png            # 1242×2436 (iOS)
├── adaptive-icon.png     # 1080×1080 (Android)
└── favicon.png           # 192×192 (Web)
```

---

## تعطيل الإشعارات والميزات غير المستخدمة

### تحديث app.json لتقليل حجم الـ Bundle

```json
{
  "expo": {
    "android": {
      "enableProguard": true
    },
    "ios": {
      "useFrameworks": "static"
    }
  }
}
```

---

## أوامر مفيدة

```bash
# التحقق من الإصدار
npm list expo react react-native

# تنظيف الـ cache
expo cache:clear

# اختبار الإعدادات
eas credentials:list

# عرض السجلات
eas build:view 123456789  # استبدل برقم البناء
```

---

## الدعم والموارد

- **Expo Docs**: https://docs.expo.dev/build/setup/
- **EAS Build**: https://docs.expo.dev/build/introduction/
- **React Native**: https://reactnative.dev/docs/getting-started
- **Apple Developer**: https://developer.apple.com/
- **Google Play Console**: https://play.google.com/console

---

**آخر تحديث**: April 2026
