// features/i18n/i18nSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import en from '../../assets/locales/en.json'
import ur from '../../assets/locales/ur.json'

// -------- NEW THUNK: Fetch languages list (dummy for now) --------
export const fetchLanguages = createAsyncThunk<
  { code: string; name: string; direction: 'ltr' | 'rtl' }[]
>(
  'i18n/fetchLanguages',
  async () => {
    return [
      { code: 'en', name: 'English', direction: 'ltr' as any },
      { code: 'ur', name: 'اُردو', direction: 'rtl' as any },
    ];
  }
);

// -------- EXISTING THUNK: Fetch translations --------
export const fetchTranslations = createAsyncThunk(
  'i18n/fetchTranslations',
  async (lang: string) => {
    const translations = lang === 'en' ? en : ur;
    return { lang, translations };
  }
);

interface I18nState {
  languages: Array<{ code: string; name: string; direction: 'ltr' | 'rtl' }>;
  language: string;
  direction: 'ltr' | 'rtl';
  translations: Record<string, string>;
  loading: boolean;
  error: string | null;
}

const initialState: I18nState = {
  languages: [],
  language: 'en',
  direction: 'ltr',
  translations: {},
  loading: false,
  error: null
};

const i18nSlice = createSlice({
  name: 'i18n',
  initialState,
  reducers: {
    // ✅ UPDATED: set direction together with language
    setLanguage(state, action) {
      console.log(action.payload.language)
      state.language = action.payload.language;
      state.direction = action.payload.direction;
    },
    setTranslations(state, action) {
      state.translations = action.payload;
    },
    clearTranslations(state) {
      state.translations = {};
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchLanguages.fulfilled, (state, action) => {
        state.languages = action.payload;
      })
      .addCase(fetchTranslations.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTranslations.fulfilled, (state, action) => {
        state.loading = false;
        state.language = action.payload.lang;
        state.translations = action.payload.translations;
      })
      .addCase(fetchTranslations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load translations';
      });
  }
});

export const { setLanguage, setTranslations, clearTranslations } = i18nSlice.actions;
export default i18nSlice.reducer;
