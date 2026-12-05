import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import * as ImagePicker from 'expo-image-picker';

const AVATAR_SIZE = 320;

const AVATAR_COMPRESSION = 0.7;

export type AvatarPickResult =
	{ status: 'picked'; avatar: string } | { status: 'canceled' } | { status: 'permission-denied'; canAskAgain: boolean };

const toAvatarDataUri = async (uri: string) => {
	const context = ImageManipulator.manipulate(uri);
	context.resize({ width: AVATAR_SIZE, height: null });

	const image = await context.renderAsync();
	const { base64 } = await image.saveAsync({ format: SaveFormat.JPEG, compress: AVATAR_COMPRESSION, base64: true });

	if (!base64) {
		throw new Error('The image could not be processed.');
	}

	return `data:image/jpeg;base64,${base64}`;
};

export const pickAvatarFromLibrary = async (): Promise<AvatarPickResult> => {
	const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

	if (!permission.granted) {
		return { status: 'permission-denied', canAskAgain: permission.canAskAgain };
	}

	const result = await ImagePicker.launchImageLibraryAsync({
		mediaTypes: ['images'],
		allowsEditing: true,
		aspect: [1, 1],
		quality: 1,
	});

	if (result.canceled || result.assets.length === 0) {
		return { status: 'canceled' };
	}

	return { status: 'picked', avatar: await toAvatarDataUri(result.assets[0].uri) };
};
