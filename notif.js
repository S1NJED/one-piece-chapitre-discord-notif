const cheerio = require("cheerio");

const DISCORD_WH_URL = ""; // <= copie ton webhook url discord ici
let latest_chapter = "";

async function sendWebhook(text)
{
	const res = await fetch(DISCORD_WH_URL, {
		method: "POST",
		headers: {
			"Content-Type": "application/json"
		},
		body: JSON.stringify({
			content: text
		})
	})
}

async function check()
{
	console.log(`[${new Date().getTime()}] checking`);
	const url = "https://www.scan-vf.net/one_piece";
	const res = await fetch(url);
	const $ = cheerio.load(await res.text());
	const latestChapterElem = $("ul.chapters > li:nth-of-type(1)");
	
	const href = latestChapterElem.find("a").attr("href");
	const text = await latestChapterElem.find("em").text();
	
	// check if its not VA or RAW
	if (text.toLowerCase().includes('raw') || text.toLowerCase().endsWith("va") || text.toLowerCase().includes("raws"))
		return;

	// init -- only once
	if (latest_chapter.length === 0)
		latest_chapter = href;

	// We send webhook
	if (href !== latest_chapter)
	{
		const title = await latestChapterElem.find("a").text();
		await sendWebhook(`Nouveau chapitre de ${title}: \`${text}\`\n\n${href}`);
		latest_chapter = href;
	}
}

const HOURS = 0.5;
check();
setInterval(() => {
	check();
}, HOURS * 3600 * 1000)

// 3 * 3600 * 1000 = 36 000 * 3 = 


