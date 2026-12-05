import { borderRadius } from '@constants/borderRadius';
import { colors } from '@constants/colors';
import { paddings } from '@constants/paddings';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		gap: paddings.small,
	},
	item: {
		flex: 1,
		paddingVertical: paddings.medium,
		borderRadius: borderRadius.small,
		backgroundColor: colors.background,
	},
});
