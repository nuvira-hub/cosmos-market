# NuviraHub market for Cosmos

This [Cosmos](https://cosmos-cloud.io) market has one app: the server of [NuviraHub](https://nuvirahub.dev), an open-source remote desktop app for Windows, macOS and Linux. The apps on your computers sign in to the server to find each other, connect directly when they can, and relay the session through it when they cannot. No account is needed.

## Add the market

In Cosmos, open the **Market**, click **Sources**, then **Add Source**, and enter:

- Name: `NuviraHub`
- URL: `https://nuvira-hub.github.io/cosmos-market/index.json`

Saving the sources needs the admin password (sudo mode). NuviraHub then appears in the market.

## After installing

Open `http://<this server's address>:21116`. The page shows the address to enter in the NuviraHub apps (Settings, Server), the port to forward on your router to reach your computers from outside your home network, and what to back up.

The server uses port 21116, UDP and TCP. Back up the `NuviraHub-data` volume (named after the service). It holds the server's identity, which the apps pin, along with the devices and the settings.

The apps for your computers are at <https://nuvirahub.dev/en/download/>.

## Updates

Each NuviraHub release updates the app here.

## How this repository works

Each app is a folder in `servapps/` with `description.json`, `cosmos-compose.json`, `icon.png` and `screenshots/`. On every push to `main`, `index.js` builds `index.json` and `servapps.json`, and GitHub Pages publishes them with the app files. The `Validate` workflow checks the apps with the validator of the [official Cosmos market](https://github.com/azukaar/cosmos-servapps-official).

## Problems

Open an issue in [nuvira-hub/nuvira](https://github.com/nuvira-hub/nuvira/issues).

## License

The files of this market are under the MIT license. NuviraHub itself is under the AGPL-3.0.
