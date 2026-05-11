import { apiClient } from "../client";

export interface UploadResponse {
  message: string;
  image_url: string;
}

export const uploadService = {
  /**
   * Upload workspace/company logo
   */
  uploadLogo: async (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append("image", file);
    return apiClient.post<UploadResponse>("/api/upload/logo", formData);
  },

  /**
   * Upload profile picture
   */
  uploadProfilePicture: async (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append("image", file);
    return apiClient.post<UploadResponse>("/api/upload/profile-picture", formData);
  },

  /**
   * Get full URL for an uploaded file
   */
  getFileUrl: (path: string): string => {
    if (!path) return "";
    if (path.startsWith("http")) return path;
    const baseUrl = "http://localhost:8000";
    return `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`;
  }
};
