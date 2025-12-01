'use client'
import { IModule } from "interfaces/course";
import React from "react";
import QuizModule from "./quiz";
import VideoModule from "./video";
import { useAuthStore } from "utils/auth";
import Loader from "app/components/loder";
import PdfViewer from "./pdf-viewer";
import BbButton from "./bb-button";

interface ModuleRendererProps {
  module: IModule;
  courseId: number
}


const Module: React.FC<ModuleRendererProps> = ({ module, courseId }) => {
  const { token } = useAuthStore();
  const { modname, description } = module;

  // Loading state for non-quiz modules without token
  if (!token && modname !== 'quiz') {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
        <Loader className="z-10" />
      </div>
    );
  }

  // Label module - HTML content
  if (modname === "label") {
    return (
      <div className="absolute inset-0 p-4 overflow-auto bg-white" 
        dangerouslySetInnerHTML={{ __html: description }} 
      />
    );
  }

  // Resource module - files (video, PDF, iframe)
  if (modname === "resource") {
    const file = module.contents?.[0];
    
    // Video files
    if (['application/x-mpegURL', 'video/mp4', 'application/dash+xml'].includes(file?.mimetype)) {
      return (
        <div className="absolute inset-0 overflow-visible">
          <VideoModule module={module} courseId={courseId} />
        </div>
      );
    }
    
    // PDF files
    if (file?.mimetype === "application/pdf") {
      return (
        <div className="absolute inset-0">
          <PdfViewer token={token ?? ''} file={file} />
        </div>
      );
    }
    
    // Other files - iframe
    if (file) {
      return (
        <div className="absolute inset-0 bg-white overflow-hidden">
          <iframe
            src={`${file.fileurl}&token=${token}`}
            className="absolute inset-0 w-full h-full border-0"
            style={{
              backgroundColor: '#fff', // ensures no white bleed from iframe
              display: 'block',
            }}
            title="File Viewer"
            loading="lazy"
          />
        </div>
      );
    }
  }

  // Quiz module
  if (modname === 'quiz') {
    return (
      <div className="absolute inset-0 overflow-auto bg-white">
        <QuizModule module={module} />
      </div>
    );
  }

  // Forum or Assignment module - HTML content
  if (modname === "forum" || modname === "assign") {
    return (
      <div className="absolute inset-0 p-4 overflow-auto bg-white" 
        dangerouslySetInnerHTML={{ __html: description }} 
      />
    );
  }

  // BigBlueButton module
  if (modname === "bigbluebuttonbn") {
    return (
      <div className="absolute inset-0">
        <BbButton module={module} />
      </div>
    );
  }

  // Unsupported module type
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
      <p className="text-gray-600 text-center px-4">
        Unsupported module type: {modname}
      </p>
    </div>
  );
};

export default Module;