import { createMimeMessage } from 'mimetext/browser';
import type { LayoutServerLoad } from './$types';
import { EmailMessage } from 'cloudflare:email';

 function sendMessage(title: string, content: string) {
	const msg = createMimeMessage();
	msg.setSender({ name: 'feedback', addr: 'foobar2@foobar.com' });
	msg.setRecipient('foobar@foorbar.com');
	msg.setSubject(title);
	msg.addMessage({
		contentType: 'text/html',
		data: content
	});

	var message = new EmailMessage('foobar2@foobar.com', 'foobar@foorbar.com', msg.asRaw());

	return message;
}

export const load = (async ({platform}) => {
    console.log({email: platform?.env.SEND_EMAIL})
	const xd = sendMessage('title', 'content')
	console.log({xd})
    return {};
}) satisfies LayoutServerLoad;