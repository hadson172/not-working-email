import type { LayoutServerLoad } from './$types';

export const load = (async ({platform}) => {
    console.log({email: platform?.env.SEND_EMAIL})
    return {};
}) satisfies LayoutServerLoad;