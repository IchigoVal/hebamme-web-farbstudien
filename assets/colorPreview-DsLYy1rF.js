import"./modulepreload-polyfill-CSRv37U6.js";var e={e:{description:`Hafer und Ocker verbinden warme Papierflächen mit Honigtönen und einem Nussbraun im Kontakt.`,colors:{"surface-hero":`#F5E9D4`,"surface-care":`#F7F0DF`,"surface-inquiry":`#FBF7ED`,"surface-profile":`#E7D5AF`,"surface-reviews":`#F9F4E8`,"surface-faq":`#F3E6CE`,"surface-footer":`#F3E6CE`,paper:`#FFFCF5`,cream:`#F5E9D4`,sand:`#EADBBB`,rose:`#EADBB9`,"care-card":`#F0E4C9`,"care-card-open":`#EAD9B4`,clay:`#8C5C33`,"clay-dark":`#7C4C26`,cocoa:`#443225`,ink:`#30271F`,"ink-soft":`#5D503F`}},f:{description:`Eukalyptus und heller Stein rahmen die warmen Fotos. Dunkles Blattgrün führt durch die Seite.`,colors:{"surface-hero":`#E8EFEC`,"surface-care":`#DEE9E3`,"surface-inquiry":`#F4F4EF`,"surface-profile":`#D5E3DB`,"surface-reviews":`#EDF2EE`,"surface-faq":`#E1E9E6`,"surface-footer":`#E1E9E6`,paper:`#FBFDFB`,cream:`#E8EFEC`,sand:`#D6E5DD`,rose:`#D6E3DC`,"care-card":`#D5E4DC`,"care-card-open":`#C7DBD1`,clay:`#3C6B60`,"clay-dark":`#2C5C50`,cocoa:`#24423A`,ink:`#24342E`,"ink-soft":`#475B52`}},g:{description:`Pudrige Malvenflächen wechseln mit warmem Taupe. Dunkle Pflaume setzt markante Akzente.`,colors:{"surface-hero":`#EFE5EB`,"surface-care":`#E8DBE5`,"surface-inquiry":`#F7F0EF`,"surface-profile":`#E2D1DF`,"surface-reviews":`#F4EDF1`,"surface-faq":`#EDE2E9`,"surface-footer":`#EDE2E9`,paper:`#FDF9FB`,cream:`#EFE5EB`,sand:`#E8D9E2`,rose:`#E8D8E3`,"care-card":`#E5D3E1`,"care-card-open":`#DCC6D7`,clay:`#80586F`,"clay-dark":`#684458`,cocoa:`#45303E`,ink:`#34272F`,"ink-soft":`#5E4C58`}}},t=`
  .site-header {
    background: color-mix(in srgb, var(--paper) 97%, transparent);
  }

  .hero-section {
    background-color: var(--surface-hero);
    background-image: linear-gradient(to bottom, var(--surface-hero) 0%,
      var(--surface-hero) calc(100% - 6rem), var(--surface-care) 100%);
  }

  .marina-services-section {
    background-color: var(--surface-care);
    background-image: linear-gradient(to bottom, var(--surface-care) 0%,
      var(--surface-care) calc(100% - 5rem), var(--surface-inquiry) 100%);
  }

  .services-section { background-color: var(--surface-inquiry); }
  .personal-section { background-color: var(--surface-profile); }
  .reviews-section { background-color: var(--surface-reviews); }
  .faq-section { background-color: var(--surface-faq); }
  .contact-section { background-color: var(--surface-footer); }

  .marina-service { background-color: var(--care-card); }
  .marina-service[open] { background-color: var(--care-card-open); }
  .marina-service-text { background-color: var(--paper); }

  .lang-switch__button.is-active, .marina-service-number {
    background: color-mix(in srgb, var(--clay-dark) 11%, transparent);
  }

  @media (hover: hover) {
    .marina-service:not([open]) summary:hover {
      background: color-mix(in srgb, var(--clay-dark) 11%, transparent);
    }
  }

  .marina-services-introduction { border-color: var(--clay); }
  .marina-service-topics, .contact-copy > p { color: var(--ink-soft); }
  .btn--secondary, .btn--light { border-color: var(--clay); }
`,n={original:{background:`#FFFDF9`,css:``,description:`Original: aktuelle Website`},a:{background:`#FAF7F5`,description:`A: warmes Off-White #FAF7F5`,css:`body, .hero-section, .services-section, .reviews-section { background: #FAF7F5 !important; }
          .marina-services-section { background: #F9F2EF !important; }
          .personal-section, .faq-section { background: #F7F0EC !important; }`},b:{background:`linear-gradient(180deg, #FAF7F5 0%, #FDF9F7 50%, #F7EFEB 100%)`,description:`B: sanfter Verlauf #FAF7F5 → #FDF9F7 → #F7EFEB`,css:`body, .hero-section, .services-section, .reviews-section { background: linear-gradient(180deg, #FAF7F5 0%, #FDF9F7 50%, #F7EFEB 100%) !important; }
          .marina-services-section { background: linear-gradient(180deg, #F7EFEB 0%, #FDF9F7 100%) !important; }
          .personal-section, .faq-section { background: linear-gradient(180deg, #F7EFEB 0%, #FAF7F5 100%) !important; }`},c:{background:`#F8F4ED`,description:`C: helles Leinen mit warmen Sandtönen`,css:`body, .hero-section, .services-section, .reviews-section { background: #F8F4ED !important; }
          .marina-services-section { background: #F5EEE5 !important; }
          .personal-section, .faq-section { background: #F1E9DE !important; }`},d:{background:`#F5F6F0`,description:`D: sanftes Salbei-Off-White mit einem Hauch Grün`,css:`body, .hero-section, .services-section, .reviews-section { background: #F5F6F0 !important; }
          .marina-services-section { background: #F0F2EA !important; }
          .personal-section, .faq-section { background: #EDF0E7 !important; }`},...Object.fromEntries(Object.entries(e).map(([e,{colors:n,description:r}])=>{let i=Object.entries(n).map(([e,t])=>`--${e}: ${t};`).join(`
`),{"surface-hero":a,"surface-profile":o,"clay-dark":s}=n;return[e,{description:r,background:`linear-gradient(to right, ${a} 40%, ${o} 40% 70%, ${s} 70%)`,css:`:root { ${i} --line: color-mix(in srgb, var(--ink) 23%, transparent); } ${t}`}]}))},r=new URLSearchParams(location.search),i=Object.hasOwn(n,r.get(`variant`))?r.get(`variant`):`original`,a=r.has(`capture`);a&&document.body.classList.add(`capture`);var o=document.getElementById(`site`),s=[...document.querySelectorAll(`[data-variant]`)],c=document.getElementById(`preview-toggle`),l=document.getElementById(`preview-options`),u=matchMedia(`(max-width: 719px)`);function d(e){l.hidden=!e,c.setAttribute(`aria-expanded`,String(e))}d(a||!u.matches),c.addEventListener(`click`,()=>d(l.hidden)),document.querySelector(`.preview-controls`).addEventListener(`keydown`,e=>{e.key===`Escape`&&!l.hidden&&(d(!1),c.focus())});function f(e){i=e;let t=n[e];s.forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.variant===e))),document.querySelector(`.swatch`).style.background=t.background,document.getElementById(`selected-label`).textContent=s.find(t=>t.dataset.variant===e).textContent,document.getElementById(`description`).textContent=t.description;let r=o.contentDocument;if(!r?.querySelector(`.hero-section`))return;let a=r.getElementById(`local-background-preview`);a||(a=r.createElement(`style`),a.id=`local-background-preview`),a.textContent=t.css,r.head.lastElementChild!==a&&r.head.appendChild(a)}s.forEach(e=>e.addEventListener(`click`,()=>{f(e.dataset.variant),u.matches&&!a&&(d(!1),c.focus())})),o.addEventListener(`load`,()=>f(i)),f(i);