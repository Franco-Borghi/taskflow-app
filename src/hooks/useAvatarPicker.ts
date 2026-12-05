import { pickAvatarFromLibrary } from '@services/avatarPicker';
import { useAppDispatch } from '@store/hooks';
import { updateAvatar } from '@store/profileSlice';
import { useRef, useState } from 'react';
import { Alert, Linking } from 'react-native';

const UPDATE_FAILED_TITLE = 'Could not update your photo';

const showPermissionAlert = (canAskAgain: boolean) => {
	if (canAskAgain) {
		Alert.alert('Permission needed', 'Allow access to your photos to choose a profile picture.');
		return;
	}

	Alert.alert('Permission needed', 'Photo access is turned off. You can turn it on in Settings.', [
		{ text: 'Cancel', style: 'cancel' },
		{ text: 'Open Settings', onPress: () => Linking.openSettings() },
	]);
};

export const useAvatarPicker = () => {
	const dispatch = useAppDispatch();
	const [isPicking, setIsPicking] = useState(false);
	const isPickingRef = useRef(false);

	const pickAvatar = async () => {
		if (isPickingRef.current) {
			return;
		}

		isPickingRef.current = true;
		setIsPicking(true);

		try {
			const result = await pickAvatarFromLibrary();

			if (result.status === 'permission-denied') {
				showPermissionAlert(result.canAskAgain);
			} else if (result.status === 'picked') {
				dispatch(updateAvatar(result.avatar))
					.unwrap()
					.catch((message: string) => Alert.alert(UPDATE_FAILED_TITLE, message));
			}
		} catch {
			Alert.alert(UPDATE_FAILED_TITLE, 'The image could not be loaded. Please try another one.');
		} finally {
			isPickingRef.current = false;
			setIsPicking(false);
		}
	};

	return { pickAvatar, isPicking };
};
