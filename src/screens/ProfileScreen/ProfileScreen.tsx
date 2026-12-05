import Ionicons from '@expo/vector-icons/Ionicons';
import { Avatar } from '@components/Avatar';
import { Button } from '@components/Button';
import { ErrorMessage } from '@components/ErrorMessage';
import { TaskSummary } from '@components/TaskSummary';
import { Typography } from '@components/Typography';
import { colors } from '@constants/colors';
import { useAvatarPicker } from '@hooks/useAvatarPicker';
import { selectAuthUser, selectIsAuthSubmitting, signOut } from '@store/authSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { selectAvatar, selectProfileError } from '@store/profileSlice';
import { selectTaskStats } from '@store/taskSlice';
import { ActivityIndicator, Alert, ScrollView, TouchableOpacity, View } from 'react-native';
import { styles } from './ProfileScreen.styles';

const AVATAR_SIZE = 112;
const CAMERA_ICON_SIZE = 18;

export const ProfileScreen = () => {
	const dispatch = useAppDispatch();
	const user = useAppSelector(selectAuthUser);
	const isSubmitting = useAppSelector(selectIsAuthSubmitting);
	const avatar = useAppSelector(selectAvatar);
	const profileError = useAppSelector(selectProfileError);
	const taskStats = useAppSelector(selectTaskStats);
	const { pickAvatar, isPicking } = useAvatarPicker();

	const handleSignOut = () => {
		Alert.alert('Sign out', 'Do you want to sign out of TaskFlow?', [
			{ text: 'Cancel', style: 'cancel' },
			{
				text: 'Sign out',
				style: 'destructive',
				onPress: () => {
					dispatch(signOut())
						.unwrap()
						.catch(() => Alert.alert('Sign out failed', 'Something went wrong. Please try again.'));
				},
			},
		]);
	};

	const photoButtonTitle = avatar ? 'Change photo' : 'Choose photo';

	return (
		<ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
			<View style={[styles.card, styles.identity]}>
				<TouchableOpacity
					onPress={pickAvatar}
					disabled={isPicking}
					activeOpacity={0.7}
					accessibilityRole="button"
					accessibilityLabel={photoButtonTitle}
					accessibilityState={{ disabled: isPicking }}
				>
					<Avatar uri={avatar} size={AVATAR_SIZE} />
					<View style={styles.cameraBadge}>
						{isPicking ? (
							<ActivityIndicator size="small" color={colors.surface} />
						) : (
							<Ionicons name="camera" size={CAMERA_ICON_SIZE} color={colors.surface} />
						)}
					</View>
				</TouchableOpacity>

				<View style={styles.userInfo}>
					<Typography text={user?.displayName || user?.email || ''} type="h3" bold align="center" />
					<Typography text={user?.email ?? ''} type="caption" color="textSecondary" align="center" />
				</View>

				<Button
					title={isPicking ? 'Loading photo…' : photoButtonTitle}
					variant="secondary"
					size="small"
					onPress={pickAvatar}
					disabled={isPicking}
				/>
			</View>

			{profileError ? <ErrorMessage message={profileError} /> : null}

			<View style={styles.card}>
				<Typography text="My tasks" type="h3" bold />
				<TaskSummary {...taskStats} />
			</View>

			<Button title="Sign out" variant="secondary" onPress={handleSignOut} disabled={isSubmitting} />
		</ScrollView>
	);
};
