// ==UserScript==
// @name         GitHub Pages to Raw Repo Render
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  מיירט כתובות GitHub.io וטוען את התוכן ישירות מקוד המקור בריפו
// @match        https://cfopuser.github.io/app-store*
// @grant        GM_xmlhttpRequest
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    // עצירת הטעינה המקורית של הדף
    window.stop();

    // כתובת הקובץ הגולמי בריפו (יש להתאים את הענף והנתיב במידת הצורך)
    const rawUrl = 'https://raw.githubusercontent.com/cfopuser/app-store/main/index.html';

    GM_xmlhttpRequest({
        method: 'GET',
        url: rawUrl,
        onload: function(response) {
            if (response.status === 200) {
                document.open();
                // כתיבת ה-HTML החדש לדף
                document.write(response.responseText);
                document.close();
            } else {
                document.open();
                document.write('<!DOCTYPE html><html><body><h1>שגיאה בטעינת הקובץ מהריפו</h1></body></html>');
                document.close();
            }
        },
        onerror: function() {
            console.error('שגיאת תקשורת בטעינת הקובץ.');
        }
    });
})();
