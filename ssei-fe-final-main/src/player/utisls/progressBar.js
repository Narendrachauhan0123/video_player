import React from "react";

const ProgressBar = ({controls}) => {
  const [percentage, setPercentage] = React.useState(1);

  React.useEffect(() => {
    if (controls) {
        setInterval(() => {
        const percentage = controls.seekPercentage();
        setPercentage(percentage);  
      }, 1000);
    }
   // eslint-disable-next-line react-hooks/exhaustive-deps
   }, []);

  
   const handleSeek = (val) => {
    console.log(val);
    const newValue = val.target.value;
    setPercentage(newValue);
    controls.seekTo(newValue);
  }


  return (
     <input
      type="range"
      className="progress-container"
      width={"100%"}
      height={"100%"}
      color="white"
      min={0}
      max={100}
      value={percentage}
      onChange={(val) => handleSeek(val)}/>
  );
};

export default ProgressBar;



