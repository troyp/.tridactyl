// ==UserScript==
// @name        Google Improvements
// @namespace   https://github.com/troyp
// @include     https://www.google.com/*
// @include     https://www.google.com.au/*
// @version     1
// @author      Troy Pracy
// @grant       none
// ==/UserScript==

// ╭─────╮
// │ Lib │
// ╰─────╯
const getElems = (sel, top=document) => [...top.querySelectorAll(sel||null)];

// ╭─────────╮
// │ Prelude │
// ╰─────────╯
const searchBox = document.querySelector("#searchform>div>form");
const searchURL = new URL(document.location);
const searchQuery = searchURL.searchParams.get("q");

// ╭────────────────────────╮
// │ Advanced Search Button │
// ╰────────────────────────╯
const advBtn = document.createElement("div");
advBtn.style.display = "block";
advBtn.style.zIndex = "10";
advBtn.style.marginLeft = "40px";
const advLink = document.createElement("a");
advLink.href = "https://www.google.com/advanced_search";
advLink.textContent = "Advanced Search";
advLink.classList.add("adv-search");
advLink.style.display = "table-cell";
advLink.style.verticalAlign = "middle";
advLink.style.color = "#5f6368";
advLink.style.border = "solid 2px grey";
advLink.style.borderRadius = "5px";
advLink.style.padding = "5px";
advBtn.appendChild(advLink);
searchBox.after(advBtn);
// hover styling
const advStyle = document.createElement("style");
const advStyleText = ".adv-search:hover { background-color: #f5f5f5; text-decoration: none; }";
advStyle.appendChild(document.createTextNode(advStyleText));
document.head.appendChild(advStyle);

// ╭──────────────────╮
// │ Wikipedia Search │
// ╰──────────────────╯
const wpBtn = document.createElement("a");
wpBtn.href = `https://en.wikipedia.org/w/index.php?search=${searchQuery}&title=Special%3ASearch`;
wpBtn.style.margin = "0 10px";
const wpBtnImgData = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iaXNvLTg4NTktMSI/Pgo8IS0tIEdlbmVyYXRvcjogQWRvYmUgSWxsdXN0cmF0b3IgMTYuMC4wLCBTVkcgRXhwb3J0IFBsdWctSW4gLiBTVkcgVmVyc2lvbjogNi4wMCBCdWlsZCAwKSAgLS0+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIgImh0dHA6Ly93d3cudzMub3JnL0dyYXBoaWNzL1NWRy8xLjEvRFREL3N2ZzExLmR0ZCI+CjwhLS0gTGljZW5zZTogQ0MwLiBNYWRlIGJ5IFNWRyBSZXBvOiBodHRwczovL3d3dy5zdmdyZXBvLmNvbS9zdmcvODQ2MTkvd2lraXBlZGlhLWxvZ28gLS0+CjxzdmcgdmVyc2lvbj0iMS4xIiBpZD0iQ2FwYV8xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB4PSIwcHgiIHk9IjBweCIKCSB3aWR0aD0iOTguMDVweCIgaGVpZ2h0PSI5OC4wNXB4IiB2aWV3Qm94PSIwIDAgOTguMDUgOTguMDUiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDk4LjA1IDk4LjA1OyIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIKCT4KPGc+Cgk8cGF0aCBkPSJNOTguMDIzLDE3LjQ2NWwtMTkuNTg0LTAuMDU2Yy0wLjAwNCwwLjcxMS0wLjAwNiwxLjU2My0wLjAxNywyLjEyMWMxLjY2NCwwLjAzOSw1LjkyMiwwLjgyMiw3LjI1Nyw0LjMyN0w2Ni45Miw2Ny4xNTUKCQljLTAuOTE5LTIuMTQ5LTkuNjQzLTIxLjUyOC0xMC42MzktMjQuMDJsOS4wNzItMTguODE4YzEuODczLTIuODYzLDUuNDU1LTQuNzA5LDguOTE4LTQuODQzbC0wLjAxLTEuOTY4TDU1LjQyLDE3LjQ4OQoJCWMtMC4wNDUsMC40OTksMC4wMDEsMS41NDgtMC4wNjgsMi4wNjljNS4zMTUsMC4xNDQsNy4yMTUsMS4zMzQsNS45NDEsNC41MDhjLTIuMTAyLDQuNzc2LTYuNTEsMTMuODI0LTcuMzcyLDE1LjQ3NQoJCWMtMi42OTYtNS42MzUtNC40MS05Ljk3Mi03LjM0NS0xNi4wNjRjLTEuMjY2LTIuODIzLDEuNTI5LTMuOTIyLDQuNDg1LTQuMDA0di0xLjk4MWwtMjEuODItMC4wNjcKCQljMC4wMTYsMC45My0wLjAyMSwxLjQ1MS0wLjAyMSwyLjEzMWMzLjA0MSwwLjA0Niw2Ljk4OCwwLjM3MSw4LjU2MiwzLjAxOWMyLjA4Nyw0LjA2Myw5LjA0NCwyMC4xOTQsMTEuMTQ5LDI0LjUxNAoJCWMtMi42ODUsNS4xNTMtOS4yMDcsMTcuMzQxLTExLjU0NCwyMS45MTNjLTMuMzQ4LTcuNDMtMTUuNzMyLTM2LjY4OS0xOS4yMzItNDQuMjQxYy0xLjMwNC0zLjIxOCwzLjczMi01LjA3Nyw2LjY0Ni01LjIxMwoJCWwwLjAxOS0yLjE0OEwwLDE3LjM5OGMwLjAwNSwwLjY0NiwwLjAyNywxLjcxLDAuMDI5LDIuMTg3YzQuMDI1LTAuMDM3LDkuOTA4LDYuNTczLDExLjU4OCwxMC42ODMKCQljNy4yNDQsMTYuODExLDE0LjcxOSwzMy41MjQsMjEuOTI4LDUwLjM0OWMwLjAwMiwwLjAyOSwyLjI1NiwwLjA1OSwyLjI4MSwwLjAwOGM0LjcxNy05LjY1MywxMC4yMjktMTkuNzk3LDE1LjIwNi0yOS41NgoJCUw2My41ODgsODAuNjRjMC4wMDUsMC4wMDQsMi4wODIsMC4wMTYsMi4wOTMsMC4wMDdjNy45NjItMTguMTk2LDE5Ljg5Mi00Ni4xMTgsMjMuNzk0LTU0LjkzM2MxLjU4OC0zLjc2Nyw0LjI0NS02LjA2NCw4LjU0My02LjE5NAoJCWwwLjAzMi0xLjk1Nkw5OC4wMjMsMTcuNDY1eiIvPgo8L2c+Cjwvc3ZnPgo=";
const wpBtnImg = document.createElement("img");
wpBtnImg.style.height = "30px";
wpBtnImg.style.width = "30px";
wpBtnImg.src = wpBtnImgData;
wpBtn.appendChild(wpBtnImg);
advBtn.after(wpBtn);

// ╭─────────────────╮
// │ AI Mode Section │
// ╰─────────────────╯
const aiStyle = document.createElement("style");
const aiStyleText = "div[data-container-id='content-placeholder']>div { background-color: #ffeeee; }";
aiStyle.appendChild(document.createTextNode(aiStyleText));
document.head.appendChild(aiStyle);
