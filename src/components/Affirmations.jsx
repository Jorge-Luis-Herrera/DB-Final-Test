import React, { useState, useCallback } from 'react';

const affirmations = [
  {
    concept: 'Entidad',
    desc: 'Objeto del mundo real con identidad propia. Rectángulo borde sólido. Ej: Cliente, Auto.',
  },
  {
    concept: 'Ent. Débil',
    desc: 'Depende de otra entidad para su identificación. Bordes dobles. Sin PK propia.',
  },
  {
    concept: 'Interrelación',
    desc: 'Asociación semántica entre entidades. Se representa con un rombo.',
  },
  {
    concept: 'Agregación',
    desc: 'Relación abstraída como entidad de nivel superior. Rombo dentro de marco punteado.',
  },
  {
    concept: 'Atributo',
    desc: 'Propiedad descriptiva de una entidad o relación. Círculo borde sólido.',
  },
  {
    concept: 'Atrib. Heredado',
    desc: 'PK heredada de entidad participante en agregación. Círculo borde punteado.',
  },
  {
    concept: 'Especialización',
    desc: 'Relación "es-un" entre entidad general y subtipos específicos. Símbolo ISA.',
  },
  {
    concept: 'Cardinalidad',
    desc: 'Cuantifica la participación de una entidad en una relación. Ej: (0,n), (1,1).',
  },
];

export default function Affirmations() {
  const [open, setOpen] = useState(true);

  const toggle = useCallback((e) => {
    e.stopPropagation();
    setOpen((v) => !v);
  }, []);

  return (
    <div className="bg-white/95 border border-gray-300 rounded-lg shadow-lg text-xs select-none max-w-[280px]">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between px-3 py-2 font-semibold text-gray-700 hover:bg-gray-50 rounded-t-lg"
      >
        <span>Afirmaciones</span>
        <span className="text-gray-400 text-sm leading-none">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="px-3 pb-2 space-y-1.5">
          {affirmations.map((a) => (
            <div key={a.concept} className="text-[10px]">
              <strong className="text-indigo-700">{a.concept}:</strong>{' '}
              <span className="text-gray-600">{a.desc}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
