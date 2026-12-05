import { UserProfile } from '@entities/user';
import { doc, DocumentData, DocumentSnapshot, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from './firebaseConfig';
import { firestoreErrorMessages, getFirebaseErrorMessage } from './firebaseErrors';

const USERS_COLLECTION = 'users';

const AVATAR_PREFIX = 'data:image/';

const profileErrorMessages: Record<string, string> = {
	...firestoreErrorMessages,
	'permission-denied': "You don't have permission to access this profile.",
};

export const getProfileErrorMessage = (error: unknown) =>
	getFirebaseErrorMessage(error, profileErrorMessages, 'Something went wrong with your profile. Please try again.');

const toUserProfile = (snapshot: DocumentSnapshot<DocumentData>): UserProfile => {
	const avatar: unknown = snapshot.get('avatar');

	return {
		avatar: typeof avatar === 'string' && avatar.startsWith(AVATAR_PREFIX) ? avatar : null,
	};
};

export const subscribeToProfile = (
	userId: string,
	onChange: (profile: UserProfile) => void,
	onError: (message: string) => void,
) =>
	onSnapshot(
		doc(db, USERS_COLLECTION, userId),
		(snapshot) => onChange(toUserProfile(snapshot)),
		(error) => onError(getProfileErrorMessage(error)),
	);

export const saveAvatar = async (userId: string, avatar: string) => {
	await setDoc(doc(db, USERS_COLLECTION, userId), { avatar, updatedAt: new Date().toISOString() });
};
