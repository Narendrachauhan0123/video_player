/* eslint-disable react-hooks/exhaustive-deps */
'use client'
import React, { useState, useEffect, useRef } from "react";
import { FaEdit, FaTrash, FaSave, FaTimes, FaQuestionCircle, FaSync, FaPaperclip, FaImage, FaTimes as FaTimesCircle, FaBook, FaFilter } from "react-icons/fa";
import { useAuthStore } from "utils/auth";
import { 
  Doubt, 
  getAllUserDoubts, 
  updateDoubt, 
  deleteDoubt,
  createDoubt,
  createDoubtReply,
} from "api/notes-doubts";

interface ExtendedDoubt extends Doubt {
  lecture?: {
    id: number;
    name: string;
  };
}

const MyDoubtsContent: React.FC = () => {
  const [doubts, setDoubts] = useState<ExtendedDoubt[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [editingFiles, setEditingFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newDoubt, setNewDoubt] = useState("");
  const [newDoubtTitle, setNewDoubtTitle] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [replyingToDoubt, setReplyingToDoubt] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  const [replyFiles, setReplyFiles] = useState<File[]>([]);
  const editFileInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const replyFileInputRef = useRef<HTMLInputElement>(null);

  const { siteInfo } = useAuthStore();

  const fetchDoubts = async () => {
    if (!siteInfo?.userid) return;
    
    try {
      setLoading(true);
      setError(null);
      const response = await getAllUserDoubts(siteInfo.userid);
      setDoubts(response.data);
    } catch (error) {
      console.error('Error fetching doubts:', error);
      setError('Failed to load doubts. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoubts();
  }, [siteInfo?.userid]);

  // Auto-refresh every 30 seconds to check for new admin replies
  useEffect(() => {
    const interval = setInterval(() => {
      fetchDoubts();
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, [siteInfo?.userid]);

  const handleEditFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setEditingFiles(prev => [...prev, ...files]);
  };

  const removeEditingFile = (index: number) => {
    setEditingFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSelectedFiles(prev => [...prev, ...files]);
  };

  const removeSelectedFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleReplyFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setReplyFiles(prev => [...prev, ...files]);
  };

  const removeReplyFile = (index: number) => {
    setReplyFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpdateDoubt = async (doubtId: number) => {
    if (!editingText.trim()) return;

    try {
      setError(null);
      setIsUploading(true);
      const updatedDoubt = await updateDoubt(doubtId, editingText.trim(), editingFiles.length > 0 ? editingFiles : undefined);
      setDoubts(prev => prev.map(doubt => 
        doubt.id === doubtId ? { ...doubt, ...updatedDoubt } : doubt
      ));
      setEditingId(null);
      setEditingText("");
      setEditingFiles([]);
      if (editFileInputRef.current) {
        editFileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Error updating doubt:', error);
      setError('Failed to update doubt. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteDoubt = async (doubtId: number) => {
    if (!confirm('Are you sure you want to delete this doubt?')) return;

    try {
      setError(null);
      await deleteDoubt(doubtId);
      setDoubts(prev => prev.filter(doubt => doubt.id !== doubtId));
    } catch (error) {
      console.error('Error deleting doubt:', error);
      setError('Failed to delete doubt. Please try again.');
    }
  };

  const startEditing = (doubt: ExtendedDoubt) => {
    setEditingId(doubt.id);
    setEditingText(doubt.query || doubt.body);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingText("");
    setEditingFiles([]);
    if (editFileInputRef.current) {
      editFileInputRef.current.value = '';
    }
  };

  const handleCreateDoubt = async () => {
    if (!newDoubt.trim() || !siteInfo?.userid) return;

    try {
      setError(null);
      setIsUploading(true);
      const doubtData = {
        data: {
          user_id: siteInfo.userid,
          course_id: 0, // General doubt not tied to specific course
          title: newDoubtTitle.trim() || 'General Question',
          query: newDoubt.trim(),
          body: newDoubt.trim(),
          status: 'pending' as const
        }
      };
      
      const createdDoubt = await createDoubt(doubtData as any, selectedFiles.length > 0 ? selectedFiles : undefined);
      setDoubts(prev => [createdDoubt, ...prev]);
      setNewDoubt("");
      setNewDoubtTitle("");
      setSelectedFiles([]);
      setShowCreateForm(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Error creating doubt:', error);
      setError('Failed to create doubt. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleCreateReply = async (doubtId: number) => {
    if (!replyText.trim() || !siteInfo?.userid) return;

    try {
      setError(null);
      setIsUploading(true);
      const replyData = {
        data: {
          user_id: siteInfo.userid,
          course_id: 0,
          title: `Follow-up question`,
          query: replyText.trim(),
          body: replyText.trim(),
          status: 'open' as const
        }
      };
      
      const createdReply = await createDoubtReply(doubtId, replyData as any, replyFiles.length > 0 ? replyFiles : undefined);
      
      // Update the doubts list to include the new reply
      setDoubts(prev => prev.map(doubt => {
        if (doubt.id === doubtId) {
          return {
            ...doubt,
            replies: [...(doubt.replies || []), createdReply]
          };
        }
        return doubt;
      }));
      
      setReplyingToDoubt(null);
      setReplyText("");
      setReplyFiles([]);
      if (replyFileInputRef.current) {
        replyFileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Error creating reply:', error);
      setError('Failed to create reply. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const cancelReply = () => {
    setReplyingToDoubt(null);
    setReplyText("");
    setReplyFiles([]);
    if (replyFileInputRef.current) {
      replyFileInputRef.current.value = '';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
      case 'reopened':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'answered':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'closed':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusDotColor = (status: string) => {
    switch (status) {
      case 'open':
      case 'reopened':
        return 'bg-blue-500';
      case 'answered':
        return 'bg-green-500';
      case 'pending':
        return 'bg-yellow-500';
      case 'closed':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  const filteredDoubts = doubts.filter(doubt => {
    if (statusFilter === 'all') return true;
    if (statusFilter === 'answered') return doubt.admin_reply;
    if (statusFilter === 'pending') return !doubt.admin_reply && doubt.status === 'pending';
    if (statusFilter === 'open') return doubt.status === 'open' || doubt.status === 'reopened';
    return doubt.status === statusFilter;
  });

  if (!siteInfo?.userid) {
    return (
      <div className="p-4 max-w-5xl mx-auto">
        <div className="text-center py-8">
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Doubts</h1>
          <p className="text-gray-600 text-sm mt-1">
            All your questions and doubts across courses
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <FaFilter className="text-gray-500" size={14} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Doubts</option>
              <option value="open">Open</option>
              <option value="pending">Pending</option>
              <option value="answered">Answered</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            <FaQuestionCircle size={14} />
            {showCreateForm ? 'Cancel' : 'Ask Question'}
          </button>

          <button
            onClick={fetchDoubts}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 transition-colors"
            title="Refresh doubts"
          >
            <FaSync className={loading ? "animate-spin" : ""} size={14} />
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {/* Create Doubt Form */}
      {showCreateForm && (
        <div className="mb-6 bg-white border border-orange-300 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FaQuestionCircle className="text-orange-500" size={20} />
            Ask a New Question
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Question Title (Optional)
              </label>
              <input
                type="text"
                value={newDoubtTitle}
                onChange={(e) => setNewDoubtTitle(e.target.value)}
                className="w-full border border-gray-300 bg-white rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Brief title for your question..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Question <span className="text-red-500">*</span>
              </label>
              <textarea
                value={newDoubt}
                onChange={(e) => setNewDoubt(e.target.value)}
                className="w-full border border-gray-300 bg-white rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                rows={4}
                placeholder="Describe your question in detail..."
              />
            </div>
            
            {/* File attachment section */}
            <div className="flex flex-col gap-3">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,video/*,.pdf,.doc,.docx"
                onChange={handleFileSelect}
                className="hidden"
                id="create-doubt-file-input"
              />
              <label
                htmlFor="create-doubt-file-input"
                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg cursor-pointer transition-colors w-fit"
              >
                <FaPaperclip size={14} />
                Attach Files
              </label>
              
              {selectedFiles.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {selectedFiles.map((file, index) => (
                    <div key={index} className="flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-lg px-3 py-2 text-sm">
                      <FaImage size={14} className="text-orange-600" />
                      <span className="text-gray-700 max-w-[200px] truncate">{file.name}</span>
                      <button
                        onClick={() => removeSelectedFile(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <FaTimesCircle size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={handleCreateDoubt}
                disabled={!newDoubt.trim() || isUploading}
                className="px-6 py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium flex items-center gap-2"
              >
                <FaQuestionCircle size={14} />
                {isUploading ? 'Submitting...' : 'Submit Question'}
              </button>
              <button
                onClick={() => {
                  setShowCreateForm(false);
                  setNewDoubt("");
                  setNewDoubtTitle("");
                  setSelectedFiles([]);
                }}
                className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Doubts</p>
              <p className="text-2xl font-bold text-gray-900">{doubts.length}</p>
            </div>
            <FaQuestionCircle className="text-blue-500" size={24} />
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Answered</p>
              <p className="text-2xl font-bold text-green-600">
                {doubts.filter(d => d.admin_reply).length}
              </p>
            </div>
            <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">
                {doubts.filter(d => !d.admin_reply && d.status === 'pending').length}
              </p>
            </div>
            <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Closed</p>
              <p className="text-2xl font-bold text-gray-600">
                {doubts.filter(d => d.status === 'closed').length}
              </p>
            </div>
            <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <p className="text-gray-500 mt-4">Loading doubts...</p>
        </div>
      ) : filteredDoubts.length === 0 ? (
        <div className="text-center py-12">
          <FaQuestionCircle className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-500 text-lg">
            {statusFilter === 'all' 
              ? "No doubts yet. Start asking questions in your courses!" 
              : `No ${statusFilter} doubts found.`
            }
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredDoubts.map((doubt) => (
            <div key={doubt.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              {/* Header with Course Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex items-center gap-3">
                    <span className="bg-orange-500 text-white text-xs px-3 py-1 rounded-full flex items-center gap-2 font-medium">
                      <FaQuestionCircle size={12} />
                      Doubt #{doubt.id}
                    </span>
                    
                     {doubt.course_name && (
                       <div className="flex items-center gap-2 bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full">
                         <FaBook size={10} />
                         <span className="font-medium">{doubt.course_name}</span>
                       </div>
                     )}
                  </div>
                  
                  <div className="flex items-center gap-3 text-sm text-gray-500">
                    <span>{formatDate(doubt?.createdAt)}</span>
                    {doubt?.updatedAt !== doubt?.createdAt && (
                      <span className="text-xs text-gray-400">(edited)</span>
                    )}
                  </div>
                </div>
                
                {/* Status and Actions */}
                <div className="flex items-center gap-3">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(doubt.status)}`}>
                    <span className={`w-2 h-2 rounded-full mr-2 ${getStatusDotColor(doubt.status)}`}></span>
                    {doubt?.admin_reply ? 'Answered' : doubt?.status === 'pending' ? 'Waiting for response...' : doubt?.status?.charAt(0).toUpperCase() + doubt?.status?.slice(1)}
                  </span>

                  {/* Actions */}
                  <div className="flex gap-2">
                    {editingId === doubt.id ? (
                      <>
                        <button
                          onClick={() => handleUpdateDoubt(doubt.id)}
                          disabled={isUploading}
                          className="text-green-600 hover:text-green-800 p-2 rounded-full hover:bg-green-50 transition-colors"
                          title="Save"
                        >
                          <FaSave size={16} />
                        </button>
                        <button
                          onClick={cancelEditing}
                          className="text-gray-600 hover:text-gray-800 p-2 rounded-full hover:bg-gray-50 transition-colors"
                          title="Cancel"
                        >
                          <FaTimes size={16} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => startEditing(doubt)}
                          className="text-blue-600 hover:text-blue-800 p-2 rounded-full hover:bg-blue-50 transition-colors"
                          title="Edit"
                        >
                          <FaEdit size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteDoubt(doubt.id)}
                          className="text-red-600 hover:text-red-800 p-2 rounded-full hover:bg-red-50 transition-colors"
                          title="Delete"
                        >
                          <FaTrash size={16} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Doubt Title */}
              {doubt.title && (
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {doubt.title}
                </h3>
              )}

              {/* Doubt content */}
              {editingId === doubt.id ? (
                <div className="space-y-4">
                  <textarea
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    className="w-full border border-gray-300 bg-gray-50 p-4 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={4}
                    autoFocus
                  />
                  
                  {/* Edit file attachment section */}
                  <div className="flex flex-col gap-3">
                    <input
                      ref={editFileInputRef}
                      type="file"
                      multiple
                      accept="image/*,video/*,.pdf,.doc,.docx"
                      onChange={handleEditFileSelect}
                      className="hidden"
                      id={`edit-doubt-file-input-${doubt.id}`}
                    />
                    <label
                      htmlFor={`edit-doubt-file-input-${doubt.id}`}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg cursor-pointer transition-colors w-fit text-sm"
                    >
                      <FaPaperclip size={14} />
                      Add More Files
                    </label>
                    
                    {/* Editing files preview */}
                    {editingFiles.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {editingFiles.map((file, index) => (
                          <div key={index} className="flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-lg px-3 py-2 text-sm">
                            <FaImage size={14} className="text-orange-600" />
                            <span className="text-gray-700 max-w-[200px] truncate">{file.name}</span>
                            <button
                              onClick={() => removeEditingFile(index)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <FaTimesCircle size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                    {doubt?.query}
                  </div>
                  
                  {/* Display user's attachments */}
                  {doubt?.attachments && doubt.attachments.length > 0 && (
                    <div className="space-y-3">
                      <div className="text-sm font-semibold text-gray-600 flex items-center gap-2">
                        <FaPaperclip size={12} />
                        Attachments ({doubt.attachments.length})
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {doubt.attachments.map((file, index) => (
                          <a 
                            key={file.id || index}
                            href={`${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${file.url}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm transition-colors"
                          >
                            <FaPaperclip size={12} className="text-gray-600" />
                            <span className="truncate max-w-[200px]">{file.name}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Admin Reply Section with Threading */}
              {doubt?.admin_reply && (
                <div className="mt-6 space-y-4">
                  <div className="p-5 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center shadow-sm">
                        <span className="text-white text-lg">📚</span>
                      </div>
                      <div className="flex-1">
                        <span className="text-base font-semibold text-blue-700">Admin Response</span>
                        {doubt?.replied_at && (
                          <div className="text-sm text-gray-500 mt-1">
                            Replied on {new Date(doubt.replied_at).toLocaleDateString()} at {new Date(doubt.replied_at).toLocaleTimeString()}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 text-sm rounded-full font-medium">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        Answered
                      </div>
                    </div>
                    <div 
                      className="text-sm text-gray-700 prose prose-sm max-w-none bg-white p-4 rounded-lg border shadow-sm"
                      dangerouslySetInnerHTML={{ __html: doubt.admin_reply }}
                    />
                    
                    {/* Display admin's reply attachments */}
                    {doubt?.admin_reply_attachments && doubt.admin_reply_attachments.length > 0 && (
                      <div className="mt-4 space-y-3 bg-white p-4 rounded-lg border shadow-sm">
                        <div className="text-sm font-semibold text-blue-700 flex items-center gap-2">
                          <FaPaperclip size={12} />
                          Admin Attachments ({doubt.admin_reply_attachments.length})
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {doubt.admin_reply_attachments.map((file, index) => (
                            <a 
                              key={file.id || index}
                              href={`${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${file.url}`} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-3 py-2 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg text-sm transition-colors"
                            >
                              <FaPaperclip size={12} className="text-blue-600" />
                              <span className="truncate max-w-[200px]">{file.name}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Reply to Admin Answer Button - Only show if status is not closed */}
                    {doubt.status !== 'closed' && (
                      <div className="mt-4 pt-4 border-t border-blue-200">
                        {replyingToDoubt === doubt.id ? null : (
                          <button
                            onClick={() => setReplyingToDoubt(doubt.id)}
                            className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2"
                          >
                            <FaQuestionCircle size={16} />
                            Ask Follow-up Question
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Reply Form */}
                  {replyingToDoubt === doubt.id && (
                    <div className="ml-8 p-4 bg-orange-50 border border-orange-200 rounded-xl">
                      <div className="flex items-center gap-2 mb-3">
                        <FaQuestionCircle className="text-orange-600" size={18} />
                        <span className="font-semibold text-orange-700">Follow-up Question</span>
                      </div>
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        className="w-full border border-orange-300 bg-white rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        rows={3}
                        placeholder="Ask your follow-up question..."
                        autoFocus
                      />
                      
                      {/* File attachment for reply */}
                      <div className="flex flex-col gap-2 mt-3">
                        <input
                          ref={replyFileInputRef}
                          type="file"
                          multiple
                          accept="image/*,video/*,.pdf,.doc,.docx"
                          onChange={handleReplyFileSelect}
                          className="hidden"
                          id={`reply-file-input-${doubt.id}`}
                        />
                        <label
                          htmlFor={`reply-file-input-${doubt.id}`}
                          className="inline-flex items-center gap-2 px-3 py-2 bg-white hover:bg-gray-50 text-gray-700 rounded-lg cursor-pointer transition-colors w-fit text-sm border border-orange-200"
                        >
                          <FaPaperclip size={14} />
                          Attach Files
                        </label>
                        
                        {replyFiles.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {replyFiles.map((file, index) => (
                              <div key={index} className="flex items-center gap-2 bg-white border border-orange-300 rounded-lg px-3 py-1 text-sm">
                                <FaImage size={12} className="text-orange-600" />
                                <span className="text-gray-700 max-w-[150px] truncate">{file.name}</span>
                                <button
                                  onClick={() => removeReplyFile(index)}
                                  className="text-red-500 hover:text-red-700"
                                >
                                  <FaTimesCircle size={14} />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2 mt-4">
                        <button
                          onClick={() => handleCreateReply(doubt.id)}
                          disabled={!replyText.trim() || isUploading}
                          className="px-5 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center gap-2"
                        >
                          <FaQuestionCircle size={14} />
                          {isUploading ? 'Sending...' : 'Send Follow-up'}
                        </button>
                        <button
                          onClick={cancelReply}
                          className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Display Thread Replies */}
                  {doubt.replies && doubt.replies.length > 0 && (
                    <div className="ml-8 space-y-3">
                      <div className="font-semibold text-gray-700">Follow-up Questions ({doubt.replies.length})</div>
                      {doubt.replies.map((reply) => (
                        <div key={reply.id} className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(reply.status)}`}>
                                <span className={`w-2 h-2 rounded-full mr-2 ${getStatusDotColor(reply.status)}`}></span>
                                {reply.status.charAt(0).toUpperCase() + reply.status.slice(1)}
                              </span>
                              <span className="text-sm text-gray-500">{formatDate(reply.createdAt)}</span>
                            </div>
                          </div>
                          <div className="text-sm text-gray-800 whitespace-pre-wrap mb-3">
                            {reply.query || reply.body}
                          </div>
                          
                          {/* Reply attachments */}
                          {reply.attachments && reply.attachments.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {reply.attachments.map((file, index) => (
                                <a 
                                  key={file.id || index}
                                  href={`${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${file.url}`} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs hover:bg-gray-50 transition-colors"
                                >
                                  <FaPaperclip size={10} className="text-gray-600" />
                                  <span className="truncate max-w-[150px]">{file.name}</span>
                                </a>
                              ))}
                            </div>
                          )}

                          {/* Admin reply to the thread */}
                          {reply.admin_reply && (
                            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                              <div className="text-sm font-semibold text-blue-700 mb-2 flex items-center gap-2">
                                <span className="text-lg">📚</span>
                                Admin Response
                              </div>
                              <div 
                                className="text-sm text-gray-700 prose prose-sm max-w-none"
                                dangerouslySetInnerHTML={{ __html: reply.admin_reply }}
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyDoubtsContent;
