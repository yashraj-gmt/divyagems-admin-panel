import React, { useState, useEffect, useMemo } from 'react';
import { 
  Camera, 
  Copy, 
  Check, 
  Lock, 
  User as UserIcon, 
  CheckCircle2, 
  X, 
  RefreshCw,
  Eye,
  EyeOff,
  AlertTriangle
} from 'lucide-react';
import Input from '../components/common/Input';
import FileUploader from '../components/common/FileUploader';
import useToast from '../hooks/useToast';
import { userService } from '../services/userService';
import { cn } from '../utils/classNames';

export default function Profile() {
  const { addToast } = useToast();
  
  const [activeTab, setActiveTab] = useState('details'); // 'details' | 'password'
  const [profile, setProfile] = useState(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);

  // Profile Form States
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [alternatePhone, setAlternatePhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [altPhoneError, setAltPhoneError] = useState('');
  const [isSavingDetails, setIsSavingDetails] = useState(false);

  // Avatar Upload States
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // Change Password States
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmError, setConfirmError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordSuccessMsg, setPasswordSuccessMsg] = useState('');

  // Fetch current user details
  const fetchProfile = async () => {
    setIsLoadingProfile(true);
    try {
      const data = await userService.getCurrentProfile();
      setProfile(data);
      
      // Populate fields
      setFirstName(data.firstName || '');
      setLastName(data.lastName || '');
      setPhone(data.phone || '');
      setAlternatePhone(data.alternatePhone || '');
    } catch {
      addToast('Failed to load profile details', 'error');
    } finally {
      setIsLoadingProfile(false);
    }
  };

  useEffect(() => {
    fetchProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Form dirty checks (Save button stays greyed out until something changes)
  const isFormDirty = useMemo(() => {
    if (!profile) return false;
    return (
      firstName.trim() !== (profile.firstName || '') ||
      lastName.trim() !== (profile.lastName || '') ||
      phone.trim() !== (profile.phone || '') ||
      alternatePhone.trim() !== (profile.alternatePhone || '')
    );
  }, [profile, firstName, lastName, phone, alternatePhone]);

  // Phone Validation Regex: 10-digit Indian pattern ^[6-9]\d{9}$
  const indianPhoneRegex = /^[6-9]\d{9}$/;

  const handlePhoneBlur = () => {
    if (phone && !indianPhoneRegex.test(phone)) {
      setPhoneError('Please provide a valid 10-digit Indian mobile number');
    } else {
      setPhoneError('');
    }
  };

  const handleAltPhoneBlur = () => {
    if (alternatePhone && !indianPhoneRegex.test(alternatePhone)) {
      setAltPhoneError('Please provide a valid 10-digit Indian mobile number');
    } else {
      setAltPhoneError('');
    }
  };

  // Submit Details
  const handleSaveDetails = async (e) => {
    e.preventDefault();
    if (phoneError || altPhoneError) return;

    setIsSavingDetails(true);
    try {
      const updated = await userService.updateProfile({
        firstName,
        lastName,
        phone,
        alternatePhone
      });
      setProfile(updated);
      addToast('Profile updated successfully', 'success');
    } catch {
      addToast('Failed to update profile details', 'error');
    } finally {
      setIsSavingDetails(false);
    }
  };

  // Copy Account ID
  const handleCopyId = (id) => {
    navigator.clipboard.writeText(id);
    addToast('Account ID copied to clipboard', 'success');
  };

  // Avatar Selection Trigger
  const handleFileSelect = (files) => {
    if (files && files[0]) {
      const file = files[0];
      if (file.size > 10 * 1024 * 1024) {
        addToast('File exceeds 10 MB limit', 'error');
        return;
      }
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  // Upload Avatar trigger
  const handleUploadAvatar = async () => {
    if (!previewUrl) return;
    setIsUploadingImage(true);
    try {
      const updated = await userService.updateProfileImage(previewUrl);
      setProfile(updated);
      addToast('Profile picture updated', 'success');
      setIsUploadModalOpen(false);
      setSelectedFile(null);
      setPreviewUrl('');
    } catch {
      addToast('Failed to upload profile picture', 'error');
    } finally {
      setIsUploadingImage(false);
    }
  };

  // Live Password Strength calculations (visual segments)
  const newPasswordStrength = useMemo(() => {
    if (!newPassword) return { score: 0, label: '', color: 'bg-gray-200' };
    let score = 0;
    const hasUpper = /[A-Z]/.test(newPassword);
    const hasNum = /[0-9]/.test(newPassword);
    
    if (newPassword.length >= 6) score = 1;
    if (newPassword.length >= 6 && (hasUpper || hasNum)) score = 2;
    if (newPassword.length >= 8 && hasUpper && hasNum) score = 3;

    if (score === 1) return { score: 1, label: 'Weak', color: 'bg-admin-danger' };
    if (score === 2) return { score: 2, label: 'Medium', color: 'bg-amber-500' };
    if (score === 3) return { score: 3, label: 'Strong', color: 'bg-admin-success' };
    return { score: 1, label: 'Weak', color: 'bg-admin-danger' };
  }, [newPassword]);

  // Match checks for Change Password
  const handleConfirmPasswordBlur = () => {
    if (confirmNewPassword && newPassword !== confirmNewPassword) {
      setConfirmError('Passwords do not match');
    } else {
      setConfirmError('');
    }
  };

  // Submit Password update
  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccessMsg('');

    const newPassValid = newPassword.length >= 8 && /[A-Z]/.test(newPassword) && /[0-9]/.test(newPassword);
    if (!newPassValid) {
      setPasswordError('New password does not meet safety requirements.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setConfirmError('Passwords do not match');
      return;
    }

    setIsChangingPassword(true);
    try {
      await userService.changePassword(currentPassword, newPassword);
      addToast('Password changed successfully', 'success');
      setPasswordSuccessMsg('Password changed successfully. You may need to sign in again on your other devices.');
      
      // Clear fields
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setPasswordError(err.message || 'Current password is incorrect.');
    } finally {
      setIsChangingPassword(false);
    }
  };

  const isPasswordFormValid = 
    currentPassword && 
    newPassword.length >= 8 && 
    confirmPassword && 
    newPassword === confirmPassword && 
    !confirmError;

  if (isLoadingProfile || !profile) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <RefreshCw className="h-8 w-8 text-admin-brand animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-none p-1.5 sm:p-6 pb-12">
      {/* HEADER SECTION */}
      <div>
        <div className="text-xxs font-semibold text-admin-text-disabled uppercase tracking-wider mb-1">
          Settings
        </div>
        <h1 className="text-2xl font-bold text-admin-text-primary tracking-tight">My Profile</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* IDENTITY COLUMN HEADER (SHARED) */}
        <div className="col-span-1 bg-white border border-admin-border rounded-2xl p-6 flex flex-col items-center text-center shadow-sm h-fit space-y-4">
          
          {/* Avatar box */}
          <div 
            onClick={() => setIsUploadModalOpen(true)}
            className="relative group h-24 w-24 rounded-full overflow-hidden cursor-pointer shadow border-4 border-white bg-admin-brand-light flex items-center justify-center flex-shrink-0 select-none transition-transform hover:scale-102"
            title="Change profile picture"
          >
            {profile.profileImageUrl ? (
              <img 
                src={profile.profileImageUrl} 
                alt="Profile Avatar" 
                className="h-full w-full object-cover transition-opacity group-hover:opacity-75"
              />
            ) : (
              <div className="text-admin-brand font-extrabold text-3xl transition-opacity group-hover:opacity-75">
                {profile.firstName?.charAt(0).toUpperCase()}{profile.lastName?.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="h-6 w-6 text-white" />
            </div>
          </div>

          {/* Name & Email */}
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-admin-text-primary">
              {profile.firstName} {profile.lastName}
            </h2>
            <p className="text-xs text-admin-text-secondary select-all truncate max-w-[190px]">
              {profile.email}
            </p>
          </div>

          {/* Badges block */}
          <div className="flex flex-col gap-2 w-full pt-2 border-t border-admin-border/60">
            <div className="flex justify-between items-center text-xxs font-medium text-admin-text-secondary">
              <span>Admin Role:</span>
              <span className="font-bold text-admin-brand bg-admin-brand-light px-2 py-0.5 rounded-full uppercase">
                {profile.roles.includes('ADMIN') ? 'Admin' : 'Staff'}
              </span>
            </div>
            
            <div className="flex justify-between items-center text-xxs font-medium text-admin-text-secondary">
              <span>Email Status:</span>
              {profile.isEmailVerified ? (
                <span className="inline-flex items-center gap-0.5 text-admin-success bg-admin-success-bg px-2 py-0.5 rounded-full font-bold">
                  <Check className="h-3 w-3" />
                  Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-0.5 text-admin-danger bg-admin-danger-bg px-2 py-0.5 rounded-full font-bold">
                  Unverified
                </span>
              )}
            </div>

            <div className="flex justify-between items-center text-xxs font-medium text-admin-text-secondary">
              <span>Status:</span>
              <span className="text-admin-success bg-admin-success-bg px-2 py-0.5 rounded-full font-bold">
                Active
              </span>
            </div>
          </div>
        </div>

        {/* TABS CONTAINER COLUMN */}
        <div className="col-span-3 bg-white border border-admin-border rounded-2xl shadow-sm overflow-hidden flex flex-col">
          
          {/* Tabs bar */}
          <div className="flex border-b border-admin-border bg-gray-50/70">
            <button
              onClick={() => setActiveTab('details')}
              className={cn(
                "px-6 py-4 text-sm font-bold border-b-2 transition-all cursor-pointer flex items-center gap-2",
                activeTab === 'details'
                  ? "border-admin-brand text-admin-brand bg-white"
                  : "border-transparent text-admin-text-secondary hover:text-admin-text-primary"
              )}
            >
              <UserIcon className="h-4 w-4" />
              <span>Profile Details</span>
            </button>

            <button
              onClick={() => setActiveTab('password')}
              className={cn(
                "px-6 py-4 text-sm font-bold border-b-2 transition-all cursor-pointer flex items-center gap-2",
                activeTab === 'password'
                  ? "border-admin-brand text-admin-brand bg-white"
                  : "border-transparent text-admin-text-secondary hover:text-admin-text-primary"
              )}
            >
              <Lock className="h-4 w-4" />
              <span>Change Password</span>
            </button>
          </div>

          {/* TAB 1: PROFILE DETAILS FORM */}
          {activeTab === 'details' && (
            <form onSubmit={handleSaveDetails} className="p-6 space-y-6 flex-1 flex flex-col justify-between">
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="First Name"
                    id="profile-firstname"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />

                  <Input
                    label="Last Name"
                    id="profile-lastname"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Input
                      label="Phone Number"
                      id="profile-phone"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (phoneError) setPhoneError('');
                      }}
                      onBlur={handlePhoneBlur}
                      required
                    />
                    {phoneError && (
                      <p className="text-xxs text-admin-danger font-bold">{phoneError}</p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <Input
                      label="Alternate Phone Number"
                      id="profile-alt-phone"
                      value={alternatePhone}
                      onChange={(e) => {
                        setAlternatePhone(e.target.value);
                        if (altPhoneError) setAltPhoneError('');
                      }}
                      onBlur={handleAltPhoneBlur}
                    />
                    {altPhoneError && (
                      <p className="text-xxs text-admin-danger font-bold">{altPhoneError}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Account properties reference row & Footer Submit */}
              <div className="pt-6 border-t border-admin-border mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                
                {/* Account ID / Date references */}
                <div className="space-y-1 text-xxs text-admin-text-secondary font-medium">
                  <div className="flex items-center gap-1">
                    <span>Account ID:</span>
                    <code className="font-mono bg-gray-50 border border-admin-border px-1.5 py-0.5 rounded text-admin-text-primary font-bold">
                      {profile.id}
                    </code>
                    <button
                      type="button"
                      onClick={() => handleCopyId(profile.id)}
                      className="p-1 text-admin-text-disabled hover:text-admin-text-secondary transition-colors focus:outline-none cursor-pointer"
                      title="Copy Account ID"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div>
                    Member since: <span className="font-bold text-admin-text-primary">{new Date(profile.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Save button */}
                <button
                  type="submit"
                  disabled={!isFormDirty || isSavingDetails || phoneError || altPhoneError}
                  className="inline-flex items-center justify-center gap-1.5 h-11 px-6 bg-admin-brand hover:bg-admin-brand/90 text-white rounded-lg text-sm font-bold shadow transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSavingDetails && <RefreshCw className="h-4 w-4 animate-spin" />}
                  <span>Save Changes</span>
                </button>
              </div>

            </form>
          )}

          {/* TAB 2: CHANGE PASSWORD FORM */}
          {activeTab === 'password' && (
            <form onSubmit={handleChangePassword} className="p-6 space-y-6 flex-1 flex flex-col justify-between">
              
              <div className="space-y-4">
                
                {passwordSuccessMsg && (
                  <div className="p-4 bg-admin-success-bg border border-admin-success/15 rounded-xl text-admin-success text-xs font-bold leading-relaxed flex items-start gap-2 animate-in fade-in duration-200">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                    <div>{passwordSuccessMsg}</div>
                  </div>
                )}

                {passwordError && (
                  <div className="p-4 bg-admin-danger-bg border border-admin-danger/10 rounded-xl text-admin-danger text-xs font-bold leading-relaxed flex items-start gap-2 animate-in fade-in duration-200">
                    <AlertTriangle className="h-5 w-5 flex-shrink-0" />
                    <div>{passwordError}</div>
                  </div>
                )}

                {/* Current password */}
                <div className="space-y-1.5">
                  <label htmlFor="current-password" className="block text-sm font-medium text-gray-700">
                    Current Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative max-w-md">
                    <input
                      id="current-password"
                      type={showCurrent ? 'text' : 'password'}
                      value={currentPassword}
                      onChange={(e) => {
                        setCurrentPassword(e.target.value);
                        if (passwordError) setPasswordError('');
                      }}
                      placeholder="••••••••"
                      required
                      className="block w-full rounded-lg border border-gray-300 bg-white pl-3 pr-10 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrent(!showCurrent)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-admin-text-disabled hover:text-admin-text-secondary focus:outline-none cursor-pointer"
                    >
                      {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* New password */}
                <div className="space-y-1.5">
                  <label htmlFor="profile-new-password" className="block text-sm font-medium text-gray-700">
                    New Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative max-w-md">
                    <input
                      id="profile-new-password"
                      type={showNew ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => {
                        setNewPassword(e.target.value);
                        if (passwordError) setPasswordError('');
                      }}
                      placeholder="••••••••"
                      required
                      className="block w-full rounded-lg border border-gray-300 bg-white pl-3 pr-10 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNew(!showNew)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-admin-text-disabled hover:text-admin-text-secondary focus:outline-none cursor-pointer"
                    >
                      {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  
                  <p className="text-xxs text-admin-text-secondary font-medium">
                    Must contain at least 8 characters, one uppercase letter, and one number.
                  </p>

                  {/* Password strength segments */}
                  {newPassword && (
                    <div className="space-y-1.5 max-w-md pt-1">
                      <div className="flex justify-between items-center text-xxs font-semibold">
                        <span className="text-admin-text-secondary">Password Strength:</span>
                        <span className={cn(
                          newPasswordStrength.score === 1 && "text-admin-danger",
                          newPasswordStrength.score === 2 && "text-amber-500",
                          newPasswordStrength.score === 3 && "text-admin-success"
                        )}>
                          {newPasswordStrength.label}
                        </span>
                      </div>
                      <div className="flex gap-1 h-1.5 w-full">
                        {[1, 2, 3].map((val) => (
                          <div
                            key={val}
                            className={cn(
                              "h-full flex-1 rounded transition-colors",
                              val <= newPasswordStrength.score ? newPasswordStrength.color : "bg-gray-150"
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm password */}
                <div className="space-y-1.5">
                  <label htmlFor="confirm-new-password" className="block text-sm font-medium text-gray-700">
                    Confirm New Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative max-w-md">
                    <input
                      id="confirm-new-password"
                      type={showConfirm ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        if (confirmError) setConfirmError('');
                      }}
                      onBlur={handleConfirmPasswordBlur}
                      placeholder="••••••••"
                      required
                      className={cn(
                        "block w-full rounded-lg border bg-white pl-3 pr-10 py-2 text-sm focus:outline-none focus:ring-1",
                        confirmError 
                          ? "border-admin-danger focus:border-admin-danger focus:ring-admin-danger/55" 
                          : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-admin-text-disabled hover:text-admin-text-secondary focus:outline-none cursor-pointer"
                    >
                      {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {confirmError && (
                    <p className="text-xxs text-admin-danger font-bold mt-1">{confirmError}</p>
                  )}
                </div>

              </div>

              {/* Submit footer */}
              <div className="pt-6 border-t border-admin-border mt-8 flex justify-end">
                <button
                  type="submit"
                  disabled={!isPasswordFormValid || isChangingPassword}
                  className="inline-flex items-center justify-center gap-1.5 h-11 px-6 border-2 border-admin-danger text-admin-danger hover:bg-admin-danger-bg rounded-lg text-sm font-bold transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isChangingPassword && <RefreshCw className="h-4 w-4 animate-spin" />}
                  <span>Change Password</span>
                </button>
              </div>

            </form>
          )}

        </div>

      </div>

      {/* AVATAR FILE UPLOADER MODAL */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm" 
            onClick={() => {
              if (!isUploadingImage) {
                setIsUploadModalOpen(false);
                setSelectedFile(null);
                setPreviewUrl('');
              }
            }} 
          />

          <div className="relative bg-white rounded-2xl border border-admin-border shadow-xl max-w-md w-full overflow-hidden transform transition-all z-10 p-6 space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-admin-text-primary">
                Update Profile Picture
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsUploadModalOpen(false);
                  setSelectedFile(null);
                  setPreviewUrl('');
                }}
                disabled={isUploadingImage}
                className="text-admin-text-secondary hover:text-admin-text-primary p-1 rounded-lg hover:bg-admin-bg transition-colors disabled:opacity-45"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {previewUrl ? (
              /* Preview Selected Image */
              <div className="flex flex-col items-center space-y-4 py-2">
                <div className="h-32 w-32 rounded-full overflow-hidden border-4 border-admin-brand/20 shadow">
                  <img src={previewUrl} alt="Preview Avatar" className="h-full w-full object-cover" />
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-admin-text-primary truncate max-w-[280px]">
                    {selectedFile?.name}
                  </p>
                  <p className="text-xxs text-admin-text-secondary font-mono mt-0.5">
                    {(selectedFile?.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
                
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFile(null);
                    setPreviewUrl('');
                  }}
                  disabled={isUploadingImage}
                  className="text-xxs text-admin-danger hover:underline font-bold disabled:opacity-45"
                >
                  Remove & Choose Another
                </button>
              </div>
            ) : (
              /* FileUploader Drag-Drop grid */
              <FileUploader 
                onFileSelect={handleFileSelect} 
                className="py-10"
              />
            )}

            <div className="flex items-center justify-between text-xxs text-admin-text-secondary font-medium">
              <span>Accepts PNG, JPG, JPEG, WEBP</span>
              <span>Max size: 10 MB</span>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-3 border-t border-admin-border/60">
              <button
                type="button"
                onClick={() => {
                  setIsUploadModalOpen(false);
                  setSelectedFile(null);
                  setPreviewUrl('');
                }}
                disabled={isUploadingImage}
                className="px-4 py-2 border border-admin-border hover:bg-admin-bg text-admin-text-secondary hover:text-admin-text-primary rounded-lg text-sm font-semibold transition-colors disabled:opacity-45"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleUploadAvatar}
                disabled={!previewUrl || isUploadingImage}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-admin-brand hover:bg-admin-brand/90 text-white rounded-lg text-sm font-bold shadow transition-colors disabled:opacity-50"
              >
                {isUploadingImage && <RefreshCw className="h-4 w-4 animate-spin" />}
                <span>Upload</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
