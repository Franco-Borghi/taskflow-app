import { borderRadius } from '@constants/borderRadius';
import { boxShadows } from '@constants/boxShadows';
import { colors } from '@constants/colors';
import { paddings } from '@constants/paddings';
import { StyleSheet } from 'react-native';

const CAMERA_BADGE_SIZE = 36;

export const styles = StyleSheet.create({
	scroll: {
		flex: 1,
	},
	scrollContent: {
		padding: paddings.medium,
		gap: paddings.medium,
	},
	card: {
		padding: paddings.large,
		gap: paddings.large,
		backgroundColor: colors.surface,
		borderRadius: borderRadius.small,
		borderWidth: 1,
		borderColor: colors.primaryMuted,
		boxShadow: boxShadows.primary,
	},
	identity: {
		alignItems: 'center',
		gap: paddings.medium,
	},
	cameraBadge: {
		position: 'absolute',
		right: 0,
		bottom: 0,
		width: CAMERA_BADGE_SIZE,
		height: CAMERA_BADGE_SIZE,
		alignItems: 'center',
		justifyContent: 'center',
		borderRadius: borderRadius.rounded,
		borderWidth: 2,
		borderColor: colors.surface,
		backgroundColor: colors.primary,
	},
	userInfo: {
		alignItems: 'center',
	},
});
