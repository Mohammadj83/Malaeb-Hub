# Malaeb Hub - Expo React Native App

تطبيق احترافي للملاعب والساحات الرياضية مبني بـ Expo و React Native مع دعم كامل لـ iOS و Android.

## الميزات الحالية ✅

- ✅ شاشة رئيسية تعرض الملاعب مع بحث متقدم
- ✅ قائمة الملاعب مع فلترة سريعة
- ✅ شاشة تفاصيل الملعب الكاملة
- ✅ نظام التقييمات والمراجعات
- ✅ تكامل مع خرائط جوجل للموقع
- ✅ ميزة الاتصال المباشر برقم صاحب الملعب
- ✅ لوحة إدارة للمديرين فقط
- ✅ إضافة وحذف الملاعب (للمدير)
- ✅ دعم اللغة العربية الكامل (RTL)
- ✅ واجهة ليلية جميلة وسهلة الاستخدام
- ✅ عملة موحدة بالشيكل الإسرائيلي
- ✅ تصميم متجاوب وعملي

## المتطلبات الأساسية

قبل البدء، تأكد من تثبيت:

- **Node.js**: الإصدار 16 أو أحدث ([تنزيل](https://nodejs.org))
- **npm**: يأتي مع Node.js
- **Expo CLI**: سيتم تثبيتها تلقائيًا

## البدء السريع

### 1️⃣ تثبيت الحزم

```bash
npm install
```

**ملاحظة**: إذا واجهت خطأ `SELF_SIGNED_CERT_IN_CHAIN`، قم بتشغيل:

```bash
npm config set strict-ssl false
npm install
```

أو استخدم ملف `.npmrc` المضمن (تم إنشاؤه بالفعل).

### 2️⃣ تشغيل التطبيق

#### **لـ iOS (على Mac فقط)**

```bash
npm run ios
```

سيتم:
- فتح محاكي iOS تلقائيًا
- تثبيت التطبيق وتشغيله مباشرة
- تفعيل Hot Reload للتطوير السريع

#### **لـ Android**

```bash
npm run android
```

المتطلبات:
- Android Studio مثبتة
- محاكي Android متشغل أو جهاز Android متصل

#### **الوضع العام (بدء Expo)**

```bash
npm start
```

يمكنك بعدها:
- الضغط على `i` لتشغيل iOS
- الضغط على `a` لتشغيل Android
- الضغط على `w` لتشغيل الويب
- مسح QR Code مع تطبيق Expo Go على هاتفك

## تكوين iOS 🍎

### التكوينات المفعّلة:

- **Bundle Identifier**: `com.malaebhub.app`
- **Device Types**: iPhone و iPad
- **Permissions**: 
  - الموقع الجغرافي
  - مكتبة الصور
  - الكاميرا
  - الهاتف (للاتصالات)

### البناء لـ App Store:

```bash
eas build --platform ios
```

يتطلب:
- حساب Apple Developer
- EAS Account (نسخة مدفوعة من Expo)

## تكوين Android 📱

### التكوينات المفعّلة:

- **Package Name**: `com.malaebhub.app`
- **Permissions**:
  - الإنترنت
  - الموقع الدقيق والتقريبي
  - الكاميرا
  - الوصول للملفات
  - الاتصال الهاتفي
- **Edge-to-Edge**: مفعّل لتصاميم حديثة

### البناء لـ Google Play:

```bash
eas build --platform android
```

يتطلب:
- حساب Google Play Developer
- EAS Account (نسخة مدفوعة من Expo)

## هيكل المشروع 📁

```
Malaeb-Hub/
├── App.tsx              # المكون الرئيسي للتطبيق
├── app.json             # إعدادات Expo (iOS/Android)
├── package.json         # المكتبات والـ scripts
├── babel.config.js      # إعدادات Babel
├── tsconfig.json        # إعدادات TypeScript
├── .npmrc               # إعدادات npm
├── assets/              # الصور والأيقونات
│   ├── icon.png         # أيقونة التطبيق
│   ├── splash.png       # صورة البدء
│   └── adaptive-icon.png# أيقونة Android
└── README.md            # هذا الملف
```

## المكتبات المستخدمة 📚

| المكتبة | الاستخدام |
|--------|----------|
| `expo` | منصة React Native |
| `react-native` | إطار العمل الأساسي |
| `expo-location` | خدمات الموقع |
| `expo-image-picker` | اختيار الصور |
| `expo-camera` | الكاميرا |
| `expo-linking` | الروابط والأوامر |
| `@react-navigation` | نظام التنقل |

## شاشات التطبيق 🎨

### 1. الشاشة الرئيسية (Home)
- عرض الملاعب البارزة
- بحث سريع
- فلاتر ذكية

### 2. قائمة الملاعب (Stadiums)
- عرض جميع الملاعب
- بحث وفلترة متقدمة
- الأسعار والتقييمات

### 3. تفاصيل الملعب (Details)
- معلومات كاملة عن الملعب
- صور وموقع على الخريطة
- نظام التقييم
- اتصال مباشر

### 4. التقييمات (Ratings)
- عرض التقييمات الحالية
- إضافة تقييم جديد
- تحديث التقييم

### 5. الإدارة (Management)
- لوحة تحكم المدير
- إحصائيات سريعة
- تفعيل/تعطيل الصلاحيات

### 6. المدير (Admin)
- إضافة ملعب جديد
- تعديل بيانات الملعب
- حذف الملعب المحدد

## الصلاحيات 🔐

### مستخدم عادي:
- ✅ عرض الملاعب
- ✅ البحث والفلترة
- ✅ عرض التفاصيل
- ✅ إضافة تقييمات

### المدير (Admin):
- ✅ جميع صلاحيات المستخدم
- ✅ إضافة ملعب جديد
- ✅ تعديل الملاعب
- ✅ حذف الملاعب

## حل المشاكل الشائعة 🔧

### مشكلة: `SELF_SIGNED_CERT_IN_CHAIN`

```bash
# الحل 1:
npm config set strict-ssl false

# الحل 2:
npm install --save-dev --legacy-peer-deps

# الحل 3: استخدام .npmrc
# (تم إضافة .npmrc بالفعل في المشروع)
```

### مشكلة: محاكي Android لا يعمل

```bash
# تحقق من تثبيت Android SDK
android --version

# ابدأ محاكي جديد
emulator -list-avds
emulator -avd "emulator_name"
```

### مشكلة: محاكي iOS يفشل على Windows

**الحل**: iOS يعمل فقط على Mac. استخدم:
- محاكي Android
- جهاز فعلي بـ Expo Go

## نصائح التطوير 💡

1. **Hot Reload**: التغييرات تطبق فوريًا بدون إعادة تشغيل
2. **استخدام Expo Go**: لاختبار سريع بدون محاكي
3. **وضع التطوير**: استخدم console.log و React DevTools
4. **RTL Testing**: اختبر على أجهزة حقيقية للتأكد من الواجهة العربية

## الخطوات التالية 🚀

- [ ] إضافة قاعدة بيانات (Firebase/Backend)
- [ ] نظام التسجيل والتسجيل الدخول
- [ ] تحميل الصور من الكاميرا
- [ ] حفظ المفضلة
- [ ] إشعارات Push
- [ ] نشر على App Store و Google Play

## الدعم والمساعدة 📞

للمزيد من المعلومات:
- [Expo Documentation](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)
- [مشاكل iOS على Windows](https://docs.expo.dev/build/setup/)

---

**الإصدار**: 1.0.0  
**آخر تحديث**: April 2026  
**الحالة**: ✅ جاهز للعمل على iOS و Android
