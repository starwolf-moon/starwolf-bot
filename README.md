# STARWOLF Discord Bot — v0.2

## Commands
Existing commands retained: `/chat`, `/help`, `/join`, `/leave`, `/status`.
New commands: `/profile`, `/relationship [character]`, `/remember content`, `/memory`, `/forget memory_id`, `/voice`, `/fun activity`, `/serverinfo`, `/userinfo [user]`.

## Requirements
- Node.js 22.12+
- Discord application/Bot with `bot` and `applications.commands` scopes
- OpenAI API key and API access
- PostgreSQL database

## Local setup
1. Copy `.env.example` to `.env`.
2. Set `DISCORD_TOKEN`, `DISCORD_CLIENT_ID`, `OPENAI_API_KEY`, and `DATABASE_URL`.
3. Run `npm install`.
4. Run `npm run register` once to publish slash commands (the entry file is at the project root).
5. Run `npm start`.

Never commit `.env` or share bot/API/database credentials.

## Render deployment
1. Create a Render PostgreSQL database.
2. Copy its **Internal Database URL** (preferred when worker and DB share a region).
3. Create a Render **Background Worker** connected to the GitHub repository.
4. Build command: `npm install`; Start command: `npm start`.
5. Add `DISCORD_TOKEN`, `DISCORD_CLIENT_ID`, `OPENAI_API_KEY`, `DATABASE_URL`, and optionally `OPENAI_MODEL` as environment variables.
6. Deploy the worker.
7. Run `npm run register` once from a local terminal with the same Discord credentials, or use a one-off job. Do not register commands on every worker restart.

## Database and privacy
- PostgreSQL table `user_memories` is created automatically on startup.
- Every memory is scoped by both `guild_id` and `user_id`.
- `/remember` is explicit opt-in. `/memory` and `/forget` can access only the invoking user's own records.
- Saved memories are included only in that same user's `/chat` requests.
- `/forget` deletes the selected row. Provider backups and retention policies are separate and may retain historical copies according to provider settings.
- Short-term chat history remains in process memory and is cleared when the worker restarts.
- Do not add shared channel-wide memory without explicit consent and clear retention controls.

## Voice status
`/join` and `/leave` only manage the voice connection. The bot joins deafened (`selfDeaf: true`) and does not capture, transcribe, or record member audio. `/voice` reports this limitation. Voice input/output is not implemented in v0.2.

## Notes
`DATABASE_URL` must be a PostgreSQL connection string. Hosted PostgreSQL SSL is enabled by default. For local PostgreSQL without SSL, set `DATABASE_SSL=disable`.
