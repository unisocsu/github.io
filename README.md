# GitHub Pages to Raw Repo Render

סקריפט **Tampermonkey** (`app-store.user.js`) שמיירט כתובות של GitHub Pages וטוען את התוכן ישירות מקוד המקור ב-raw של הריפו – שימושי כשדף ה-Pages לא זמין או לא מעודכן.

## איך זה עובד

1. הסקריפט מוגדר לרוץ בכתובות `https://cfopuser.github.io/*` (`@match`).
2. הוא עוצר את טעינת הדף המקורית (`window.stop()`).
3. מבקש באמצעות `GM_xmlhttpRequest` את הקובץ `index.html` מהכתובת:
   `https://raw.githubusercontent.com/cfopuser/app-store/main/index.html`
4. אם התשובה היא 200 – כותב את התוכן לדף (`document.open()` / `document.write()` / `document.close()`).
5. יש הגנה מפני לולאה: הסקריפט לא רץ על `raw.githubusercontent.com`.

## התקנה

1. מתקינים את התוסף Tampermonkey בדפדפן.
2. יוצרים סקריפט חדש ומדביקים את תוכן `app-store.user.js` (או מייבאים את הקובץ).
3. נכנסים לכתובת ה-Pages – התוכן ייטען ישירות מה-raw.

## התאמה

כדי להשתמש בסקריפט לאתר אחר, יש לעדכן את שורת ה-`@match` ואת משתנה `rawUrl` לכתובת הריפו הרצויה.
