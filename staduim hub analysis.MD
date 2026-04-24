🎨 أولاً: فكرة UI/UX لتطبيق "دليل الملاعب"
🧠 الفلسفة العامة
بسيط جداً (3–4 شاشات رئيسية فقط)
سريع (يوصل المستخدم للرقم خلال ثواني)
محلي (موجه لمدينة الخليل كبداية)
📱 هيكل التطبيق
1. شاشة البداية (Splash Screen)
لوجو: ⚽ + اسم "دليل الملاعب"
خلفية ملعب خماسي
مدة: 2–3 ثواني
2. الصفحة الرئيسية (Home)
تحتوي على:
🔍 شريط بحث:
"ابحث عن ملعب..."
🎛️ فلاتر سريعة:
السعر
المنطقة
إضاءة ليلية
🏟️ قائمة الملاعب (Card List)
كل ملعب يظهر كـ Card:
صورة
اسم الملعب
المنطقة
السعر/ساعة
⭐ تقييم (اختياري)
زر:
📞 "اتصال"

👉 أهم شيء: زر الاتصال واضح وكبير

3. صفحة تفاصيل الملعب
تحتوي على:
صور (سلايدر)
اسم الملعب
الموقع (وصف)
السعر
رقم الهاتف
أزرار:
📞 اتصال مباشر
📍 فتح على الخريطة
معلومات إضافية:
نوع الأرضية
مواقف سيارات
إضاءة
4. شاشة الخريطة (اختياري لكن قوي)
عرض كل الملاعب على خريطة
عند الضغط على أي ملعب → يظهر مختصر + زر اتصال
5. المفضلة (Favorites)
المستخدم يقدر يحفظ الملاعب
🎨 أسلوب التصميم (Design Style)
ألوان:
أخضر (ملعب)
أبيض
أسود خفيف
خطوط:
واضحة وبسيطة (Arabic-friendly)
تجربة المستخدم:
أقل عدد نقرات ممكن
زر الاتصال دائماً ظاهر
🔥 أهم مبدأ:

المستخدم لازم يوصل لرقم الهاتف خلال أقل من 5 ثواني

💻 ثانياً: Prompts لـ VSCode + Codex

هاي أوامر جاهزة تنسخها وتستخدمها 👇

🟢 1. إنشاء مشروع React Native
Create a React Native mobile app using Expo called "Staduim Hub" (دليل الملاعب).

The app should be in Arabic (RTL support).

Main features:
- List of football fields
- Field details screen
- Call button using phone dialer
- Simple and clean UI

Use modern functional components and React hooks.
🟢 2. تصميم الصفحة الرئيسية
Create a Home Screen for a mobile app that lists football fields in cards.

Each card should include:
- Field image
- Field name
- Location
- Price per hour
- Call button

Add a search bar at the top.

The design should be clean, modern, and optimized for Arabic RTL layout.
🟢 3. تصميم Card للملعب
Create a reusable React Native component called "FieldCard".

Props:
- name
- location
- price
- image
- phoneNumber

Include a call button that opens the phone dialer when pressed.

Style it with rounded corners and shadow.
🟢 4. صفحة تفاصيل الملعب
Create a Field Details Screen.

It should include:
- Image slider
- Field name
- Location
- Price
- Description
- Call button
- Open in maps button

Make the call button large and easy to access.
🟢 5. زر الاتصال
Implement a function in React Native that opens the phone dialer with a given phone number using Linking API.

Example: tel:059XXXXXXX
🟢 6. دعم اللغة العربية (RTL)
Configure the app to fully support Arabic (RTL layout).

Ensure:
- Text alignment is right-to-left
- Layout direction is RTL
- Proper font usage
🟢 7. بيانات تجريبية (Mock Data)
Create a mock dataset of 10 football fields in Hebron.

Each field should include:
- name
- location
- price
- phone number
- image URL
🟢 8. تحسين UI
Improve the UI of the app by:
- Using consistent spacing
- Adding shadows to cards
- Using a green color theme (football field style)
- Making buttons modern and rounded
# Stadium Hub Mobile App Analysis

## Product Vision
Stadium Hub is a mobile-first platform that helps players discover, book, and manage sports venues quickly, while giving venue owners better visibility, scheduling control, and revenue tracking.

## Target Users
1. Casual players looking for nearby football, padel, basketball, or multi-sport venues.
2. Team organizers who need to book recurring matches and invite friends.
3. Venue owners who need a simple way to manage availability, pricing, and bookings.

## Core User Problems
1. Finding suitable stadiums is slow and fragmented across social media and messaging apps.
2. Price, location, amenities, and available times are often unclear.
3. Group coordination for matches is messy.
4. Venue owners struggle with no-shows, manual scheduling, and weak digital presence.

## Product Goals
1. Make venue discovery fast and visually clear.
2. Reduce booking friction to a few taps.
3. Support team coordination around each booking.
4. Create a premium, trustworthy experience for both players and venue owners.

## Core Features
1. Home feed with nearby venues, trending courts, and quick sport filters.
2. Search and map exploration by city, sport, time, price, rating, and amenities.
3. Venue detail pages with gallery, facilities, reviews, pricing, and live slot availability.
4. Booking flow with date, time, duration, player count, and payment confirmation.
5. Match hub for invited players, attendance status, and chat-ready coordination hooks.
6. User profile with bookings, favorites, wallet, and notifications.
7. Owner dashboard for availability, revenue snapshots, and booking management.

## Mobile UX Direction
1. Mobile-first, bold, energetic sports identity.
2. Fast scanning with strong cards, clear prices, and obvious CTA buttons.
3. Bottom navigation for the main player journey.
4. Dark surfaces with vivid turf-inspired green and warm sand accents for a premium arena feel.
5. Visual priority on venue imagery, availability, and trust indicators.

## Suggested Information Architecture
1. Home
2. Explore
3. Bookings
4. Favorites
5. Profile

## Key Screens
1. Onboarding
2. Sign in / Sign up
3. Home
4. Explore with map/list toggle
5. Venue details
6. Slot selection
7. Booking confirmation
8. My bookings
9. Profile
10. Owner dashboard

## Design System Foundation
- Primary color: `#B7FF4A`
- Secondary color: `#F4C95D`
- Background: `#0D1412`
- Surface: `#16201D`
- Surface alt: `#1D2A26`
- Text primary: `#F6F7F2`
- Text muted: `#9FB0A7`
- Danger: `#FF6B6B`

## Typography
- Headings: Bebas Neue or a similarly condensed sports headline font.
- Body: Manrope or a clean modern Arabic/Latin friendly sans serif.

## Tone of UI
Confident, premium, sporty, and fast. The app should feel like stepping into a modern stadium booking lounge, not a generic marketplace.

## Suggested MVP
1. Authentication
2. Venue browsing
3. Venue detail page
4. Slot booking
5. Booking history
6. Favorites
7. Owner-side basic availability management

## Success Metrics
1. Time to first booking
2. Search-to-booking conversion rate
3. Repeat bookings per user
4. Venue owner retention
5. Booking completion rate

## Deliverable Direction
The mobile design should prioritize:
- A striking home screen
- Clear discoverability of nearby venues
- A frictionless booking flow
- Venue pages that build trust quickly

## Updated Product Requirements
1. Add Stadium screen for admin only.
2. Home screen must show all stadiums with search and filtering.
3. Each stadium must have a full details screen with:
   - Name
   - Photos
   - Full location
   - Owner phone number
   - Google Maps location
   - Ratings and reviews
4. Users can submit ratings for stadiums.
5. Only the app admin can add, edit, or delete stadiums.

## Permission Model
1. Regular users:
   - Browse stadiums
   - Search and filter
   - View stadium details
   - Submit ratings
2. App admin:
   - Add stadiums
   - Edit stadiums
   - Delete stadiums
   - Manage owner data and stadium photos
