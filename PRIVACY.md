# Privacy Policy — Taildeck

_Last updated: 2026-04-23_

Taildeck is a local-only Elgato Stream Deck plugin. It is developed as an open-source project and **does not collect, transmit, store, sell, or share any personal data**.

## What the plugin does

When you press a key configured with a Taildeck action, the plugin invokes the local `tailscale.exe` CLI installed on your machine with one of the following commands:

- `tailscale up`
- `tailscale down`
- `tailscale status --json` (used by the Toggle action to read connection state)

The plugin reads the CLI's output (exit code, stdout, stderr), acts on it, and updates the Stream Deck key icon accordingly. All of this happens locally on your computer.

## What the plugin does **not** do

- It does **not** open network connections to any server, analytics service, or third party.
- It does **not** collect telemetry, usage metrics, crash reports, or diagnostic data.
- It does **not** read or share your Tailscale account information, devices, ACLs, or keys.
- It does **not** persist any data beyond Stream Deck's own per-key settings (which stay on your device).

## Data handled by other software

Tailscale itself is a separate product developed by Tailscale Inc. When you use Tailscale (with or without this plugin), Tailscale's own data practices apply. See Tailscale's privacy policy at <https://tailscale.com/privacy-policy>.

Elgato Stream Deck is a separate product developed by Elgato. Its own data practices apply when you use it. See Elgato's privacy policy at <https://www.elgato.com/privacy-policy>.

## Logs

Stream Deck writes plugin logs to `%APPDATA%\Elgato\StreamDeck\logs\com.fulgan.taildeck.*.log` on your computer. These logs never leave your machine. You can delete them at any time.

## Contact

For questions about this policy, open an issue on the project's GitHub repository: <https://github.com/Fulgan/Taildeck>.
