import { useCallback } from 'react';

const menuItems = [
  {
    id: '1',
    label: '1',
    subItems: [
      { id: '1.1', label: 'Modelo MERX' },
      { id: '1.2', label: 'Diseño Intuitivo' },
      { id: '1.3', label: 'Justificación' },
    ],
  },
  { id: '2', label: '2', subItems: [
    { id: '2.1', label: 'Modelo MERX' },
    { id: '2.2', label: 'Diseño Intuitivo' },
    { id: '2.3', label: 'Justificación' },
  ] },
  { id: '3', label: '3', subItems: [
    { id: '3.1', label: 'Contenido más visto' },
    { id: '3.2', label: 'Minutos por usuario' },
    { id: '3.3', label: 'Usuarios +2 contenidos' },
    { id: '3.4', label: 'Género más popular' },
    { id: '3.5', label: 'Usuarios sin películas' },
    { id: '3.6', label: 'Promedio por país' },
  ] },
  { id: '4', label: '4', subItems: [
    { id: '4.1', label: 'Películas por director' },
    { id: '4.2', label: 'Secciones Cuba/Argentina' },
    { id: '4.3', label: 'Duración máxima x sección' },
    { id: '4.4', label: 'Jueces menores 20 años' },
    { id: '4.5', label: 'Películas premiadas 2011-12' },
    { id: '4.6', label: 'Cant./prom. por tipo sección' },
    { id: '4.7', label: 'Películas más laureadas' },
    { id: '4.8', label: 'Óperas Primas +1 premio' },
    { id: '4.9', label: 'Jurados 5+ pelis premiadas' },
    { id: '4.10', label: 'Jueces mismo país película' },
  ] },
  { id: '5', label: '5', subItems: [
    { id: '5.1', label: '3FN y BCFN' },
    { id: '5.2', label: 'PPDF' },
    { id: '5.3', label: 'PLJ' },
  ] },
];

export default function SidebarMenu({ open, onToggle, activeExercise, onSelect }) {
  const expanded = open !== null;

  const handleNumberClick = useCallback(
    (itemId) => {
      if (open === itemId) {
        onToggle(null);
      } else {
        onToggle(itemId);
      }
    },
    [open, onToggle]
  );

  return (
    <div
      className={`bg-slate-800 text-white flex flex-col overflow-y-auto transition-all duration-200 ease-in-out border-r border-slate-700 ${
        expanded ? 'w-52' : 'w-9'
      }`}
    >
      {menuItems.map((item) => {
        const isOpen = open === item.id;
        const hasSubItems = item.subItems.length > 0;
        const isActiveParent = item.subItems.some((s) => s.id === activeExercise);
        return (
          <div key={item.id}>
            {/* Main number button */}
            <button
              onClick={() => handleNumberClick(item.id)}
              className={`w-full flex items-center gap-2 px-2 py-2.5 hover:bg-slate-700 transition-colors text-left relative ${
                isOpen ? 'bg-slate-700' : ''
              } ${!expanded ? 'justify-center' : ''} ${
                !expanded && isActiveParent ? 'bg-slate-700/50' : ''
              }`}
              title={`Ejercicio ${item.id}`}
            >
              {!expanded && isActiveParent && (
                <span className="absolute left-0.5 top-1/2 -translate-y-1/2 w-1 h-4 bg-indigo-400 rounded-full"></span>
              )}
              <span className="text-sm font-bold min-w-[20px] text-center">{item.label}</span>
              {expanded && (
                <span className="text-[10px] text-slate-400 truncate">Ejercicio {item.id}</span>
              )}
            </button>

            {/* Sub-items (only when expanded and this item is open) */}
            {expanded && isOpen && hasSubItems && (
              <div className="bg-slate-900/50">
                {item.subItems.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => onSelect(sub.id)}
                    className={`w-full flex items-center gap-2 pl-7 pr-2 py-2 text-xs transition-colors text-left ${
                      activeExercise === sub.id
                        ? 'bg-indigo-500/30 text-indigo-200 font-semibold border-l-2 border-indigo-400'
                        : 'text-slate-300 hover:bg-slate-700/50'
                    }`}
                  >
                    <span className="min-w-[24px] text-slate-500">{sub.id}</span>
                    <span>{sub.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
