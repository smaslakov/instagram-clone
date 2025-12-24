import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CommentsState {
  [postId: string]: number;
}

const initialState: CommentsState = {};

export const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    setCommentsCount: (
      state,
      action: PayloadAction<{ postId: string; count: number }>,
    ) => {
      state[action.payload.postId] = action.payload.count;
    },
    incrementCommentsCount: (
      state,
      action: PayloadAction<{ postId: string; initialCount?: number }>,
    ) => {
      const { postId, initialCount } = action.payload;
      const currentCount = state[postId] ?? initialCount ?? 0;
      state[postId] = currentCount + 1;
    },
  },
});

export const { setCommentsCount, incrementCommentsCount } =
commentsSlice.actions;
export default commentsSlice.reducer;
