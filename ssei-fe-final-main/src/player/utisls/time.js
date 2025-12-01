import React from 'react';

const Time = ({controls}) => {
    const [time, setTime] = React.useState({tTime:"00:00",cTime:"00:00"})
    React.useEffect(() => {
          if(controls){
            setInterval(() => {
                setTime({tTime:controls.getDuration(),cTime:controls.getCurrentTime()})
            }, 1000);
        }
     
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    
    return (
        <div className="time">
        {(` ${time.cTime}/${time.tTime}`)}
       </div>
    );
}

export default Time;
