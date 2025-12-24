import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { isEntityLikedByUser } from '@/api/isEntityLikedByUser';
import { EntityType } from '@/types/entityType';

export interface LikeState {
  [postId: string]: {
    isLiked: boolean;
    likes: number;
  };
}

const initialState: LikeState = {};

export const fetchIsLiked = createAsyncThunk(
  'likes/fetchIsLiked',
  async ({
    entityType,
    entityId,
    initialLikes,
  }: {
    entityType: EntityType;
    entityId: string;
    initialLikes: number;
  }) => {
    const isLiked = await isEntityLikedByUser(entityType, entityId);
    return { entityId, isLiked, initialLikes };
  },
);

const likesSlice = createSlice({
  name: 'likes',
  initialState,
  reducers: {
    toggleLike: (
      state,
      action: PayloadAction<{ itemId: string; initialLikes: number }>,
    ) => {
      const { itemId, initialLikes } = action.payload;
      if (!state[itemId]) {
        state[itemId] = { isLiked: true, likes: initialLikes + 1 };
      } else {
        const current = state[itemId];
        if (current.isLiked) {
          current.likes -= 1;
        } else {
          current.likes += 1;
        }
        current.isLiked = !current.isLiked;
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchIsLiked.fulfilled, (state, action) => {
      const { entityId, isLiked, initialLikes } = action.payload;
      if (!state[entityId]) {
        state[entityId] = { isLiked, likes: initialLikes };
      } else {
        state[entityId].isLiked = isLiked;
      }
    });
  },
});

export const { toggleLike } = likesSlice.actions;

export default likesSlice.reducer;
