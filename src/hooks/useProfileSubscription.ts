import { subscribeToProfile } from '@services/profileService';
import { selectAuthUser } from '@store/authSlice';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { profileLoadFailed, profileLoading, profileReceived } from '@store/profileSlice';
import { useEffect } from 'react';

export const useProfileSubscription = () => {
	const dispatch = useAppDispatch();
	const userId = useAppSelector(selectAuthUser)?.uid;

	useEffect(() => {
		if (!userId) {
			return;
		}

		dispatch(profileLoading());

		return subscribeToProfile(
			userId,
			(profile) => dispatch(profileReceived(profile)),
			(message) => dispatch(profileLoadFailed(message)),
		);
	}, [dispatch, userId]);
};
