var t={};t=(function t(n,o,r){function i(s,c){if(!o[s]){if(!n[s]){var l=void 0;if(!c&&l)return l(s,!0);if(a)return a(s,!0);var u=Error("Cannot find module '"+s+"'");throw u.code="MODULE_NOT_FOUND",u}var d=o[s]={exports:{}};n[s][0].call(d.exports,function(t){return i(n[s][1][t]||t)},d,d.exports,t,n,o,r)}return o[s].exports}for(var a=void 0,s=0;s<r.length;s++)i(r[s]);return i})({1:[function(t,n,o){Object.defineProperty(o,"__esModule",{value:!0}),o.create=o.visible=void 0;var r=function(t){var n=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=document.createElement("div");return o.innerHTML=t.trim(),!0===n?o.children:o.firstChild},i=function(t,n){var o=t.children;return 1===o.length&&o[0].tagName===n},a=function(t){return null!=(t=t||document.querySelector(".basicLightbox"))&&!0===t.ownerDocument.body.contains(t)};o.visible=a,o.create=function(t,n){var o,s,c,l,u,d,f,m=(o=t=function(t){var n="string"==typeof t,o=t instanceof HTMLElement==1;if(!1===n&&!1===o)throw Error("Content must be a DOM element/node or string");return!0===n?Array.from(r(t,!0)):"TEMPLATE"===t.tagName?[t.content.cloneNode(!0)]:Array.from(t.children)}(t),s=n=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(null==(t=Object.assign({},t)).closable&&(t.closable=!0),null==t.className&&(t.className=""),null==t.onShow&&(t.onShow=function(){}),null==t.onClose&&(t.onClose=function(){}),"boolean"!=typeof t.closable)throw Error("Property `closable` must be a boolean");if("string"!=typeof t.className)throw Error("Property `className` must be a string");if("function"!=typeof t.onShow)throw Error("Property `onShow` must be a function");if("function"!=typeof t.onClose)throw Error("Property `onClose` must be a function");return t}(n),l=(c=r('\n		<div class="basicLightbox '.concat(s.className,'">\n			<div class="basicLightbox__placeholder" role="dialog"></div>\n		</div>\n	'))).querySelector(".basicLightbox__placeholder"),o.forEach(function(t){return l.appendChild(t)}),u=i(l,"IMG"),d=i(l,"VIDEO"),f=i(l,"IFRAME"),!0===u&&c.classList.add("basicLightbox--img"),!0===d&&c.classList.add("basicLightbox--video"),!0===f&&c.classList.add("basicLightbox--iframe"),c),v=function(t){var o;return!1!==n.onClose(b)&&(o=function(){if("function"==typeof t)return t(b)},m.classList.remove("basicLightbox--visible"),setTimeout(function(){return!1===a(m)||m.parentElement.removeChild(m),o()},410),!0)};!0===n.closable&&m.addEventListener("click",function(t){t.target===m&&v()});var b={element:function(){return m},visible:function(){return a(m)},show:function(t){var o;return!1!==n.onShow(b)&&(o=function(){if("function"==typeof t)return t(b)},document.body.appendChild(m),setTimeout(function(){requestAnimationFrame(function(){return m.classList.add("basicLightbox--visible"),o()})},10),!0)},close:v};return b}},{}]},{},[1])(1);let n=null,o="",r=1;async function i(t,n){let o=await fetch(`https://pixabay.com/api/?key=56145643-ed4d83a8d63320a320b20f6d0&q=${t}&page=${n}&per_page=12`);return await o.json()}let a=document.querySelector(".search-form"),s=document.querySelector(".gallery");function c(t){let n=t.map(({webformatURL:t,largeImageURL:n,likes:o,views:r,comments:i,downloads:a,tags:s})=>`<li class="photo-card">
  <img src="${t}" alt="${s}" data-src="${n}"/>
  <div class="stats">
    <p class="stats-item">
      <i class="material-icons">thumb_up</i>
      ${o}
    </p>
    <p class="stats-item">
      <i class="material-icons">visibility</i>
      ${r}
    </p>
    <p class="stats-item">
      <i class="material-icons">comment</i>
      ${i}
    </p>
    <p class="stats-item">
      <i class="material-icons">cloud_download</i>
      ${a}
    </p>
  </div>
</li>`).join("");s.insertAdjacentHTML("beforeend",n)}a.addEventListener("submit",async t=>{t.preventDefault(),o=t.currentTarget.elements.query.value;let n=await i(o,r);await c(n.hits)});let l=document.querySelector(".elements");function u(t){"Escape"===t.key&&(n.close(),n=null)}new IntersectionObserver(t=>{t.forEach(async t=>{if(e.isIntersecting&&""!==o){r+=1;let t=await i(o,r);await c(t.hits)}})},{rootMargin:"200px"}).observe(l),s.addEventListener("click",o=>{if("IMG"!==o.target.nodeName)return;let r=o.target.dataset.src;(n=t.create(`
    <div class="modal">
        <img src="${r}" alt="#"/>
    </div>
`)).show(),n&&window.addEventListener("keydown",u)}),n||window.removeEventListener("keydown",t=>u(t));
//# sourceMappingURL=summery4hw20.39049121.js.map
