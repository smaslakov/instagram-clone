import { configureStore } from '@reduxjs/toolkit';
import likesReducer, { LikeState } from './slices/likesSlice';
import userReducer, { UserState } from './slices/userSlice';
import commentsReducer, { CommentsState } from './slices/commentsSlice';

export interface RootState {
  likes: LikeState;
  user: UserState;
  comments: CommentsState;
}
export const store = configureStore({
  reducer: {
    likes: likesReducer,
    user: userReducer,
    comments: commentsReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
