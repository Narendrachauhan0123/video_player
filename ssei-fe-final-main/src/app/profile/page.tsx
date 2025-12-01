"use client"
import HeaderWithMarquee from '@components/nav-marque';
import React, { useState, useEffect } from 'react';
import { useAuthStore, IExtendedUserProfile } from 'utils/auth';
import { getUserProfile, updateUserProfile } from 'api/user-profile';
import Image from 'next/image';
import { getMarque, INotice } from 'api/home';

export default function ProfileUI() {
    const { siteInfo, token } = useAuthStore();
    const [userProfile, setUserProfile] = useState<IExtendedUserProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [marque, setMarque] = useState<INotice[]>([]);
    
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        email: '',
        phone1: '',
        city: '',
        country: '',
        collegeName: '',
        graduationYear: '',
        isWorking: 'no',
        companyName: '',
        designation: '',
        dateOfBirth: '',
        yearsOfExperience: ''
    });

    useEffect(() => {
        const fetchMarque = async () => {
            try {
                const marqueData = await getMarque();
                setMarque(marqueData || []);
            } catch (error) {
                console.error('Error fetching marquee:', error);
                setMarque([]);
            }
        };
        fetchMarque();
    }, []);

    useEffect(() => {
        const fetchUserProfile = async () => {
            if (!siteInfo?.userid || !token) {
                setIsLoading(false);
                return;
            }

            try {
                const profile = await getUserProfile(siteInfo.userid, token);
                setUserProfile(profile);
                
                // Extract custom fields
                const customFields = profile.customfields || [];
                const getCustomField = (shortname: string) => {
                    const field = customFields.find(f => f.shortname === shortname);
                    return field?.value || '';
                };

                setFormData({
                    firstname: profile.firstname || '',
                    lastname: profile.lastname || '',
                    email: profile.email || '',
                    phone1: profile.phone1 || '',
                    city: profile.city || '',
                    country: profile.country || '',
                    collegeName: getCustomField('college_name'),
                    graduationYear: getCustomField('graduation_year'),
                    isWorking: getCustomField('is_working') || 'no',
                    companyName: getCustomField('company_name'),
                    designation: getCustomField('designation'),
                    dateOfBirth: getCustomField('date_of_birth'),
                    yearsOfExperience: getCustomField('years_experience')
                });
                
                setIsLoading(false);
            } catch (err: any) {
                console.error('Error fetching profile:', err);
                setError(err.message || 'Failed to load profile');
                setIsLoading(false);
            }
        };

        fetchUserProfile();
    }, [siteInfo, token]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = async () => {
        if (!siteInfo?.userid || !token) return;

        setIsSaving(true);
        setError(null);
        setSuccessMessage(null);

        try {
            await updateUserProfile(siteInfo.userid, token, {
                firstname: formData.firstname,
                lastname: formData.lastname,
                email: formData.email,
                phone1: formData.phone1,
                city: formData.city,
                country: formData.country,
                customfields: [
                    { type: 'college_name', value: formData.collegeName },
                    { type: 'graduation_year', value: formData.graduationYear },
                    { type: 'is_working', value: formData.isWorking },
                    { type: 'company_name', value: formData.companyName },
                    { type: 'designation', value: formData.designation },
                    { type: 'date_of_birth', value: formData.dateOfBirth },
                    { type: 'years_experience', value: formData.yearsOfExperience }
                ]
            });

            setSuccessMessage('Profile updated successfully!');
            setIsEditing(false);
            
            // Refresh profile data
            const updatedProfile = await getUserProfile(siteInfo.userid, token);
            setUserProfile(updatedProfile);
            
            setTimeout(() => setSuccessMessage(null), 3000);
        } catch (err: any) {
            console.error('Error saving profile:', err);
            setError(err.message || 'Failed to save profile');
        } finally {
            setIsSaving(false);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        setError(null);
        // Reset form data to original values
        if (userProfile) {
            const customFields = userProfile.customfields || [];
            const getCustomField = (shortname: string) => {
                const field = customFields.find(f => f.shortname === shortname);
                return field?.value || '';
            };

            setFormData({
                firstname: userProfile.firstname || '',
                lastname: userProfile.lastname || '',
                email: userProfile.email || '',
                phone1: userProfile.phone1 || '',
                city: userProfile.city || '',
                country: userProfile.country || '',
                collegeName: getCustomField('college_name'),
                graduationYear: getCustomField('graduation_year'),
                isWorking: getCustomField('is_working') || 'no',
                companyName: getCustomField('company_name'),
                designation: getCustomField('designation'),
                dateOfBirth: getCustomField('date_of_birth'),
                yearsOfExperience: getCustomField('years_experience')
            });
        }
    };

    const name = siteInfo?.fullname || 'User';

    return (
        <main className="bg-white text-black">
            <HeaderWithMarquee marque={marque} />
            <div className="min-h-screen bg-gray-50 py-4 px-3 sm:py-6 sm:px-4 md:py-8 md:px-6 lg:py-10 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Status Messages */}
                    {error && (
                        <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg text-sm md:text-base">
                            {error}
                        </div>
                    )}
                    {successMessage && (
                        <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-800 rounded-lg text-sm md:text-base">
                            {successMessage}
                        </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
                    {/* Profile Card */}
                        <div className="lg:col-span-2 bg-white rounded-lg p-4 sm:p-6 md:p-8 border border-[#AAAAAA]">
                        {/* Avatar */}
                            <div className="flex justify-center mb-6 md:mb-8">
                                <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-[#94A3B8] rounded-full flex items-center justify-center">
                                    {userProfile?.profileimageurl ? (
                                        <Image 
                                            src={userProfile.profileimageurl} 
                                            alt={name}
                                            width={100}
                                            height={100}
                                            className="w-full h-full rounded-full object-cover"
                                        />
                                    ) : (
                                        <svg className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                                </svg>
                                    )}
                            </div>
                        </div>

                            {isLoading ? (
                                <div className="text-center py-8">
                                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#09256B]"></div>
                                    <p className="mt-2 text-sm text-gray-600">Loading profile...</p>
                        </div>
                            ) : (
                                <>
                        {/* Profile Information */}
                                    <div className="space-y-3 md:space-y-4">
                                        {/* Personal Information */}
                                        <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4 border-b pb-2">
                                            Personal Information
                                        </h3>

                                        <ProfileField 
                                            label="Name" 
                                            value={isEditing ? undefined : name}
                                            isEditing={isEditing}
                                        >
                                            {isEditing && (
                                                <div className="grid grid-cols-2 gap-2">
                                                    <input
                                                        type="text"
                                                        name="firstname"
                                                        value={formData.firstname}
                                                        onChange={handleInputChange}
                                                        placeholder="First Name"
                                                        className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                    />
                                                    <input
                                                        type="text"
                                                        name="lastname"
                                                        value={formData.lastname}
                                                        onChange={handleInputChange}
                                                        placeholder="Last Name"
                                                        className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                    />
                            </div>
                                            )}
                                        </ProfileField>

                                        <ProfileField 
                                            label="Email" 
                                            value={isEditing ? undefined : (formData.email || 'Not provided')}
                                            isEditing={isEditing}
                                        >
                                            {isEditing && (
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                    placeholder="Email Address"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                />
                                            )}
                                        </ProfileField>

                                        <ProfileField 
                                            label="Mobile No." 
                                            value={isEditing ? undefined : (formData.phone1 || 'Not provided')}
                                            isEditing={isEditing}
                                        >
                                            {isEditing && (
                                                <input
                                                    type="tel"
                                                    name="phone1"
                                                    value={formData.phone1}
                                                    onChange={handleInputChange}
                                                    placeholder="Mobile Number"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                />
                                            )}
                                        </ProfileField>

                                        <ProfileField 
                                            label="Date of Birth" 
                                            value={isEditing ? undefined : (formData.dateOfBirth || 'Not provided')}
                                            isEditing={isEditing}
                                        >
                                            {isEditing && (
                                                <input
                                                    type="date"
                                                    name="dateOfBirth"
                                                    value={formData.dateOfBirth}
                                                    onChange={handleInputChange}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                />
                                            )}
                                        </ProfileField>

                                        <ProfileField 
                                            label="Location" 
                                            value={isEditing ? undefined : (formData.city && formData.country ? `${formData.city}, ${formData.country}` : 'Not provided')}
                                            isEditing={isEditing}
                                        >
                                            {isEditing && (
                                                <div className="grid grid-cols-2 gap-2">
                                                    <input
                                                        type="text"
                                                        name="city"
                                                        value={formData.city}
                                                        onChange={handleInputChange}
                                                        placeholder="City"
                                                        className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                    />
                                                    <input
                                                        type="text"
                                                        name="country"
                                                        value={formData.country}
                                                        onChange={handleInputChange}
                                                        placeholder="Country"
                                                        className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                    />
                            </div>
                                            )}
                                        </ProfileField>

                                        {/* Educational Information */}
                                        <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4 border-b pb-2 mt-6">
                                            Educational Information
                                        </h3>

                                        <ProfileField 
                                            label="College/School Name" 
                                            value={isEditing ? undefined : (formData.collegeName || 'Not provided')}
                                            isEditing={isEditing}
                                        >
                                            {isEditing && (
                                                <input
                                                    type="text"
                                                    name="collegeName"
                                                    value={formData.collegeName}
                                                    onChange={handleInputChange}
                                                    placeholder="College or School Name"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                />
                                            )}
                                        </ProfileField>

                                        <ProfileField 
                                            label="Year of Graduation" 
                                            value={isEditing ? undefined : (formData.graduationYear || 'Not provided')}
                                            isEditing={isEditing}
                                        >
                                            {isEditing && (
                                                <input
                                                    type="text"
                                                    name="graduationYear"
                                                    value={formData.graduationYear}
                                                    onChange={handleInputChange}
                                                    placeholder="e.g., 2024"
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                />
                                            )}
                                        </ProfileField>

                                        {/* Professional Information */}
                                        <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4 border-b pb-2 mt-6">
                                            Professional Information
                                        </h3>

                                        <ProfileField 
                                            label="Are you working?" 
                                            value={isEditing ? undefined : (formData.isWorking === 'yes' ? 'Yes' : 'No')}
                                            isEditing={isEditing}
                                        >
                                            {isEditing && (
                                                <select
                                                    name="isWorking"
                                                    value={formData.isWorking}
                                                    onChange={handleInputChange}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                >
                                                    <option value="no">No</option>
                                                    <option value="yes">Yes</option>
                                                </select>
                                            )}
                                        </ProfileField>

                                        {formData.isWorking === 'yes' && (
                                            <>
                                                <ProfileField 
                                                    label="Company Name" 
                                                    value={isEditing ? undefined : (formData.companyName || 'Not provided')}
                                                    isEditing={isEditing}
                                                >
                                                    {isEditing && (
                                                        <input
                                                            type="text"
                                                            name="companyName"
                                                            value={formData.companyName}
                                                            onChange={handleInputChange}
                                                            placeholder="Company Name"
                                                            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                        />
                                                    )}
                                                </ProfileField>

                                                <ProfileField 
                                                    label="Designation" 
                                                    value={isEditing ? undefined : (formData.designation || 'Not provided')}
                                                    isEditing={isEditing}
                                                >
                                                    {isEditing && (
                                                        <input
                                                            type="text"
                                                            name="designation"
                                                            value={formData.designation}
                                                            onChange={handleInputChange}
                                                            placeholder="Job Title/Designation"
                                                            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                        />
                                                    )}
                                                </ProfileField>

                                                <ProfileField 
                                                    label="Years of Experience" 
                                                    value={isEditing ? undefined : (formData.yearsOfExperience ? `${formData.yearsOfExperience} years` : 'Not provided')}
                                                    isEditing={isEditing}
                                                >
                                                    {isEditing && (
                                                        <input
                                                            type="text"
                                                            name="yearsOfExperience"
                                                            value={formData.yearsOfExperience}
                                                            onChange={handleInputChange}
                                                            placeholder="e.g., 3"
                                                            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                                        />
                                                    )}
                                                </ProfileField>
                                            </>
                                        )}
                        </div>

                                    {/* Action Buttons */}
                                    <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3">
                                        {!isEditing ? (
                                            <button 
                                                onClick={() => setIsEditing(true)}
                                                className="w-full bg-[#09256B] hover:bg-blue-800 text-white font-medium py-3 px-6 rounded-lg transition-colors text-sm md:text-base"
                                            >
                            Edit profile
                        </button>
                                        ) : (
                                            <>
                                                <button 
                                                    onClick={handleSave}
                                                    disabled={isSaving}
                                                    className="flex-1 bg-[#09256B] hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-lg transition-colors text-sm md:text-base"
                                                >
                                                    {isSaving ? 'Saving...' : 'Save Changes'}
                                                </button>
                                                <button 
                                                    onClick={handleCancel}
                                                    disabled={isSaving}
                                                    className="flex-1 bg-gray-500 hover:bg-gray-600 disabled:opacity-50 text-white font-medium py-3 px-6 rounded-lg transition-colors text-sm md:text-base"
                                                >
                                                    Cancel
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </>
                            )}
                    </div>

                    {/* Privacy and Policies Card */}
                        <div className="bg-white rounded-lg p-4 sm:p-6 md:p-8 border border-[#AAAAAA] h-fit">
                            <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-3 md:mb-4">
                                Privacy and policies
                            </h2>
                            <div className="space-y-2 md:space-y-3">
                                <a href="#" className="block text-[#0047FF] hover:underline text-xs md:text-sm lg:text-sm">
                                Data retention summary
                            </a>
                                <a href="#" className="block text-[#0047FF] hover:underline text-xs md:text-sm lg:text-sm">
                                Privacy Policy
                            </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

// Helper component for profile fields
function ProfileField({ 
    label, 
    value, 
    isEditing, 
    children 
}: { 
    label: string
    value?: string
    isEditing: boolean
    children?: React.ReactNode 
}) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-start gap-2">
            <span className="text-[#222222] font-bold text-sm md:text-base sm:w-48 flex-shrink-0">
                {label}:
            </span>
            {isEditing ? (
                <div className="flex-1">
                    {children}
                </div>
            ) : (
                <span className="text-gray-900 text-sm md:text-base break-words flex-1">
                    {value}
                </span>
            )}
        </div>
    );
}