import { axiosInstance } from "@/lib/axios"
import { Album, Song, Stats } from "@/types";
import toast from "react-hot-toast";
import { create } from "zustand"

interface MusicStore {
    songs: Song[];
    albums: Album[];
    isLoading: boolean;
    error: string | null;
    currentAlbum: Album | null;
    featuredSongs: Song[];
    madeForYouSongs: Song[];
    trendingSongs: Song[];
    stats: Stats;
    searchQuery: string;
    searchResults: { songs: Song[]; albums: Album[] } | null;
    isSearching: boolean;

    fetchAlbums: () => Promise<void>;
    fetchSongs: () => Promise<void>;
    fetchStats: () => Promise<void>;
    fetchAlbumById: (id: string) => Promise<void>;
    fetchFeaturedSongs: () => Promise<void>;
    fetchMadeForYouSongs: () => Promise<void>;
    fetchTrendingSongs: () => Promise<void>;
    deleteSong: (id: string) => Promise<void>;
    deleteAlbum: (id: string) => Promise<void>;
    search: (query: string) => Promise<void>;
    clearSearch: () => void;
}

export const useMusicStore = create<MusicStore>((set) => ({
    albums: [],
    songs: [],
    isLoading: false,
    error: null,
    currentAlbum: null,
    featuredSongs: [],
    madeForYouSongs: [],
    trendingSongs: [],
    stats: {
        totalSongs: 0,
        totalAlbums: 0,
        totalUsers: 0,
        totalArtists: 0,
    },
    searchQuery: "",
    searchResults: null,
    isSearching: false,

    deleteSong: async(id) => {
        set({
            isLoading: true,
            error: null
        })
        try {
            await axiosInstance.delete(`/admin/songs/${id}`);
            set(state => ({
                songs: state.songs.filter(song => song._id !== id)
            }));
            toast.success("✅ song deleted sucessfully");

        } catch (error: any) {
            toast.error(`❌ Failed to delete song : ${error.message}`);
        }
        finally {
            set({ isLoading: false });
        }
    },

    deleteAlbum: async (id) => {
        set({ isLoading: true, error: null });
        try {
            await axiosInstance.delete(`/admin/albums/${id}`);
            set((state) => ({
                albums: state.albums.filter((album) => album._id !== id),
                songs: state.songs.map((song) =>
                    song.albumId === state.albums.find((a) => a._id === id)?.title ? { ...song, album: null } : song
                ),
            }));
            toast.success("✅ Album deleted successfully");
        } catch (error: any) {
            toast.error("❌ Failed to delete album : " + error.message);
        } finally {
            set({ isLoading: false });
        }
    },

    fetchAlbums: async () => {
        set({
            isLoading: true,
            error: null
        })
        try {
            const response = await axiosInstance.get("/albums");
            set({ albums: response.data });

        } catch (error: any) {
            const errorMessage = error.response?.data?.message || error.message || "Failed to fetch albums";
            set({ error: errorMessage });
        }
        finally {
            set({ isLoading: false });
        }
    },

    fetchSongs: async() => {
        set({
            isLoading: true,
            error: null
        })
        try {
            const response = await axiosInstance.get("/songs");
            set({ songs: response.data });

        } catch (error: any) {
            const errorMessage = error.response?.data?.message || error.message || "Failed to fetch songs";
            set({ error: errorMessage });
        }
        finally {
            set({ isLoading: false });
        }
    },
    fetchStats: async() => {
        set({
            isLoading: true,
            error: null
        })
        try {
            const response = await axiosInstance.get("/stats");
            set({ stats: response.data });

        } catch (error: any) {
            const errorMessage = error.response?.data?.message || error.message || "Failed to fetch stats";
            set({ error: errorMessage });
        }
        finally {
            set({ isLoading: false });
        }
    },

    fetchAlbumById: async (id: string) => {
        set({ isLoading: true, error: null })
        try {
            const response = await axiosInstance.get(`/albums/${id}`);
            set({ currentAlbum: response.data });
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || error.message || "Failed to fetch album";
            set({ error: errorMessage });
        } finally {
            set({ isLoading: false });
        }
    },
    fetchFeaturedSongs: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await axiosInstance.get("/songs/featured");
            set({ featuredSongs: response.data });
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || error.message || "Failed to fetch featured songs";
            set({ error: errorMessage });
        } finally {
            set({ isLoading: false });
        }

    },
    fetchMadeForYouSongs: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await axiosInstance.get("/songs/made-for-you");
            set({ madeForYouSongs: response.data });
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || error.message || "Failed to fetch made for you songs";
            set({ error: errorMessage });
        } finally {
            set({ isLoading: false });
        }
    },
    fetchTrendingSongs: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await axiosInstance.get("/songs/trending");
            set({ trendingSongs: response.data });
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || error.message || "Failed to fetch trending songs";
            set({ error: errorMessage });
        } finally {
            set({ isLoading: false });
        }
    },

    search: async (query: string) => {
        if (!query.trim()) {
            set({ searchResults: null, searchQuery: "", isSearching: false });
            return;
        }

        set({ isSearching: true, searchQuery: query, error: null });
        try {
            const response = await axiosInstance.get(`/search?q=${encodeURIComponent(query)}`);
            set({ searchResults: response.data, isSearching: false });
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || error.message || "Search failed";
            set({ error: errorMessage, isSearching: false });
        }
    },

    clearSearch: () => {
        set({ searchQuery: "", searchResults: null, isSearching: false });
    },
}));
