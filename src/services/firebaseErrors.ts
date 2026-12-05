import { FirebaseError } from 'firebase/app';

export const firestoreErrorMessages: Record<string, string> = {
	unauthenticated: 'Your session has expired. Sign in again.',
	unavailable: 'No internet connection. Your changes will sync when you are back online.',
	'deadline-exceeded': 'The server took too long to respond. Try again.',
};

export const getFirebaseErrorMessage = (error: unknown, messages: Record<string, string>, fallback: string) => {
	const code = error instanceof FirebaseError ? error.code : undefined;

	return (code && messages[code]) || fallback;
};
