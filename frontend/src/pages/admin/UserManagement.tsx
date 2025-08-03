import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

// A placeholder for your actual Modal component.
const Modal = ({ isOpen, onClose, children, className = '' }: { isOpen: boolean; onClose: () => void; children: React.ReactNode; className?: string }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 transition-opacity">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className={`bg-white dark:bg-gray-800 rounded-lg shadow-xl relative w-full ${className}`}
            >
                {children}
            </motion.div>
        </div>
    );
};

// --- Helper Icons ---
const PlusIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>;
const EditIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.343 4.343z"></path></svg>;
const TrashIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>;
const SearchIcon = ({ className = 'w-5 h-5 text-gray-400' }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>;

// --- Reusable Badge Component ---
const Badge: React.FC<{ color: string; children: React.ReactNode }> = ({ color, children }) => {
    const colorClasses: { [key: string]: string } = {
        green: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        red: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
        blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
        amber: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
        gray: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    };
    return <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full capitalize ${colorClasses[color]}`}>{children}</span>;
};

// --- Type Definitions ---
enum Role { Admin = 'Admin', Employee = 'Employee', QualityManager = 'QualityManager', Auditor = 'Auditor' }
interface User { _id: string; firstName: string; lastName: string; email: string; role: Role; isActive: boolean; }

// --- Debounce Hook for Live Search ---
function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);
        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);
    return debouncedValue;
}

// --- Main User Management Component ---
const UserManagement: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    
    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);
    
    const debouncedSearchTerm = useDebounce(searchTerm, 500);

    // Calculate pagination data
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = users.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(users.length / itemsPerPage);

    const getAuthHeaders = () => {
        const token = localStorage.getItem('token');
        if (!token) {
            setError("Authentication token not found. Please log in again.");
            return {};
        }
        return { headers: { Authorization: `Bearer ${token}` } };
    };
    
    useEffect(() => {
        const fetchUsers = async () => {
            setLoading(true);
            setError(null);
            
            try {
                let response;
                if (debouncedSearchTerm) {
                    const params = new URLSearchParams({ q: debouncedSearchTerm });
                    response = await axios.get(
                        `http://localhost:3001/users/search?${params.toString()}`,
                        getAuthHeaders()
                    );
                } else {
                    response = await axios.get(
                        'http://localhost:3001/users/get-all',
                        getAuthHeaders()
                    );
                }
                setUsers(response.data);
                setCurrentPage(1); // Reset to first page on new search
            } catch (err: any) {
                setError(err.response?.data?.message || 'Failed to fetch users.');
                setUsers([]);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, [debouncedSearchTerm]);

    const handleReset = () => {
        setSearchTerm('');
    };

    const handleOpenModal = (user: User | null = null) => { 
        setCurrentUser(user); 
        setIsModalOpen(true); 
    };
    
    const handleCloseModal = () => { 
        setIsModalOpen(false); 
        setCurrentUser(null); 
    };
    
    const handleSuccess = () => { 
        handleReset(); 
        handleCloseModal(); 
    };

    // Pagination controls
    const paginate = (pageNumber: number) => setCurrentPage(pageNumber);
    const nextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
    const prevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

    // Generate page numbers for display
    const getPageNumbers = () => {
        const pageNumbers = [];
        const maxVisiblePages = 5;
        
        if (totalPages <= maxVisiblePages) {
            for (let i = 1; i <= totalPages; i++) {
                pageNumbers.push(i);
            }
        } else {
            let startPage = Math.max(currentPage - Math.floor(maxVisiblePages / 2), 1);
            let endPage = startPage + maxVisiblePages - 1;
            
            if (endPage > totalPages) {
                endPage = totalPages;
                startPage = Math.max(endPage - maxVisiblePages + 1, 1);
            }
            
            if (startPage > 1) {
                pageNumbers.push(1);
                if (startPage > 2) {
                    pageNumbers.push('...');
                }
            }
            
            for (let i = startPage; i <= endPage; i++) {
                pageNumbers.push(i);
            }
            
            if (endPage < totalPages) {
                if (endPage < totalPages - 1) {
                    pageNumbers.push('...');
                }
                pageNumbers.push(totalPages);
            }
        }
        
        return pageNumbers;
    };
    
    return (
        <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="sm:flex sm:items-center sm:justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">User Management</h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Administer all user accounts in the system.</p>
                    </div>
                    <div className="mt-4 sm:mt-0">
                        <button 
                            onClick={() => handleOpenModal()} 
                            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            <PlusIcon /> 
                            <span className="ml-2">Add User</span>
                        </button>
                    </div>
                </div>
                
                <div className="mb-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4">
                    <div className="flex items-end space-x-4">
                        <div className="flex-1">
                            <label htmlFor="search" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Live Search Users
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <SearchIcon />
                                </div>
                                <input
                                    type="text"
                                    id="search"
                                    placeholder="Start typing to search by name or email..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                                />
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={handleReset}
                            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                        >
                            Reset
                        </button>
                    </div>
                </div>
                
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md mb-6">
                        {error}
                    </div>
                )}
                
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead className="bg-gray-50 dark:bg-gray-700">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                {loading ? (
                                    <tr>
                                        <td colSpan={4} className="text-center p-8 text-gray-500">
                                            Loading users...
                                        </td>
                                    </tr>
                                ) : users.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="text-center p-8 text-gray-500">
                                            No users found.
                                        </td>
                                    </tr>
                                ) : (
                                    <AnimatePresence>
                                        {currentItems.map(user => (
                                            <UserTableRow 
                                                key={user._id} 
                                                user={user} 
                                                onEdit={handleOpenModal} 
                                                onRefresh={() => { /* Effect will handle refresh */ }} 
                                                getAuthHeaders={getAuthHeaders} 
                                            />
                                        ))}
                                    </AnimatePresence>
                                )}
                            </tbody>
                        </table>
                    </div>
                    
                    {/* Pagination Controls */}
                    {users.length > itemsPerPage && (
                        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                            <div className="flex-1 flex justify-between sm:hidden">
                                <button
                                    onClick={prevPage}
                                    disabled={currentPage === 1}
                                    className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-300 disabled:opacity-50"
                                >
                                    Previous
                                </button>
                                <button
                                    onClick={nextPage}
                                    disabled={currentPage === totalPages}
                                    className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-300 disabled:opacity-50"
                                >
                                    Next
                                </button>
                            </div>
                            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                                <div>
                                    <p className="text-sm text-gray-700 dark:text-gray-300">
                                        Showing <span className="font-medium">{indexOfFirstItem + 1}</span> to{' '}
                                        <span className="font-medium">{Math.min(indexOfLastItem, users.length)}</span> of{' '}
                                        <span className="font-medium">{users.length}</span> results
                                    </p>
                                </div>
                                <div>
                                    <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                                        <button
                                            onClick={prevPage}
                                            disabled={currentPage === 1}
                                            className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white dark:bg-gray-700 text-sm font-medium text-gray-500 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50"
                                        >
                                            <span className="sr-only">Previous</span>
                                            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                        
                                        {getPageNumbers().map((pageNumber, index) => (
                                            <React.Fragment key={index}>
                                                {pageNumber === '...' ? (
                                                    <span className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white dark:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300">
                                                        ...
                                                    </span>
                                                ) : (
                                                    <button
                                                        onClick={() => paginate(Number(pageNumber))}
                                                        className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                                                            currentPage === pageNumber
                                                                ? 'z-10 bg-indigo-50 dark:bg-indigo-900 border-indigo-500 text-indigo-600 dark:text-indigo-300'
                                                                : 'bg-white dark:bg-gray-700 border-gray-300 text-gray-500 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600'
                                                        }`}
                                                    >
                                                        {pageNumber}
                                                    </button>
                                                )}
                                            </React.Fragment>
                                        ))}
                                        
                                        <button
                                            onClick={nextPage}
                                            disabled={currentPage === totalPages}
                                            className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white dark:bg-gray-700 text-sm font-medium text-gray-500 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 disabled:opacity-50"
                                        >
                                            <span className="sr-only">Next</span>
                                            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                    </nav>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            
            <AnimatePresence>
                {isModalOpen && (
                    <UserFormModal 
                        user={currentUser} 
                        onClose={handleCloseModal} 
                        onSuccess={handleSuccess} 
                        getAuthHeaders={getAuthHeaders} 
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

// --- User Table Row Component ---
const UserTableRow: React.FC<{ 
    user: User; 
    onEdit: (user: User) => void; 
    onRefresh: () => void; 
    getAuthHeaders: () => any; 
}> = ({ user, onEdit, onRefresh, getAuthHeaders }) => {
    
    const handleToggleActivation = async () => {
        if (!confirm(`Are you sure you want to ${user.isActive ? 'deactivate' : 'activate'} this user?`)) return;
        try {
            await axios.put(
                `http://localhost:3001/users/${user._id}/toggle-activation`, 
                { isActive: !user.isActive }, 
                getAuthHeaders()
            );
            onRefresh();
        } catch (err) { 
            alert('Failed to update status.'); 
        }
    };
    
    const handleDelete = async () => {
        if (!confirm(`Are you sure you want to permanently delete user ${user.firstName}? This cannot be undone.`)) return;
        try {
            await axios.delete(
                `http://localhost:3001/users/${user._id}`, 
                getAuthHeaders()
            );
            onRefresh();
        } catch (err) { 
            alert('Failed to delete user.'); 
        }
    };

    const getRoleBadgeColor = (role: Role) => {
        switch(role) {
            case Role.Admin: return 'red';
            case Role.QualityManager: return 'amber';
            case Role.Auditor: return 'blue';
            default: return 'gray';
        }
    };
    
    return (
        <motion.tr 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            layout
        >
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                    {user.firstName} {user.lastName}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                    {user.email}
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <Badge color={getRoleBadgeColor(user.role)}>
                    {user.role}
                </Badge>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <button 
                    onClick={handleToggleActivation} 
                    className="w-24 text-center"
                >
                    {user.isActive ? (
                        <Badge color="green">Active</Badge>
                    ) : (
                        <Badge color="red">Inactive</Badge>
                    )}
                </button>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-4">
                <button 
                    onClick={() => onEdit(user)} 
                    className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-200"
                >
                    <EditIcon/>
                </button>
                <button 
                    onClick={handleDelete} 
                    className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-200"
                >
                    <TrashIcon/>
                </button>
            </td>
        </motion.tr>
    );
};

// --- User Form Modal Component ---
const UserFormModal: React.FC<{ 
    user: User | null; 
    onClose: () => void; 
    onSuccess: () => void; 
    getAuthHeaders: () => any; 
}> = ({ user, onClose, onSuccess, getAuthHeaders }) => {
    const isEditMode = Boolean(user);
    const [formData, setFormData] = useState({
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        email: user?.email || '',
        password: '',
        role: user?.role || Role.Employee,
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        try {
            if (isEditMode && user) {
                const { password, role, ...updateData } = formData;
                await axios.put(
                    `http://localhost:3001/users/${user._id}`, 
                    updateData, 
                    getAuthHeaders()
                );
                
                if (formData.role !== user.role) {
                    await axios.put(
                        `http://localhost:3001/users/${user._id}/role`, 
                        { role: formData.role }, 
                        getAuthHeaders()
                    );
                }
            } else {
                if (!formData.password) { 
                    setError('Password is required for new users.'); 
                    setIsSubmitting(false); 
                    return; 
                }
                
                const payload = {
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    email: formData.email,
                    password: formData.password,
                };
                
                let endpointSuffix = '';
                switch (formData.role) {
                    case Role.Employee: 
                        endpointSuffix = 'Employee'; 
                        break;
                    case Role.QualityManager: 
                        endpointSuffix = 'Quality_Manager'; 
                        break;
                    case Role.Auditor: 
                        endpointSuffix = 'Auditor'; 
                        break;
                    default:
                        setError(`Registration for role '${formData.role}' is not supported from this form.`);
                        setIsSubmitting(false);
                        return;
                }
                await axios.post(
                    `http://localhost:3001/users/register_${endpointSuffix}`, 
                    payload
                );
            }
            onSuccess();
        } catch (err: any) {
            setError(err.response?.data?.message || 'An error occurred. Please check the form and try again.');
        } finally {
            setIsSubmitting(false);
        }
    };
    
    return (
        <Modal isOpen={true} onClose={onClose} className="max-w-lg w-full">
            <form onSubmit={handleSubmit} className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    {isEditMode ? 'Edit User' : 'Add New User'}
                </h3>
                
                {error && (
                    <p className="text-red-500 text-sm mb-4 bg-red-100 p-3 rounded-md">{error}</p>
                )}
                
                <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">First Name</label>
                            <input
                                type="text" name="firstName" value={formData.firstName} onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Last Name</label>
                            <input
                                type="text" name="lastName" value={formData.lastName} onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                                required
                            />
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                        <input
                            type="email" name="email" value={formData.email} onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                            disabled={isEditMode}
                            required
                        />
                    </div>
                    
                    {!isEditMode && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
                            <input
                                type="password" name="password" value={formData.password} onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                                required={!isEditMode}
                            />
                        </div>
                    )}
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role</label>
                        <select
                            name="role" value={formData.role} onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                        >
                            {Object.values(Role)
                                .filter(r => r !== Role.Admin)
                                .map(r => (
                                    <option key={r} value={r}>{r}</option>
                                ))}
                        </select>
                    </div>
                </div>
                
                <div className="flex items-center justify-end gap-4 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <button
                        type="button" onClick={onClose}
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit" disabled={isSubmitting}
                        className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? 'Saving...' : 'Save'}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default UserManagement;