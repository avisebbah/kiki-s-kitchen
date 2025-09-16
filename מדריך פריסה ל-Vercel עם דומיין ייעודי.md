# מדריך פריסה ל-Vercel עם דומיין ייעודי

שלום רב,

האתר שלך, "המטבח של קיקי", מוכן לפריסה! מדריך זה ילווה אותך צעד אחר צעד בתהליך העלאת האתר ל-Vercel וחיבורו לדומיין ייעודי.

**קובץ האתר להורדה:**

הורד את קובץ ה-ZIP המכיל את כל קבצי האתר המעודכנים:
[הורד את קבצי האתר](https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/YtZOMnLZIfTUeRLM.zip)

\n**שימו לב:** גרסה זו כוללת את כל העדכונים האחרונים:
*   בחירת כמות למוצרים
*   סל קניות עם אפשרות תשלום בביט (דרך וואטסאפ)
*   תמונות מעודכנות למארזי הסלטים
*   תגיות Open Graph (OG) לתצוגה עשירה בשיתוף לינקים


## שלב 1: יצירת חשבון Vercel והתקנת Vercel CLI

1.  **הירשם ל-Vercel:**
    *   כנס לאתר [Vercel.com](https://vercel.com/).
    *   לחץ על "Sign Up" והירשם באמצעות חשבון GitHub/GitLab/Bitbucket או כתובת אימייל.

2.  **התקן את Vercel CLI (שורת הפקודה של Vercel):**
    *   פתח את הטרמינל (ב-macOS/Linux) או Command Prompt/PowerShell (ב-Windows).
    *   הרץ את הפקודה הבאה כדי להתקין את Vercel CLI באופן גלובלי:
        ```bash
        npm install -g vercel
        ```
    *   לאחר ההתקנה, התחבר לחשבון Vercel שלך דרך ה-CLI:
        ```bash
        vercel login
        ```
        עקוב אחר ההוראות בטרמינל כדי לאמת את ההתחברות דרך הדפדפן.


## שלב 2: פריסת האתר ל-Vercel

1.  **חלץ את קבצי האתר:**
    *   פתח את קובץ ה-ZIP שהורדת לשולחן העבודה או לתיקייה נוחה אחרת.
    *   תיכנס לתיקייה שנוצרה (לדוגמה, `heroku-project-dist`). זו התיקייה שמכילה את קבצי ה-`dist` של האתר.

2.  **נווט לתיקיית הפרויקט בטרמינל:**
    *   בטרמינל/שורת הפקודה, נווט לתיקייה `dist` שבתוך התיקייה שחילצת. לדוגמה:
        ```bash
        cd /path/to/your/extracted/folder/heroku-project/dist
        ```
        (החלף את `/path/to/your/extracted/folder` בנתיב האמיתי לתיקייה שלך).

3.  **פרוס את האתר:**
    *   ודא שאתה נמצא בתיקיית `dist` (התיקייה שמכילה את קבצי ה-HTML, CSS, JS).
    *   הרץ את הפקודה הבאה:
        ```bash
        vercel
        ```
    *   Vercel ישאל אותך מספר שאלות:
        *   `Set up and deploy “~/path/to/your/extracted/folder/heroku-project/dist”? [Y/n]` - הקלד `Y` ולחץ Enter.
        *   `Which scope do you want to deploy to?` - בחר את חשבון Vercel שלך.
        *   `Link to existing project? [y/N]` - הקלד `N` ולחץ Enter (אלא אם כן כבר יצרת פרויקט עבור זה ב-Vercel).
        *   `What is your project's name?` - תן שם לפרויקט (לדוגמה: `kikis-kitchen-salad-menu`).
        *   `In which directory is your code located?` - לחץ Enter (ברירת המחדל היא `.`).
        *   `Detected a Static project. Is this correct? [Y/n]` - הקלד `Y` ולחץ Enter.
    *   Vercel יפרוס את האתר ויספק לך URL זמני (לדוגמה: `https://kikis-kitchen-salad-menu-xxxx.vercel.app`).


## שלב 3: חיבור דומיין ייעודי

1.  **הוסף את הדומיין שלך ב-Vercel:**
    *   כנס ללוח הבקרה של Vercel (dashboard) בדפדפן.
    *   בחר את הפרויקט שיצרת (לדוגמה: `kikis-kitchen-salad-menu`).
    *   נווט ללשונית "Settings" (הגדרות) ולאחר מכן ל-"Domains" (דומיינים).
    *   הקלד את שם הדומיין שלך (לדוגמה: `yourdomain.com`) ולחץ "Add".

2.  **הגדר את רשומות ה-DNS אצל ספק הדומיין שלך:**
    *   Vercel יציג לך את רשומות ה-DNS שעליך להגדיר (בדרך כלל רשומת `A` ורשומת `CNAME`).
    *   כנס לפאנל הניהול של ספק הדומיין שלך (לדוגמה: GoDaddy, Namecheap, LiveDNS).
    *   נווט למקטע ניהול DNS (לרוב נקרא "DNS Management", "Zone Editor" או "Advanced DNS").
    *   **עדכן/הוסף את רשומות ה-DNS כפי ש-Vercel מורה לך.**
        *   לדוגמה, עבור דומיין ראשי (`yourdomain.com`), תצטרך להפנות רשומת `A` לכתובת ה-IP ש-Vercel מספק.
        *   עבור `www.yourdomain.com`, תצטרך להפנות רשומת `CNAME` לכתובת `cname.vercel-dns.com` (או כתובת דומה ש-Vercel מספק).
    *   שמור את השינויים.

3.  **אמת את הדומיין ב-Vercel:**
    *   חזור ללוח הבקרה של Vercel.
    *   Vercel יאמת אוטומטית את הגדרות ה-DNS. תהליך זה יכול לקחת מספר דקות עד מספר שעות (בגלל התפשטות DNS).
    *   לאחר האימות, הדומיין שלך יהיה מחובר לאתר, והאתר יהיה זמין בכתובת `yourdomain.com` (או `www.yourdomain.com`).


## תמיכה נוספת

אם נתקלת בבעיות כלשהן במהלך התהליך, אל תהסס לפנות אלי שוב. אני כאן כדי לעזור!

