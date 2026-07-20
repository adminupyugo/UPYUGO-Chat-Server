import { Box } from '@rocket.chat/fuselage';
import {
	HorizontalWizardLayout,
	HorizontalWizardLayoutAside,
	HorizontalWizardLayoutContent,
	HorizontalWizardLayoutTitle,
	HorizontalWizardLayoutFooter,
} from '@rocket.chat/layout';
import { useSetting, useAssetWithDarkModePath } from '@rocket.chat/ui-contexts';
import type { ReactNode } from 'react';

import LoginPoweredBy from '../components/LoginPoweredBy';
import LoginSwitchLanguageFooter from '../components/LoginSwitchLanguageFooter';
import LoginTerms from '../components/LoginTerms';
import { RegisterTitle } from '../components/RegisterTitle';

export type HorizontalTemplateProps = { children: ReactNode };

const HorizontalTemplate = ({ children }: HorizontalTemplateProps) => {
	const hideLogo = useSetting('Layout_Login_Hide_Logo', false);
	const customLogo = useAssetWithDarkModePath('logo');
	const customBackground = useAssetWithDarkModePath('background');

	return (
		<Box className='upyugo-login-shell'>
			<HorizontalWizardLayout
				forceDarkMode
				background={customBackground}
				logo={
					!hideLogo && customLogo ? (
						<Box is='img' className='upyugo-login-logo' maxHeight='x40' marginInline='neg-x8' src={customLogo} alt='UPYUGO Chat' />
					) : (
						<></>
					)
				}
			>
				<HorizontalWizardLayoutAside>
					<HorizontalWizardLayoutTitle>
						<RegisterTitle />
					</HorizontalWizardLayoutTitle>
					<LoginPoweredBy />
				</HorizontalWizardLayoutAside>
				<HorizontalWizardLayoutContent>
					<Box className='upyugo-login-card'>{children}</Box>
					<HorizontalWizardLayoutFooter>
						<LoginTerms />
						<LoginSwitchLanguageFooter />
					</HorizontalWizardLayoutFooter>
				</HorizontalWizardLayoutContent>
			</HorizontalWizardLayout>
		</Box>
	);
};

export default HorizontalTemplate;
