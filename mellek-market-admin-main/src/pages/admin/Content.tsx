import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Content() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && (file.type === "image/jpeg" || file.type === "image/png")) {
      setSelectedFile(file);
      const newPreviewUrl = URL.createObjectURL(file);
      setPreviewUrl(newPreviewUrl);
    } else {
      // Optional: alert the user they picked the wrong file type
      alert("Please select a JPG or PNG file.");
    }
  };

  const handleUpload = () => {
    if (previewUrl) {
      setUploadedImageUrl(previewUrl);
      console.log("File upload simulated. In a real app, this would upload to a server.");
      // Clean up after "upload"
      setPreviewUrl(null);
      setSelectedFile(null);
    } else {
      alert("Please select a file to upload first.");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Content Management</h1>

      <Card>
        <CardHeader>
          <CardTitle>Upload New Image</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* We now use a label styled as a button. This is a more robust method. */}
          <label 
            htmlFor="file-upload" 
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 cursor-pointer"
          >
            Browse Files
          </label>
          <input
            id="file-upload"
            name="file-upload"
            type="file"
            onChange={handleFileChange}
            accept=".jpg,.jpeg,.png"
            className="hidden"
          />

          {/* Image Preview Section */}
          {previewUrl && selectedFile && (
            <div className="mt-4 p-4 border rounded-md space-y-4">
              <h3 className="text-lg font-semibold">Image Preview</h3>
              <img src={previewUrl} alt={selectedFile.name} className="max-w-xs rounded-md" />
              <p className="text-sm text-muted-foreground">
                File: {selectedFile.name}
              </p>
              <Button onClick={handleUpload}>Upload Image</Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Uploaded Content</CardTitle>
        </CardHeader>
        <CardContent>
          {uploadedImageUrl ? (
            <div>
              <img src={uploadedImageUrl} alt="Uploaded content" className="max-w-xs rounded-md" />
            </div>
          ) : (
            <p className="text-muted-foreground">No content has been uploaded yet.</p>
          )}
        </CardContent>
      </Card>
git clone git@github.com:mellek-n/mellek-market-admin-main.git
    </div>
  );
}
