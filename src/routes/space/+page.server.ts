import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

// Desk coworking is no longer offered. Keep the old URL alive for inbound links.
export const load: PageServerLoad = () => {
	redirect(301, '/pricing');
};
