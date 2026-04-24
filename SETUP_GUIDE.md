# دليل الإعداد الأولي - Malaeb Hub

دليل خطوة بخطوة لإعداد بيئة التطوير على جهازك.

## المتطلبات الأساسية

### للجميع:
- **Node.js 16+** ([تنزيل](https://nodejs.org))
- **npm 8+** (يأتي مع Node.js)
- **Git** ([تنزيل](https://git-scm.com))

### لـ iOS (Mac فقط):
- **Xcode 14+** من App Store
- **Command Line Tools**: `xcode-select --install`
- **CocoaPods**: `sudo gem install cocoapods`

### لـ Android (جميع الأنظمة):
- **Android Studio** ([تنزيل](https://developer.android.com/studio))
- **Java Development Kit (JDK) 11+**
- **Android SDK**: من خلال Android Studio

---

## خطوات الإعداد Windows/Mac/Linux

### 1. تثبيت Node.js و npm

```bash
# على Windows:
# قم بتنزيل الملف من nodejs.org واتبع المثبّت

# على Mac:
brew install node

# على Linux:
sudo apt-get install nodejs npm
```

التحقق من الإصدار:
```bash
node --version
npm --version
```

### 2. نسخ المشروع

```bash
# إذا كان المشروع على Git
git clone https://github.com/your-username/malaeb-hub.git

# أو انسخ المجلد يدويًا
cd Malaeb-Hub
```

### 3. تثبيت الحزم

```bash
# الطريقة الأولى (الموصى بها):
npm install

# إذا واجهت خطأ شهادة:
npm config set strict-ssl false
npm install

# تنظيف والمحاولة مرة أخرى:
npm cache clean --force
npm install
```

### 4. التحقق من التثبيت

```bash
npm list

# يجب أن ترى:
# malaeb-hub@1.0.0
# ├── expo@~53.0.0
# ├── react@19.0.0
# └── react-native@0.79.5
```

---

## إعداد iOS (Mac فقط)

### الخطوة 1: تثبيت Xcode

```bash
# قم بتنزيل Xcode من App Store
# أو استخدم:
xcode-select --install

# التحقق:
xcode-select -p
# يجب أن يطبع: /Applications/Xcode.app/Contents/Developer
```

### الخطوة 2: تثبيت Simulator

```bash
# فتح Xcode
open /Applications/Xcode.app

# أو استخدام xcode-select:
xcrun simctl list devices

# تنزيل iPhone Simulator من Xcode Preferences
# Preferences > Locations > Command Line Tools
```

### الخطوة 3: تشغيل على iOS

```bash
npm run ios

# أو محاكي محدد:
npm run ios -- --simulator "iPhone 15"

# أو جهاز فعلي:
npm run ios -- --device
```

---

## إعداد Android

### الخطوة 1: تثبيت Android Studio

1. قم بتنزيل Android Studio من [developer.android.com](https://developer.android.com/studio)
2. اتبع المثبّت
3. فتح Android Studio
4. تثبيت SDK components (API 33 على الأقل)

### الخطوة 2: إعداد المتغيرات البيئية

#### على Windows (PowerShell):

```powershell
# افتح PowerShell كمسؤول

# إضافة ANDROID_HOME
$env:ANDROID_HOME = "C:\Users\<YourUsername>\AppData\Local\Android\Sdk"

# إضافة إلى PATH
$env:Path += ";$env:ANDROID_HOME\tools;$env:ANDROID_HOME\tools\bin;$env:ANDROID_HOME\platform-tools"

# تحقق من التثبيت:
adb version
```

#### على Mac:

```bash
# أضف إلى ~/.zprofile أو ~/.bash_profile:
export ANDROID_HOME=$HOME/Library/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools

# تحقق:
adb version
```

#### على Linux:

```bash
# أضف إلى ~/.bashrc:
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### الخطوة 3: إنشاء محاكي

```bash
# قائمة الأجهزة الافتراضية المتوفرة:
emulator -list-avds

# إنشاء جهاز جديد (من Android Studio):
# Tools > Device Manager > Create Device

# أو من سطر الأوامر:
sdkmanager "system-images;android-33;google_apis;x86_64"
avdmanager create avd -n "Pixel4" -k "system-images;android-33;google_apis;x86_64"
```

### الخطوة 4: تشغيل المحاكي

```bash
# بدء المحاكي:
emulator -avd Pixel4 &

# أو من Android Studio: Device Manager > Play

# التحقق من الاتصال:
adb devices
```

### الخطوة 5: تشغيل التطبيق

```bash
npm run android

# أو من سطر أوامر مفصل:
react-native run-android

# إذا كان هناك جهاز متصل بدلاً من المحاكي:
adb devices
npm run android
```

---

## التحقق من الإعداد الكامل

```bash
# اختبر جميع الأوامر:
npm start

# في terminal منفصل:
npm run ios      # (Mac فقط)
npm run android  # (جميع الأنظمة)
npm run web      # (اختياري)
```

---

## حل المشاكل الشائعة

### خطأ: `SELF_SIGNED_CERT_IN_CHAIN`

```bash
# الحل:
npm config set strict-ssl false
npm config set cafile=""
npm install
```

### خطأ: `ANDROID_HOME not found`

```bash
# التحقق:
echo $ANDROID_HOME

# إعادة التعيين:
export ANDROID_HOME=$HOME/Android/Sdk

# أضفه إلى ~/.bashrc أو ~/.zprofile نهائيًا
```

### خطأ: `No devices found`

```bash
# على Android:
adb kill-server
adb start-server
adb devices

# تأكد من توصيل جهاز USB بـ:
# Settings > Developer Options > USB Debugging ✓
```

### خطأ: `Xcode command line tools not found`

```bash
# على Mac:
xcode-select --reset
xcode-select --install
```

### خطأ: `Simulator not found`

```bash
# على Mac:
xcode-select -p
# يجب أن يطبع: /Applications/Xcode.app/Contents/Developer

# إذا لم يكن، قم بـ:
sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer

# أعد تشغيل العمليات:
killall "Simulator"
npm run ios
```

---

## أوامر مفيدة

```bash
# بدء المشروع:
npm start

# تشغيل على أجهزة محددة:
npm run ios -- --simulator "iPhone 15 Pro"
npm run android -- --device

# تنظيف الـ cache:
npm cache clean --force
rm -rf node_modules
npm install

# إعادة بناء native:
npm run android -- --no-packager
expo prebuild --clean

# عرض السجلات:
npm start -- --verbose
adb logcat
```

---

## الخطوات التالية

بعد الإعداد الناجح:

1. ✅ قراءة [README.md](README.md)
2. ✅ قراءة [BUILD_GUIDE.md](BUILD_GUIDE.md)
3. ✅ قراءة [PERMISSIONS_AND_FEATURES.md](PERMISSIONS_AND_FEATURES.md)
4. ✅ تعديل `App.tsx` وإضافة ميزاتك الخاصة
5. ✅ اختبر على جهاز فعلي قبل النشر

---

## الموارد المفيدة

- **Expo Setup**: https://docs.expo.dev/get-started/installation/
- **React Native Setup**: https://reactnative.dev/docs/environment-setup
- **Android Setup**: https://developer.android.com/studio/install
- **Xcode Setup**: https://developer.apple.com/xcode/

---

## الحصول على المساعدة

إذا واجهت مشكلة:

1. تحقق من [حل المشاكل الشائعة](#حل-المشاكل-الشائعة) أعلاه
2. ابحث على Google عن الخطأ الدقيق
3. اسأل على [Expo Community](https://forums.expo.dev/)
4. اسأل على [Stack Overflow](https://stackoverflow.com/questions/tagged/react-native)

---

**آخر تحديث**: April 2026  
**الإصدار**: 1.0.0
