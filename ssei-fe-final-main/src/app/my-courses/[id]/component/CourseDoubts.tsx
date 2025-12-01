/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from "react";
import { FaEdit, FaTrash,  FaSave, FaTimes, FaQuestionCircle, FaSync, FaPaperclip, FaImage, FaTimes as FaTimesCircle } from "react-icons/fa";
import { useParams,  } from "next/navigation";
import { useAuthStore } from "utils/auth";
import { 
  Doubt, 
  createDoubt, 
  getDoubts, 
  updateDoubt, 
  deleteDoubt,
  createDoubtReply,
} from "api/notes-doubts";
import { IModule } from "interfaces/course";
import Link from "next/link";

interface CourseDoubtsProps {
  title: string;
  activeModule:IModule
}

const CourseDoubts: React.FC<CourseDoubtsProps> = ({ title ,activeModule}) => {
  const [doubts, setDoubts] = useState<Doubt[]>([]);
  const [loading, setLoading] = useState(false);
  const [newDoubt, setNewDoubt] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");
  const [, setError] = useState<string | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [editingFiles, setEditingFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [replyingToDoubt, setReplyingToDoubt] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  const [replyFiles, setReplyFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const editFileInputRef = useRef<HTMLInputElement>(null);
  const replyFileInputRef = useRef<HTMLInputElement>(null);

  const { id: courseId } = useParams();
  const { siteInfo } = useAuthStore();

  // Helper function to get the full URL for files
  const getFileUrl = (fileUrl: string) => {
    // If URL already starts with http:// or https://, return as is
    if (fileUrl.startsWith('http://') || fileUrl.startsWith('https://')) {
      return fileUrl;
    }
    // Otherwise, prepend the Strapi URL
    return `${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${fileUrl}`;
  };

  const fetchDoubts = async () => {
    if (!siteInfo?.userid || !courseId) return;
    
    try {
      setLoading(true);
      setError(null);
      const response = await getDoubts(siteInfo.userid, Number(courseId),activeModule.id);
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
  }, [siteInfo?.userid, courseId,activeModule.id]);

  // Auto-refresh every 30 seconds to check for new admin replies
  useEffect(() => {
    const interval = setInterval(() => {
      fetchDoubts();
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, [siteInfo?.userid, courseId, activeModule.id]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSelectedFiles(prev => [...prev, ...files]);
  };

  const handleEditFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setEditingFiles(prev => [...prev, ...files]);
  };

  const removeSelectedFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const removeEditingFile = (index: number) => {
    setEditingFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleReplyFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setReplyFiles(prev => [...prev, ...files]);
  };

  const removeReplyFile = (index: number) => {
    setReplyFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleCreateDoubt = async () => {
    if (!newDoubt.trim() || !siteInfo?.userid || !courseId) return;

    try {
      setError(null);
      setIsUploading(true);
      const doubtData = {
        data: {
          user_id: siteInfo.userid,
          course_id: Number(courseId),
          lecture_id: activeModule.id,
          title: `Question about ${activeModule.name}`,
          query: newDoubt.trim(),
          status: 'pending' as const
        }
      };
      
      await createDoubt(doubtData as any, selectedFiles.length > 0 ? selectedFiles : undefined);
      
      // Clear form
      setNewDoubt("");
      setSelectedFiles([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      
      // Refresh the doubts list to show the new doubt
      await fetchDoubts();
    } catch (error) {
      console.error('Error creating doubt:', error);
      setError('Failed to create doubt. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleUpdateDoubt = async (doubtId: number) => {
    if (!editingText.trim()) return;

    try {
      setError(null);
      setIsUploading(true);
      const updatedDoubt = await updateDoubt(doubtId, editingText.trim(), editingFiles.length > 0 ? editingFiles : undefined);
      setDoubts(prev => prev.map(doubt => 
        doubt.id === doubtId ? updatedDoubt : doubt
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

  const startEditing = (doubt: Doubt) => {
    setEditingId(doubt.id);
    setEditingText(doubt.query || doubt.body);
    setEditingFiles([]); // Reset editing files when starting to edit
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingText("");
    setEditingFiles([]);
    if (editFileInputRef.current) {
      editFileInputRef.current.value = '';
    }
  };

  const handleCreateReply = async (doubtId: number) => {
    if (!replyText.trim() || !siteInfo?.userid || !courseId) return;

    try {
      setError(null);
      setIsUploading(true);
      const replyData = {
        data: {
          user_id: siteInfo.userid,
          course_id: Number(courseId),
          lecture_id: activeModule.id,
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
        return 'bg-blue-100 text-blue-800';
      case 'answered':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'closed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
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

  if (!siteInfo?.userid) {
    return (
      <div className="p-4 max-w-3xl mx-auto">
        <div className="text-center py-8">
          <p className="text-gray-500">Please log in to view your doubts.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">{title}</h2>
        <button
          onClick={fetchDoubts}
          disabled={loading}
          className="flex items-center gap-2 px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          title="Refresh doubts"
        >
          <FaSync className={loading ? "animate-spin" : ""} size={12} />
          Refresh
        </button>
      </div>
{/* 
      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )} */}

      {/* Input for new doubt */}
      <div className="mb-6">
        <div className="space-y-3">
          <textarea
            value={newDoubt}
            onChange={(e) => setNewDoubt(e.target.value)}
            className="w-full border border-[#666666] bg-gray-200 rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            rows={3}
            placeholder="Ask a question or share your doubt..."
          />
          
          {/* File attachment section */}
          <div className="flex flex-col gap-2">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,video/*,.pdf,.doc,.docx"
              onChange={handleFileSelect}
              className="hidden"
              id="doubt-file-input"
            />
            <label
              htmlFor="doubt-file-input"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg cursor-pointer transition-colors w-fit"
            >
              <FaPaperclip size={14} />
              Attach Files
            </label>
            
            {/* Selected files preview */}
            {selectedFiles.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedFiles.map((file, index) => (
                  <div key={index} className="flex items-center gap-2 bg-orange-50 border border-orange-200 rounded px-3 py-1 text-sm">
                    <FaImage size={12} className="text-orange-600" />
                    <span className="text-gray-700 max-w-[200px] truncate">{file.name}</span>
                    <button
                      onClick={() => removeSelectedFile(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FaTimesCircle size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleCreateDoubt}
              disabled={!newDoubt.trim() || isUploading}
              className="px-6 py-2.5 bg-[#0F2454]  text-white rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center gap-2 font-medium"
              title="Add Doubt"
            >
              <FaQuestionCircle size={14} />
              {isUploading ? 'Uploading...' : 'Ask Question'}
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Loading doubts...</p>
        </div>
      ) : doubts.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No doubts yet. Ask your first question above!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {doubts.map((doubt) => (
            <div key={doubt.id} className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm">
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                    <FaQuestionCircle size={10} />
                    Doubt #{doubt.id}
                  </span>
                  <span className="text-sm text-gray-500">
                    {formatDate(doubt?.createdAt)}
                  </span>
                  {doubt?.updatedAt !== doubt?.createdAt && (
                    <span className="text-xs text-gray-400">
                      (edited)
                    </span>
                  )}
                </div>
                
                {/* Actions */}
                <div className="flex gap-2">
                  {editingId === doubt.id ? (
                    <>
                      <button
                        onClick={() => handleUpdateDoubt(doubt.id)}
                        className="text-green-600 hover:text-green-800 p-1"
                        title="Save"
                      >
                        <FaSave size={14} />
                      </button>
                      <button
                        onClick={cancelEditing}
                        className="text-gray-600 hover:text-gray-800 p-1"
                        title="Cancel"
                      >
                        <FaTimes size={14} />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => startEditing(doubt)}
                        className="text-blue-600 hover:text-blue-800 p-1"
                        title="Edit"
                      >
                        <FaEdit size={14} />
                      </button>
                      <button
                        onClick={() => handleDeleteDoubt(doubt.id)}
                        className="text-red-600 hover:text-red-800 p-1"
                        title="Delete"
                      >
                        <FaTrash size={14} />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Doubt content */}
              {editingId === doubt.id ? (
                <div className="space-y-3">
                  <textarea
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    className="w-full border border-[#666666] bg-gray-50 p-3 rounded text-sm resize-none"
                    rows={3}
                    autoFocus
                  />
                  
                  {/* Show existing attachments in edit mode */}
                  {doubt?.attachments && doubt.attachments.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-gray-600 flex items-center gap-1">
                        <FaPaperclip size={10} />
                        Current Attachments ({doubt.attachments.length})
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {doubt.attachments.map((file, index) => (
                          <Link 
                            key={file.id || index}
                            href={getFileUrl(file.url)} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm transition-colors"
                          >
                            <FaPaperclip size={12} className="text-gray-600" />
                            <span className="truncate max-w-[200px]">{file.name}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Edit file attachment section */}
                  <div className="flex flex-col gap-2">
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
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded cursor-pointer transition-colors w-fit text-sm"
                    >
                      <FaPaperclip size={12} />
                      Add More Files
                    </label>
                    
                    {/* New files preview */}
                    {editingFiles.length > 0 && (
                      <div className="space-y-1">
                        <div className="text-xs font-semibold text-gray-600">New Files to Add:</div>
                        <div className="flex flex-wrap gap-2">
                          {editingFiles.map((file, index) => (
                            <div key={index} className="flex items-center gap-2 bg-orange-50 border border-orange-200 rounded px-2 py-1 text-xs">
                              <FaImage size={10} className="text-orange-600" />
                              <span className="text-gray-700 max-w-[150px] truncate">{file.name}</span>
                              <button
                                onClick={() => removeEditingFile(index)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <FaTimesCircle size={12} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="text-sm text-gray-800 whitespace-pre-wrap">
                    {doubt?.query}
                  </div>
                  
                  {/* Display user's attachments */}
                  {doubt?.attachments && doubt.attachments.length > 0 && (
                    <div className="mt-3 space-y-2">
                      <div className="text-xs font-semibold text-gray-600 flex items-center gap-1">
                        <FaPaperclip size={10} />
                        Attachments ({doubt.attachments.length})
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {doubt.attachments.map((file, index) => (
                          <Link 
                            key={file.id || index}
                            href={getFileUrl(file.url)} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm transition-colors"
                          >
                            <FaPaperclip size={12} className="text-gray-600" />
                            <span className="truncate max-w-[200px]">{file.name}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Admin Reply Section */}
              {doubt?.admin_reply && (
                <div className="mt-4 space-y-3">
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center shadow-sm">
                        <span className="text-white text-sm font-bold">📚</span>
                      </div>
                      <div className="flex-1">
                        <span className="text-sm font-semibold text-blue-700">Admin Response</span>
                        {doubt?.replied_at && (
                          <div className="text-xs text-gray-500">
                            Replied on {new Date(doubt.replied_at).toLocaleDateString()} at {new Date(doubt.replied_at).toLocaleTimeString()}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        Answered
                      </div>
                    </div>
                    <div 
                      className="text-sm text-gray-700 prose prose-sm max-w-none bg-white p-3 rounded border"
                      dangerouslySetInnerHTML={{ __html: doubt.admin_reply }}
                    />
                    
                    {/* Display admin's reply attachments */}
                    {doubt?.admin_reply_attachments && doubt.admin_reply_attachments.length > 0 && (
                      <div className="mt-3 space-y-2 bg-white p-3 rounded border">
                        <div className="text-xs font-semibold text-blue-700 flex items-center gap-1">
                          <FaPaperclip size={10} />
                          Admin Attachments ({doubt.admin_reply_attachments.length})
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {doubt.admin_reply_attachments.map((file, index) => (
                            <Link 
                              key={file.id || index}
                              href={getFileUrl(file.url)} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-3 py-2 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg text-sm transition-colors"
                            >
                              <FaPaperclip size={12} className="text-blue-600" />
                              <span className="truncate max-w-[200px]">{file.name}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Reply to Admin Answer Button - Only show if status is not closed */}
                    {doubt.status !== 'closed' && (
                      <div className="mt-3 pt-3 border-t border-blue-200">
                        {replyingToDoubt === doubt.id ? null : (
                          <button
                            onClick={() => setReplyingToDoubt(doubt.id)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-2"
                          >
                            <FaQuestionCircle size={14} />
                            Ask Follow-up Question
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Reply Form */}
                  {replyingToDoubt === doubt.id && (
                    <div className="ml-8 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-3">
                        <FaQuestionCircle className="text-orange-600" size={16} />
                        <span className="text-sm font-semibold text-orange-700">Follow-up Question</span>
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
                          className="inline-flex items-center gap-2 px-3 py-1.5 bg-white hover:bg-gray-50 text-gray-700 rounded cursor-pointer transition-colors w-fit text-sm border border-orange-200"
                        >
                          <FaPaperclip size={12} />
                          Attach Files
                        </label>
                        
                        {replyFiles.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {replyFiles.map((file, index) => (
                              <div key={index} className="flex items-center gap-2 bg-white border border-orange-300 rounded px-2 py-1 text-xs">
                                <FaImage size={10} className="text-orange-600" />
                                <span className="text-gray-700 max-w-[150px] truncate">{file.name}</span>
                                <button
                                  onClick={() => removeReplyFile(index)}
                                  className="text-red-500 hover:text-red-700"
                                >
                                  <FaTimesCircle size={12} />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => handleCreateReply(doubt.id)}
                          disabled={!replyText.trim() || isUploading}
                          className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium flex items-center gap-2"
                        >
                          <FaQuestionCircle size={12} />
                          {isUploading ? 'Sending...' : 'Send Follow-up'}
                        </button>
                        <button
                          onClick={cancelReply}
                          className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm font-medium"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                  {/* Display Thread Replies */}
                  {doubt.replies && doubt.replies.length > 0 && (
                    <div className="ml-8 space-y-3">
                      <div className="text-sm font-semibold text-gray-600">Follow-up Questions ({doubt.replies.length})</div>
                      {doubt.replies.map((reply) => (
                        <div key={reply.id} className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(reply.status)}`}>
                                <span className={`w-2 h-2 rounded-full mr-1 ${getStatusDotColor(reply.status)}`}></span>
                                {reply.status.charAt(0).toUpperCase() + reply.status.slice(1)}
                              </span>
                              <span className="text-xs text-gray-500">{formatDate(reply.createdAt)}</span>
                            </div>
                          </div>
                          <div className="text-sm text-gray-800 whitespace-pre-wrap mb-2">
                            {reply.query || reply.body}
                          </div>
                          
                          {/* Reply attachments */}
                          {reply.attachments && reply.attachments.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-2">
                              {reply.attachments.map((file, index) => (
                                <Link 
                                  key={file.id || index}
                                  href={getFileUrl(file.url)} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs hover:bg-gray-50 transition-colors"
                                >
                                  <FaPaperclip size={10} className="text-gray-600" />
                                  <span className="truncate max-w-[150px]">{file.name}</span>
                                </Link>
                              ))}
                            </div>
                          )}

                          {/* Admin reply to the thread */}
                          {reply.admin_reply && (
                            <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded">
                              <div className="text-xs font-semibold text-blue-700 mb-2">Admin Response</div>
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

              {/* Status Badge - Show only if no admin reply */}
              {!doubt?.admin_reply && doubt?.status && (
                <div className="mt-3 flex items-center justify-between">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(doubt.status)}`}>
                    <span className={`w-2 h-2 rounded-full mr-2 ${getStatusDotColor(doubt.status)}`}></span>
                    {doubt.status === 'pending' ? 'Waiting for response...' : doubt.status.charAt(0).toUpperCase() + doubt.status.slice(1)}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseDoubts;
