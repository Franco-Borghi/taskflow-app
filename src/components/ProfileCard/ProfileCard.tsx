import { Avatar } from '@components/Avatar';
import { Typography } from '@components/Typography';
import { View } from 'react-native';
import { styles } from './ProfileCard.styles';

const AVATAR_SIZE = 48;

type Props = {
	name: string;
	role: string;
	avatar?: string | null;
};

export const ProfileCard = ({ name, role, avatar }: Props) => {
	return (
		<View style={styles.container}>
			<Avatar uri={avatar} size={AVATAR_SIZE} />
			<View style={styles.info}>
				<Typography text={name} type="body" />
				<Typography text={role} type="caption" color="textSecondary" />
			</View>
		</View>
	);
};
