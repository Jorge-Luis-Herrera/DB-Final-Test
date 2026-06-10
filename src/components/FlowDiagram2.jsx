import { useCallback, useMemo, useState } from 'react';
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
      { id: 'a-e1-1', label: 'CI', isPK: true },
      { id: 'a-e1-2', label: 'nombreCompleto' },
      { id: 'a-e1-3', label: 'direccion' },
      { id: 'a-e1-4', label: 'salarioMensual' },
    ],
    'e2': [
      { id: 'a-e2-1', label: 'numSerie', isPK: true },
      { id: 'a-e2-2', label: 'millas' },
    ],
    'e3': [
      { id: 'a-e3-1', label: 'idModelo', isPK: true },
      { id: 'a-e3-2', label: 'nombre' },
      { id: 'a-e3-3', label: 'fabricante' },
      { id: 'a-e3-4', label: 'anhoSalida' },
    ],
    'e4': [
      { id: 'a-e4-1', label: 'idTecnico', isPK: true },
      { id: 'a-e4-2', label: 'nombre' },
      { id: 'a-e4-3', label: 'especialidad' },
    ],
    'e5': [
      { id: 'a-e5-1', label: 'idPrueba', isPK: true },
      { id: 'a-e5-2', label: 'nombre' },
    ],
    'e6': [
      { id: 'a-e6-1', label: 'nombre', isPK: true },
      { id: 'a-e6-2', label: 'representante' },
    ],
    'e7': [
      { id: 'a-e7-1', label: 'tipoPerjuicio', isPK: true },
    ],
    'e8': [
      { id: 'a-e8-1', label: 'letra', isPK: true },
    ],
    'e9': [
      { id: 'a-e9-1', label: 'nombre', isPK: true },
      { id: 'a-e9-2', label: 'tiempo' },
    ],
    'r1': [
      { id: 'a-r1-1', label: 'fechaInicio' },
      { id: 'a-r1-2', label: 'fechaTerminacion' },
      { id: 'a-r1-3', label: 'CI', isPK: true, inherited: true },
      { id: 'a-r1-4', label: 'numSerie', isPK: true, inherited: true },
    ],
    'r3': [
      { id: 'a-r3-1', label: 'fecha' },
      { id: 'a-r3-2', label: 'abolladurasVisibles' },
      { id: 'a-r3-3', label: 'rayonesVisibles' },
      { id: 'a-r3-4', label: 'estadoCristales' },
      { id: 'a-r3-5', label: 'numSerie', isPK: true, inherited: true },
      { id: 'a-r3-6', label: 'idTecnico', isPK: true, inherited: true },
    ],
    'r5': [
      { id: 'a-r5-1', label: 'fechaInicio' },
      { id: 'a-r5-2', label: 'fechaTerminacion' },
      { id: 'a-r5-3', label: 'nombre', isPK: true, inherited: true },
      { id: 'a-r5-4', label: 'numSerie', isPK: true, inherited: true },
    ],
    'r3': [
      { id: 'a-r3-1', label: 'fecha' },
      { id: 'a-r3-2', label: 'abolladurasVisibles' },
      { id: 'a-r3-3', label: 'rayonesVisibles' },
      { id: 'a-r3-4', label: 'estadoCristales' },
    ],
    'r4': [
      { id: 'a-r4-1', label: 'informe' },
    ],
    'r5': [
      { id: 'a-r5-1', label: 'fechaInicio' },
      { id: 'a-r5-2', label: 'fechaTerminacion' },
    ],
    'r6': [
      { id: 'a-r6-1', label: 'montoAPagar' },
    ],
  },
  cardinalities: {
    'r1': [
      { id: 'c-r1-e1', target: 'e1', label: '(0,n)' },
      { id: 'c-r1-e2', target: 'e2', label: '(0,n)' },
    ],
    'r2': [
      { id: 'c-r2-e2', target: 'e2', label: '(1,1)' },
      { id: 'c-r2-e3', target: 'e3', label: '(0,n)' },
    ],
    'r3': [
      { id: 'c-r3-e2', target: 'e2', label: '(0,n)' },
      { id: 'c-r3-e4', target: 'e4', label: '(0,n)' },
    ],
    'r4': [
      { id: 'c-r4-r3', target: 'r3', label: '(0,n)' },
      { id: 'c-r4-e5', target: 'e5', label: '(0,n)' },
    ],
    'r5': [
      { id: 'c-r5-e6', target: 'e6', label: '(0,n)' },
      { id: 'c-r5-e2', target: 'e2', label: '(0,n)' },
    ],
    'r6': [
      { id: 'c-r6-r5', target: 'r5', label: '(0,n)' },
      { id: 'c-r6-e7', target: 'e7', label: '(0,n)' },
    ],
    'r7': [
      { id: 'c-r7-e2', target: 'e2', label: '(0,n)' },
      { id: 'c-r7-e8', target: 'e8', label: '(0,n)' },
    ],
    'r8': [
      { id: 'c-r8-e8', target: 'e8', label: '(1,n)' },
      { id: 'c-r8-e9', target: 'e9', label: '(0,n)' },
    ],
  },
};

const initialMainNodes = [
  // === Col 0: Cliente, Auto, Modelo_Auto ===
  { id: 'e1', type: 'entity', position: { x: 100, y: 40 }, data: { label: 'Cliente', collapsed: true } },
  { id: 'e2', type: 'entity', position: { x: 100, y: 320 }, data: { label: 'Auto', collapsed: true } },
  { id: 'e3', type: 'entity', position: { x: 100, y: 600 }, data: { label: 'Modelo_Auto', collapsed: true } },

  // === Col 1: Tecnico, Prueba, Aseguradora, Perjuicio ===
  { id: 'e4', type: 'entity', position: { x: 480, y: 40 }, data: { label: 'Técnico', collapsed: true } },
  { id: 'e5', type: 'entity', position: { x: 480, y: 320 }, data: { label: 'Prueba', collapsed: true } },
  { id: 'e6', type: 'entity', position: { x: 480, y: 600 }, data: { label: 'Aseguradora', collapsed: true } },
  { id: 'e7', type: 'entity', position: { x: 480, y: 820 }, data: { label: 'Perjuicio', collapsed: true } },

  // === Col 2: Plan, Accion ===
  { id: 'e8', type: 'entity', position: { x: 860, y: 40 }, data: { label: 'Plan_Mant.', collapsed: true } },
  { id: 'e9', type: 'entity', position: { x: 860, y: 320 }, data: { label: 'Acción_Mant.', collapsed: true } },

  // === Agregaciones (relaciones M:N con atributos) ===
  { id: 'r1', type: 'aggregation', position: { x: 20, y: 190 }, data: { label: 'Alquiler', collapsed: true } },
  { id: 'r3', type: 'aggregation', position: { x: 290, y: 190 }, data: { label: 'Evaluación', collapsed: true } },
  { id: 'r5', type: 'aggregation', position: { x: 290, y: 470 }, data: { label: 'Contrato_Seguro', collapsed: true } },

  // === Relaciones ===
  { id: 'r2', type: 'relation', position: { x: 220, y: 470 }, data: { label: 'Posee', collapsed: true } },
  { id: 'r4', type: 'relation', position: { x: 480, y: 190 }, data: { label: 'Incluye_Prueba', collapsed: true } },
  { id: 'r6', type: 'relation', position: { x: 480, y: 720 }, data: { label: 'Tarifa', collapsed: true } },
  { id: 'r7', type: 'relation', position: { x: 670, y: 190 }, data: { label: 'Asigna_Plan', collapsed: true } },
  { id: 'r8', type: 'relation', position: { x: 860, y: 190 }, data: { label: 'Compone', collapsed: true } },
];

const initialBaseEdges = [
  // Alquiler: Cliente ↔ Auto
  { id: 'edge-e1-r1', source: 'e1', target: 'r1', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r1-e2', source: 'r1', target: 'e2', sourceHandle: 'bottom', targetHandle: 'top' },

  // Posee: Auto → Modelo (N:1)
  { id: 'edge-e2-r2', source: 'e2', target: 'r2', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r2-e3', source: 'r2', target: 'e3', sourceHandle: 'bottom', targetHandle: 'top' },

  // Evalua: Auto ↔ Tecnico (via agregacion Evaluacion)
  { id: 'edge-e2-r3', source: 'e2', target: 'r3', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r3-e4', source: 'r3', target: 'e4', sourceHandle: 'bottom', targetHandle: 'top' },

  // Incluye_Prueba: Evaluacion ↔ Prueba
  { id: 'edge-r3-r4', source: 'r3', target: 'r4', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r4-e5', source: 'r4', target: 'e5', sourceHandle: 'bottom', targetHandle: 'top' },

  // Contrato_Seguro: Aseguradora ↔ Auto
  { id: 'edge-e6-r5', source: 'e6', target: 'r5', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r5-e2', source: 'r5', target: 'e2', sourceHandle: 'bottom', targetHandle: 'top' },

  // Tarifa: Contrato_Seguro ↔ Perjuicio
  { id: 'edge-r5-r6', source: 'r5', target: 'r6', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r6-e7', source: 'r6', target: 'e7', sourceHandle: 'bottom', targetHandle: 'top' },

  // Asigna_Plan: Auto ↔ Plan_Mantenimiento
  { id: 'edge-e2-r7', source: 'e2', target: 'r7', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r7-e8', source: 'r7', target: 'e8', sourceHandle: 'bottom', targetHandle: 'top' },

  // Compone: Plan_Mantenimiento ↔ Accion_Mantenimiento
  { id: 'edge-e8-r8', source: 'e8', target: 'r8', sourceHandle: 'bottom', targetHandle: 'top' },
  { id: 'edge-r8-e9', source: 'r8', target: 'e9', sourceHandle: 'bottom', targetHandle: 'top' },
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

export default function FlowDiagram2() {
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
