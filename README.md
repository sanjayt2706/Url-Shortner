# URL Shortener

A small REST API that turns long links into short IDs, redirects visitors, and logs a timestamp for every click so you can see how a link is doing.

Built with Node.js, Express and MongoDB (Mongoose).

## How it works

1. `POST /url` with a long URL. The server generates a short ID with `shortid` and stores it with an empty visit history.
2. Anyone who opens `/<shortId>` is redirected (HTTP 302) to the original URL. The same request pushes a `{ timestamp }` entry into `visitHistory` in one atomic `findOneAndUpdate`.
3. `GET /url/analytics/<shortId>` returns the total click count and the raw timestamps.

## API

| Method | Route | Body | Response |
|---|---|---|---|
| `POST` | `/url` | `{ "url": "https://example.com/very/long/path" }` | `{ "id": "aB3xK9q" }` |
| `GET` | `/:shortId` | – | 302 redirect, or `404` if the ID doesn't exist |
| `GET` | `/url/analytics/:shortId` | – | `{ "totalClicks": 3, "analytics": [{ "timestamp": 1727272727000 }, ...] }` |

The API returns `400` when the URL is missing or doesn't start with `http://` or `https://`.

### Try it

```bash
curl -X POST http://localhost:8001/url \
  -H "Content-Type: application/json" \
  -d '{"url":"https://github.com/sanjayt2706"}'
# {"id":"aB3xK9q"}

curl -i http://localhost:8001/aB3xK9q            # 302 -> github.com/sanjayt2706
curl http://localhost:8001/url/analytics/aB3xK9q
```

## Data model

```js
URL {
  shortId:      String   // unique
  redirectURL:  String
  visitHistory: [{ timestamp: Number }]
  createdAt, updatedAt
}
```

## Running locally

You need Node.js 18+ and a MongoDB instance (local or Atlas).

```bash
git clone https://github.com/sanjayt2706/Url-Shortner.git
cd Url-Shortner
npm install
cp .env.example .env      # then set MONGO_URL
npm start                 # nodemon, port 8001 by default
```

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `8001` | HTTP port |
| `MONGO_URL` | – | MongoDB connection string |

## Project layout

```
index.js            app setup + redirect route
connect.js          Mongo connection helper
routes/url.js       /url routes
controllers/url.js  create + analytics handlers
models/url.js       Mongoose schema
```

## What I'd add next

- Custom aliases (`/my-portfolio` instead of a random ID)
- Rate limiting on `POST /url`
- Store referrer and user-agent with each visit, not only the timestamp
- Expiry dates for links

---

Sanjay · [github.com/sanjayt2706](https://github.com/sanjayt2706)
