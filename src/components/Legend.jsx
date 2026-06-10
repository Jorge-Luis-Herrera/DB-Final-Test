import React, { useState, useCallback } from 'react';

const items = [
  {
    label: 'Entidad',
    render: () => (
      <div className="w-12 h-7 flex items-center justify-center bg-blue-100 border-2 border-blue-600 rounded text-[8px] font-bold text-blue-900">
        Entidad
      </div>
    ),
  },
  {
    label: 'Entidad Débil',
    render: () => (
      <div className="w-12 h-7 flex items-center justify-center bg-blue-50 border-[3px] border-double border-blue-600 rounded text-[8px] font-bold text-blue-900">
        Débil
      </div>
    ),
  },
  {
    label: 'Interrelación',
    render: () => (
      <div className="w-8 h-8 flex items-center justify-center">
        <div className="w-8 h-8 bg-amber-100 border-2 border-amber-500 rotate-45 rounded-sm flex items-center justify-center">
          <span className="-rotate-45 text-[6px] font-bold text-amber-900">REL</span>
        </div>
      </div>
    ),
  },
  {
    label: 'Agregación',
    render: () => (
      <div className="w-12 h-12 flex items-center justify-center relative">
        <div className="absolute inset-0 border-2 border-dashed border-indigo-600 bg-indigo-50/50 rounded-sm"></div>
        <div className="w-5 h-5 bg-amber-100 border-2 border-amber-500 rotate-45 rounded-sm flex items-center justify-center z-10">
          <span className="-rotate-45 text-[5px] font-bold text-amber-900">A</span>
        </div>
      </div>
    ),
  },
  {
    label: 'Atributo',
    render: () => (
      <div className="w-10 h-10 flex items-center justify-center bg-gray-50 border-2 border-solid border-gray-400 rounded-full text-[8px] text-gray-700">
        Atr
      </div>
    ),
  },
  {
    label: 'Atrib. Heredado',
    render: () => (
      <div className="w-10 h-10 flex items-center justify-center bg-gray-50 border-2 border-dashed border-gray-400 rounded-full text-[8px] text-gray-700">
        H.
      </div>
    ),
  },
  {
    label: 'Especialización',
    render: () => (
      <div className="w-8 h-4 flex items-start justify-center">
        <div className="w-full h-full border-2 border-t-0 border-gray-500 rounded-b-full bg-transparent"></div>
        <span className="absolute text-[6px] font-bold text-gray-600">ISA</span>
      </div>
    ),
  },
  {
    label: 'Cardinalidad',
    render: () => (
      <div className="text-[10px] font-bold text-red-700 bg-white/80 px-1.5 border border-red-300 rounded">
        (0,*)
      </div>
    ),
  },
];

export default function Legend() {
  const [open, setOpen] = useState(true);

  const toggle = useCallback((e) => {
    e.stopPropagation();
    setOpen((v) => !v);
  }, []);

  return (
    <div className="bg-white/95 border border-gray-300 rounded-lg shadow-lg text-xs select-none">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between px-3 py-2 font-semibold text-gray-700 hover:bg-gray-50 rounded-t-lg"
      >
        <span>Leyenda</span>
        <span className="text-gray-400 text-sm leading-none">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="px-3 pb-2 space-y-2">
          {items.map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className="flex-shrink-0 flex items-center justify-center w-14 h-12">
                {item.render()}
              </div>
              <span className="text-gray-600 text-[11px]">{item.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
