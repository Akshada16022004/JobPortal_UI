import { createSlice } from "@reduxjs/toolkit";
import jobsData from "../data/Jobs";

const initialState = {
  jobs: jobsData,
  search: "",
  filterCompany: "All",
  filterLocation: "All",
  sortBy: "",
  bookmarks: [],
  currentPage: 1,
  itemsPerPage: 6,
};

const jobSlice = createSlice({
  name: "jobs",
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
      state.currentPage = 1;
    },
    setFilterCompany(state, action) {
      state.filterCompany = action.payload;
      state.currentPage = 1;
    },
    setFilterLocation(state, action) {
      state.filterLocation = action.payload;
      state.currentPage = 1;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    toggleBookmark(state, action) {
      const id = action.payload;
      if (state.bookmarks.includes(id)) {
        state.bookmarks = state.bookmarks.filter((b) => b !== id);
      } else {
        state.bookmarks.push(id);
      }
    },
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
  },
});

export const {
  setSearch,
  setFilterCompany,
  setFilterLocation,
  setSortBy,
  toggleBookmark,
  setCurrentPage,
} = jobSlice.actions;

export default jobSlice.reducer;
