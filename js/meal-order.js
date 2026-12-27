/* Loader for the Kosher Meal Order form (7419841). Loaded from the ChabadOne Custom Footer Code.
   Fetches meal-order-main.js with a time stamp so fixes show within minutes. Does nothing on other pages. */
(function(){if(/cbpreview/i.test(location.href))document.documentElement.classList.add('cb-pv');})();
(function(){if(!/7419841|Kosher-Meal-Order/i.test(location.href))return;var s=document.createElement('script');s.src='https://levibraun770-coder.github.io/chabad/js/'+(/mopreview/i.test(location.href)?'meal-order-next.js':'meal-order-main.js')+'?t='+Math.floor(Date.now()/60000);document.body.appendChild(s);})();
/* Question helper chat bubble on every page (24 Dec 2026, approved by Levi). Live since 24 Dec 2026. Remove this line to take it off. */
(function(){var s=document.createElement('script');s.src='https://levibraun770-coder.github.io/chabad/js/question-helper.js?t='+Math.floor(Date.now()/60000);document.body.appendChild(s);})();
/* PREVIEW ONLY: camp form in the shared style, only when the address has "cbpreview" (Levi said yes, 24 Dec 2026). Remove this line to take it off. */
(function(){if(!/cbpreview/i.test(location.href)||!/7741737|Winter-Camp/i.test(location.href))return;var s=document.createElement('script');s.src='https://levibraun770-coder.github.io/chabad/js/camp-preview.js?t='+Math.floor(Date.now()/60000);document.body.appendChild(s);})();
/* PREVIEW ONLY: camp week 1 Main/Kiddie choice with full week or per day, only when the address has "gypreview" (Levi asked, 27 Dec 2026). To go live, delete the gypreview check. */
(function(){if(!/7741737|Winter-Camp/i.test(location.href)||!/gypreview/i.test(location.href))return;var s=document.createElement('script');s.src='https://levibraun770-coder.github.io/chabad/js/camp-options.js?t='+Math.floor(Date.now()/60000);document.body.appendChild(s);})();
