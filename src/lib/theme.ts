/**
 * Script exécuté dans <head> avant l'affichage : applique le thème mémorisé
 * (ou celui du système) pour éviter un « flash » de la mauvaise couleur.
 */
export const THEME_KEY = "dn-theme";

export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='dark'?'#061428':'#ffffff')}catch(e){document.documentElement.dataset.theme='light'}})();`;
