// File Upload 
import React, { useState } from "react";

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setMessage("");
    }
  };

  const handleUpload = () => {
    if (!file) {
      setMessage("⚠️ Please select a file first!");
      return;
    }

    setMessage("⏳ Uploading...");
    setTimeout(() => {
      setMessage(`✅ File "${file.name}" uploaded (simulated)!`);
    }, 1000);
  };

  const handleRemove = () => {
    setFile(null);
    setPreview("");
    setMessage("🗑️ File removed.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 transition-all">
        <h2 className="text-2xl font-bold text-blue-600 mb-6">
          📁 File Upload
        </h2>

        <div className="border-2 border-dashed border-blue-400 rounded-lg p-6 hover:bg-blue-50 transition-all">
          <input
            type="file"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-700
              file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-blue-100 file:text-blue-700
              hover:file:bg-blue-200 cursor-pointer"
          />
        </div>

        {preview && (
          <div className="mt-6">
            <p className="text-gray-700 font-medium mb-2">Preview:</p>
            <img
              src={preview}
              alt="Preview"
              className="w-full max-h-60 object-contain rounded-lg border border-gray-200 shadow-sm"
            />
            <button
              onClick={handleRemove}
              className="mt-3 bg-red-500 text-white w-full py-2 rounded-lg hover:bg-red-600 transition-all"
            >
              Remove File
            </button>
          </div>
        )}

        <button
          onClick={handleUpload}
          className="mt-6 bg-blue-600 w-full text-white font-semibold py-2 rounded-lg shadow hover:bg-blue-700 transition-all"
        >
          Upload File
        </button>

        {message && (
          <p className="mt-4 text-center text-gray-700 font-medium">
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
