import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

// ===== TYPES =====
enum StandardCategory {
  Quality = 'Quality',
  Safety = 'Safety',
  Environmental = 'Environmental',
  InformationSecurity = 'Information Security',
  FoodSafety = 'Food Safety',
  MedicalDevices = 'Medical Devices'
}

interface IsoStandard {
  _id: string;
  name: string;
  description: string;
  version: string;
  category: string;
  requirements: string[];
  createdAt?: string;
  updatedAt?: string;
}

interface CreateIsoStandardDto {
  name: string;
  description: string;
  version: string;
  category: string;
  requirements: string[];
}

interface UpdateIsoStandardDto extends Partial<CreateIsoStandardDto> {}

// ===== ICONS =====
const PlusIcon = ({ className = 'h-5 w-5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
  </svg>
);

const EditIcon = ({ className = 'h-5 w-5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.343 4.343z" />
  </svg>
);

const TrashIcon = ({ className = 'h-5 w-5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const SearchIcon = ({ className = 'h-5 w-5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

// ===== UI COMPONENTS =====
const Badge = ({ color, children }: { color: string; children: React.ReactNode }) => {
  const colorClasses: { [key: string]: string } = {
    blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
    red: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
    green: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
    purple: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
    amber: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
    indigo: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300',
    gray: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
  };
  return (
    <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${colorClasses[color]}`}>
      {children}
    </span>
  );
};

const Modal = ({ 
  isOpen, 
  onClose, 
  children, 
  size = 'md',
  className = ''
}: {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}) => {
  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
            onClick={onClose}
          />
          
          <div className="flex items-center justify-center min-h-screen p-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className={`relative bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full ${sizeClasses[size]} ${className}`}
            >
              {children}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

// ===== API SERVICE FUNCTIONS =====
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
};

const getStandards = async (): Promise<IsoStandard[]> => {
  try {
    const response = await axios.get('http://localhost:3001/iso-standards', getAuthHeaders());
    return response.data;
  } catch (error) {
    console.error('Error fetching standards:', error);
    throw error;
  }
};

const getStandardById = async (id: string): Promise<IsoStandard> => {
  try {
    const response = await axios.get(`http://localhost:3001/iso-standards/${id}`, getAuthHeaders());
    return response.data;
  } catch (error) {
    console.error(`Error fetching standard with id ${id}:`, error);
    throw error;
  }
};

const createStandard = async (data: CreateIsoStandardDto): Promise<IsoStandard> => {
  try {
    const response = await axios.post('http://localhost:3001/iso-standards', data, getAuthHeaders());
    return response.data;
  } catch (error) {
    console.error('Error creating standard:', error);
    throw error;
  }
};

const updateStandard = async (id: string, data: UpdateIsoStandardDto): Promise<IsoStandard> => {
  try {
    const response = await axios.patch(`http://localhost:3001/iso-standards/${id}`, data, getAuthHeaders());
    return response.data;
  } catch (error) {
    console.error(`Error updating standard with id ${id}:`, error);
    throw error;
  }
};

const deleteStandard = async (id: string): Promise<void> => {
  try {
    await axios.delete(`http://localhost:3001/iso-standards/${id}`, getAuthHeaders());
  } catch (error) {
    console.error(`Error deleting standard with id ${id}:`, error);
    throw error;
  }
};

// ===== MAIN COMPONENT =====
export const StandardsManagement = () => {
  const [standards, setStandards] = useState<IsoStandard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [currentStandard, setCurrentStandard] = useState<IsoStandard | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchStandards = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getStandards();
      setStandards(data);
    } catch (err) {
      setError('Failed to fetch standards. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStandards();
  }, []);

  const handleOpenForm = (standard: IsoStandard | null = null) => {
    setCurrentStandard(standard);
    setIsFormOpen(true);
  };

  const handleOpenDetails = (standard: IsoStandard) => {
    setCurrentStandard(standard);
    setIsDetailsOpen(true);
  };

  const handleDeleteClick = (standard: IsoStandard) => {
    setCurrentStandard(standard);
    setIsDeleteConfirmOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!currentStandard) return;
    
    try {
      await deleteStandard(currentStandard._id);
      await fetchStandards();
      setIsDeleteConfirmOpen(false);
    } catch (err) {
      setError('Failed to delete standard. Please try again.');
      console.error(err);
    }
  };

  const handleSuccess = () => {
    fetchStandards();
    setIsFormOpen(false);
  };

  const filteredStandards = standards.filter(standard => 
    standard.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    standard.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    standard.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'Quality': return 'blue';
      case 'Safety': return 'red';
      case 'Environmental': return 'green';
      case 'Information Security': return 'purple';
      case 'Food Safety': return 'amber';
      case 'Medical Devices': return 'indigo';
      default: return 'gray';
    }
  };

  // ===== STANDARD FORM COMPONENT =====
  const StandardForm = ({ 
    standard, 
    onClose, 
    onSuccess 
  }: {
    standard: IsoStandard | null;
    onClose: () => void;
    onSuccess: () => void;
  }) => {
    const isEditMode = Boolean(standard);
    const [formData, setFormData] = useState<CreateIsoStandardDto>({
      name: standard?.name || '',
      description: standard?.description || '',
      version: standard?.version || '',
      category: standard?.category || StandardCategory.Quality,
      requirements: standard?.requirements || [],
    });
    const [newRequirement, setNewRequirement] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formError, setFormError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    };

    const handleAddRequirement = () => {
      if (newRequirement.trim()) {
        setFormData(prev => ({
          ...prev,
          requirements: [...prev.requirements, newRequirement.trim()]
        }));
        setNewRequirement('');
      }
    };

    const handleRemoveRequirement = (index: number) => {
      setFormData(prev => ({
        ...prev,
        requirements: prev.requirements.filter((_, i) => i !== index)
      }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);
      setFormError('');

      try {
        if (isEditMode && standard) {
          const updateData: UpdateIsoStandardDto = {
            ...formData,
            requirements: formData.requirements
          };
          await updateStandard(standard._id, updateData);
        } else {
          await createStandard(formData);
        }
        onSuccess();
      } catch (err) {
        setFormError('Failed to save standard. Please try again.');
        console.error(err);
      } finally {
        setIsSubmitting(false);
      }
    };

    return (
      <form onSubmit={handleSubmit} className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {isEditMode ? 'Edit Standard' : 'Create New Standard'}
        </h3>
        
        {formError && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md mb-4">
            {formError}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Standard Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Version *
              </label>
              <input
                type="text"
                name="version"
                value={formData.version}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                required
              >
                {Object.values(StandardCategory).map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Requirements
            </label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={newRequirement}
                onChange={(e) => setNewRequirement(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                placeholder="Add a requirement"
              />
              <button
                type="button"
                onClick={handleAddRequirement}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Add
              </button>
            </div>

            {formData.requirements.length > 0 && (
              <div className="mt-2 space-y-2">
                {formData.requirements.map((req, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-100 dark:bg-gray-700 p-2 rounded">
                    <span className="text-sm text-gray-800 dark:text-gray-200">{req}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveRequirement(index)}
                      className="text-red-500 hover:text-red-700 dark:hover:text-red-400"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-4 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (isEditMode ? 'Updating...' : 'Creating...') : (isEditMode ? 'Update' : 'Create')}
          </button>
        </div>
      </form>
    );
  };

  // ===== STANDARD DETAILS COMPONENT =====
  const StandardDetails = ({ 
    standard, 
    onClose 
  }: {
    standard: IsoStandard;
    onClose: () => void;
  }) => {
    return (
      <div className="p-6">
        <div className="flex justify-between items-start mb-6">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {standard.name}
          </h3>
          <Badge color={getCategoryColor(standard.category)}>
            {standard.category}
          </Badge>
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
              Version
            </h4>
            <p className="text-lg text-gray-900 dark:text-white">
              {standard.version}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
              Description
            </h4>
            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
              {standard.description}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
              Requirements ({standard.requirements.length})
            </h4>
            {standard.requirements.length > 0 ? (
              <ul className="space-y-2">
                {standard.requirements.map((req, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-gray-500 dark:text-gray-400 mr-2">•</span>
                    <span className="text-gray-700 dark:text-gray-300">{req}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No requirements specified</p>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Created: {new Date(standard.createdAt || '').toLocaleDateString()}
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ===== MAIN RENDER =====
  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="sm:flex sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">ISO Standards</h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Manage all ISO standards in the system
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row gap-3">
            <div className="relative w-full sm:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search standards..."
                className="pl-10 pr-4 py-2 w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button
              onClick={() => handleOpenForm()}
              className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              Add Standard
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
          {loading ? (
            <div className="text-center p-8 text-gray-500">
              Loading standards...
            </div>
          ) : filteredStandards.length === 0 ? (
            <div className="text-center p-8 text-gray-500">
              {searchTerm ? 'No matching standards found' : 'No standards available'}
            </div>
          ) : (
            <div className="w-full">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/4">
                      Name
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/6">
                      Category
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/6">
                      Version
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/6">
                      Requirements
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider w-1/6">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  <AnimatePresence>
                    {filteredStandards.map((standard) => (
                      <motion.tr
                        key={standard._id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="hover:bg-gray-50 dark:hover:bg-gray-700"
                      >
                        <td className="px-4 py-4">
                          <div 
                            className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                            onClick={() => handleOpenDetails(standard)}
                          >
                            {standard.name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                            {standard.description}
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <Badge color={getCategoryColor(standard.category)}>
                            {standard.category}
                          </Badge>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-500 dark:text-gray-400">
                          {standard.version}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-500 dark:text-gray-400">
                          {standard.requirements.length}
                        </td>
                        <td className="px-4 py-4 text-right text-sm font-medium space-x-4">
                          <button
                            onClick={() => handleOpenForm(standard)}
                            className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-200"
                          >
                            <EditIcon className="h-5 w-5" />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(standard)}
                            className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-200"
                          >
                            <TrashIcon className="h-5 w-5" />
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Standard Form Modal */}
      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)}>
        <StandardForm 
          standard={currentStandard} 
          onClose={() => setIsFormOpen(false)} 
          onSuccess={handleSuccess} 
        />
      </Modal>

      {/* Standard Details Modal */}
      <Modal 
        isOpen={isDetailsOpen} 
        onClose={() => setIsDetailsOpen(false)}
        size="lg"
      >
        {currentStandard && (
          <StandardDetails 
            standard={currentStandard} 
            onClose={() => setIsDetailsOpen(false)}
          />
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal 
        isOpen={isDeleteConfirmOpen} 
        onClose={() => setIsDeleteConfirmOpen(false)}
        size="sm"
      >
        <div className="p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Delete Standard
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            Are you sure you want to delete "{currentStandard?.name}"? This action cannot be undone.
          </p>
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => setIsDeleteConfirmOpen(false)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDeleteConfirm}
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};