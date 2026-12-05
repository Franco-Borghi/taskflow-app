import { Typography } from '@components/Typography';
import { View } from 'react-native';
import { styles } from './TaskSummary.styles';

type Props = {
	total: number;
	pending: number;
	completed: number;
};

export const TaskSummary = ({ total, pending, completed }: Props) => {
	const items = [
		{ label: 'Total', value: total },
		{ label: 'Pending', value: pending },
		{ label: 'Completed', value: completed },
	];

	return (
		<View style={styles.container}>
			{items.map(({ label, value }) => (
				<View key={label} style={styles.item} accessible accessibilityLabel={`${label}: ${value}`}>
					<Typography text={String(value)} type="h2" bold color="primary" align="center" />
					<Typography text={label} type="caption" color="textSecondary" align="center" />
				</View>
			))}
		</View>
	);
};
