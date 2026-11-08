// autocmd DocStart calendar\.google\.com js -r auto/gcal.js

// ───────────────────────────────────────────────────────────────────────────────
// ╭─────────────────╮
// │ colored buttons │
// ╰─────────────────╯
const fade = ratio => component => 255-((255-component)/ratio);
const rgb = (r,g,b)=>`rgb(${r}, ${g}, ${b})`;
const buttonFader = fade(5);
const borderShader = fade(0.1);

document.querySelectorAll("div[role=main] div[role=button]").forEach(e => {
    if (!e.style.backgroundColor) {
        const rgbRE = /rgb\((\d+), *(\d+), *(\d+)\)/;
        const dotcolor = e.firstChild.firstChild.style.borderColor;
        const bgcolor_orig = e.style?.backgroundColor;
        if (dotcolor) {
            let match = dotcolor.match(rgbRE);
            let components = match.slice(1).map(buttonFader);
            let bgcolor = `rgb(${components})`;
            e.firstChild.style.color="${dotcolor} !important";
            e.style.backgroundColor=bgcolor;
            e.style.border=`1px solid ${dotcolor}`;
        } else if (bgcolor_orig) {
            let match = bgcolor_orig.match(rgbRE);
            let components = match.slice(1).map(borderShader);
            // let bordercolor = `rgb(${components})`;
            // let bordercolor = `rgb(0,0,255)`;
            // e.style.border=`1px solid ${bordercolor}`;
            e.style.border=`1px solid blue`;
        }
    }
});

// ───────────────────────────────────────────────────────────────────────────────
// ╭───────╮
// │ dates │
// ╰───────╯
// function datekeyToDate(key) {
//     /* # BITS: [year_rel(6)][month(4)][day(5)] */
//     const day = key & 0b11111;
//     const month = (key >> 5) & 0b1111;
//     const year_rel = key >> 9;
//     const year = 1970 + year_rel;
//     return new Date(year, month, day);
// }

function dateToDatekey(date) {
    const y = date.getFullYear() - 1970;
    const m = date.getMonth()+1;    /* getMonth() returns 0-based index */
    const d = date.getDate();
    return (y<<9) + (m<<5) + d;
}

const todayRGBArr = [255, 0, 0];
const todayFader = fade(15);
const datekey = dateToDatekey(new Date());
const todayHeading = document.querySelector(`div[role=main] div>h2[data-datekey="${datekey}"]`);
if (todayHeading) {
    todayHeading.style.backgroundColor = rgb(...todayRGBArr);
    todayHeading.parentElement.style.backgroundColor = rgb(...todayRGBArr.map(todayFader));
    todayHeading.parentElement.style.border = `2px solid ${rgb(...todayRGBArr)}`;
}
