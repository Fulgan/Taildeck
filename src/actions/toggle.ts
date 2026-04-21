import streamDeck, { action, KeyDownEvent, SingletonAction } from "@elgato/streamdeck";

import { tailscale } from "../services/tailscale";

@action({ UUID: "com.fulgan.taildeck.toggle" })
export class ToggleAction extends SingletonAction {
	override async onKeyDown(ev: KeyDownEvent): Promise<void> {
		try {
			const status = await tailscale.status();
			if (status.connected) {
				await tailscale.down();
				await ev.action.setState(0);
			} else {
				await tailscale.up();
				await ev.action.setState(1);
			}
		} catch (e) {
			streamDeck.logger.error("tailscale toggle failed", e);
			await ev.action.showAlert();
		}
	}
}
