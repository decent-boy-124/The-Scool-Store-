import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; 
// Note: We are mocking motion for this env, using standard CSS in index.html for critical anims
// but for complex ones, we'll use CSS modules logic via style prop.

const useCountdown = (targetDate: Date) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return timeLeft;
};

// Style 1: Rocket Ship (Vertical movement)
export const RocketCountdown = ({ targetDate }: { targetDate: Date }) => {
  const { hours, minutes, seconds } = useCountdown(targetDate);
  
  return (
    <div className="relative bg-schol-dark rounded-3xl p-6 text-white overflow-hidden shadow-2xl border-4 border-schol-yellow/50">
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      <div className="relative z-10 flex flex-col items-center">
        <h3 className="font-heading text-xl mb-4 text-schol-yellow">Flash Launch! 🚀</h3>
        <div className="flex gap-4">
          {[hours, minutes, seconds].map((val, i) => (
            <div key={i} className="flex flex-col items-center relative">
              <div className="w-16 h-20 bg-gray-800 rounded-lg flex items-center justify-center text-3xl font-heading border-b-4 border-gray-600 relative overflow-hidden group">
                 {/* Simulate rocket shaking */}
                 <span className="animate-wiggle inline-block">{String(val).padStart(2, '0')}</span>
                 <div className="rocket-trail"></div>
              </div>
              <span className="text-xs mt-2 font-sub text-gray-400">{['HRS', 'MIN', 'SEC'][i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Style 2: Cute Panda Box
export const PandaCountdown = ({ targetDate }: { targetDate: Date }) => {
  const { hours, minutes, seconds } = useCountdown(targetDate);
  
  return (
    <div className="bg-schol-mint rounded-3xl p-6 shadow-xl border-dashed border-4 border-white relative overflow-hidden">
      <div className="absolute -right-4 -top-4 text-6xl opacity-20 rotate-12">🐼</div>
      <div className="relative z-10 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
           <span className="text-2xl">🎁</span>
           <h3 className="font-heading text-xl text-schol-dark">Surprise Ending!</h3>
        </div>
        <div className="flex justify-center gap-3">
          {[hours, minutes, seconds].map((val, i) => (
             <div key={i} className="bg-white text-schol-dark rounded-full w-14 h-14 flex items-center justify-center font-bold font-sub text-xl shadow-inner border-2 border-schol-coral">
               {val}
             </div>
          ))}
        </div>
        <div className="mt-3 text-sm font-body text-schol-dark/80">
          The panda opens the box when time is up!
        </div>
      </div>
    </div>
  );
};

// Style 3: School Bus
export const BusCountdown = ({ targetDate }: { targetDate: Date }) => {
  const { hours, minutes, seconds } = useCountdown(targetDate);

  return (
    <div className="bg-schol-yellow rounded-xl p-4 shadow-[0_10px_0_rgba(212,170,0,1)] border-2 border-yellow-500 relative mt-4">
       {/* Bus Wheels */}
       <div className="absolute -bottom-6 left-8 w-10 h-10 bg-schol-dark rounded-full border-4 border-gray-400 animate-spin"></div>
       <div className="absolute -bottom-6 right-8 w-10 h-10 bg-schol-dark rounded-full border-4 border-gray-400 animate-spin"></div>
       
       <div className="flex items-center justify-between border-b-2 border-yellow-600 pb-2 mb-2">
         <span className="font-heading text-schol-dark uppercase tracking-widest text-lg">School Bus 01</span>
         <div className="flex gap-1">
           <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
           <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse delay-75"></div>
         </div>
       </div>
       
       <div className="flex justify-between items-center bg-schol-dark/10 rounded-lg p-2">
          {[hours, minutes, seconds].map((val, i) => (
            <div key={i} className="bg-schol-dark text-schol-yellow font-heading text-2xl w-12 h-14 rounded flex items-center justify-center relative overflow-hidden">
               {/* Flip effect mock */}
               <div className="absolute top-0 left-0 w-full h-1/2 bg-white/10 border-b border-black/20"></div>
               {String(val).padStart(2, '0')}
            </div>
          ))}
       </div>
    </div>
  );
};
