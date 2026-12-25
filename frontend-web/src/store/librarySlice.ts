import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { mockMaterials } from '../mocks/materials.mock';
import type { Material, MaterialUsage } from '../mocks/materials.mock';

interface LibraryState {
  materials: Material[];
}

const initialState: LibraryState = {
  materials: mockMaterials,
};

const librarySlice = createSlice({
  name: 'library',
  initialState,
  reducers: {
    addMaterial: (state, action: PayloadAction<Material>) => {
      state.materials.unshift(action.payload);
    },
    deleteMaterial: (state, action: PayloadAction<string>) => {
      state.materials = state.materials.filter((m) => m.id !== action.payload);
    },
    recordUsage: (
      state,
      action: PayloadAction<{ materialId: string; usage: MaterialUsage }>
    ) => {
      const material = state.materials.find((m) => m.id === action.payload.materialId);
      if (material) material.usages.push(action.payload.usage);
    },
  },
});

export const { addMaterial, deleteMaterial, recordUsage } = librarySlice.actions;
export default librarySlice.reducer;