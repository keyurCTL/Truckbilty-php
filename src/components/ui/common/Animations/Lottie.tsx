import React from 'react';
import Lottie from 'lottie-react';
import successAnimation from './success-lottie.json';

const LottieWithEvents = () => {
     // Reference for Lottie instance
     const lottieRef = React.useRef<any>(null);

     // Event Handler Functions
     const handleComplete = () => {
          console.log('Animation completed!');
     };

     const handleLoopComplete = () => {
          console.log('Loop completed!');
     };

     const handleEnterFrame = (e: any) => {
          console.log('Frame:', e.currentTime);
     };

     React.useEffect(() => {
          const animationInstance = lottieRef.current;

          if (animationInstance) {
               animationInstance.addEventListener('complete', handleComplete);
               animationInstance.addEventListener('loopComplete', handleLoopComplete);
               animationInstance.addEventListener('enterFrame', handleEnterFrame);
          }

          // Cleanup Listeners
          return () => {
               if (animationInstance) {
                    animationInstance.removeEventListener('complete', handleComplete);
                    animationInstance.removeEventListener('loopComplete', handleLoopComplete);
                    animationInstance.removeEventListener('enterFrame', handleEnterFrame);
               }
          };
     }, []);

     return (
          <Lottie
               animationData={successAnimation}
               loop={true}
               lottieRef={lottieRef}
               className="w-64 h-64"
          />
     );
};

export default LottieWithEvents;
