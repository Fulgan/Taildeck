import streamDeck from "@elgato/streamdeck";

import { StartAction } from "./actions/start";
import { StopAction } from "./actions/stop";
import { ToggleAction } from "./actions/toggle";

streamDeck.logger.setLevel("trace");

streamDeck.actions.registerAction(new StartAction());
streamDeck.actions.registerAction(new StopAction());
streamDeck.actions.registerAction(new ToggleAction());

streamDeck.connect();
