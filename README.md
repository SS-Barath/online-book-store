# online-book-store

## Deploy on Render

This repository includes a Render Blueprint at `render.yaml` for the Vite static site and Express API. Before using it, push the branch containing the Blueprint to the Git provider connected to Render, then create a Blueprint from that repository in the Render Dashboard.

The API uses MySQL. Render's managed relational database is PostgreSQL, so create a MySQL database with an external provider that permits connections from Render. Set the API service's `DB_HOST`, `DB_PORT`, `DB_USER`, and `DB_PASSWORD` from that provider. `DB_NAME` defaults to `book-store`. The API runs Sequelize migrations at startup.

During Blueprint setup, provide these values when prompted:

- `EMAIL_USER` and `EMAIL_PASS`: SMTP account credentials used for order and password emails.

The Blueprint connects `CLIENT_URL` and `VITE_API_URL` to Render's generated service URLs. The client appends `/api` to the configured API origin. Render generates `JWT_SECRET`. Keep database and email credentials in Render environment variables; never commit them to this repository.

The first API start applies migrations. To load the sample categories, books, and users, run `yarn sequelize-cli db:seed:all` once from the API service's Shell after deployment. Do not run seeders on every start because they are not configured to be idempotent.

Book image uploads are written to `server/uploads`. Render's default filesystem is ephemeral, so uploads can disappear after a restart or deploy. For persistent local uploads, attach a paid Render disk mounted at `/opt/render/project/src/server/uploads`; a managed object-storage service is preferable if the API will scale to multiple instances.

The Blueprint uses Render's free web-service plan for the API, which can sleep when idle. Static assets remain served by Render's static-site CDN.