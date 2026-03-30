import { axiosInstance } from "@/lib/axios"
import {create} from "zustand";

interface AurhStore {
    isAdmin: boolean;
    isLoading: boolean;
    error: String | null;

    checkAdminStatus: () => Promise<void>;
    reset : () => void;
}
export const useAuthStore = create<AurhStore>((set) => ({
    isAdmin: false,
    isLoading: false,
    error: null,

    checkAdminStatus: async() => {
        set({isLoading: true, error:null});
        try {
            const response = await axiosInstance.get("/admin/check");
            set({isAdmin: response.data.admin})
        } catch (error:any) {
            const errorMessage = error.response?.data?.message || error.message || "Failed to check admin status";
            set({isAdmin:false, error: errorMessage});
        }finally{
            set({isLoading: false});
        }
    },

    reset: () => {
        set({isAdmin: false, isLoading:false, error:null});
    },

}))
