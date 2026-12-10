import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

// Desk, workspace, and event-hosting pricing pages are retired.
export const load: PageServerLoad = () => {
	redirect(301, '/');
};
