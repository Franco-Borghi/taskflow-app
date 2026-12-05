import { subscribeToAuthChanges } from '@services/authService';
import { authStateChanged } from '@store/authSlice';
import { useAppDispatch } from '@store/hooks';
import { useEffect } from 'react';

export const useAuthSubscription = () => {
	const dispatch = useAppDispatch();

	useEffect(() => subscribeToAuthChanges((user) => dispatch(authStateChanged(user))), [dispatch]);
};
