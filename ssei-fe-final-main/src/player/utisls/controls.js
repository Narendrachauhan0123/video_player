import { formatTime } from "../format";
class Controls{
    ref;
     constructor(ref){
        this.ref = ref;
        return this;
    }


    play(){
        // this.ref.current.play();
    }
    pause(){
        // this.ref.current.pause();
    }

    seekForward(sec=5){
        this.ref.current.seekTo(this.ref.current.getCurrentTime() + sec)
    }

    seekBackward(sec=5){
        this.ref.current.seekTo(this.ref.current.getCurrentTime() - sec)
    }

    seekTo(time){
         const cTime = Math.round((this?.ref?.current?.getDuration()*(time/100)));
         this.ref.current.seekTo(cTime);
    }

    volumeUp(){

    }
    volumeDown(){

    }

    seekPercentage(){
        return Math.round(((this?.ref?.current?.getCurrentTime()/this?.ref?.current?.getDuration()) * 100));
    }

    getDuration(){
        const duration = this?.ref?.current?.getDuration();
        return formatTime(duration);

    }

    getCurrentTime(){

        const currentTime = this?.ref?.current?.getCurrentTime();
        return formatTime(currentTime);

    }
}



export default Controls;