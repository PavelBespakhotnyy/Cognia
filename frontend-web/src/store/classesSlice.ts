import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { mockLessons } from '../mocks/lessons.mock';
import type { Lesson, LessonStatus } from '../mocks/lessons.mock';

interface ClassesState {
  lessons: Lesson[];
}

const initialState: ClassesState = {
  lessons: mockLessons,
};

const classesSlice = createSlice({
  name: 'classes',
  initialState,
  reducers: {
    addLesson: (state, action: PayloadAction<Lesson>) => {
      state.lessons.unshift(action.payload);
    },
    updateLessonStatus: (
      state,
      action: PayloadAction<{ id: string; status: LessonStatus }>
    ) => {
      const lesson = state.lessons.find((l) => l.id === action.payload.id);
      if (lesson) lesson.status = action.payload.status;
    },
    deleteLesson: (state, action: PayloadAction<string>) => {
      state.lessons = state.lessons.filter((l) => l.id !== action.payload);
    },
  },
});

export const { addLesson, updateLessonStatus, deleteLesson } = classesSlice.actions;
export default classesSlice.reducer;