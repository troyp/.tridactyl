// ==UserScript==
// @name           SE Improvments
// @author         Troy Pracy
// @namespace      https://github.com/troyp
// @version        0.1
// @description    Basic Improvements to SE sites
// @include        https://*.stackexchange.com/*
// @include        https://stackoverflow.com/*
// @include        https://serverfault.com/*
// @include        https://superuser.com/*
// @include        https://askubuntu.com/*
// ==/UserScript==
var userstyle = document.createElement("style");
userstyle.textContent = "";
document.head.appendChild(userstyle);

const times = [...document.getElementsByClassName("s-user-card--time")];
times.forEach(t=>{
    const d = new Date(t.title);
    t.innerText = d.toISOString().replace("T", "\t").replace(/:[0-9.]+Z/, "");
});

