
import { useMemo, useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Handle,
  Position,
  useNodesState,
  useEdgesState,
  MarkerType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import "./DecisionFlowchart.css";

function DecisionNode({ data }) {
  return (
    <div className={`decision-node ${data.kind || ""}`}>
      <Handle type="target" position={Position.Top} />
      <strong>{data.label}</strong>
      {data.description && <p>{data.description}</p>}
      {data.onExplore && (
        <button onClick={data.onExplore}>Explore this path</button>
      )}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

const nodeTypes = { decision: DecisionNode };

export default function DecisionFlowchart({
  possibilities = [],
  title = "Your Decision Map",
}) {
  const [selected, setSelected] = useState(null);

  const { initialNodes, initialEdges } = useMemo(() => {
    const options = Array.isArray(possibilities)
      ? possibilities.slice(0, 6)
      : [];

    const nodes = [
      {
        id: "start",
        type: "decision",
        position: { x: 250, y: 0 },
        data: {
          label: "Your Situation",
          description: "Explore the available paths",
          kind: "start",
        },
      },
    ];

    const edges = [];

    options.forEach((option, index) => {
      const id = `option-${index}`;
      const x = index * 260;
      nodes.push({
        id,
        type: "decision",
        position: { x, y: 180 },
        data: {
          label: option.name || `Option ${index + 1}`,
          description: option.description || "",
          kind: "option",
          onExplore: () => setSelected(option),
        },
      });

      edges.push({
        id: `edge-${index}`,
        source: "start",
        target: id,
        label: `Path ${index + 1}`,
        animated: true,
        markerEnd: { type: MarkerType.ArrowClosed },
      });
    });

    if (options.length === 0) {
      nodes.push({
        id: "empty",
        type: "decision",
        position: { x: 250, y: 180 },
        data: {
          label: "No options yet",
          description: "Generate possibilities first.",
          kind: "option",
        },
      });
      edges.push({
        id: "empty-edge",
        source: "start",
        target: "empty",
        markerEnd: { type: MarkerType.ArrowClosed },
      });
    }

    return { initialNodes: nodes, initialEdges: edges };
  }, [possibilities]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  return (
    <section className="flowchart-section">
      <div className="flowchart-heading">
        <div>
          <span className="flowchart-eyebrow">VISUAL DECISION MAP</span>
          <h2>{title}</h2>
          <p>Select a branch to explore its details.</p>
        </div>
      </div>

      <div className="flowchart-canvas">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          fitView
          fitViewOptions={{ padding: 0.25 }}
          minZoom={0.25}
          maxZoom={1.8}
        >
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>

      {selected && (
        <div className="flowchart-details">
          <button
            className="flowchart-close"
            onClick={() => setSelected(null)}
          >
            Close
          </button>

          <h3>{selected.name}</h3>
          <p>{selected.description}</p>

          <div className="flowchart-detail-grid">
            <div>
              <h4>Advantages</h4>
              {(selected.advantages || []).map((item, i) => (
                <p key={i}>+ {item}</p>
              ))}
            </div>
            <div>
              <h4>Disadvantages</h4>
              {(selected.disadvantages || []).map((item, i) => (
                <p key={i}>− {item}</p>
              ))}
            </div>
            <div>
              <h4>Requirements</h4>
              {(selected.requirements || []).map((item, i) => (
                <p key={i}>• {item}</p>
              ))}
            </div>
            <div>
              <h4>Risks</h4>
              {(selected.risks || []).map((item, i) => (
                <p key={i}>• {item}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
