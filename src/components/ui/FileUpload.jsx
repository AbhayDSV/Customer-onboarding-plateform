import React, { useState, useCallback } from 'react';
import { Upload, X, FileText } from 'lucide-react';
import './FileUpload.css';

const FileUpload = ({
    label,
    accept,
    multiple = false,
    maxSize = 5, // MB
    onChange,
    error,
    helperText,
    required = false,
    files: externalFiles = [], // Accept files from parent
    id // Add unique ID prop
}) => {
    const [files, setFiles] = useState(externalFiles);
    const [dragActive, setDragActive] = useState(false);

    // Generate unique ID if not provided
    const inputId = id || `file-upload-${Math.random().toString(36).substr(2, 9)}`;

    // Update internal state when external files change
    React.useEffect(() => {
        setFiles(externalFiles);
    }, [externalFiles]);

    const handleDrag = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    }, []);

    const handleFiles = useCallback((newFiles) => {
        const validFiles = newFiles.filter(file => {
            const sizeMB = file.size / (1024 * 1024);
            return sizeMB <= maxSize;
        });

        // Use externalFiles (from props) instead of internal state
        const updatedFiles = multiple ? [...externalFiles, ...validFiles] : validFiles;
        setFiles(updatedFiles);

        if (onChange) {
            onChange(updatedFiles);
        }
    }, [externalFiles, multiple, maxSize, onChange]);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        const droppedFiles = Array.from(e.dataTransfer.files);
        handleFiles(droppedFiles);
    }, [handleFiles]);

    const handleChange = (e) => {
        const selectedFiles = Array.from(e.target.files);
        handleFiles(selectedFiles);
    };

    const removeFile = (index) => {
        const updatedFiles = externalFiles.filter((_, i) => i !== index);
        setFiles(updatedFiles);
        if (onChange) {
            onChange(updatedFiles);
        }
    };

    const formatFileSize = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    };

    return (
        <div className="file-upload-wrapper">
            {label && (
                <label className="file-upload-label">
                    {label}
                    {required && <span className="file-upload-required">*</span>}
                </label>
            )}

            <div
                className={`file-upload-area ${dragActive ? 'drag-active' : ''} ${error ? 'file-upload-error' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    id={inputId}
                    className="file-upload-input"
                    accept={accept}
                    multiple={multiple}
                    onChange={handleChange}
                />
                <label htmlFor={inputId} className="file-upload-content">
                    <Upload className="file-upload-icon" size={40} />
                    <p className="file-upload-text">
                        <span className="file-upload-highlight">Click to upload</span> or drag and drop
                    </p>
                    <p className="file-upload-hint">
                        {accept || 'Any file type'} (Max {maxSize}MB)
                    </p>
                </label>
            </div>

            {files.length > 0 && (
                <div className="file-list">
                    {files.map((file, index) => (
                        <div key={index} className="file-item">
                            <FileText size={20} className="file-item-icon" />
                            <div className="file-item-info">
                                <p className="file-item-name">{file.name}</p>
                                <p className="file-item-size">{formatFileSize(file.size)}</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => removeFile(index)}
                                className="file-item-remove"
                            >
                                <X size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {error && <span className="file-upload-error-text">{error}</span>}
            {helperText && !error && <span className="file-upload-helper-text">{helperText}</span>}
        </div>
    );
};

export default FileUpload;
