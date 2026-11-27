"use client";

export default function ThemeScript() {
  return (
    <script
      suppressHydrationWarning
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      dangerouslySetInnerHTML={{
        __html: `(function(){var t=localStorage.getItem('melisma-theme');var d=t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches);if(d){var el=document.documentElement;el.setAttribute('data-theme','dark');new MutationObserver(function(ms,obs){for(var i=0;i<ms.length;i++){if(ms[i].attributeName==='data-theme'&&el.getAttribute('data-theme')!=='dark'){el.setAttribute('data-theme','dark');obs.disconnect();break}}}).observe(el,{attributes:true,attributeFilter:['data-theme']})}})()`,
      }}
    />
  );
}
