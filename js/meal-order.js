/* Loader for the Kosher Meal Order form (7419841). Loaded from the ChabadOne Custom Footer Code.
   Fetches meal-order-main.js with a time stamp so fixes show within minutes. Does nothing on other pages. */
(function(){if(/cbpreview/i.test(location.href))document.documentElement.classList.add('cb-pv');})();
(function(){if(!/7419841|Kosher-Meal-Order/i.test(location.href))return;var s=document.createElement('script');s.src='https://levibraun770-coder.github.io/chabad/js/'+(/mopreview/i.test(location.href)?'meal-order-next.js':'meal-order-main.js')+'?t='+Math.floor(Date.now()/60000);document.body.appendChild(s);})();
