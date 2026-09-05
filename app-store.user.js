// ==UserScript==
// @name         GitHub Pages to Raw Repo Render
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  מיירט כתובות GitHub.io וטוען את התוכן ישירות מקוד המקור בריפו
// @match        https://cfopuser.github.io/*
// @grant        GM_xmlhttpRequest
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    // מוודא שהסקריפט לא רץ בטעות על כתובת ה-raw עצמה כדי למנוע לולאה
    if (window.location.hostname.includes('raw.githubusercontent.com')) {
        return;
    }

    // עצירת הטעינה המקורית של הדף
    window.stop();

    // כתובת הקובץ הגולמי בריפו
    const rawUrl = 'https://raw.githubusercontent.com/cfopuser/app-store/main/index.html';

    GM_xmlhttpRequest({
        method: 'GET',
        url: rawUrl,
        onload: function(response) {
            if (response.status === 200) {
                document.open();
                document.write(response.responseText);
                document.close();
            } else {
                document.open();
                document.write('<!DOCTYPE html><html><head><meta charset="utf-8"></head><body><h1>שגיאה בטעינת הקובץ מהריפו (סטטוס: ' + response.status + ')</h1></body></html>');
                document.close();
            }
        },
        onerror: function() {
            document.open();
            document.write('<!DOCTYPE html><html><head><meta charset="utf-8"></head><body><h1>שגיאת תקשורת בטעינת הקובץ מהריפו</h1></body></html>');
            document.close();
        }
    });
})();
