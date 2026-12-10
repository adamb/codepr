import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

// Desk coworking and the /space page are no longer offered.
export const load: PageServerLoad = () => {
	redirect(301, '/');
};
