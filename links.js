const links = {
    append: function() {
        return this.appendLines(
            document.links,
            {
                transform: l=>`<a href=${l.href}>${decodeURIComponent(l.href)}</a>`,
                filter: l=>l?.href!=="" && l?.textContent?.trim()!=="",
                heading: "LINKS",
            }
        );
    },

    appendAsMarkdown: function() {
        return this.appendLines(
            document.links,
            {
                transform: l=>`[${l.textContent}](${decodeURIComponent(l.href)})`,
                filter: l=>l?.href!=="" && l?.textContent?.trim()!=="",
                heading: "LINKS (markdown)",
            }
        );
    },

    appendLines: function(selector, opts={}) {
        opts = cutils.tri.parseOpts(
            opts,
            {
                defaults: { transform: "textContent", filter: e=>e, },
                nullishDefaults: { heading: "FOOTNOTES" },
            }
        );
        const transform = (typeof opts.transform == "string")
            ? (e=>e[opts.transform])
            : opts.transform;
        const elts = typeof selector == "string"
              ? $$(selector)
              : [...selector];
        const linkHtml = elts
              .map(transform)
              .filter(opts.filter)
              .join("<br>");
        return document.body.insertAdjacentHTML(
            "beforeend",
            this.mkAppendHtml(opts.heading, linkHtml)
        );
    },

    appendWithText: function() {
        return this.appendLines(
            document.links,
            {
                transform: l => `${l.textContent} --- <a href=${l.href}>${decodeURIComponent(l.href)}</a>`,
                filter: l=>l?.href!=="" && l?.textContent?.trim()!=="",
                heading: "LINKS",
            }
        );
    },

    dlChooseLinks: async function(links, opts={}) {
        opts = cutils.tri.parseOpts(
            opts, {
                defaults: { dir: "~/Downloads", max: 160, },
                nullishDefaults: { title: "ff_downloads", }
            }
        );
        const newdir = `${opts.dir}/${opts.title}`;
        await tri.native.run(`mkdir -p "${newdir}"`);
        const rofiRes = await cutils.select(
            links, {
                multi: true,
                format: "i",
                prompt: "Links to download",
            }
        );
        const chosen = rofiRes.map(i=>links[Number(i)]);
        const urls = chosen.map(l => l?.href || "").filter(e=>e);
        urls.forEach(async u => {
            await tri.controller.acceptExCmd(`js -r shell.js`);
            const uq = shell.singQEscape(u);
            tri.native.run(`wget -pP ${newdir} -e robots=off '${(uq)}'`);
        });
    },

    mkAppendHtml(title, htmlstr) {
        return `
          <br style=clear:both;>
          <div>
            <hr>
            <h2 style=text-align:center;>${title}</h2>
            <hr>
            ${htmlstr}
          </div>
          <hr>`;
    },

    selected: () => [...cutils.getSelectionDOM().links],

    show: function() {
        const title = `LINKS: ${window.location.href}`;
        var linkHTML = "";
        for (const link of document.links) {
            linkHTML += link.outerHTML + "<br>";
        }
        linkHTML = linkHTML.replace(/"/g, "\\\"");
        const newDoc = `<html><head><title>${title}</title></head><body>${linkHTML}</body></html>`;
        alert(newDoc);
        // return tri.excmds.jsb(`utils.tab.open('http://localhost')`);
        // return tri.excmds.jsb(`utils.tab.openAndRun('http://localhost', "document.write('${newDoc}')", "related")`);
        return tri.excmds.jsb(`utils.tab.openAndRun('http://localhost', ()=>document.write("${newDoc}"))`);
        // const w = window.open("", title);
        // w.document.write(newDoc);
    },

    s: function() {
        jsb(`openAndRun('about:blank', ()=>document.write(${html}))`);
        tri.excmds.open(`javascript:const title = 'LINKS: ${window.location.href}'; var linkHTML = ""; for (const link of document.links) {linkHTML += "<a href=${link.href}>${link.href}</a><br>";} const newDoc = '<html><head><title>${title}</title></head><body>${linkHTML}</body></html>'; const w = window.open("", title); w.document.write(newDoc)`);

    },

    yankAll: function() { return cutils.yank([...document.links].map(e=>e.href).join("\n")); },

    yankSelected: function() { return cutils.yank(this.selected().map(e=>e.href).join("\n")); },

};

window.links = links;
