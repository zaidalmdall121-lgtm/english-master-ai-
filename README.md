# English Master AI

واجهة أولية لموقع تعلم الإنجليزية بتصميم داكن، مع تسجيل دخول Google عبر Supabase.

## التشغيل
1. انسخ `.env.example` إلى `.env.local`.
2. أضف `VITE_SUPABASE_URL` و`VITE_SUPABASE_ANON_KEY` من إعدادات مشروع Supabase.
3. فعّل Google من Authentication > Providers داخل Supabase.
4. أضف رابط الموقع إلى قائمة Redirect URLs في Supabase.
5. نفّذ `npm install` ثم `npm run dev`.

## النشر على Vercel
اربط مستودع GitHub مع Vercel، وأضف متغيري البيئة نفسيهما في Project Settings > Environment Variables.

لا تضع مفاتيح سرية أو كلمة مرور في GitHub. استخدم فقط المفتاح العام anon/publishable الخاص بـ Supabase في الواجهة.
