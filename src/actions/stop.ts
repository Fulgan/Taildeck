import streamDeck, { action, KeyDownEvent, SingletonAction } from "@elgato/streamdeck";

import { tailscale } from "../services/tailscale";

@action({ UUID: "com.fulgan.taildeck.stop" })
export class StopAction extends SingletonAction {
	override async onKeyDown(ev: KeyDownEvent): Promise<void> {
		try {
			await tailscale.down();
		} catch (e) {
			streamDeck.logger.error("tailscale down failed", e);
			await ev.action.showAlert();
		}
	}
}
