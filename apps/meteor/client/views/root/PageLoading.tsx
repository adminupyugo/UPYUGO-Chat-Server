import LoadingIndicator from '../../components/LoadingIndicator';

const PageLoading = () => (
	<div className='page-loading' role='alert' aria-busy='true' aria-live='polite' aria-label='loading'>
		<img className='page-loading__logo' src='images/upyugo/logo-dark.svg' alt='UPYUGO Chat' />
		<LoadingIndicator />
		<div className='page-loading__label'>Preparing your secure workspace</div>
	</div>
);

export default PageLoading;
