/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from "react";
import { FaEdit, FaTrash, FaPlus, FaSave, FaTimes, FaPaperclip, FaImage, FaTimes as FaTimesCircle } from "react-icons/fa";
import { useParams } from "next/navigation";
import { useAuthStore } from "utils/auth";
import { 
  Note, 
  createNote, 
  getNotes, 
  updateNote, 
  deleteNote 
} from "api/notes-doubts";
import { IModule } from "interfaces/course";
import Link from "next/link";

interface CourseNotesProps {
  title: string;
  activeModule:IModule
}

const CourseNotes: React.FC<CourseNotesProps> = ({ title,activeModule }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [newNote, setNewNote] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");
  const [, setError] = useState<string | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [editingFiles, setEditingFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const editFileInputRef = useRef<HTMLInputElement>(null);
  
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

  const fetchNotes = async () => {
    if (!siteInfo?.userid || !courseId) return;
    try {
      setLoading(true);
      setError(null);
      const response = await getNotes(siteInfo.userid, +courseId,activeModule.id);
      setNotes(response.data);
    } catch (error) {
      console.error('Error fetching notes:', error);
      setError('Failed to load notes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [siteInfo?.userid, courseId,activeModule.id]);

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

  const handleCreateNote = async () => {
    if (!newNote.trim() || !siteInfo?.userid || !courseId) return;

    try {
      setError(null);
      setIsUploading(true);
      const noteData = {
        data: {
          user_id: siteInfo.userid,
          course_id: Number(courseId),
          lecture_id:activeModule.id,
          body: newNote.trim()
        }
      };
      
      await createNote(noteData, selectedFiles.length > 0 ? selectedFiles : undefined);
      
      // Clear form
      setNewNote("");
      setSelectedFiles([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      
      // Refresh the notes list to show the new note
      await fetchNotes();
    } catch (error) {
      console.error('Error creating note:', error);
      setError('Failed to create note. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleUpdateNote = async (noteId: number) => {
    if (!editingText.trim()) return;

    try {
      setError(null);
      setIsUploading(true);
      const updatedNote = await updateNote(noteId, editingText.trim(), editingFiles.length > 0 ? editingFiles : undefined);
      setNotes(prev => prev.map(note => 
        note.id === noteId ? updatedNote : note
      ));
      setEditingId(null);
      setEditingText("");
      setEditingFiles([]);
      if (editFileInputRef.current) {
        editFileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Error updating note:', error);
      setError('Failed to update note. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteNote = async (noteId: number) => {
    if (!confirm('Are you sure you want to delete this note?')) return;

    try {
      setError(null);
      await deleteNote(noteId);
      setNotes(prev => prev.filter(note => note.id !== noteId));
    } catch (error) {
      console.error('Error deleting note:', error);
      setError('Failed to delete note. Please try again.');
    }
  };

  const startEditing = (note: Note) => {
    setEditingId(note.id);
    setEditingText(note.body);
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!siteInfo?.userid) {
    return (
      <div className="p-4 max-w-3xl mx-auto">
        <div className="text-center py-8">
          <p className="text-gray-500">Please log in to view your notes.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>

      {/* {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )} */}

      {/* Input for new note */}
      <div className="mb-6">
        <div className="space-y-3">
          <textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            className="w-full border border-[#666666] bg-gray-200 rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={3}
            placeholder="Add a new note..."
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
              id="note-file-input"
            />
            <label
              htmlFor="note-file-input"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg cursor-pointer transition-colors w-fit"
            >
              <FaPaperclip size={14} />
              Attach Files
            </label>
            
            {/* Selected files preview */}
            {selectedFiles.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedFiles.map((file, index) => (
                  <div key={index} className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded px-3 py-1 text-sm">
                    <FaImage size={12} className="text-blue-600" />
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
              onClick={handleCreateNote}
              disabled={!newNote.trim() || isUploading}
              className="px-6 py-2.5 bg-[#0F2454] text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center gap-2 font-medium"
              title="Add Note"
            >
              <FaPlus size={14} />
              {isUploading ? 'Uploading...' : 'Add Note'}
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Loading notes...</p>
        </div>
      ) : notes.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No notes yet. Create your first note above!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notes.map((note,idx) => (
            <div key={note.id} className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm">
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="bg-[#0F2454] text-white text-xs px-2 py-1 rounded">
                    Note #{idx+1}
                  </span>
                  <span className="text-sm text-gray-500">
                    {formatDate(note.createdAt)}
                  </span>
                  {note?.updatedAt !== note?.createdAt && (
                    <span className="text-xs text-gray-400">
                      (edited)
                    </span>
                  )}
                </div>
                
                {/* Actions */}
                <div className="flex gap-2">
                  {editingId === note.id ? (
                    <>
                      <button
                        onClick={() => handleUpdateNote(note.id)}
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
                        onClick={() => startEditing(note)}
                        className="text-blue-600 hover:text-blue-800 p-1"
                        title="Edit"
                      >
                        <FaEdit size={14} />
                      </button>
                      <button
                        onClick={() => handleDeleteNote(note.id)}
                        className="text-red-600 hover:text-red-800 p-1"
                        title="Delete"
                      >
                        <FaTrash size={14} />
                      </button>
                    </>
                  )}
                </div>
              </div>

           
              {editingId === note.id ? (
                <div className="space-y-3">
                  <textarea
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    className="w-full border border-[#666666] bg-gray-50 p-3 rounded text-sm resize-none"
                    rows={3}
                    autoFocus
                  />
                  
                  {/* Show existing attachments in edit mode */}
                  {note?.attachments && note.attachments.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-gray-600 flex items-center gap-1">
                        <FaPaperclip size={10} />
                        Current Attachments ({note.attachments.length})
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {note.attachments.map((file, index) => (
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
                      id={`edit-file-input-${note.id}`}
                    />
                    <label
                      htmlFor={`edit-file-input-${note.id}`}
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
                            <div key={index} className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded px-2 py-1 text-xs">
                              <FaImage size={10} className="text-blue-600" />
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
                    {note?.body || " notes"}
                  </div>
                  
                  {/* Display attachments */}
                  {note?.attachments && note.attachments.length > 0 && (
                    <div className="mt-3 space-y-2">
                      <div className="text-xs font-semibold text-gray-600 flex items-center gap-1">
                        <FaPaperclip size={10} />
                        Attachments ({note.attachments.length})
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {note.attachments.map((file, index) => (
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
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseNotes;
