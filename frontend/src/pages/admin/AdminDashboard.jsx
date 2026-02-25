import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import userService from '../../services/userService';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalVendors: 0,
        systemHealth: 'Good'
    });
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const [selectedUser, setSelectedUser] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredUsers = users.filter(user =>
        (user.name && user.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (user.email && user.email.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    // ... (rest of the component)



    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const usersData = await userService.getAllUsers();
            setUsers(usersData);

            const vendorCount = usersData.filter(u => u.role?.toUpperCase() === 'VENDOR').length;
            const customerCount = usersData.filter(u => u.role?.toUpperCase() === 'USER').length;
            const adminCount = usersData.filter(u => u.role?.toUpperCase() === 'ADMIN').length;

            setStats({
                totalUsers: customerCount,
                totalVendors: vendorCount,
                totalAdmins: adminCount,
                totalAccounts: usersData.length
            });
        } catch (error) {
            console.error("Failed to load admin data", error);
        } finally {
            setLoading(false);
        }
    };

    const handleView = (user) => {
        setSelectedUser(user);
        setIsViewModalOpen(true);
    };

    const handleEdit = (user) => {
        setSelectedUser(user);
        setFormData({ ...user, password: '' }); // Don't show password, allow reset
        setIsEditModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await userService.deleteUser(id);
                loadData();
            } catch (error) {
                console.error("Failed to delete user", error);
                alert("Failed to delete user");
            }
        }
    };

    const handleDisable = async (id) => {
        try {
            await userService.toggleStatus(id);
            loadData();
        } catch (error) {
            console.error("Failed to toggle user status", error);
            alert("Failed to update user status");
        }
    };

    const handleUpdateUser = async (e) => {
        e.preventDefault();
        try {
            await userService.updateUser(selectedUser.id, formData);
            setIsEditModalOpen(false);
            loadData();
        } catch (error) {
            console.error("Failed to update user", error);
            if (error.response) {
                console.error("Error response:", error.response.data);
                console.error("Status:", error.response.status);
                alert(`Failed to update user: ${error.response.data.message || error.response.statusText}`);
            } else {
                alert("Failed to update user. Check console for details.");
            }
        }
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 pb-12">
            {/* Header Section with Gradient */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 pt-12 pb-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-center">
                        <div>
                            <motion.h1
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-4xl font-bold text-white mb-2 tracking-tight"
                            >
                                Admin Dashboard
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.1 }}
                                className="text-slate-300"
                            >
                                Overview of system performance and accounts
                            </motion.p>
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={loadData}
                            className="px-5 py-2.5 bg-white/10 backdrop-blur-md text-white rounded-xl hover:bg-white/20 transition-all border border-white/10 font-medium text-sm flex items-center gap-2"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                            Refresh Data
                        </motion.button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 border border-slate-100"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Total Customers</h3>
                            <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                            </div>
                        </div>
                        <p className="text-4xl font-bold text-slate-800">{stats.totalUsers}</p>
                        <div className="mt-2 text-xs text-green-600 flex items-center font-medium">
                            <span className="bg-green-100 px-1.5 py-0.5 rounded text-green-700 mr-2">+2.5%</span>
                            from last week
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 border border-slate-100"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Active Vendors</h3>
                            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                            </div>
                        </div>
                        <p className="text-4xl font-bold text-slate-800">{stats.totalVendors}</p>
                        <div className="mt-2 text-xs text-blue-600 flex items-center font-medium">
                            <span className="bg-blue-100 px-1.5 py-0.5 rounded text-blue-700 mr-2">New</span>
                            partners joined
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 border border-slate-100"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">System Admins</h3>
                            <div className="p-2 bg-orange-50 rounded-lg text-orange-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                            </div>
                        </div>
                        <p className="text-4xl font-bold text-slate-800">{stats.totalAdmins}</p>
                        <div className="mt-2 text-xs text-slate-500 font-medium">
                            <span className="text-slate-800 font-bold">{stats.totalAccounts}</span> total accounts
                        </div>
                    </motion.div>
                </div>

                {/* Users Table Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white rounded shadow-sm border border-slate-200 mt-6"
                >
                    <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center gap-2">
                        <svg className="w-5 h-5 text-slate-500" fill="currentColor" viewBox="0 0 20 20"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"></path></svg>
                        <h2 className="text-xl font-normal text-slate-700">User list</h2>
                    </div>

                    <div className="p-4">
                        {/* Controls */}
                        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
                            <div className="flex items-center text-slate-600 text-sm">
                                Show
                                <select className="mx-2 border border-slate-300 rounded px-2 py-1 focus:outline-none focus:border-slate-400">
                                    <option>10</option>
                                    <option>25</option>
                                    <option>50</option>
                                </select>
                                entries
                            </div>
                            <div className="flex items-center text-slate-600 text-sm w-full sm:w-auto">
                                Search:
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="ml-2 border border-slate-300 rounded px-2 py-1 focus:outline-none focus:border-blue-400 w-full sm:w-48"
                                />
                            </div>
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                                        <th className="px-4 py-3 font-semibold border-b border-slate-200 w-16">
                                            SL <span className="text-slate-400 text-xs">↕</span>
                                        </th>
                                        <th className="px-4 py-3 font-semibold border-b border-slate-200">
                                            Name <span className="text-slate-400 text-xs">↕</span>
                                        </th>
                                        <th className="px-4 py-3 font-semibold border-b border-slate-200">
                                            Role <span className="text-slate-400 text-xs">↕</span>
                                        </th>
                                        <th className="px-4 py-3 font-semibold border-b border-slate-200">
                                            Email address <span className="text-slate-400 text-xs">↕</span>
                                        </th>
                                        <th className="px-4 py-3 font-semibold border-b border-slate-200">
                                            Mobile <span className="text-slate-400 text-xs">↕</span>
                                        </th>
                                        <th className="px-4 py-3 font-semibold border-b border-slate-200">
                                            Status <span className="text-slate-400 text-xs">↕</span>
                                        </th>
                                        <th className="px-4 py-3 font-semibold border-b border-slate-200">
                                            Created <span className="text-slate-400 text-xs">↕</span>
                                        </th>
                                        <th className="px-4 py-3 font-semibold border-b border-slate-200 text-center">
                                            Action <span className="text-slate-400 text-xs">↕</span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredUsers.map((user, index) => (
                                        <tr key={user.id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'} hover:bg-slate-100 transition-colors border-b border-slate-100`}>
                                            <td className="px-4 py-3 text-slate-600">{index + 1}</td>
                                            <td className="px-4 py-3 font-medium text-slate-700">{user.name}</td>
                                            <td className="px-4 py-3">
                                                <span className={`px-2 py-0.5 text-xs rounded font-bold text-white ${user.role?.toUpperCase() === 'ADMIN' ? 'bg-orange-400' :
                                                    user.role?.toUpperCase() === 'VENDOR' ? 'bg-blue-400' : 'bg-slate-400'
                                                    }`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-slate-600">{user.email}</td>
                                            <td className="px-4 py-3 text-slate-800 font-mono text-xs">{user.phone || '-'}</td>
                                            <td className="px-4 py-3">
                                                <span className={`px-2 py-0.5 text-[10px] rounded font-bold text-white ${user.active ? 'bg-cyan-500' : 'bg-rose-500'}`}>
                                                    {user.active ? 'Active' : 'Disabled'}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-slate-500 text-xs">
                                                {new Date(user.createdAt || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' })}
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex justify-center gap-1">
                                                    <button onClick={() => handleView(user)} className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded text-xs font-bold transition-colors">View</button>
                                                    <button onClick={() => handleEdit(user)} className="bg-teal-500 hover:bg-teal-600 text-white px-2 py-1 rounded text-xs font-bold transition-colors">Edit</button>
                                                    <button onClick={() => handleDelete(user.id)} className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-xs font-bold transition-colors">Remove</button>
                                                    <button onClick={() => handleDisable(user.id)} className={`${user.active ? 'bg-yellow-400 hover:bg-yellow-500' : 'bg-slate-500 hover:bg-slate-600'} text-white px-2 py-1 rounded text-xs font-bold transition-colors w-16`}>{user.active ? 'Disable' : 'Enable'}</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="flex flex-col sm:flex-row justify-between items-center mt-4 text-sm text-slate-600">
                            <div>Showing 1 to {users.length} of {users.length} entries</div>
                            <div className="flex gap-1 mt-2 sm:mt-0">
                                <button className="px-3 py-1 border border-slate-300 rounded hover:bg-slate-100 disabled:opacity-50">Previous</button>
                                <button className="px-3 py-1 bg-blue-500 text-white border border-blue-500 rounded">1</button>
                                <button className="px-3 py-1 border border-slate-300 rounded hover:bg-slate-100 disabled:opacity-50">Next</button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
            {/* View Modal */}
            {isViewModalOpen && selectedUser && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-slate-800">User Details</h2>
                            <button onClick={() => setIsViewModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-slate-50 p-4 rounded-xl space-y-3">
                                <div className="flex justify-between border-b border-slate-200 pb-2">
                                    <span className="font-semibold text-slate-600">Name</span>
                                    <span className="text-slate-800">{selectedUser.name}</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-200 pb-2">
                                    <span className="font-semibold text-slate-600">Email</span>
                                    <span className="text-slate-800">{selectedUser.email}</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-200 pb-2">
                                    <span className="font-semibold text-slate-600">Role</span>
                                    <span className={`px-2 py-0.5 text-xs rounded font-bold text-white ${selectedUser.role?.toUpperCase() === 'ADMIN' ? 'bg-orange-400' : selectedUser.role?.toUpperCase() === 'VENDOR' ? 'bg-blue-400' : 'bg-slate-400'}`}>
                                        {selectedUser.role}
                                    </span>
                                </div>
                                <div className="flex justify-between border-b border-slate-200 pb-2">
                                    <span className="font-semibold text-slate-600">Phone</span>
                                    <span className="text-slate-800 font-mono">{selectedUser.phone || '-'}</span>
                                </div>
                                <div className="flex justify-between pt-1">
                                    <span className="font-semibold text-slate-600">Status</span>
                                    <span className={`px-2 py-0.5 text-xs rounded font-bold text-white ${selectedUser.active ? 'bg-cyan-500' : 'bg-red-500'}`}>
                                        {selectedUser.active ? 'Active' : 'Disabled'}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <button onClick={() => setIsViewModalOpen(false)} className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 font-medium transition-colors">Close</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Modal */}
            {isEditModalOpen && selectedUser && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-slate-800">Edit User</h2>
                            <button onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>
                        <form onSubmit={handleUpdateUser}>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                                    <input
                                        type="text"
                                        value={formData.name || ''}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full rounded-xl border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2.5 bg-slate-50 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                                    <input
                                        type="email"
                                        value={formData.email || ''}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full rounded-xl border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2.5 bg-slate-50 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                                    <select
                                        value={formData.role || ''}
                                        onChange={e => setFormData({ ...formData, role: e.target.value })}
                                        className="w-full rounded-xl border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2.5 bg-slate-50 transition-colors"
                                    >
                                        <option value="USER">USER</option>
                                        <option value="VENDOR">VENDOR</option>
                                        <option value="ADMIN">ADMIN</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                                    <input
                                        type="text"
                                        value={formData.phone || ''}
                                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full rounded-xl border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2.5 bg-slate-50 transition-colors"
                                    />
                                </div>
                            </div>
                            <div className="mt-8 flex justify-end gap-3">
                                <button type="button" onClick={() => setIsEditModalOpen(false)} className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 font-medium transition-colors">Cancel</button>
                                <button type="submit" className="px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium transition-colors shadow-lg shadow-blue-200">Save Changes</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
