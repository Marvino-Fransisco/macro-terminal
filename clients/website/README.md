# Macro Terminal website

Next.js with [bokman](../../../bokman) rules and the `bokman-ui` components.

| Command | Use |
| --- | --- |
| `npm run dev` | The site on <http://127.0.0.1:3001> |
| `npm run build` | Production build |
| `bokman check` | Rules, types and format |

Start the API first with `bun run local` in `servers/backend`; its README has the first-time steps. `API_URL` changes the API address, default `http://127.0.0.1:3000/api/v1`.

| Page | Shows |
| --- | --- |
| `/macro` | The 12 signals and where each indicator may go next |
| `/macro/<code>` | One indicator over time with its ranges |
| `/macro/scenarios` | Theses and antitheses per market |
