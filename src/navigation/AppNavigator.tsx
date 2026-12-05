import { FullScreenLoader } from '@components/FullScreenLoader';
import { colors } from '@constants/colors';
import { useAuthSubscription } from '@hooks/useAuthSubscription';
import { DefaultTheme, NavigationContainer, Theme } from '@react-navigation/native';
import { selectAuthStatus } from '@store/authSlice';
import { useAppSelector } from '@store/hooks';
import { AuthStackNavigator } from './AuthStackNavigator';
import { MainTabNavigator } from './MainTabNavigator';

const theme: Theme = {
	...DefaultTheme,
	colors: {
		...DefaultTheme.colors,
		primary: colors.primary,
		background: colors.background,
		card: colors.surface,
		text: colors.text,
		border: colors.border,
	},
};

export const AppNavigator = () => {
	const authStatus = useAppSelector(selectAuthStatus);

	useAuthSubscription();

	if (authStatus === 'checking') {
		return <FullScreenLoader />;
	}

	return (
		<NavigationContainer theme={theme}>
			{authStatus === 'authenticated' ? <MainTabNavigator /> : <AuthStackNavigator />}
		</NavigationContainer>
	);
};
