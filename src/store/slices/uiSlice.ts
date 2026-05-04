import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UIState {
  isLoading: boolean;
  activeSection: string;
  menuOpen: boolean;
  hovering: boolean;
  contactFormSubmitted: boolean;
  droneQuestion: string;
}

const initialState: UIState = {
  isLoading: true,
  activeSection: "hero",
  menuOpen: false,
  hovering: false,
  contactFormSubmitted: false,
  droneQuestion: "",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setActiveSection(state, action: PayloadAction<string>) {
      state.activeSection = action.payload;
    },
    setMenuOpen(state, action: PayloadAction<boolean>) {
      state.menuOpen = action.payload;
    },
    toggleMenu(state) {
      state.menuOpen = !state.menuOpen;
    },
    setHovering(state, action: PayloadAction<boolean>) {
      state.hovering = action.payload;
    },
    setContactFormSubmitted(state, action: PayloadAction<boolean>) {
      state.contactFormSubmitted = action.payload;
    },
    setDroneQuestion(state, action: PayloadAction<string>) {
      state.droneQuestion = action.payload;
    },
  },
});

export const {
  setLoading,
  setActiveSection,
  setMenuOpen,
  toggleMenu,
  setHovering,
  setContactFormSubmitted,
  setDroneQuestion,
} = uiSlice.actions;

export default uiSlice.reducer;
