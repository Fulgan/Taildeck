import streamDeck, { action, KeyDownEvent, SingletonAction } from "@elgato/streamdeck";

import { tailscale } from "../services/tailscale";

@action({ UUID: "com.fulgan.taildeck.start" })
export class StartAction extends SingletonAction {
	override async onKeyDown(ev: KeyDownEvent): Promise<void> {
		try {
			await tailscale.up();
		} catch (e) {
			streamDeck.logger.error("tailscale up failed", e);
			await ev.action.showAlert();
		}
	}
}
