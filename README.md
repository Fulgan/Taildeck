# Taildeck

An Elgato Stream Deck plugin for controlling a [Tailscale](https://tailscale.com) mesh VPN connection on Windows.

## Actions

- **Start** — brings the connection up (`tailscale up`).
- **Stop** — brings it down (`tailscale down`).
- **Toggle** — connects or disconnects based on the current state; the key icon reflects the result after each press.

## Requirements

- Windows 10 or later
- [Tailscale for Windows](https://tailscale.com/download/windows) installed and logged in (run `tailscale up` interactively once to authenticate)
- Elgato Stream Deck software 7.1 or later

## Build from source

```bash
git clone https://github.com/Fulgan/Taildeck.git
cd Taildeck
npm install
npm run build
streamdeck link com.fulgan.taildeck.sdPlugin
```

## Finding `tailscale.exe`

The plugin searches a prioritized list of common install locations and falls back to `PATH`. If your install is elsewhere, set the `TAILSCALE_EXE` environment variable to the full path; that overrides everything else.

## Third-party assets

The icons bundled with this plugin — the plugin/category icons and the per-action key images — are **derived from Tailscale's Windows tray application** (`tailscale-ipn.exe`). All artwork is the property of Tailscale Inc. and is used here to indicate the plugin's integration with Tailscale.

> **Tailscale®** is a trademark of Tailscale Inc.
> This project is not affiliated with, sponsored by, or endorsed by Tailscale Inc. It is an independent integration that drives Tailscale's own CLI.

## License

Released under the [MIT License](LICENSE). The MIT license covers the plugin's own source code; it does **not** grant rights to Tailscale's trademarks or the derived icon assets described above.
