// ───────────────────────────────────────────────────────────────────────────────
// ╭───────────────╮
// │ MODULE: video │
// ╰───────────────╯

var vid = {};

vid.disneyp = {
    go: function() {
        const url = document.location.href;
        if (url.match(/\/video\//))
            return cutils.click1('button[data-testid="up-next-play-button"]')
            || cutils.click1("button.play-pause-icon")
            || cutils.get1("button", /play next episode/i);
        else if (url.match(/\/series\//))
            return cutils.click1("button", /continue/i);
    },

    playpause: function() {
        const url = document.location.href;
        if (url.match(/\/video\//))
            cutils.click1("button.play-pause-icon") || cutils.get1("button", /play next episode/i);
        else if (url.match(/\/series\//))
            cutils.click1("button", /continue/i);
    },

};

vid.netflix = {
    go: function() {
        return cutils.click("button.watch-video--skip-content-button") || this.togglePlay();
    },

    pause: function() { $1("video").pause(); return false; },
    play: function() { $1("video").play(); return true; },

    togglePlay: function() {
        const video = $1("video");
        if (video.paused) return this.play();
        else return this.pause();
    },
    // netflixSearch: function() {
    //     var searchIcon = document.querySelector('.icon-search');
    //     searchIcon.click();
    // },

    // netflixToggleHeaderOverlap: function() {
    //     var bodyview = content.document.getElementsByClassName('body-view')[0];
    //     if (bodyview.style.marginTop == '70px')
    //         bodyview.style.marginTop = '0';
    //     else
    //         bodyview.style.marginTop = '70px';
    // },

    // netflixSearch: function() {
    //     var searchIcon = content.document.querySelector('.icon-search');
    //     searchIcon.click();
    // },

    // netflixToggleTextLinks: function() {
    //     var cards = Array.from(content.document.getElementsByClassName('title-card'));
    //     cards.forEach(card => {
    //         var link = card.firstChild.firstChild;
    //         var href = link.href;
    //         var title = link.getAttribute('aria-label');
    //         var textlink = content.document.createElement('a');
    //         textlink.href = href;
    //         textlink.textContent = title;
    //         textlink.classList.add('cvimrc-added');
    //         textlink.onmouseover = 'this.style.background=white; this.style.color="rgb(34,34,34)"';
    //         textlink.onmouseout = 'this.style.background="rgb(34,34,34)"; this.style.color=white;';
    //         var alreadyAdded = card.getElementsByClassName('cvimrc-added');
    //         if (alreadyAdded.length==0)
    //             card.appendChild(textlink);
    //         else
    //             card.removeChild(alreadyAdded[0]);
    //     });
    // },

    // netflixYankTitle: function() {
    //     var titlediv = content.document.querySelector('.player-status');
    //     var titlespans = Array.from(titlediv.getElementsByTagName('span'));
    //     var title = titlespans.map(e=>e.innerText).join(' - ');
    //     utils.cbWrite(title);
    // },

    // netflixGetRows: function() {
    //     var elts = Array.from(content.document.getElementsByClassName("lolomoRow")).filter(e=>e.hasAttribute("data-list-context"));
    //     return elts.map(e=>[e.getAttribute('data-list-context'), e]);
    // },

    // netflixGetHeadings: function() {
    //     return netflixGetRows().map(pair=>pair[0]);
    // },

    // /* TODO: replace description (second e) with list of elements in row */
    // netflixGetHeadingCompletions: function() {
    //     return netflixGetHeadings().map(e=>[e,e]);
    // },

    // netflixScrollToRow: function(heading) {
    //     var elt = netflixGetRows().find(e=>e[0]==heading)[1];
    //     elt.scrollIntoView();
    //     content.scrollByLines(-4);
    // },

    // listActiveGroupMappings: function() {
    //     var activegroups = contexts.activeGroups();
    //     var activemappings = activegroups.flatMap(
    //         g => Array.from(g.mappings.iterate([modes.NORMAL])).concat(
    //             Array.from(g.mappings.iterate([modes.INSERT])))
    //     );
    //     return activemappings.map(m=>[m.name, m.description+':  '+m.action]);
    // },

    // netflixGetCards: function() {
    //     return Array.from(content.document.querySelectorAll('.title-card'));
    // },

    // netflixGetCardLinks: function() {
    //     var cards = netflixGetCards();
    //     var maybelinks = cards.map(e=>e.querySelector('.ptrack-content a'));
    //     var seen = [];
    //     var result = [];
    //     maybelinks.forEach(l=>{
    //         var label = l && l.getAttribute('aria-label');
    //         if (l && !seen.includes(label)) {
    //             result.push(l);
    //             seen.push(label);
    //         }
    //     });
    //     return result;
    // },

    // netflixGetCardLinksCompletions: function() {
    //     return netflixGetCardLinks().map(l=>{
    //         var label = l && l.getAttribute("aria-label") || "";
    //         return [label.replace(/ /g, "_"), ""];
    //     });
    // },

    // netflixClickCardByTitle: function(title) {
    //     title = title.replace(/_/g, " ");
    //     var links = netflixGetCardLinks();
    //     var link = links.find(l=>l && l.getAttribute("aria-label") && l.getAttribute("aria-label") == title);
    //     link.click();
    // },

    // netflixMyProfile: function() {
    //     function scrollToSection() {
    //         var sectionHeadings = Array.from(content.document.getElementsByClassName('account-section-heading'));
    //         var myprofile = sectionHeadings.find(e=>e.innerText.match(/MY PROFILE/));
    //         myprofile.scrollIntoView();
    //     }

    //     url = "https://www.netflix.com/YourAccount";
    //     var alltabs = Array.from(tabs.allTabs);
    //     var existingTab = alltabs.find(t=>t.linkedBrowser.contentDocument.URL.indexOf(url)>=0);
    //     if (existingTab) {
    //         tabs.select(existingTab);
    //         scrollToSection();
    //     } else {
    //         dactyl.open(url, {where: "tab"});
    //         window.setTimeout(
    //             ()=>scrollToSection(),
    //             2000
    //         );
    //     }
    // },

    // netflixLoadGenres: function() {
    //     var netflixGenres = JSON.parse(io.system("cat ~/.pentadactyl/data/netflix-genres.json").output);
    //     window.netflixGenreList = Object.entries(netflixGenres);
    // },
};

window.vid = vid;
