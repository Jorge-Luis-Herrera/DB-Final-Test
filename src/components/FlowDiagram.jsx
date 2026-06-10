import React, { useCallback, useMemo, useState } from 'react';
import {
  ReactFlow,
  applyNodeChanges,
  applyEdgeChanges,
  Controls,
  Background,
  MiniMap,
  Panel,
} from '@xyflow/react';
import {
  EntityNode,
  WeakEntityNode,
  RelationNode,
  AggregationNode,
  HierarchyNode,
  AttributeNode,
  CardinalityNode,
} from './CustomNodes';
import Legend from './Legend';
import Affirmations from './Affirmations';

const nodeTypes = {
  entity: EntityNode,
  weakEntity: WeakEntityNode,
  relation: RelationNode,
  aggregation: AggregationNode,
  hierarchy: HierarchyNode,
  attribute: AttributeNode,
  cardinality: CardinalityNode,
};

const PARENT_TYPES = new Set(['entity', 'weakEntity', 'relation', 'aggregation']);

const NODE_SIZES = {
  entity: { w: 140, h: 44 },
  weakEntity: { w: 140, h: 44 },
  relation: { w: 96, h: 96 },
  aggregation: { w: 112, h: 112 },
  hierarchy: { w: 48, h: 40 },
};

const ATTR_RADIUS = 110;
const ATTR_SIZE = 70;

const graphSchema = {
  attributes: {
    'e1': [
      { id: 'a-e1-1', label: 'idEdicion', isPK: true },
      { id: 'a-e1-2', label: 'nombreOficial' },
      { id: 'a-e1-3', label: 'fechaInauguracion' },
      { id: 'a-e1-4', label: 'fechaClausura' },
      { id: 'a-e1-5', label: 'logo' },
      { id: 'a-e1-6', label: 'mascota' },
    ],
    'e2': [
      { id: 'a-e2-1', label: 'idCiudad', isPK: true },
      { id: 'a-e2-2', label: 'nombre' },
      { id: 'a-e2-3', label: 'pais' },
      { id: 'a-e2-4', label: 'altura' },
      { id: 'a-e2-5', label: 'temperatura' },
    ],
    'e3': [
      { id: 'a-e3-1', label: 'idInstalacion', isPK: true },
      { id: 'a-e3-2', label: 'nombre' },
      { id: 'a-e3-3', label: 'capacidad' },
    ],
    'e4': [
      { id: 'a-e4-1', label: 'codPais', isPK: true },
      { id: 'a-e4-2', label: 'nombreOficial' },
      { id: 'a-e4-3', label: 'nombreCorto' },
      { id: 'a-e4-4', label: 'ISO3' },
      { id: 'a-e4-5', label: 'bandera' },
      { id: 'a-e4-6', label: 'himno' },
    ],
    'e5': [
      { id: 'a-e5-1', label: 'idDeporte', isPK: true },
      { id: 'a-e5-2', label: 'nombre' },
      { id: 'a-e5-3', label: 'pictograma' },
    ],
    'e6': [
      { id: 'a-e6-1', label: 'codDisciplina', isPK: true },
      { id: 'a-e6-2', label: 'nombre' },
    ],
    'e7': [
      { id: 'a-e7-1', label: 'idDeportista', isPK: true },
      { id: 'a-e7-2', label: 'nombre' },
      { id: 'a-e7-3', label: 'fechaNacimiento' },
    ],
    'e8': [
      { id: 'a-e8-1', label: 'idCompetencia', isPK: true },
      { id: 'a-e8-2', label: 'fecha' },
    ],
    'e9': [],
    'r1': [
      { id: 'a-r1-1', label: 'tipoSede' },
    ],
    'r3': [
      { id: 'a-r3-1', label: 'fechaInscripcion' },
      { id: 'a-r3-pk1', label: 'idEdicion', isPK: true, inherited: true },
      { id: 'a-r3-pk2', label: 'codPais', isPK: true, inherited: true },
    ],
    'r11': [
      { id: 'a-r11-1', label: 'exitoFracaso' },
      { id: 'a-r11-2', label: 'marca' },
      { id: 'a-r11-3', label: 'unidadMedida' },
      { id: 'a-r11-4', label: 'avanza' },
      { id: 'a-r11-5', label: 'causaNoCont' },
      { id: 'a-r11-6', label: 'lugar' },
      { id: 'a-r11-7', label: 'medalla' },
    ],
  },
  cardinalities: {
    'r1': [
      { id: 'c-r1-e1', target: 'e1', label: '(1,n)' },
      { id: 'c-r1-e2', target: 'e2', label: '(0,n)' },
    ],
    'r2': [
      { id: 'c-r2-e2', target: 'e2', label: '(1,1)' },
      { id: 'c-r2-e3', target: 'e3', label: '(0,n)' },
    ],
    'r3': [
      { id: 'c-r3-e1', target: 'e1', label: '(1,n)' },
      { id: 'c-r3-e4', target: 'e4', label: '(0,n)' },
    ],
    'r4': [
      { id: 'c-r4-r3', target: 'r3', label: '(0,n)' },
      { id: 'c-r4-e5', target: 'e5', label: '(1,n)' },
    ],
    'r5': [
      { id: 'c-r5-e5', target: 'e5', label: '(1,n)' },
      { id: 'c-r5-e6', target: 'e6', label: '(1,1)' },
    ],
    'r6': [
      { id: 'c-r6-e1', target: 'e1', label: '(1,n)' },
      { id: 'c-r6-e6', target: 'e6', label: '(0,n)' },
    ],
    'r7': [
      { id: 'c-r7-e4', target: 'e4', label: '(1,1)' },
      { id: 'c-r7-e7', target: 'e7', label: '(0,n)' },
    ],
    'r8': [
      { id: 'c-r8-e4', target: 'e4', label: '(1,1)' },
      { id: 'c-r8-e7', target: 'e7', label: '(0,n)' },
    ],
    'r9': [
      { id: 'c-r9-e7', target: 'e7', label: '(0,n)' },
      { id: 'c-r9-e6', target: 'e6', label: '(0,n)' },
    ],
    'r10': [
      { id: 'c-r10-e3', target: 'e3', label: '(1,n)' },
      { id: 'c-r10-e8', target: 'e8', label: '(1,1)' },
    ],
    'r11': [
      { id: 'c-r11-e7', target: 'e7', label: '(0,n)' },
      { id: 'c-r11-e8', target: 'e8', label: '(2,*)' },
    ],
    'r13': [
      { id: 'c-r13-e6', target: 'e6', label: '(1,n)' },
      { id: 'c-r13-e8', target: 'e8', label: '(1,1)' },
    ],
  },
};

const initialMainNodes = [
  { id: 'e4', type: 'entity', position: { x: 100, y: 40 }, data: { label: 'País', collapsed: true } },
  { id: 'e7', type: 'entity', position: { x: 100, y: 280 }, data: { label: 'Deportista', collapsed: true } },
  { id: 'e5', type: 'entity', position: { x: 450, y: 280 }, data: { label: 'Deporte', collapsed: true } },
  { id: 'e6', type: 'weakEntity', position: { x: 450, y: 520 }, data: { label: 'Disciplina', collapsed: true } },
  { id: 'e8', type: 'entity', position: { x: 450, y: 760 }, data: { label: 'Competencia', collapsed: true } },
  { id: 'e9', type: 'entity', position: { x: 450, y: 830 }, data: { label: 'Comp_Final', collapsed: true } },
  { id: 'e1', type: 'entity', position: { x: 800, y: 40 }, data: { label: 'Edición', collapsed: true } },
  { id: 'e2', type: 'entity', position: { x: 800, y: 280 }, data: { label: 'Ciudad', collapsed: true } },
  { id: 'e3', type: 'entity', position: { x: 800, y: 520 }, data: { label: 'Instalación', collapsed: true } },
  { id: 'r7', type: 'relation', position: { x: 20, y: 160 }, data: { label: 'Origen', collapsed: true } },
  { id: 'r8', type: 'relation', position: { x: 180, y: 160 }, data: { label: 'Representación', collapsed: true } },
  { id: 'r1', type: 'relation', position: { x: 860, y: 160 }, data: { label: 'Alberga', collapsed: true } },
  { id: 'r2', type: 'relation', position: { x: 800, y: 400 }, data: { label: 'Ubicada_En', collapsed: true } },
  { id: 'r3', type: 'aggregation', position: { x: 450, y: 20 }, data: { label: 'Inscripción', collapsed: true } },
  { id: 'r4', type: 'relation', position: { x: 450, y: 150 }, data: { label: 'Participa_Dep.', collapsed: true } },
  { id: 'r6', type: 'relation', position: { x: 600, y: 280 }, data: { label: 'Programa', collapsed: true } },
  { id: 'r10', type: 'relation', position: { x: 600, y: 640 }, data: { label: 'Aloja', collapsed: true } },
  { id: 'r5', type: 'relation', position: { x: 450, y: 400 }, data: { label: 'Pertenece_A', collapsed: true } },
  { id: 'r13', type: 'relation', position: { x: 450, y: 640 }, data: { label: 'Clasifica', collapsed: true } },
  { id: 'r9', type: 'relation', position: { x: 240, y: 400 }, data: { label: 'Inscrito_En', collapsed: true } },
  { id: 'r11', type: 'relation', position: { x: 240, y: 540 }, data: { label: 'Participación', collapsed: true } },
  { id: 'h1', type: 'hierarchy', position: { x: 450, y: 795 }, data: { label: 'ISA' } },
];

const initialBaseEdges = [
  { id: 'edge-e1-r3', source: 'e1', target: 'r3', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r3-e4', source: 'r3', target: 'e4', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r3-r4', source: 'r3', target: 'r4', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r4-e5', source: 'r4', target: 'e5', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-e1-r1', source: 'e1', target: 'r1', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r1-e2', source: 'r1', target: 'e2', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-e2-r2', source: 'e2', target: 'r2', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r2-e3', source: 'r2', target: 'e3', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-e1-r6', source: 'e1', target: 'r6', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r6-e6', source: 'r6', target: 'e6', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-e4-r7', source: 'e4', target: 'r7', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r7-e7', source: 'r7', target: 'e7', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-e4-r8', source: 'e4', target: 'r8', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r8-e7', source: 'r8', target: 'e7', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-e5-r5', source: 'e5', target: 'r5', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r5-e6', source: 'r5', target: 'e6', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-e7-r9', source: 'e7', target: 'r9', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r9-e6', source: 'r9', target: 'e6', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-e3-r10', source: 'e3', target: 'r10', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r10-e8', source: 'r10', target: 'e8', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-e7-r11', source: 'e7', target: 'r11', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r11-e8', source: 'r11', target: 'e8', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-e6-r13', source: 'e6', target: 'r13', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r13-e8', source: 'r13', target: 'e8', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-e8-h1', source: 'e8', target: 'h1', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-h1-e9', source: 'h1', target: 'e9', sourceHandle: 'bottom', targetHandle: 'top', type: 'smoothstep' },
];

function getNodeCenter(node) {
  const size = NODE_SIZES[node.type] || { w: 120, h: 40 };
  return {
    x: node.position.x + size.w / 2,
    y: node.position.y + size.h / 2,
  };
}

function getCardinalityLabel(nodeA, nodeB) {
  const lookup = (relationId, entityId) => {
    const cards = graphSchema.cardinalities[relationId];
    if (!cards) return null;
    const match = cards.find((c) => c.target === entityId);
    return match ? match.label : null;
  };
  return lookup(nodeA, nodeB) || lookup(nodeB, nodeA) || null;
}

function buildBaseEdges() {
  return initialBaseEdges.map((e) => {
    const cardLabel = getCardinalityLabel(e.source, e.target);
    return cardLabel
      ? { ...e, data: { cardinalityLabel: cardLabel }, label: undefined }
      : e;
  });
}

function buildInitialChildNodes(mainNodes) {
  const children = [];
  mainNodes.forEach((parent) => {
    const collapsed = parent.data.collapsed ?? true;
    const center = getNodeCenter(parent);
    const attrs = graphSchema.attributes[parent.id] || [];
    attrs.forEach((attr, idx) => {
      const angle = (idx / attrs.length) * 2 * Math.PI - Math.PI / 2;
      children.push({
        id: attr.id,
        type: 'attribute',
        position: {
          x: center.x + ATTR_RADIUS * Math.cos(angle) - ATTR_SIZE / 2,
          y: center.y + ATTR_RADIUS * Math.sin(angle) - ATTR_SIZE / 2,
        },
        data: { label: attr.label, isPrimaryKey: attr.isPK ?? false, parentId: parent.id, inherited: attr.inherited ?? false },
        hidden: collapsed,
        draggable: true,
        selectable: true,
      });
    });
  });
  return children;
}

function buildInitialChildEdges(mainNodes) {
  const genEdges = [];
  mainNodes.forEach((parent) => {
    const collapsed = parent.data.collapsed ?? true;
    const attrs = graphSchema.attributes[parent.id] || [];
    attrs.forEach((attr) => {
      genEdges.push({
        id: `edge-${parent.id}-${attr.id}`,
        source: parent.id,
        target: attr.id,
        sourceHandle: 'bottom',
        style: {
          strokeDasharray: attr.inherited ? '5,5' : 'none',
          stroke: '#94a3b8',
        },
        hidden: collapsed,
      });
    });
  });
  return genEdges;
}

function buildInitialAllNodes() {
  const mainNodes = initialMainNodes.map((n) => ({
    ...n,
    data: { ...n.data, collapsed: n.data.collapsed ?? true },
  }));
  return [...mainNodes, ...buildInitialChildNodes(mainNodes)];
}

function buildInitialAllEdges() {
  const mainNodes = initialMainNodes.map((n) => ({
    ...n,
    data: { ...n.data, collapsed: n.data.collapsed ?? true },
  }));
  return [...buildBaseEdges(), ...buildInitialChildEdges(mainNodes)];
}

function recomputeChildPositions(nodes, parentId) {
  const parent = nodes.find((n) => n.id === parentId);
  if (!parent) return nodes;
  const center = getNodeCenter(parent);
  const attrs = graphSchema.attributes[parentId] || [];

  return nodes.map((n) => {
    if (n.data?.parentId !== parentId || n.type !== 'attribute') return n;

    const idx = attrs.findIndex((a) => a.id === n.id);
    if (idx === -1) return n;
    const angle = (idx / attrs.length) * 2 * Math.PI - Math.PI / 2;
    return {
      ...n,
      position: {
        x: center.x + ATTR_RADIUS * Math.cos(angle) - ATTR_SIZE / 2,
        y: center.y + ATTR_RADIUS * Math.sin(angle) - ATTR_SIZE / 2,
      },
    };
  });
}

export default function FlowDiagram() {
  const [nodes, setNodes] = useState(buildInitialAllNodes);
  const [edges, setEdges] = useState(buildInitialAllEdges);

  const onNodesChange = useCallback((changes) => {
    setNodes((nds) => {
      const movedParents = new Set();
      for (const change of changes) {
        if (change.type === 'position' && change.position) {
          const node = nds.find((n) => n.id === change.id);
          if (node && PARENT_TYPES.has(node.type)) {
            movedParents.add(change.id);
          }
        }
      }
      const updated = applyNodeChanges(changes, nds);
      if (movedParents.size > 0) {
        let result = updated;
        for (const pid of movedParents) {
          result = recomputeChildPositions(result, pid);
        }
        return result;
      }
      return updated;
    });
  }, []);

  const onEdgesChange = useCallback(
    (changes) => setEdges((prev) => applyEdgeChanges(changes, prev)),
    []
  );

  const onToggle = useCallback((nodeId) => {
    let newCollapsed = false;
    setNodes((nds) => {
      const parent = nds.find((n) => n.id === nodeId);
      if (!parent) return nds;
      newCollapsed = !parent.data.collapsed;
      return nds.map((n) => {
        if (n.data.parentId === nodeId) return { ...n, hidden: newCollapsed };
        if (n.id === nodeId) return { ...n, data: { ...n.data, collapsed: newCollapsed } };
        return n;
      });
    });
    setEdges((eds) =>
      eds.map((e) => {
        if (e.id.startsWith(`edge-${nodeId}-`) && e.target.startsWith('a-')) {
          return { ...e, hidden: newCollapsed };
        }
        if ((e.source === nodeId || e.target === nodeId) && e.data?.cardinalityLabel) {
          return { ...e, label: newCollapsed ? undefined : e.data.cardinalityLabel };
        }
        return e;
      })
    );
  }, [setNodes, setEdges]);

  const onNodeClick = useCallback(
    (_event, node) => {
      if (PARENT_TYPES.has(node.type)) {
        onToggle(node.id);
      }
    },
    [onToggle]
  );

  const nodesWithToggle = useMemo(
    () =>
      nodes.map((n) => {
        if (['entity', 'weakEntity', 'relation', 'aggregation', 'hierarchy'].includes(n.type)) {
          return { ...n, data: { ...n.data, onToggle } };
        }
        return n;
      }),
    [nodes, onToggle]
  );

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodesWithToggle}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
        className="bg-slate-100"
        defaultEdgeOptions={{
          style: { stroke: '#94a3b8', strokeWidth: 2 },
          labelStyle: { fill: '#b91c1c', fontWeight: 'bold', fontSize: 12 },
          labelBgStyle: { fill: '#ffffff', fillOpacity: 0.9 },
          labelBgPadding: [6, 4],
          labelBgBorderRadius: 4,
        }}
      >
        <Controls />
        <MiniMap nodeStrokeWidth={3} zoomable pannable />
        <Background variant="dots" gap={16} size={1} />
        <Panel position="top-right">
          <div className="flex gap-2">
            <Affirmations />
            <Legend />
          </div>
        </Panel>
      </ReactFlow>
    </div>
  );
}
