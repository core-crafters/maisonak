# maisonak

Monorepo for the Veiligr platform. Each app is built and run on its own (no Docker).

| Folder | App | Stack |
| --- | --- | --- |
| `backend/` | REST API + Socket.IO server | Express, TypeScript, MongoDB |
| `admin-dashboard/` | Admin dashboard | Next.js |

Each folder has its own `package.json` and `.env.example`; copy that to `.env` and fill in the values.
