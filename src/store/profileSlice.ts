import { UserProfile } from '@entities/user';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import * as profileService from '@services/profileService';
import { authStateChanged, signOut } from './authSlice';
import { createAppAsyncThunk } from './createAppAsyncThunk';
import type { RootState } from './store';

type ProfileStatus = 'idle' | 'loading' | 'ready' | 'error';

type ProfileState = {
	avatar: string | null;
	status: ProfileStatus;
	error: string | null;
};

const initialState: ProfileState = {
	avatar: null,
	status: 'idle',
	error: null,
};

const NOT_SIGNED_IN_MESSAGE = 'You need to sign in to update your profile.';

export const updateAvatar = createAppAsyncThunk(
	'profile/updateAvatar',
	async (avatar: string, { getState, rejectWithValue }) => {
		const userId = getState().auth.user?.uid;

		if (!userId) {
			return rejectWithValue(NOT_SIGNED_IN_MESSAGE);
		}

		try {
			await profileService.saveAvatar(userId, avatar);
		} catch (error) {
			return rejectWithValue(profileService.getProfileErrorMessage(error));
		}
	},
);

const profileSlice = createSlice({
	name: 'profile',
	initialState,
	reducers: {
		profileLoading: (state) => {
			state.status = 'loading';
			state.error = null;
		},
		profileReceived: (state, action: PayloadAction<UserProfile>) => {
			state.avatar = action.payload.avatar;
			state.status = 'ready';
			state.error = null;
		},
		profileLoadFailed: (state, action: PayloadAction<string>) => {
			state.status = 'error';
			state.error = action.payload;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(authStateChanged, (state, action) => {
				if (!action.payload) {
					return initialState;
				}
			})
			.addCase(signOut.fulfilled, () => initialState);
	},
});

export const { profileLoading, profileReceived, profileLoadFailed } = profileSlice.actions;

export const profileReducer = profileSlice.reducer;

export const selectAvatar = (state: RootState) => state.profile.avatar;

export const selectProfileStatus = (state: RootState) => state.profile.status;

export const selectProfileError = (state: RootState) => state.profile.error;
