import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import type { ContactFormData } from "@/types";

interface ContactState {
  status: "idle" | "loading" | "success" | "error";
  errorMessage: string | null;
}

const initialState: ContactState = {
  status: "idle",
  errorMessage: null,
};

// Simulated async submit — replace with real API endpoint
export const submitContactForm = createAsyncThunk(
  "contact/submit",
  async (data: ContactFormData, { rejectWithValue }) => {
    try {
      // ── Use Formspree for robust email delivery ───────────────────────
      // NOTE: Replace 'mjvvrpqp' with your actual Formspree ID if you would like to use a specific form
      const response = await fetch("https://formspree.io/f/mjvvrpqp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to send message");
      }

      return data;
    } catch (err: unknown) {
      return rejectWithValue(err instanceof Error ? err.message : "Submission failed");
    }
  }
);

const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    resetContact(state) {
      state.status = "idle";
      state.errorMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitContactForm.pending, (state) => {
        state.status = "loading";
        state.errorMessage = null;
      })
      .addCase(submitContactForm.fulfilled, (state) => {
        state.status = "success";
      })
      .addCase(submitContactForm.rejected, (state, action) => {
        state.status = "error";
        state.errorMessage = action.payload as string;
      });
  },
});

export const { resetContact } = contactSlice.actions;
export default contactSlice.reducer;
