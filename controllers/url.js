const shortid = require("shortid");
const URL = require("../models/url");

async function generateNewShortURL(req, res) {
  const { url } = req.body || {};

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  if (!/^https?:\/\/\S+$/i.test(url)) {
    return res.status(400).json({ error: "URL must start with http:// or https://" });
  }

  const shortID = shortid();

  await URL.create({
    shortId: shortID,
    redirectURL: url,
    visitHistory: [],
  });

  return res.json({ id: shortID });
}

async function handleGetAnalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortId });
    if (!result) {
      return res.status(404).json({ error: "Short URL not found" });
    }
    return res.json({totalClicks:result.visitHistory.length, analytics: result.visitHistory
    });
}

module.exports = { generateNewShortURL, handleGetAnalytics,};
