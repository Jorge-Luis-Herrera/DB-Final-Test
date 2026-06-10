import React, { useState } from 'react';
import { Handle, Position } from '@xyflow/react';

function ToggleButton({ collapsed, onToggle }) {
  const handleClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    onToggle?.();
  };
  return (
    <button
      onClick={handleClick}
      className="absolute -top-2.5 -right-2.5 w-5 h-5 flex items-center justify-center bg-indigo-500 text-white text-xs rounded-full shadow-md hover:bg-indigo-600 z-50 leading-none cursor-pointer"
    >
      {collapsed ? '+' : '−'}
    </button>
  );
}

export const EntityNode = ({ id, data }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="px-4 py-2 shadow-md rounded-md bg-blue-100 border-2 border-blue-600 font-bold text-blue-900 min-w-[120px] text-center cursor-pointer hover:bg-blue-200 transition-colors relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {hovered && <ToggleButton collapsed={data.collapsed} onToggle={() => data.onToggle?.(id)} />}
      <Handle type="target" id="top" position={Position.Top} className="w-2 h-2" />
      <Handle type="target" id="left" position={Position.Left} className="w-2 h-2" />
      {data.label}
      <Handle type="source" id="bottom" position={Position.Bottom} className="w-2 h-2" />
      <Handle type="source" id="right" position={Position.Right} className="w-2 h-2" />
    </div>
  );
};

export const WeakEntityNode = ({ id, data }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="px-4 py-2 shadow-md rounded-md bg-blue-50 border-[3px] border-double border-blue-600 font-bold text-blue-900 min-w-[120px] text-center cursor-pointer hover:bg-blue-100 transition-colors relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {hovered && <ToggleButton collapsed={data.collapsed} onToggle={() => data.onToggle?.(id)} />}
      <Handle type="target" id="top" position={Position.Top} className="w-2 h-2" />
      <Handle type="target" id="left" position={Position.Left} className="w-2 h-2" />
      {data.label}
      <Handle type="source" id="bottom" position={Position.Bottom} className="w-2 h-2" />
      <Handle type="source" id="right" position={Position.Right} className="w-2 h-2" />
    </div>
  );
};

export const RelationNode = ({ id, data }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="w-24 h-24 flex items-center justify-center relative cursor-pointer group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {hovered && <ToggleButton collapsed={data.collapsed} onToggle={() => data.onToggle?.(id)} />}
      <div className="absolute inset-0 bg-amber-100 border-2 border-amber-500 transform rotate-45 rounded-sm group-hover:bg-amber-200 transition-colors"></div>
      <div className="relative z-10 text-amber-900 font-semibold text-[11px] leading-tight text-center px-1">
        {data.label}
      </div>
      <Handle type="target" id="top" position={Position.Top} className="w-2 h-2 z-20" />
      <Handle type="target" id="left" position={Position.Left} className="w-2 h-2 z-20" />
      <Handle type="source" id="bottom" position={Position.Bottom} className="w-2 h-2 z-20" />
      <Handle type="source" id="right" position={Position.Right} className="w-2 h-2 z-20" />
    </div>
  );
};

export const AggregationNode = ({ id, data }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="w-28 h-28 flex items-center justify-center relative border-2 border-dashed border-indigo-600 bg-indigo-50/50 rounded-sm cursor-pointer group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {hovered && <ToggleButton collapsed={data.collapsed} onToggle={() => data.onToggle?.(id)} />}
      <div className="absolute inset-2 bg-amber-100 border-2 border-amber-500 transform rotate-45 rounded-sm group-hover:bg-amber-200 transition-colors"></div>
      <div className="relative z-10 text-amber-900 font-bold text-[10px] leading-tight text-center px-1">
        {data.label}
      </div>
      <Handle type="target" id="top" position={Position.Top} className="w-2 h-2 z-20" />
      <Handle type="target" id="left" position={Position.Left} className="w-2 h-2 z-20" />
      <Handle type="source" id="bottom" position={Position.Bottom} className="w-2 h-2 z-20" />
      <Handle type="source" id="right" position={Position.Right} className="w-2 h-2 z-20" />
    </div>
  );
};

export const HierarchyNode = ({ data }) => {
  return (
    <div className="w-10 h-5 flex items-start justify-center relative cursor-pointer">
      <div
        className="w-full h-full border-2 border-t-0 border-gray-500 rounded-b-full bg-transparent"
      ></div>
      <span className="absolute text-gray-700 text-[9px] font-bold leading-none">
        ISA
      </span>
      <Handle type="target" id="top" position={Position.Top} className="w-2 h-2 z-20" />
      <Handle type="source" id="bottom" position={Position.Bottom} className="w-2 h-2 z-20" />
    </div>
  );
};

export const AttributeNode = ({ data }) => {
  const borderClass = data.inherited ? 'border-dashed' : 'border-solid';
  return (
    <div className={`flex items-center justify-center w-[85px] h-[85px] bg-gray-50 border border-gray-400 ${borderClass} rounded-full shadow-sm text-[10px] text-center p-1 break-words`}>
      <span className={data.isPrimaryKey ? 'underline font-bold text-gray-900' : 'text-gray-700'}>
        {data.label}
      </span>
      <Handle type="target" position={Position.Top} className="opacity-0 z-0" />
      <Handle type="source" position={Position.Bottom} className="opacity-0 z-0" />
      <Handle type="source" id="left" position={Position.Left} className="opacity-0 z-0" />
      <Handle type="source" id="right" position={Position.Right} className="opacity-0 z-0" />
    </div>
  );
};

export const CardinalityNode = ({ data }) => {
  return (
    <div className="text-sm font-semibold text-red-700 bg-white/80 px-1 border border-transparent hover:border-red-300 rounded cursor-move shadow-sm">
      {data.label}
      <Handle type="target" position={Position.Top} className="opacity-0" />
      <Handle type="source" position={Position.Bottom} className="opacity-0" />
    </div>
  );
};
