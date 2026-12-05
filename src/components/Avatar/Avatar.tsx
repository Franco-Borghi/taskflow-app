import Ionicons from '@expo/vector-icons/Ionicons';
import { colors } from '@constants/colors';
import { Image, View } from 'react-native';
import { styles } from './Avatar.styles';

type Props = {
	uri?: string | null;
	size: number;
};

export const Avatar = ({ uri, size }: Props) => {
	const dimensions = { width: size, height: size, borderRadius: size / 2 };

	if (uri) {
		return <Image source={{ uri }} style={[styles.container, dimensions]} accessibilityIgnoresInvertColors />;
	}

	return (
		<View style={[styles.container, dimensions]}>
			<Ionicons name="person" size={size / 2} color={colors.primary} />
		</View>
	);
};
