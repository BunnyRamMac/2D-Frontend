
// this file is generated — do not edit it


declare module "svelte/elements" {
	export interface HTMLAttributes<T> {
		'data-sveltekit-keepfocus'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-noscroll'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-preload-code'?:
			| true
			| ''
			| 'eager'
			| 'viewport'
			| 'hover'
			| 'tap'
			| 'off'
			| undefined
			| null;
		'data-sveltekit-preload-data'?: true | '' | 'hover' | 'tap' | 'off' | undefined | null;
		'data-sveltekit-reload'?: true | '' | 'off' | undefined | null;
		'data-sveltekit-replacestate'?: true | '' | 'off' | undefined | null;
	}
}

export {};


declare module "$app/types" {
	export interface AppTypes {
		RouteId(): "/" | "/app" | "/app/analytics" | "/app/calendar" | "/app/dashboard" | "/app/settings" | "/app/tasks" | "/auth" | "/auth/login" | "/auth/signup" | "/auth/verify-otp" | "/features" | "/features/[slug]" | "/onboarding" | "/onboarding/language" | "/onboarding/role";
		RouteParams(): {
			"/features/[slug]": { slug: string }
		};
		LayoutParams(): {
			"/": { slug?: string };
			"/app": Record<string, never>;
			"/app/analytics": Record<string, never>;
			"/app/calendar": Record<string, never>;
			"/app/dashboard": Record<string, never>;
			"/app/settings": Record<string, never>;
			"/app/tasks": Record<string, never>;
			"/auth": Record<string, never>;
			"/auth/login": Record<string, never>;
			"/auth/signup": Record<string, never>;
			"/auth/verify-otp": Record<string, never>;
			"/features": { slug?: string };
			"/features/[slug]": { slug: string };
			"/onboarding": Record<string, never>;
			"/onboarding/language": Record<string, never>;
			"/onboarding/role": Record<string, never>
		};
		Pathname(): "/" | "/app/analytics" | "/app/calendar" | "/app/dashboard" | "/app/settings" | "/app/tasks" | "/auth/login" | "/auth/signup" | "/auth/verify-otp" | "/features" | `/features/${string}` & {} | "/onboarding/language" | "/onboarding/role";
		ResolvedPathname(): `${"" | `/${string}`}${ReturnType<AppTypes['Pathname']>}`;
		Asset(): "/favicon.png" | "/logo.svg" | "/manifest.json" | string & {};
	}
}