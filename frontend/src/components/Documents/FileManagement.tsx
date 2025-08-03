import React, { useState, useEffect, useCallback } from 'react';
import axios, { AxiosError } from 'axios';
import { useDropzone } from 'react-dropzone';
import { 
  FiFile, 
  FiUpload, 
  FiTrash2, 
  FiEdit, 
  FiDownload, 
  FiSearch, 
  FiX, 
  FiChevronLeft, 
  FiChevronRight, 
  FiClock, 
  FiUser, 
  FiCalendar,
  FiFileText,
  FiImage,
  FiFilm,
  FiMusic,
  FiFilePlus,
  FiFilter
} from 'react-icons/fi';

interface FileInfo {
  _id: string;
  originalName: string;
  url: string;
  mimetype: string;
  size: number;
  standard?: string | { _id: string, name: string };
  lastUpdatedBy?: { userId: string; userName: string; updatedAt: string };
  updateHistory?: { userId: string; userName: string; updatedAt: string }[];
}

interface Standard {
  _id: string;
  name: string;
}

const API_URL = 'http://localhost:3001/documents';
const STANDARDS_API_URL = 'http://localhost:3001/iso-standards';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    const refreshToken = localStorage.getItem('refreshToken');

    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    
    if (refreshToken) {
      config.headers['x-refresh-token'] = refreshToken;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

const FileManagement: React.FC = () => {
  const [files, setFiles] = useState<FileInfo[]>([]);
  const [standards, setStandards] = useState<Standard[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileToUpdate, setFileToUpdate] = useState<FileInfo | null>(null);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedStandard, setSelectedStandard] = useState<string>('all');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedFileDetails, setSelectedFileDetails] = useState<FileInfo | null>(null);
  const filesPerPage = 8;

  const fetchStandards = async () => {
    try {
      const response = await axios.get<Standard[]>(STANDARDS_API_URL);
      setStandards(response.data);
    } catch (err) {
      console.error('Error fetching standards:', err);
      setError('Failed to load standards');
    }
  };

  const fetchFiles = async (standardId?: string) => {
    try {
      setIsLoading(true);
      let response;
      if (standardId && standardId !== 'all') {
        if (standardId === 'other') {
          response = await api.get<FileInfo[]>('/without-standard');
        } else {
          response = await api.get<FileInfo[]>(`/by-standard/${standardId}`);
        }
      } else {
        response = await api.get<FileInfo[]>('/');
      }
      setFiles(response.data);
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      setError(error.response?.data?.message || 'Error fetching files');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStandards();
    fetchFiles();
  }, []);

  useEffect(() => {
    fetchFiles(selectedStandard !== 'all' ? selectedStandard : undefined);
  }, [selectedStandard]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setError('');
      setSuccess('');
    }
  };

  const handleUpload = async (standardId?: string) => {
    if (!selectedFile) {
      setError('Please select a file');
      return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);
    if (standardId && standardId !== 'all') {
      formData.append('standard', standardId);
    }

    try {
      setIsLoading(true);
      const response = await api.post<FileInfo>('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setSuccess('File uploaded successfully');
      setSelectedFile(null);
      setIsUploadModalOpen(false);
      fetchFiles(selectedStandard !== 'all' ? selectedStandard : undefined);
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      setError(error.response?.data?.message || 'Error uploading file');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdate = async (standardId?: string) => {
    if (!selectedFile || !fileToUpdate) {
      setError('Please select a file to update');
      return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);
    if (standardId && standardId !== 'all') {
      formData.append('standard', standardId);
    }

    try {
      setIsLoading(true);
      const response = await api.patch<FileInfo>(`/${fileToUpdate._id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setSuccess('File updated successfully');
      setSelectedFile(null);
      setFileToUpdate(null);
      setIsUpdateModalOpen(false);
      fetchFiles(selectedStandard !== 'all' ? selectedStandard : undefined);
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      setError(error.response?.data?.message || 'Error updating file');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (fileId: string) => {
    try {
      setIsLoading(true);
      await api.delete(`/${fileId}`);
      setSuccess('File deleted successfully');
      setSelectedFileDetails(null);
      fetchFiles(selectedStandard !== 'all' ? selectedStandard : undefined);
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      setError(error.response?.data?.message || 'Error deleting file');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async (fileId: string, fileName: string) => {
    try {
      setIsLoading(true);
      const response = await api.get(`/download/${fileId}`, {
        responseType: 'blob',
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      
      const contentDisposition = response.headers['content-disposition'];
      let downloadFileName = fileName;
      
      if (contentDisposition) {
        const fileNameMatch = contentDisposition.match(/filename="?(.+)"?/);
        if (fileNameMatch && fileNameMatch[1]) {
          downloadFileName = fileNameMatch[1];
        }
      }
      
      link.setAttribute('download', downloadFileName);
      document.body.appendChild(link);
      link.click();
      
      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      setSuccess('File downloaded successfully');
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      setError(error.response?.data?.message || 'Error downloading file');
    } finally {
      setIsLoading(false);
    }
  };

  const { getRootProps: getUploadRootProps, getInputProps: getUploadInputProps, isDragActive: isUploadDragActive } = useDropzone({
    onDrop: useCallback((acceptedFiles: File[]) => {
      if (acceptedFiles[0]) {
        setSelectedFile(acceptedFiles[0]);
        setError('');
        setSuccess('');
      }
    }, []),
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc', '.docx'],
      'application/vnd.ms-excel': ['.xls', '.xlsx'],
      'application/vnd.ms-powerpoint': ['.ppt', '.pptx'],
    },
    multiple: false,
  });

  const { getRootProps: getUpdateRootProps, getInputProps: getUpdateInputProps, isDragActive: isUpdateDragActive } = useDropzone({
    onDrop: useCallback((acceptedFiles: File[]) => {
      if (acceptedFiles[0]) {
        setSelectedFile(acceptedFiles[0]);
        setError('');
        setSuccess('');
      }
    }, []),
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc', '.docx'],
      'application/vnd.ms-excel': ['.xls', '.xlsx'],
      'application/vnd.ms-powerpoint': ['.ppt', '.pptx'],
    },
    multiple: false,
  });

  const filteredFiles = files.filter((file) =>
    file.originalName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastFile = currentPage * filesPerPage;
  const indexOfFirstFile = indexOfLastFile - filesPerPage;
  const currentFiles = filteredFiles.slice(indexOfFirstFile, indexOfLastFile);
  const totalPages = Math.ceil(filteredFiles.length / filesPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  const getFileIcon = (mimetype: string) => {
    if (mimetype.includes('pdf')) return <FiFileText className="text-red-500" size={24} />;
    if (mimetype.includes('word')) return <FiFileText className="text-blue-500" size={24} />;
    if (mimetype.includes('excel') || mimetype.includes('sheet')) return <FiFile className="text-green-500" size={24} />;
    if (mimetype.includes('powerpoint') || mimetype.includes('presentation')) return <FiFilePlus className="text-orange-500" size={24} />;
    if (mimetype.includes('image')) return <FiImage className="text-purple-500" size={24} />;
    if (mimetype.includes('video')) return <FiFilm className="text-pink-500" size={24} />;
    if (mimetype.includes('audio')) return <FiMusic className="text-indigo-500" size={24} />;
    return <FiFile className="text-gray-400" size={24} />;
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getStandardName = (standard?: string | { _id: string, name: string }) => {
    if (!standard) return 'Other';
    if (typeof standard === 'object') return standard.name;
    
    const foundStandard = standards.find(s => s._id === standard);
    return foundStandard ? foundStandard.name : 'Other';
  };

  const getStandardBadge = (standard?: string | { _id: string, name: string }) => {
    const standardName = getStandardName(standard);
    if (standardName === 'Other') return null;
    
    return (
      <span className={`text-xs px-2 py-1 rounded-full ${
        standardName.includes('9001') ? 'bg-blue-100 text-blue-800' :
        standardName.includes('27001') ? 'bg-green-100 text-green-800' :
        standardName.includes('42001') ? 'bg-purple-100 text-purple-800' :
        standardName.includes('13485') ? 'bg-yellow-100 text-yellow-800' :
        'bg-gray-100 text-gray-800'
      }`}>
        {standardName}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Document Manager</h1>
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
          >
            <FiUpload className="h-5 w-5" />
            Upload File
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="md:col-span-2 relative">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search files..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
          <div className="relative">
            <FiFilter className="absolute left-3 top-3 text-gray-400" />
            <select
              value={selectedStandard}
              onChange={(e) => {
                setSelectedStandard(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm appearance-none bg-white"
            >
              <option value="all">All Standards</option>
              {standards.map((standard) => (
                <option key={standard._id} value={standard._id}>{standard.name}</option>
              ))}
              <option value="other">Other Files</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg">{error}</div>
        )}
        {success && (
          <div className="mb-4 p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded-lg">{success}</div>
        )}

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-6 text-gray-800">Your Files</h2>
            
            {isLoading && (
              <div className="flex justify-center p-8">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
              </div>
            )}

            {!isLoading && filteredFiles.length === 0 && (
              <div className="text-center py-12">
                <FiFile className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-500 text-lg">No files found</p>
                <button 
                  onClick={() => setIsUploadModalOpen(true)}
                  className="mt-4 text-indigo-600 hover:text-indigo-800 font-medium"
                >
                  Upload your first file
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {currentFiles.map((file) => (
                <div
                  key={file._id}
                  onClick={() => setSelectedFileDetails(file)}
                  className="border rounded-xl p-4 hover:shadow-md transition-all bg-white cursor-pointer"
                >
                  <div className="flex flex-col h-full">
                    <div className="flex items-center mb-3">
                      <span className="mr-3">{getFileIcon(file.mimetype)}</span>
                      <h3 className="font-medium text-gray-900 truncate">{file.originalName}</h3>
                    </div>
                    
                    <div className="text-sm text-gray-500 space-y-1 mb-4">
                      <div className="flex items-center gap-2">
                        <p>Size: {(file.size / 1024).toFixed(2)} KB</p>
                        {getStandardBadge(file.standard)}
                      </div>
                      <p className="truncate">Type: {file.mimetype.split('/')[1] || file.mimetype}</p>
                      {file.lastUpdatedBy && (
                        <p className="text-xs text-gray-400">
                          Updated: {new Date(file.lastUpdatedBy.updatedAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    
                    <div className="mt-auto flex justify-between pt-2 border-t border-gray-100">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownload(file._id, file.originalName);
                        }}
                        disabled={isLoading}
                        className="text-indigo-600 hover:text-indigo-800 p-1 disabled:opacity-50"
                        title="Download"
                      >
                        <FiDownload className="h-5 w-5" />
                      </button>
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(file._id);
                          }}
                          disabled={isLoading}
                          className="text-red-600 hover:text-red-800 p-1 disabled:opacity-50"
                          title="Delete"
                        >
                          <FiTrash2 className="h-5 w-5" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setFileToUpdate(file);
                            setIsUpdateModalOpen(true);
                          }}
                          disabled={isLoading}
                          className="text-yellow-600 hover:text-yellow-800 p-1 disabled:opacity-50"
                          title="Update"
                        >
                          <FiEdit className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredFiles.length > filesPerPage && (
              <div className="flex justify-between items-center mt-8 pt-4 border-t border-gray-200">
                <button
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`flex items-center gap-1 px-4 py-2 rounded-lg ${currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'text-indigo-600 hover:bg-indigo-50'}`}
                >
                  <FiChevronLeft className="h-5 w-5" />
                  Previous
                </button>
                
                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                    <button
                      key={number}
                      onClick={() => paginate(number)}
                      className={`w-10 h-10 rounded-full ${currentPage === number ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                      {number}
                    </button>
                  ))}
                </div>
                
                <button
                  onClick={() => paginate(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`flex items-center gap-1 px-4 py-2 rounded-lg ${currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'text-indigo-600 hover:bg-indigo-50'}`}
                >
                  Next
                  <FiChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="flex justify-between items-center border-b p-4">
              <h2 className="text-xl font-semibold text-gray-800">Upload File</h2>
              <button
                onClick={() => {
                  setIsUploadModalOpen(false);
                  setSelectedFile(null);
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <FiX className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-6">
              <div
                {...getUploadRootProps()}
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                  isUploadDragActive ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-indigo-400'
                }`}
              >
                <input {...getUploadInputProps()} />
                <FiUpload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600">
                  {isUploadDragActive ? 'Drop the file here...' : 'Drag & drop a file here, or click to select'}
                </p>
                {selectedFile && (
                  <p className="mt-2 text-sm text-indigo-600 font-medium">Selected: {selectedFile.name}</p>
                )}
              </div>
              
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Standard (optional)</label>
                <select
                  id="uploadStandard"
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
                >
                  <option value="all">No Standard</option>
                  {standards.map((standard) => (
                    <option key={standard._id} value={standard._id}>{standard.name}</option>
                  ))}
                </select>
              </div>
              
              <button
                onClick={() => {
                  const standardSelect = document.getElementById('uploadStandard') as HTMLSelectElement;
                  handleUpload(standardSelect.value);
                }}
                disabled={isLoading || !selectedFile}
                className="mt-6 w-full bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-indigo-300 transition-colors flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Uploading...
                  </>
                ) : (
                  <>
                    <FiUpload className="h-5 w-5" />
                    Upload File
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Update Modal */}
      {isUpdateModalOpen && fileToUpdate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="flex justify-between items-center border-b p-4">
              <h2 className="text-xl font-semibold text-gray-800">Update File: {fileToUpdate.originalName}</h2>
              <button
                onClick={() => {
                  setIsUpdateModalOpen(false);
                  setSelectedFile(null);
                  setFileToUpdate(null);
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <FiX className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-6">
              <div
                {...getUpdateRootProps()}
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                  isUpdateDragActive ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-indigo-400'
                }`}
              >
                <input {...getUpdateInputProps()} />
                <FiUpload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600">
                  {isUpdateDragActive ? 'Drop the new file here...' : 'Drag & drop the new file here, or click to select'}
                </p>
                {selectedFile && (
                  <p className="mt-2 text-sm text-indigo-600 font-medium">Selected: {selectedFile.name}</p>
                )}
              </div>
              
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Standard (optional)</label>
                <select
                  id="updateStandard"
                  defaultValue={typeof fileToUpdate.standard === 'object' ? fileToUpdate.standard._id : fileToUpdate.standard || 'all'}
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
                >
                  <option value="all">No Standard</option>
                  {standards.map((standard) => (
                    <option key={standard._id} value={standard._id}>{standard.name}</option>
                  ))}
                </select>
              </div>
              
              <button
                onClick={() => {
                  const standardSelect = document.getElementById('updateStandard') as HTMLSelectElement;
                  handleUpdate(standardSelect.value);
                }}
                disabled={isLoading || !selectedFile}
                className="mt-6 w-full bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-indigo-300 transition-colors flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Updating...
                  </>
                ) : (
                  <>
                    <FiEdit className="h-5 w-5" />
                    Update File
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* File Details Modal */}
      {selectedFileDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b p-4 sticky top-0 bg-white z-10">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                {getFileIcon(selectedFileDetails.mimetype)}
                {selectedFileDetails.originalName}
              </h2>
              <button
                onClick={() => setSelectedFileDetails(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FiX className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <FiFile className="text-blue-600" />
                    <h3 className="font-medium text-gray-800">File Type</h3>
                  </div>
                  <p className="text-gray-600 capitalize">
                    {selectedFileDetails.mimetype.split('/')[1] || selectedFileDetails.mimetype}
                  </p>
                </div>
                
                <div className="bg-indigo-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <FiClock className="text-indigo-600" />
                    <h3 className="font-medium text-gray-800">File Size</h3>
                  </div>
                  <p className="text-gray-600">
                    {(selectedFileDetails.size / 1024).toFixed(2)} KB
                  </p>
                </div>
                
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <FiCalendar className="text-purple-600" />
                    <h3 className="font-medium text-gray-800">Standard</h3>
                  </div>
                  <p className="text-gray-600">
                    {getStandardName(selectedFileDetails.standard) || 'Not specified'}
                  </p>
                </div>
              </div>

              {selectedFileDetails.lastUpdatedBy && (
                <div className="mb-6">
                  <h3 className="font-medium text-gray-800 mb-3 flex items-center gap-2">
                    <FiUser className="text-gray-500" />
                    Last Updated By
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-600">
                      <span className="font-medium">User:</span> {selectedFileDetails.lastUpdatedBy.userName}
                    </p>
                    <p className="text-gray-600 mt-1">
                      <span className="font-medium">Date:</span> {formatDate(selectedFileDetails.lastUpdatedBy.updatedAt)}
                    </p>
                  </div>
                </div>
              )}

              {selectedFileDetails.updateHistory && selectedFileDetails.updateHistory.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-medium text-gray-800 mb-3">Update History</h3>
                  <div className="space-y-2">
                    {selectedFileDetails.updateHistory.map((update, index) => (
                      <div key={index} className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-gray-600">
                          <span className="font-medium">Updated by:</span> {update.userName}
                        </p>
                        <p className="text-gray-600">
                          <span className="font-medium">On:</span> {formatDate(update.updatedAt)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3 mt-8 pt-4 border-t border-gray-200">
                <button
                  onClick={() => handleDownload(selectedFileDetails._id, selectedFileDetails.originalName)}
                  disabled={isLoading}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors disabled:opacity-50"
                >
                  <FiDownload className="h-5 w-5" />
                  Download File
                </button>
                
                <button
                  onClick={() => {
                    setFileToUpdate(selectedFileDetails);
                    setIsUpdateModalOpen(true);
                    setSelectedFileDetails(null);
                  }}
                  disabled={isLoading}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors disabled:opacity-50"
                >
                  <FiEdit className="h-5 w-5" />
                  Update File
                </button>
                
                <button
                  onClick={() => handleDelete(selectedFileDetails._id)}
                  disabled={isLoading}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors disabled:opacity-50"
                >
                  <FiTrash2 className="h-5 w-5" />
                  Delete File
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileManagement;