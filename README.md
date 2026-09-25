# URL Shortener

A lightweight web application for converting long URLs into shorter, shareable links.

## Overview

This project demonstrates the core engineering behind a URL-shortening service: accepting a long URL, generating a compact identifier, storing the mapping, and redirecting users to the original destination.

## Features

- Create short URLs from long URLs
- Redirect short links to their original destination
- Server-side URL handling
- Persistent URL mappings
- Simple API-driven architecture

## Tech Stack

- Node.js
- Express.js
- JavaScript
- Database-backed URL mapping

## How It Works

```
Long URL
   |
   v
POST /shorten
   |
   v
Generate Short Code
   |
   v
Store {code -> original URL}
   |
   v
Return Short URL
```

When a user opens the generated short link, the server looks up the stored code and redirects the request to the original URL.

## Getting Started

```bash
git clone https://github.com/sanjayt2706/Url-Shortner.git
cd Url-Shortner
npm install
npm start
```

Create the required environment variables for the database and application configuration before starting the server.

## API Design

A typical implementation exposes an endpoint for creating a short URL and a route for resolving a generated short code.

Example request:

```http
POST /shorten
Content-Type: application/json

{
  "url": "https://example.com/very/long/path"
}
```

Example response:

```json
{
  "shortUrl": "http://localhost:3000/abc123"
}
```

> Update the endpoint paths above if they differ from the current implementation.

## What I Practiced

- REST API design
- Request validation
- URL persistence
- Server-side routing and redirects
- Backend project structure
- Environment-based configuration

## Future Improvements

- Custom aliases
- Click analytics
- Expiration dates
- Rate limiting
- Authentication
- QR-code generation
- Redis caching for high-volume redirects

## Author

Sanjay T
