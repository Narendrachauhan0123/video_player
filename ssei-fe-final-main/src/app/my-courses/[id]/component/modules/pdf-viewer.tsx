import { useRef } from "react";

interface IProps{
    file:any, token:string
}
export default function PdfViewer({ file, token }:IProps) {
  const iframeRef = useRef<any>(null);
  const handleFullScreen = () => {
    const iframe = iframeRef.current;
    if (iframe) {
      if (iframe.requestFullscreen) {
        iframe.requestFullscreen();
      } else if (iframe.mozRequestFullScreen) { // Firefox
        iframe.mozRequestFullScreen();
      } else if (iframe.webkitRequestFullscreen) { // Chrome, Safari
        iframe.webkitRequestFullscreen();
      } else if (iframe.msRequestFullscreen) { // IE/Edge
        iframe.msRequestFullscreen();
      }
    }
  };

  if (!file) return null;

  return (
    <div style={{ position: "relative" }}>
      <iframe
        ref={iframeRef}
        src={`${file.fileurl}&token=${token}`}
        width="100%"
        height="600px"
        style={{ border: "none" }}
        title="PDF Viewer"
      />
      <button
        onClick={handleFullScreen}
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          zIndex: 10,
          padding: "6px 12px",
          border: "none",
          borderRadius: "6px",
          background: "#333",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        ⛶ Fullscreen
      </button>
    </div>
  );
}
