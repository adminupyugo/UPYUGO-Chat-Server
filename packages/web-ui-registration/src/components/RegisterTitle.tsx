import { Box } from '@rocket.chat/fuselage';
import { useSetting } from '@rocket.chat/ui-contexts';

export const RegisterTitle = () => {
	const hideTitle = useSetting('Layout_Login_Hide_Title', false);

	if (hideTitle) {
		return null;
	}

	return (
		<Box id='welcomeTitle'>
			<Box is='span' className='upyugo-login-eyebrow'>
				ENTERPRISE COLLABORATION
			</Box>
			<Box is='span' className='upyugo-login-heading'>
				Welcome to UPYUGO Chat
			</Box>
			<Box is='span' className='upyugo-login-copy'>
				A secure, streamlined workspace for conversations that move business forward.
			</Box>
		</Box>
	);
};
