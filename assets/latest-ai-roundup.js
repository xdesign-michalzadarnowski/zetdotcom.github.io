const latestRoundupItem = document.getElementById("latest-ai-roundup");
const roundupIndexUrl = new URL("artefacts/", document.baseURI);

async function showLatestAiRoundup() {
    const response = await fetch(roundupIndexUrl, { cache: "no-cache" });
    if (!response.ok) {
        throw new Error("Article index returned HTTP " + response.status + ".");
    }

    const articleIndex = new DOMParser().parseFromString(await response.text(), "text/html");
    const edition = articleIndex.querySelector("#ai-roundup .formats a[href]");
    const date = edition?.querySelector("time[datetime]")?.dateTime;
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return;
    }

    const editionUrl = new URL(edition.getAttribute("href"), roundupIndexUrl);
    const expectedUrl = new URL("ai-roundup-" + date + ".html", roundupIndexUrl);
    if (editionUrl.href !== expectedUrl.href) {
        return;
    }

    const published = document.createElement("time");
    published.dateTime = date;
    published.textContent = new Intl.DateTimeFormat("en-GB", {
        dateStyle: "long",
        timeZone: "UTC",
    }).format(new Date(date));

    const link = document.createElement("a");
    link.href = editionUrl.href;
    link.append("Latest AI research roundup · ", published);
    latestRoundupItem.replaceChildren(link);
    latestRoundupItem.hidden = false;
}

showLatestAiRoundup().catch((error) => {
    console.warn("Could not load the latest AI research roundup.", error);
});
