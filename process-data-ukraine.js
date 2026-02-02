/**
 * CLIENT REQUEST
 *
 * We ran a vote; the data is in data.json. You need to:
 *
 * 1) Take a slice of data for days 24 to 27 (in the month).
 * 2) From that slice, return the top 50 by upvotes.
 * 3) From that same slice, return the top 10 for country Ukraine (by upvotes).
 *
 * Optional: change image paths from relative to absolute
 * (so the image can be opened from a link).
 *
 * Output: { top50: [...], top10Ukraine: [...] }
 */

const fs = require("fs");
const path = require("path");

const IMAGE_BASE_URL =
  "https://firebasestorage.googleapis.com/v0/b/interview-project-us-central1-inteview-bucket";
const DATA_PATH = path.join(__dirname, "data.json");

function getDayFromCreatedAt(createdAt) {
  if (!createdAt) return null;
  const date = new Date(createdAt);
  return date.getUTCDate();
}

// TODO: needs refinement
function filterByDaysStartAndEnd(items, startDay, endDay) {
  return items.filter(() => true);
}

// TODO: needs refinement
function topByUpvotes(items, topCount) {
  return items;
}

// TODO: needs refinement
function top10ByCountry(items, country) {
  return [];
}

// TODO: needs refinement
function applyImageUrl(item) {
  return item;
}

// TODO: needs refinement
function processData(data) {
  const startDay = 24;
  const endDay = 27;
  const byDate = filterByDaysStartAndEnd(data, startDay, endDay);
  const top50 = topByUpvotes(byDate, 50).map(applyImageUrl);
  const top10Ukraine = top10ByCountry(byDate, "Ukraine").map(applyImageUrl);
  return { top50, top10Ukraine };
}

function main() {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  const data = JSON.parse(raw);
  const result = processData(data);
  console.log(JSON.stringify(result, null, 2));
}

main();
