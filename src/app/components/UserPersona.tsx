import React from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import svgPaths from '../../imports/svg-sw4e4m9py9';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export function UserPersona() {
  return (
    <motion.div {...fadeInUp} className="flex flex-col items-center gap-10 mt-20">
       {/* Header */}
       <div className="flex flex-col items-center gap-4 text-center">
           <div className="w-8 h-8 rounded-full bg-[#353535] flex items-center justify-center text-[#f5f5f5] text-[20px] font-medium">3</div>
           <h2 className="text-[40px] font-extralight text-[#f5f5f5]">User Persona</h2>
           <p className="text-[16px] text-[#c9c9c9] max-w-xl font-extralight">
              Data based on qualitative interviews with clinic management and front-desk staff (booking log analysis).
           </p>
       </div>

       {/* Card */}
       <div className="w-full bg-[#f1f0f0] rounded-[20px] p-8 md:p-12 lg:p-16 text-[#121212] overflow-hidden">
           <div className="flex flex-col lg:flex-row gap-12 justify-between">
               {/* Left: Persona Info */}
               <div className="flex flex-col gap-10 lg:w-1/3 relative shrink-0">
                   <div className="flex flex-col gap-4">
                       <h3 className="text-[40px] font-medium leading-tight font-['Lexend']">Anna Novak</h3>
                       <p className="text-[20px] font-light font-['Lexend']">Enterpreneur/Active mom</p>
                   </div>
                   
                   <div className="flex flex-col gap-2 text-[16px] font-['Lexend']">
                       <p><span className="font-medium">Age :</span> 38 yrs old</p>
                       <p><span className="font-medium">Location :</span> Local region</p>
                       <p>
                           <span className="font-medium">Tech Literacy : High</span>
                           <span className="text-black/50 text-[12px] ml-1">(Instagram daily user)</span>
                       </p>
                   </div>

                   {/* Woman Illustration - Reconstructed from provided Figma code */}
                   <div className="relative w-[300px] h-[300px] mt-10 lg:mt-20 scale-75 origin-top-left sm:scale-100">
                        {/* Group 1 container */}
                        <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-[#C082FF]/20 shadow-xl bg-white">
                             <ImageWithFallback 
                                src="https://images.unsplash.com/photo-1509117947687-5090307f5ee7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGF2YXRhciUyMGZsYXQlMjBpbGx1c3RyYXRpb24lMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzE1NTQwMDh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                                alt="Active mom cartoon interpretation"
                                className="w-full h-full object-cover"
                             />
                        </div>
                   </div>
               </div>

               {/* Right: Details */}
               <div className="flex flex-col gap-10 lg:w-2/3 mt-8 lg:mt-0 font-['Lexend']">
                    {/* About */}
                    <div className="flex flex-col gap-4">
                        <div className="border-b border-black/80 pb-2 w-full">
                            <span className="text-[16px] font-normal">About</span>
                        </div>
                        <p className="text-[14px] font-light leading-relaxed text-black/60">
                            Anna represents the core clientele (80%): active women aged 35-55 who value aesthetic care. She is accustomed to higher standards but seeks a better price-to-quality ratio than what capital city clinics offer. She primarily engages via Instagram and visits the website on her mobile to verify credibility before booking.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Goals */}
                        <div className="flex flex-col gap-4">
                            <div className="border-b border-black/80 pb-2 w-[241px]">
                                <span className="text-[16px] font-normal">Goals</span>
                            </div>
                            <ul className="list-disc pl-5 space-y-2 text-[14px] text-black/60 font-light max-w-[241px]">
                                <li>
                                    <span className="font-bold text-black">Trust Validation:</span> Needs visual proof (Before/After) that the clinic matches "Capital City quality" despite the regional location.
                                </li>
                                <li>
                                    <span className="font-bold text-black">Expects a high-end feeling</span>
                                </li>
                                <li>Better live, better life</li>
                            </ul>
                        </div>

                        {/* Frustrations */}
                        <div className="flex flex-col gap-4">
                            <div className="border-b border-black/80 pb-2 w-[241px]">
                                <span className="text-[16px] font-normal">Frustrations</span>
                            </div>
                            <ul className="list-disc pl-5 space-y-2 text-[14px] text-black/60 font-light max-w-[241px]">
                                <li>Is it worth the visit? (The web must answer "YES" visually)</li>
                                <li>Can't spend 15 minutes clicking through a non-responsive menu.</li>
                            </ul>
                        </div>
                    </div>
               </div>
           </div>
       </div>
    </motion.div>
  );
}
