import React, { useState, useEffect } from "react";
import axios from "axios";

function FileUpload() {
  const [file, setFile] = useState(null);
  const [files, setFiles] = useState([]);
  const API_URL = import.meta.env.VITE_API_URL;

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a file!");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(`${API_URL}/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert(res.data.message);
      setFile(null);
      fetchFiles();
    } catch (err) {
      alert("Upload failed");
    }
  };

  const fetchFiles = async () => {
    try {
      const res = await axios.get(`${API_URL}/files`);
      setFiles(res.data);
    } catch {}
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>File Upload System</h2>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>
      <h3>Uploaded Files</h3>
      <ul>
        {files.map((f) => (
          <li key={f._id}>
            {f.filename} ({(f.size / 1024).toFixed(2)} KB)
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FileUpload;
