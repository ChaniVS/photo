# NOA LEVI PHOTOGRAPHY

תשתית אתר המבוססת על React, TypeScript ו־Vite, עם React Router ו־Supabase.

## פיתוח מקומי

1. התקינו Node.js 20 ומעלה.
2. העתיקו את `.env.example` לקובץ `.env.local`.
3. הגדירו ב־`.env.local` את כתובת פרויקט Supabase ואת ה־publishable key שלו.
4. הריצו:

   ```sh
   npm install
   npm run dev
   ```

חיבור Supabase נוצר לפי דרישה; לכן האפליקציה יכולה להיטען גם לפני הגדרת משתני הסביבה. יש להשתמש בצד הלקוח רק ב־publishable key. לעולם אין להוסיף `service_role` או מפתחות סודיים למשתני `VITE_*`.

## בדיקות ובנייה

```sh
npm run build
npm run preview
```

## פרסום ב־Cloudflare Pages

- Framework preset: **Vite**
- Build command: `npm run build`
- Build output directory: `dist`
- הגדירו ב־Cloudflare Pages את `VITE_SUPABASE_URL` ואת `VITE_SUPABASE_PUBLISHABLE_KEY`.

הקובץ `public/_redirects` מנתב בקשות לנתיבי SPA חזרה ל־`index.html`, כדי שרענון של נתיב React Router יעבוד בפריסה.
