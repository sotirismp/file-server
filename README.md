# File Server (Bun + Express)

A simple read-only file server built with Bun and Express.
It allows browsing folders and downloading files via a web interface,
protected with HTTP Basic Authentication.

## Requirements

- Bun v1.1 or newer
- Windows, macOS, or Linux
- An absolute path to a local folder

## Basic Usage

1. Install dependencies

```
bun install
```

2. Create environment file

Copy .env.example to .env and fill in the values.

3. Run the server

```
bun start
```

4. Open in browser

http://127.0.0.1:3000

You will be prompted for a username and password.

## Environment Variables

ROOT_DIR
Absolute path to the folder you want to share

PORT
Port the server will listen on

AUTH_USER
Username for HTTP Basic Authentication

AUTH_PASS
Password for HTTP Basic Authentication

Notes:

- ROOT_DIR must be an absolute path
- Do not commit .env to version control
- Server binds to 127.0.0.1 by default (localhost only)

## Behavior

- Directories are browsable
- Files download instantly when clicked
- Server is read-only
- Images are downloaded, not previewed

## License

MIT
