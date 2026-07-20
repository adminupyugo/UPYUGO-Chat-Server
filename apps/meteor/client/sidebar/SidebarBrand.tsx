import { Box } from '@rocket.chat/fuselage';
import { useAssetWithDarkModePath } from '@rocket.chat/ui-contexts';

const SidebarBrand = () => {
	const logo = useAssetWithDarkModePath('logo');

	return (
		<Box className='upyugo-sidebar-brand' paddingBlock={16} paddingInline={16}>
			{logo && <Box is='img' className='upyugo-sidebar-brand__logo' src={logo} alt='UPYUGO Chat' />}
			<Box className='upyugo-sidebar-brand__caption' fontScale='micro'>
				Secure workspace
			</Box>
		</Box>
	);
};

export default SidebarBrand;
