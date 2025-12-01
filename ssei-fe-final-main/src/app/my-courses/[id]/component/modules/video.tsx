/* eslint-disable react-hooks/exhaustive-deps */
'use client'
import { useEffect, useState, useRef } from "react";
// import ReactHlsPlayer from "react-hls-player";
// import Hls, { HlsConfig } from "hls.js";
import { IModule } from "interfaces/course";
import { get } from "api/course";
// import { get } from "http";
import ShakaPlayer from './saka-player'
import Loader from "app/components/loder";
import { adminApi } from "api";
import { FUNCTIONS } from "api/endpoints";
interface IProps {
  module: IModule
  courseId: number
}

// interface IVideo {
//   course_id: string
//   createdAt: string
//   documentId: string
//   hls_url: string
//   id: number
//   job_id: string
//   module_id: string
//   publishedAt: string
//   updatedAt: string
// }
// async function signUrl(url: string): Promise<string> {
//   const { data } = await axios.get(`/api/sign-url?url=${url}`);
//   return data;
// }

// class SignedLoader extends Hls.DefaultConfig.loader {
//   constructor(config: HlsConfig) {
//     super(config);
//     const originalLoad = this.load.bind(this);
//     this.load = async (context, config, callbacks) => {
//       //@ts-expect-error needed
//       config.loadPolicy = { maxLoadTimeMs: 1000 }
//       const signedUrl = await signUrl(context.url);
//       context.url = signedUrl;
//       originalLoad(context, config, callbacks);
//     };
//   }
// }

interface Res {
  s3url: string
}


export default function VideoModule({ module }: IProps) {
  const [s3url, setS3] = useState<string | null>()
  const [keyId, setKeyId] = useState()
  const [loading,setLoading]=useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const playerRef = useRef<any>(null)
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  async function getS3() {
    setLoading(true)
    const res = await get<Res>(FUNCTIONS.course.getS3Url, { cmid: module.id })
    console.log(res.s3url,"mpd url")

    try {
      const { data } = await adminApi.get('modules', {
        params: {
          filters: {
            hls_url: {
              $eq: res.s3url
            }
          }
        }
      })
      setKeyId(JSON.parse(data.data[0].tracks)[0].key_id)
      setS3(res.s3url)
    } catch (e) {
      console.log(e)
    }finally{
      setLoading(false)
    }
  }

  const skipVideo = (seconds: number) => {
    const videoElement = playerRef.current?.videoElement;
    if (videoElement) {
      const newTime = Math.max(0, Math.min(currentTime + seconds, duration));
      videoElement.currentTime = newTime;
      setCurrentTime(newTime);
    }
  }

  const togglePlayPause = () => {
    const videoElement = playerRef.current?.videoElement;
    if (videoElement) {
      if (videoElement.paused) {
        videoElement.play().catch(console.error);
      } else {
        videoElement.pause();
      }
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    const videoElement = playerRef.current?.videoElement;
    if (videoElement) {
      videoElement.volume = newVolume;
      setVolume(newVolume);
      setIsMuted(newVolume === 0);
    }
  }

  const toggleMute = () => {
    const videoElement = playerRef.current?.videoElement;
    if (videoElement) {
      if (isMuted) {
        videoElement.volume = volume || 0.5;
        setIsMuted(false);
      } else {
        videoElement.volume = 0;
        setIsMuted(true);
      }
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    const videoElement = playerRef.current?.videoElement;
    if (videoElement) {
      videoElement.currentTime = newTime;
      setCurrentTime(newTime);
    }
  }

  const formatTime = (time: number) => {
    if (!isFinite(time)) return '0:00';
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = Math.floor(time % 60);
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  const resetControlsTimeout = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000);
  }

  // Set up video event listeners
  useEffect(() => {
    if (loading || !s3url || !keyId) return;
    
    const timer = setTimeout(() => {
      const videoElement = playerRef.current?.videoElement;
      if (!videoElement) return;

      const handleTimeUpdate = () => {
        setCurrentTime(videoElement.currentTime);
        resetControlsTimeout();
      };

      const handleLoadedMetadata = () => {
        setDuration(videoElement.duration);
      };

      const handlePlay = () => {
        setIsPlaying(true);
        resetControlsTimeout();
      };

      const handlePause = () => {
        setIsPlaying(false);
        setShowControls(true);
      };

      const handleEnded = () => {
        setIsPlaying(false);
        setShowControls(true);
      };

      const handleVolumeChange = () => {
        setVolume(videoElement.volume);
        setIsMuted(videoElement.muted || videoElement.volume === 0);
      };

      // Set initial values - only pause if video is playing (initial setup)
      // Don't force pause if user has already started playing
      const wasPlaying = !videoElement.paused;
      setDuration(videoElement.duration || 0);
      setCurrentTime(videoElement.currentTime || 0);
      setVolume(videoElement.volume);
      setIsMuted(videoElement.muted || videoElement.volume === 0);
      
      // Only set isPlaying based on actual video state, don't force pause
      setIsPlaying(wasPlaying);

      // Add event listeners
      videoElement.addEventListener('timeupdate', handleTimeUpdate);
      videoElement.addEventListener('loadedmetadata', handleLoadedMetadata);
      videoElement.addEventListener('play', handlePlay);
      videoElement.addEventListener('pause', handlePause);
      videoElement.addEventListener('ended', handleEnded);
      videoElement.addEventListener('volumechange', handleVolumeChange);

      return () => {
        videoElement.removeEventListener('timeupdate', handleTimeUpdate);
        videoElement.removeEventListener('loadedmetadata', handleLoadedMetadata);
        videoElement.removeEventListener('play', handlePlay);
        videoElement.removeEventListener('pause', handlePause);
        videoElement.removeEventListener('ended', handleEnded);
        videoElement.removeEventListener('volumechange', handleVolumeChange);
      };
    }, 500);

    return () => {
      clearTimeout(timer);
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [s3url, keyId, loading]);

  useEffect(() => {
    if (!module?.id) return
    getS3()
  }, [module.id])
  
  if (loading||!s3url || !keyId) {
    return (
      <div className="relative w-full h-full flex items-center justify-center bg-gray-100">
        <Loader />
      </div>
    );
  }
  
  return (
    <>
      <style>{`
        .video-controls input[type="range"] {
          -webkit-appearance: none;
          appearance: none;
        }
        .video-controls input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 2px solid #fff;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }
        .video-controls input[type="range"]::-moz-range-thumb {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: 2px solid #fff;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }
        .video-controls input[type="range"]:hover::-webkit-slider-thumb {
          background: #60a5fa;
          transform: scale(1.1);
        }
        .video-controls input[type="range"]:hover::-moz-range-thumb {
          background: #60a5fa;
          transform: scale(1.1);
        }
      `}</style>
      <div 
        className="relative w-full h-full overflow-visible group"
        onMouseMove={resetControlsTimeout}
        onMouseLeave={() => {
          if (isPlaying) {
            setTimeout(() => setShowControls(false), 2000);
          }
        }}
      >
        <ShakaPlayer
        ref={playerRef}
        keyId={keyId}
        src={s3url}
        //@ts-expect-error chromeless prop type
        chromeless={true}
      />
      
      {/* Custom Video Controls Bar */}
      <div 
        className={`video-controls absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/80 to-transparent px-4 py-3 transition-opacity duration-300 z-20 ${
          showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onMouseEnter={() => setShowControls(true)}
      >
        {/* Progress Bar */}
        <div className="mb-3">
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-1.5 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(currentTime / duration) * 100}%, #4b5563 ${(currentTime / duration) * 100}%, #4b5563 100%)`
            }}
          />
        </div>

        {/* Controls Row */}
        <div className="flex items-center gap-2">
          {/* Skip Backward Buttons */}
          {/* <button
            onClick={() => skipVideo(-20)}
            className="text-white hover:text-blue-400 transition-colors p-1.5 rounded hover:bg-white/10"
            aria-label="Skip backward 20 seconds"
            title="Skip backward 20 seconds"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            </svg>
          </button>
          <span className="text-xs text-gray-300 -ml-1">20</span> */}

          <button
            onClick={() => skipVideo(-10)}
            className="text-white hover:text-blue-400 transition-colors p-1.5 rounded hover:bg-white/10"
            aria-label="Skip backward 10 seconds"
            title="Skip backward 10 seconds"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <span className="text-xs text-gray-300 -ml-1">10</span>

          {/* Play/Pause Button */}
          <button
            onClick={togglePlayPause}
            className="text-white hover:text-blue-400 transition-colors p-2 rounded hover:bg-white/10"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          {/* Skip Forward Buttons */}
          <span className="text-xs text-gray-300">10</span>
          <button
            onClick={() => skipVideo(10)}
            className="text-white hover:text-blue-400 transition-colors p-1.5 rounded hover:bg-white/10"
            aria-label="Skip forward 10 seconds"
            title="Skip forward 10 seconds"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* <span className="text-xs text-gray-300">20</span>
          <button
            onClick={() => skipVideo(20)}
            className="text-white hover:text-blue-400 transition-colors p-1.5 rounded hover:bg-white/10"
            aria-label="Skip forward 20 seconds"
            title="Skip forward 20 seconds"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
            </svg>
          </button> */}

          {/* Time Display */}
          <div className="flex-1 text-right text-sm text-white font-mono ml-4">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-2 ml-4">
            <button
              onClick={toggleMute}
              className="text-white hover:text-blue-400 transition-colors p-1.5 rounded hover:bg-white/10"
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted || volume === 0 ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38.31 2.63.95 3.69 1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                </svg>
              ) : volume < 0.5 ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/>
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                </svg>
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-20 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(isMuted ? 0 : volume) * 100}%, #4b5563 ${(isMuted ? 0 : volume) * 100}%, #4b5563 100%)`
              }}
            />
          </div>
        </div>
      </div>
      </div>
    </>
  );
}
