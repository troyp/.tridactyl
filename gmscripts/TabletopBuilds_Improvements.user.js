// ==UserScript==
// @name        TabletopBuilds Improvements
// @namespace   https://github.com/troyp
// @match       https://tabletopbuilds.com/*
// @grant       none
// @version     1.0
// @author      Troy Pracy
// @description 03/07/2022, 3:09:37 pm
// ==/UserScript==

// Remove
const removeSelectors = [".widget_text.widget_custom_html",];
removeSelectors.forEach(sel => {
    [...document.querySelectorAll(sel)].forEach(e => e.remove());
});

// Turn item headings into search links on DnDBeyond.com
const tditems = [...document.querySelectorAll("td:first-child>h4")];
tditems.forEach(e => {
    // const parent = e.parentNode;
    // const link = document.createElement("a");
    // link.href = `https://www.dndbeyond.com/search?q=${e.textContent}`;
    // link.appendChild(e);
    // parent.insertBefore(link, e.nextSibling);

    const parent = e.parentNode;
    const link = document.createElement("a");
    link.innerHTML = e.outerHTML;
    link.setAttribute("href", `https://www.dndbeyond.com/search?q=${e.textContent}`);
    parent.insertBefore(link, e.nextSibling);

    // var link = document.createElement('a');
    // link.innerHTML = div.outerHTML;
    // link.setAttribute('href', '#');
    
    // div.parentNode.insertBefore(link, div);
    // div.remove();

});

const items = [...document.querySelectorAll(".has-text-color")];
items.forEach(e => {
    const parent = e.parentElement;
    const a = document.createElement("a");
    const s = e.textContent.replace(/^ *Level \d+: /, "").replace(/ \([★☆]+\)/, "");
    a.href = `https://www.dndbeyond.com/search?q=${s}`;
    e.remove();
    a.appendChild(e);
    parent.appendChild(a);
});
