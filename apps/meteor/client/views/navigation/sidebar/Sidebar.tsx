import { SidebarV2 } from '@rocket.chat/fuselage';
import { memo } from 'react';
import { useTranslation } from 'react-i18next';

import SidebarRoomList from './RoomList';
import SidebarFooter from '../../../sidebar/footer';
import SidebarBrand from '../../../sidebar/SidebarBrand';
import BannerSection from '../../../sidebar/sections/BannerSection';
import NowPlayingSection from '../../../sidebar/sections/NowPlayingSection';

const Sidebar = () => {
	const { t } = useTranslation();

	return (
		<SidebarV2 aria-label={t('Sidebar')} className='rcx-sidebar--main rcx-sidebar'>
			<SidebarBrand />
			<BannerSection />
			<SidebarRoomList />
			<NowPlayingSection />
			<SidebarFooter />
		</SidebarV2>
	);
};

export default memo(Sidebar);
