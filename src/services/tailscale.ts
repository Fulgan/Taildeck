import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

export class TailscaleError extends Error {
	constructor(message: string, cause?: unknown) {
		super(message, { cause });
		this.name = "TailscaleError";
	}
}

export type TailscaleStatus = {
	connected: boolean;
	backendState?: string;
};

export class TailscaleClient {
	readonly binary: string;

	constructor(binaryPath?: string) {
		this.binary = binaryPath ?? resolveTailscaleBinary();
	}

	async up(): Promise<void> {
		await this.run(["up"]);
	}

	async down(): Promise<void> {
		await this.run(["down"]);
	}

	async status(): Promise<TailscaleStatus> {
		const { stdout } = await this.run(["status", "--json"]);
		let parsed: { BackendState?: string };
		try {
			parsed = JSON.parse(stdout);
		} catch (e) {
			throw new TailscaleError("failed to parse `tailscale status --json` output", e);
		}
		return {
			connected: parsed.BackendState === "Running",
			backendState: parsed.BackendState,
		};
	}

	private async run(args: readonly string[]): Promise<{ stdout: string; stderr: string }> {
		try {
			return await execFileAsync(this.binary, args, { windowsHide: true });
		} catch (e) {
			const err = e as NodeJS.ErrnoException & { stderr?: string };
			if (err.code === "ENOENT") {
				throw new TailscaleError(
					`tailscale.exe not found (tried "${this.binary}"). Is Tailscale installed?`,
					e,
				);
			}
			const stderr = err.stderr?.trim();
			throw new TailscaleError(
				stderr
					? `tailscale ${args[0]} failed: ${stderr}`
					: `tailscale ${args[0]} failed`,
				e,
			);
		}
	}
}

function candidateBinaryPaths(): string[] {
	const env = process.env;
	const paths: string[] = [];

	if (env.TAILSCALE_EXE) {
		paths.push(env.TAILSCALE_EXE);
	}
	if (env.ProgramFiles) {
		paths.push(path.join(env.ProgramFiles, "Tailscale", "tailscale.exe"));
	}
	if (env["ProgramFiles(x86)"]) {
		paths.push(path.join(env["ProgramFiles(x86)"]!, "Tailscale", "tailscale.exe"));
	}
	if (env.LOCALAPPDATA) {
		paths.push(path.join(env.LOCALAPPDATA, "Tailscale", "tailscale.exe"));
		paths.push(path.join(env.LOCALAPPDATA, "Programs", "Tailscale", "tailscale.exe"));
	}
	if (env.USERPROFILE) {
		paths.push(
			path.join(
				env.USERPROFILE,
				"scoop",
				"apps",
				"tailscale",
				"current",
				"tailscale.exe",
			),
		);
	}
	if (env.ProgramData) {
		paths.push(path.join(env.ProgramData, "chocolatey", "bin", "tailscale.exe"));
	}

	return paths;
}

function resolveTailscaleBinary(): string {
	for (const candidate of candidateBinaryPaths()) {
		if (existsSync(candidate)) {
			return candidate;
		}
	}
	return "tailscale.exe";
}

export const tailscale = new TailscaleClient();
