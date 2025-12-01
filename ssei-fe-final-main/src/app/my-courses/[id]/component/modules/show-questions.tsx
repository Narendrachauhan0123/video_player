/* eslint-disable react-hooks/exhaustive-deps */
import Loader from "app/components/loder";
import React, { useEffect, useRef, useState } from "react";

interface ShadowQuestionProps {
  html?: string;
  cssUrl: string;
  loading?: boolean;
  onEvent?: (event: { type: string; target: any }) => void;
  onAnswerChange?: (answers: Record<string, any>) => void;
  initialAnswers?: Record<string, any>;
}

const ShadowQuestion: React.FC<ShadowQuestionProps> = ({
  html,
  cssUrl,
  onEvent,
  loading
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(loading||true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {

    if (!hostRef.current||!html) return;
    setIsLoading(true);
    setLoadError(false);

    let shadow = hostRef.current.shadowRoot;
    if (!shadow) {
      shadow = hostRef.current.attachShadow({ mode: "open" });
      console.log("created shadow dom");
    } else {
      console.log("clearing shadow dom");
      shadow.innerHTML = "";
    }

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = cssUrl!;

    link.onload = () => {
      setIsLoading(false);
      const wrapper = document.createElement("div");
      wrapper.innerHTML = html;
      shadow!.appendChild(wrapper);
    };

    link.onerror = () => {
      console.error("Error loading CSS");
      setLoadError(true);
      setIsLoading(false);
    };

    shadow!.appendChild(link);

    const handler = (e: Event) => {
      const target = e.target as HTMLElement;
      onEvent?.({
        type: e.type,
        target: {
          tag: target.tagName,
          id: target.id,
          name: (target as HTMLInputElement).name,
          value: (target as HTMLInputElement).value,
          checked: (target as HTMLInputElement).checked,
        },
      });
    };

    shadow.addEventListener("click", handler);
    shadow.addEventListener("change", handler);
    shadow.addEventListener("input", handler);

    return () => {
      shadow?.removeEventListener("click", handler);
      shadow?.removeEventListener("change", handler);
      shadow?.removeEventListener("input", handler);
    };
  }, [html, cssUrl]);

  if (loadError) {
    return (
      <div style={{
        padding: '20px',
        textAlign: 'center',
        color: '#e74c3c',
        border: '1px solid #e74c3c',
        borderRadius: '4px',
        backgroundColor: '#fdf2f2'
      }}>
        Failed to load CSS. Please try again.
      </div>
    );
  }

  return (
    <div style={{ position: 'relative' }} className="h-[320px]">
      {isLoading && <div className="relative w-full h-[300px]"><Loader className="absolute top-0 right-0 left-0 bottom-0 z-10" /></div>}
      <div
        ref={hostRef}
        style={{
          opacity: isLoading ? 0.2 : 1,
          transition: 'opacity 0.3s ease-in-out'
        }}
      />
    </div>
  );
};

export default ShadowQuestion;