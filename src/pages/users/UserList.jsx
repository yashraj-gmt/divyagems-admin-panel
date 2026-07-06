import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { RefreshCw, X, Users } from 'lucide-react';
import SearchInput from '../../components/common/SearchInput';
import UserTable from '../../components/users/UserTable';
import UserDetailDrawer from '../../components/users/UserDetailDrawer';
import Pagination from '../../components/common/Pagination';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import useToast from '../../hooks/useToast';
import { userService } from '../../services/userService';
import { cn } from '../../utils/classNames';

export default function UserList() {
  const { addToast } = useToast();
  const [users, setUsers] = useState([]);
  const [totalElements, setTotalElements] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Pagination State
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Sorting State
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortDir, setSortDir] = useState('desc');

  // Filtering States
  const [search, setSearch] = useState('');
  const [isActive, setIsActive] = useState('');

  // Selected User drawer state
  const [selectedUser, setSelectedUser] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Toggle Active states
  const [userToToggle, setUserToToggle] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const hasActiveFilters = useMemo(() => {
    return !!(search || isActive);
  }, [search, isActive]);

  // Load users from service
  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await userService.getAll({
        page,
        limit: pageSize,
        sortBy,
        sortDir,
        search,
        isActive
      });
      setUsers(data.items);
      setTotalElements(data.totalItems);
    } catch {
      addToast('Failed to load users list', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [page, pageSize, sortBy, sortDir, search, isActive, addToast]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Handle single filter change
  const handleFilterChange = useCallback((setter, value) => {
    setter(value);
    setPage(1);
  }, []);

  const handleClearFilters = () => {
    setSearch('');
    setIsActive('');
    setPage(1);
    addToast('Filters cleared', 'success');
  };

  // Sort Trigger
  const handleSort = (field) => {
    if (sortBy === field) {
      setSortDir(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortDir('desc');
    }
    setPage(1);
  };

  // View drawer handler
  const handleViewUser = (user) => {
    setSelectedUser(user);
    setIsDrawerOpen(true);
  };

  // Close drawer
  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setSelectedUser(null);
  };

  // Toggle Active trigger from row or drawer
  const handleToggleActiveClick = (user) => {
    setUserToToggle(user);
    setIsConfirmOpen(true);
  };

  // Toggle Confirm handler
  const handleToggleConfirm = async () => {
    if (!userToToggle) return;
    try {
      const updated = await userService.toggleActiveStatus(userToToggle.id);
      
      addToast(
        updated.isActive ? 'User activated successfully' : 'User deactivated successfully',
        'success'
      );
      
      // Update drawer details if drawer is showing the same user
      if (selectedUser && selectedUser.id === updated.id) {
        setSelectedUser(updated);
      }
      
      await fetchUsers();
    } catch (err) {
      addToast(err.message || 'Operation failed', 'error');
    } finally {
      setIsConfirmOpen(false);
      setUserToToggle(null);
    }
  };

  // Compute messages for Active status Confirm dialog
  const confirmTitle = useMemo(() => {
    if (!userToToggle) return '';
    const name = `${userToToggle.firstName} ${userToToggle.lastName}`;
    return userToToggle.isActive ? `Deactivate ${name}?` : `Activate ${name}?`;
  }, [userToToggle]);

  const confirmMessage = useMemo(() => {
    if (!userToToggle) return '';
    return userToToggle.isActive 
      ? 'Are you sure you want to deactivate this user? This will immediately revoke all their active sessions.'
      : 'Are you sure you want to activate this user? They will be able to log in to their account again.';
  }, [userToToggle]);

  const confirmVariant = useMemo(() => {
    if (!userToToggle) return 'danger';
    return userToToggle.isActive ? 'danger' : 'primary';
  }, [userToToggle]);

  return (
    <div className="space-y-6 max-w-none p-1.5 sm:p-6 pb-12">
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-admin-text-primary tracking-tight">Users</h1>
          <p className="text-sm text-admin-text-secondary mt-1">
            View user profiles, search accounts, and manage active system privileges.
          </p>
        </div>
      </div>

      {/* FILTER BAR SECTION */}
      <div className="bg-white p-4 rounded-xl border border-admin-border shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex-1 w-full md:max-w-md">
          <SearchInput
            value={search}
            onChange={(val) => handleFilterChange(setSearch, val)}
            placeholder="Search by name or email..."
          />
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Status select dropdown */}
          <div className="w-full md:w-48">
            <select
              value={isActive}
              onChange={(e) => handleFilterChange(setIsActive, e.target.value)}
              className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">All Statuses</option>
              <option value="true">Active Only</option>
              <option value="false">Inactive Only</option>
            </select>
          </div>

          <button
            type="button"
            onClick={fetchUsers}
            className="p-2 rounded-lg border border-admin-border hover:bg-admin-bg text-admin-text-secondary hover:text-admin-text-primary transition-colors cursor-pointer"
            title="Reload users list"
          >
            <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
          </button>

          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              className="inline-flex items-center gap-1 px-3 py-2 border border-admin-border bg-white text-admin-text-secondary hover:text-admin-text-primary text-sm font-semibold rounded-lg shadow-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <X className="h-4 w-4" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* TABLE SECTION */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div 
              key={i} 
              className="animate-pulse bg-white border border-admin-border rounded-xl p-5 flex justify-between items-center shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 bg-gray-200 rounded-full" />
                <div className="space-y-2">
                  <div className="h-4 w-28 bg-gray-250 rounded" />
                  <div className="h-3 w-40 bg-gray-205 rounded" />
                </div>
              </div>
              <div className="h-8 bg-gray-200 rounded w-20" />
            </div>
          ))}
        </div>
      ) : users.length > 0 ? (
        <div className="space-y-4">
          <UserTable
            users={users}
            sortBy={sortBy}
            sortDir={sortDir}
            onSort={handleSort}
            onView={handleViewUser}
            onToggleActive={handleToggleActiveClick}
          />
          <Pagination
            page={page}
            pageSize={pageSize}
            totalElements={totalElements}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
          />
        </div>
      ) : (
        /* EMPTY STATE RENDER */
        <div className="text-center py-16 bg-white rounded-xl border border-admin-border shadow-sm max-w-none flex flex-col items-center">
          <div className="rounded-full bg-admin-brand-light p-4 text-admin-brand mb-4">
            <Users className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-bold text-admin-text-primary">
            {hasActiveFilters ? 'No users match your filters' : 'No users registered'}
          </h3>
          <p className="text-sm text-admin-text-secondary max-w-sm mt-1 mb-6">
            {hasActiveFilters 
              ? 'Try modifying your search text or toggling different status dropdown criteria.'
              : 'User accounts created on the storefront will appear listed here.'
            }
          </p>
          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              className="inline-flex items-center gap-2 rounded-lg bg-admin-brand hover:bg-admin-brand/90 text-white font-semibold text-sm px-5 py-2.5 shadow cursor-pointer"
            >
              Clear Filters
            </button>
          )}
        </div>
      )}

      {/* USER PROFILE DETAILS DRAWER */}
      <UserDetailDrawer
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        user={selectedUser}
        onToggleActive={handleToggleActiveClick}
      />

      {/* ACTIVATE/DEACTIVATE CONFIRMATION DIALOG */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => {
          setIsConfirmOpen(false);
          setUserToToggle(null);
        }}
        onConfirm={handleToggleConfirm}
        title={confirmTitle}
        message={confirmMessage}
        confirmText={userToToggle?.isActive ? 'Deactivate' : 'Activate'}
        variant={confirmVariant}
      />
    </div>
  );
}
