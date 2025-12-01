// import React from "react";
// import ReactPlayer from "react-player";
// import Controls from "../utisls/controls";
// import ProgressBar from "../utisls/progressBar";
// import QualityControl from "../utisls/qualityControl";
// import Time from "../utisls/time";
// import QualityChange from "../utisls/QualityChange";
// import { exractM3u8Url } from "../utisls/extractM3U8url";
// // import Header from "./Header";
// // import Loader from "./Loader";
// import "./Control.css";
// import Loader from "app/components/loder";

// interface IProps {
//   url: string
// }

// const CustomPlayer = ({ url: uri }: IProps) => {
//   console.log(uri)
//   const vidRef = React.useRef(null);
//   const [qualityControl, setQualityControl] = React.useState([]);
//   const [controls, setControls] = React.useState<Controls | null>(null);
//   const [playing, setPlaying] = React.useState(false);
//   const [quality, setQuality] = React.useState(1);
//   const [qualityChange, setQualityChange] = React.useState();
//   const [isFullScreen, setIsFullScreen] = React.useState(false);
//   const [isLoading, setIsLoading] = React.useState(false);
//   const [inputValue, ] = React.useState();
//   // const [videoUrl, setVideoUrl] = React.useState();
//   const [renderUrl, ] = React.useState(false);
//   const [boolean, setBoolean] = React.useState(true);
//   const [initialUrl, ] = React.useState(uri);
//   const [isHover, setIsHover] = React.useState(false);
//   const { lastSegment, base } = exractM3u8Url(uri)!;

//   const url = !uri
//     ? qualityChange
//       ? `${base}${qualityChange}`
//       : `${base}${lastSegment}`
//     : `${base}${boolean ? lastSegment : qualityChange}`;
//   console.log({url})
//   React.useEffect(() => {
//     if (vidRef !== null) {
//       const controls = new Controls(vidRef);
//       setControls(controls);
//     }
//     // document.getElementById("video-container")?.requestFullscreen();
//   }, []);

//   React.useEffect(() => {
//     if (isFullScreen) {
//       document.getElementById("video-container")?.requestFullscreen();
//     } else {
//       document.exitFullscreen();
//     }
//   }, [isFullScreen]);

//   // const HandleVideoUrl = () => {
//   //   if (inputValue) {
//   //     const newVideoUrl = inputValue;
//   //     setVideoUrl(newVideoUrl);
//   //     setInitialUrl(newVideoUrl);
//   //     setRenderUrl(true);
//   //     setBoolean(true);
//   //   } else {
//   //     alert("please enter videoUrl")
//   //   }
//   // };
//   React.useEffect(() => {
//     setIsLoading(true);
//     setTimeout(() => {
//       setIsLoading(false);
//     }, 500);
//   }, []);


//   const handleMouseEnter = () => {
//     setIsHover(true);
//   };
//   const handleMouseLeave = () => {
//     setIsHover(false);
//   };

//   return (
//     <>
//       <div className="Container">
//         {/* <Header
//           inputValue={inputValue}
//           setInputValue={setInputValue}
//           HandleVideoUrl={HandleVideoUrl}
//         /> */}
//         <div style={{ width: "90%", marginTop: "10px", margin: "auto" }}> 
//           {!isLoading ? (
//             <div 
//               className={!uri ? "changeUrl" : "changeUrlyoutube"}
//               onMouseEnter={handleMouseEnter}
//               onMouseLeave={handleMouseLeave}
//             >
//               <div id="video-container">
//                 <div
//                   onClick={() => {
//                     setPlaying(!playing);
//                   }}
//                   style={{ width: "100%", height: "100%" }}
//                 >
//                   {isHover && (
//                     <div
//                       className="center-icons"
//                       onClick={() => setPlaying(!playing)}
//                       data-aos="zoom-in"
//                     >
//                       <div className="icons">
//                         {playing ? (
//                           <i className="bx bx-pause"></i>
//                         ) : (
//                           <i className="bx bx-play"></i>
//                         )}
//                       </div>
//                     </div>
//                   )}
//                   <ReactPlayer
//                     className="reactPlayer"
//                     width="100%"
//                     height="100%"
//                     ref={vidRef}
//                     url={url}
//                     config={{
//                       //@ts-expect-error invalid option
//                       twitch: { options: { controls: false } },
//                     }}
//                     playbackRate={quality}
//                     playing={playing}
//                   />
//                 </div>

//                 {isHover && (
//                   <div
//                     className="control-container"
//                     data-aos={isFullScreen ? null : "zoom-in"}
//                     data-aos-easing="linear"
//                   >
//                     <div className="control-bar">
//                       <div className="sound-bar">
//                         <i className="bx bx-volume-full"></i>
//                       </div>
//                       {controls && <ProgressBar controls={controls} />}
//                       {controls && <Time controls={controls} />}
//                     </div>
//                     <div>
//                       <div
//                         className="play-btn"
//                         onClick={() => {
//                           setPlaying(!playing);
//                         }}
//                       >
//                         {playing ? (
//                           <i className="bx bx-pause"></i>
//                         ) : (
//                           <i className="bx bx-play"></i>
//                         )}
//                       </div>
//                       <div className="seek-btn">
//                         <i
//                           className="bx bxs-rewind-circle"
//                           onClick={() => controls?.seekBackward(5)}
//                         ></i>
//                         &nbsp;
//                         <i
//                           className="bx bxs-fast-forward-circle"
//                           onClick={() => controls?.seekForward(5)}
//                         ></i>
//                       </div>
//                     </div>
//                     <div style={{ marginTop: "3px" }} >
//                       <QualityControl
//                         onChange={(val:number) => {
//                           setPlaying(true);
//                           setQuality(val);
//                         }}
//                       />
//                       <QualityChange
//                         url={!renderUrl ? initialUrl : inputValue}
//                         setQualityChange={setQualityChange}
//                         qualityControl={qualityControl}
//                         setQualityControl={setQualityControl}
//                         setBoolean={setBoolean}
//                         inputValue={inputValue}
//                       />

//                       <div
//                         className="fullScreen-btn"
//                         onClick={() => setIsFullScreen(!isFullScreen)}
//                       >
//                         {isFullScreen ? (
//                           <i className="bx bx-exit-fullscreen exit"></i>
//                         ) : (
//                           <i className="bx bx-fullscreen"></i>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           ) : (
//             <Loader/>
//             // <Loader />
//           )}
//         </div>
//       </div>
//     </>
//   );
// };
// export default CustomPlayer;
