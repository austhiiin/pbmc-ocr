export interface UploadResponse {
  id: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  status: "pending" | "processing" | "complete" | "failed";
  uploadedAt: string;
}

export const mockUpload = (file: File): Promise<UploadResponse> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const shouldFail = Math.random() < 0.05;
      if (shouldFail) {
        reject(new Error("Upload failed. Please try again."));
        return;
      }
      resolve({
        id: `receipt_${Date.now()}`,
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
        status: "pending",
        uploadedAt: new Date().toISOString(),
      });
    }, 1500);
  });
};