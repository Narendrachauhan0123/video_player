/* eslint-disable react-hooks/exhaustive-deps */
'use client'
import Loader from 'app/components/loder';
import React from 'react';
import 'shaka-player/dist/controls.css';

interface IProps extends Record<string, string | Record<string, string>> {
  src: string;
  config: Record<string, string>;
  chromeless: any;
  className: string
}

const config = {
  drm: {
    servers: {
      // 'com.widevine.alpha': 'http://localhost:33333/license'
      // 'com.widevine.alpha': 'http://3.111.171.131:33333/license'
      'com.widevine.alpha': 'https://ssei.autogpt.tools/api/license/'
    },
    advanced: {
      'com.widevine.alpha': {
        videoRobustness: 'HW_SECURE_ALL',  // Require hardware security
        audioRobustness: 'HW_SECURE_ALL'
      }
    }
  }
}

function ShakaPlayer({ src, keyId, chromeless, className, ...rest }: IProps, ref: React.Ref<unknown> | undefined) {
  const uiContainerRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [player, setPlayer] = React.useState<any>(null);
  const [ui, setUi] = React.useState<any>(null);
  const [shaka, setShaka] = React.useState<any>(null);
  console.log(keyId, "top")

  // Load Shaka Player dynamically
  React.useEffect(() => {
    const loadShaka = async () => {
      if (typeof window !== 'undefined') {
        const shakaModule = await import('shaka-player/dist/shaka-player.ui');
        setShaka(shakaModule.default);
      }
    };
    loadShaka();
  }, []);

  React.useEffect(() => {
    if (!player) return;

    const checkDRMSupport = async () => {
      try {
        const config = await navigator.requestMediaKeySystemAccess('com.widevine.alpha', [{
          videoCapabilities: [{
            contentType: 'video/mp4; codecs="avc1.42E01E"',
            robustness: 'HW_SECURE_ALL'
          }]
        }]);

        console.log('Hardware DRM supported:', config);
      } catch (error) {
        console.error('L1 not supported, falling back to L3', error);
        alert('Your device does not support Hardware DRM required for this content. Please try on a compatible device.');
      }
    };

    checkDRMSupport();
  }, [player]);

  function requestFilter(type: any, request: any) {
    console.log({ type, request })
    if (shaka && type === shaka.net.NetworkingEngine.RequestType.LICENSE) {
      // const reqbody = shaka.util.StringUtils.fromUTF8(request.data);
      request.uris = [
        'https://ssei.autogpt.tools/api/license/'
        // 'http://localhost:33333/license'
      ];
      console.log(request.headers, "headers built in")
      request.headers["Content-Type"] = "application/octet-stream";
      request.headers["X-Key-Id"] = keyId;
      request.headers["X-Require-Hardware-DRM"] = "true";
    }
  }

  React.useEffect(() => {
    if (!shaka || !videoRef.current) return;
    const playerInstance = new shaka.Player(videoRef.current);
    setPlayer(playerInstance);
    let uiInstance: any = null;
    if (!chromeless) {
      uiInstance = new shaka.ui.Overlay(
        playerInstance,
        uiContainerRef.current!,
        videoRef.current
      );
      setUi(uiInstance);
    }
    playerInstance.getNetworkingEngine()?.registerRequestFilter(requestFilter);
    return () => {
      playerInstance.destroy();
      if (uiInstance) uiInstance.destroy();
    };
  }, [shaka, src, keyId]);

  React.useEffect(() => {
    if (player && config) {
      player.configure(config);
    }
  }, [player, config]);

  React.useEffect(() => {
    if (player && src) {
      player.load(src).catch((err: any) => {
        console.error('Shaka load error', err);
        // Log additional details for debugging in WebView
        if (typeof window !== 'undefined' && (window as any).ReactNativeWebView) {
          console.log('Running in React Native WebView - DRM/EME context available');
        }
        // Check if EME/DRM is supported
        const nav = navigator as any;
        if (typeof nav.requestMediaKeySystemAccess === 'function') {
          console.log('EME API is available');
        } else {
          console.warn('EME API not available - DRM may not work');
        }
      });
    }
  }, [player, src]);

  React.useImperativeHandle(
    ref,
    () => ({
      get player() {
        return player;
      },
      get ui() {
        return ui;
      },
      get videoElement() {
        return videoRef.current;
      },
    }),
    [player, ui]
  );

  if (!shaka) {
    return (
      <div className={className} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
        <Loader />
      </div>
    );
  }

  return (
    <div ref={uiContainerRef} className={className} style={{ width: '100%', height: '100%', position: 'relative', overflow: 'visible' }}>
      <video
        ref={videoRef}
        autoPlay={false}
        playsInline={true}
        webkit-playsinline="true"
        x-webkit-airplay="allow"
        preload="metadata"
        style={{ width: '100%', height: '100%', objectFit: 'contain', backgroundColor: '#000' }}
        {...rest}
      />
    </div>
  );
}
//@ts-expect-error for future
export default React.forwardRef(ShakaPlayer);
