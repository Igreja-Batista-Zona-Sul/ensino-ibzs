'use client';

import React from 'react';

interface Props {
  className?: string;
}

export default function IBZSLogo({ className = '' }: Props) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Clean Typographic Badge */}
      <div className="px-3 py-1.5 rounded-xl bg-white text-ibzs-navy font-black tracking-wider text-lg shadow-sm border border-blue-200">
        IBZS
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className="font-extrabold tracking-tight text-white text-lg sm:text-xl leading-none">
            REDE DE ENSINO
          </span>
        </div>
        <span className="text-[11px] text-blue-200/90 font-medium tracking-wide">
          Igreja Batista Zona Sul
        </span>
      </div>
    </div>
  );
}
