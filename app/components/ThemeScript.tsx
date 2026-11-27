"use client";

export default function ThemeScript() {
  return (
    <script
      suppressHydrationWarning
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      dangerouslySetInnerHTML={{
        __html: `(function(){try{var t=localStorage.getItem('melisma-theme');var d=t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches);alert('THEME DEBUG: stored='+t+' isDark='+d+' attr='+document.documentElement.getAttribute('data-theme'));if(d){document.documentElement.setAttribute('data-theme','dark')}}catch(e){alert('THEME ERROR: '+e.message)}})()`,
      }}
    />
  );
}
