// ==UserScript==
// @name        DnD Beyond Characters Improvements
// @run-at      document-idle
// @namespace   https://github.com/troyp
// @icon        data:image/x-icon;base64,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
// @match       https://www.dndbeyond.com/characters/*
// @grant       none
// @version     1.0
// @author      Troy Pracy
// @description 18/08/2022, 11:45:00 am
// ==/UserScript==

function $$(sel) {
  return [...document.querySelectorAll(sel)];
}

// ───────────────────────────────────────────────────────────────────────────────
// ╭────────────╮
// │ D&D Beyond │
// ╰────────────╯

$$(".spell-list-heading-icon.i-concentration").forEach(e=>{
    const heading = e.closest(".spell-list-heading").querySelector(".spell-list-heading-text");
    heading.style.color = "#c53131";
});
$$(".spell-list-heading-icon.i-ritual").forEach(e=>{
    const box = e.closest(".collapsible-header");
    box.style.background = "#FFFCCB";
});

$$("span.spell-list-heading-text").forEach(e=>{
    const title = e.textContent;
    const s = title.toLowerCase().replace(/ /g, "-");
    const a = document.createElement("a");
    a.href = `https://www.dndbeyond.com/spells/${s}`;
    a.innerText = title;
    e.childNodes[0].remove();
    e.appendChild(a);
});

// ───────────────────────────────────────────────────────────────────────────────
// ╭───────────────────╮
// │ Character Builder │
// ╰───────────────────╯

[...document.querySelectorAll(".builder-sections a")].forEach(l => {
  l.href = l.href.replace(/help$/, "manage");
});

// ───────────────────────────────────────────────────────────────────────────────\
// ╭─────────────────╮
// │ Character Sheet │
// ╰─────────────────╯

if (document.location.href.match(/https:\/\/www.dndbeyond.com\/characters\/[0-9]+/)) {

    const typemap = {
        "fire": ["#f78c19", "#c52400", "#ffedcc"],
        "cold": ["lightSkyBlue", "black", "#b6e1fc"],
        "lightning": ["yellow", "#665700", "#ebedfd"],
        "thunder": ["lightSeaGreen", "black", "#bef4f1"],
        "necrotic": ["#fde4be", "#402503", "#fdf5e5"],
        "acid": ["chartreuse", "black", "#e6ffcc"],
        "poison": ["yellowGreen", "black", "#ebf5d6"],
        "psychic": ["pink", "deepPink", "#fff4f6"],
        "force": ["#ff00dd", "#730064", "#ffccff"],
        "radiant": ["#76f9ff", "#112425", "#e6eeff"],
        "Bludgeoning": ["#bdd8ff", "#0055ff", ""],
        "Piercing": ["gray", "red", ""],
        "Slashing": ["gray", "blue", ""],
        "Healing": ["white", "#cd282d", "#cd282d"],
    };

    $$("svg.ddbc-damage-type-icon__img").forEach(e=>{
        const button = e.closest("button");
        const type = e.parentElement.getAttribute("data-original-title") ||
              e.parentElement.parentElement.parentElement.getAttribute("data-original-title");
        if (type && typemap[type]) {
            const [fillcolor, strokecolor, bgcolor] = typemap[type];
            if (button) {
                button.style.backgroundColor = bgcolor;
                button.style.borderColor = strokecolor;
                button.style.borderWidth = "1px";
            }
            if (type && ["force", "necrotic"].includes(type)) {
                [...e.children].forEach(c=>{
                    c.setAttribute("fill", fillcolor);
                    c.setAttribute("stroke", strokecolor);
                });
            } else {
                e.firstChild.setAttribute("fill", fillcolor);
                e.firstChild.setAttribute("stroke", strokecolor);
            }
        }
    });

    $$("svg.ddbc-healing-icon__icon").forEach(e=>{
        const button = e.closest("button");
        const [fillcolor, strokecolor, bgcolor] = typemap["Healing"];
        e.firstChild.setAttribute("fill", fillcolor);
        e.firstChild.setAttribute("stroke", strokecolor);
        if (button) {
            button.style.color = "white";
            button.style.backgroundColor = bgcolor;
            button.style.borderColor = strokecolor;
        }
    });

};
