import React, { useState } from 'react';
import './App.css';

// ── Import everything from the Aero Design System ──
import { LeftNav } from '@aero/components/LeftNav';
import { TopNav } from '@aero/components/TopNav';
import { NodeLibraryPanel, defaultSections } from '@aero/components/NodeLibraryPanel';
import { WorkflowCanvas } from '@aero/components/WorkflowCanvas';
import { CanvasConnector } from '@aero/components/CanvasConnector';
import { AgentHeaderNode } from '@aero/components/AgentHeaderNode';
import { TriggerNode } from '@aero/components/TriggerNode';
import { TaskNode } from '@aero/components/TaskNode';
import { BranchNode } from '@aero/components/BranchNode';
import { RightPanel } from '@aero/components/RightPanel';
import { AgentPanelContent } from '@aero/components/AgentPanelContent';
import { TriggerPanelContent } from '@aero/components/TriggerPanelContent';
import { TaskPanelContent } from '@aero/components/TaskPanelContent';

// ── Types ──
type SelectedNode =
  | { type: 'agent' }
  | { type: 'trigger' }
  | { type: 'task' }
  | null;

const App: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<SelectedNode>(null);

  const panelTitle =
    selectedNode?.type === 'agent'
      ? 'Agent details'
      : selectedNode?.type === 'trigger'
      ? 'Trigger'
      : selectedNode?.type === 'task'
      ? 'Task'
      : '';

  const showPlayExpand =
    selectedNode?.type === 'trigger' || selectedNode?.type === 'task';

  return (
    <div className="app">
      {/* ── Left rail nav (40px) ── */}
      <LeftNav activeItem="automation" />

      {/* ── Main area ── */}
      <div className="app__main">
        {/* Top nav bar */}
        <TopNav
          brandTitle="Reviews AI"
          title="Review response agent replying autonomously"
          showBack
          showPublish
          onNotification={() => console.log('notifications')}
        />

        {/* Content: library | canvas | right panel */}
        <div className="app__content">
          {/* Node library */}
          <NodeLibraryPanel
            sections={defaultSections}
            defaultExpandedSections={['trigger']}
            onItemClick={(item) => console.log('Clicked:', item.label)}
            onItemDragStart={(_e, item) => console.log('Dragging:', item.label)}
          />

          {/* Workflow canvas */}
          <div className="app__canvas">
            <WorkflowCanvas>
              {/* Agent header node */}
              <div onClick={() => setSelectedNode({ type: 'agent' })}>
                <AgentHeaderNode
                  title="Review response agent replying autonomously"
                  subtitle="All locations"
                  selected={selectedNode?.type === 'agent'}
                />
              </div>

              <CanvasConnector topLineHeight={40} />

              {/* Trigger node */}
              <div onClick={() => setSelectedNode({ type: 'trigger' })}>
                <TriggerNode
                  stepNumber={1}
                  title="When a new review is received or updated"
                  description="Agent triggers on new or updated reviews across all sources and locations"
                  selected={selectedNode?.type === 'trigger'}
                  onMenu={(e) => { e.stopPropagation(); console.log('Trigger menu'); }}
                />
              </div>

              <CanvasConnector topLineHeight={40} showAddButton onAdd={() => console.log('Add node after trigger')} />

              {/* Task node */}
              <div onClick={() => setSelectedNode({ type: 'task' })}>
                <TaskNode
                  stepNumber={2}
                  title="Triage review"
                  description="The system checks the review to decide whether a response is required based on whether it is a genuine customer review or spa..."
                  enabled
                  selected={selectedNode?.type === 'task'}
                  onMenu={(e) => { e.stopPropagation(); console.log('Task menu'); }}
                />
              </div>

              <CanvasConnector topLineHeight={40} showAddButton onAdd={() => console.log('Add node after task')} />

              {/* Branch node */}
              <BranchNode
                stepNumber={3}
                title="Based on conditions"
                description="Build condition-specific flows"
                enabled
                onAdd={() => console.log('Add branch path')}
                onMenu={() => console.log('Branch menu')}
              />
            </WorkflowCanvas>
          </div>

          {/* Right panel — slides in when a node is selected */}
          {selectedNode && (
            <RightPanel
              title={panelTitle}
              showPlay={showPlayExpand}
              showExpand={showPlayExpand}
              onClose={() => setSelectedNode(null)}
              onSave={() => {
                console.log('Saved:', selectedNode.type);
                setSelectedNode(null);
              }}
            >
              {selectedNode.type === 'agent' && (
                <AgentPanelContent
                  data={{
                    agentName: 'Review response agent replying autonomously',
                    goals:
                      'To automatically generate and respond with timely, empathetic, and brand-aligned replies to customer reviews across all sources improving customer satisfaction, brand reputation, and operational efficiency.',
                    outcomes:
                      'Increase review coverage by effortlessly responding to more reviews across all platforms. Boost response rate with faster, personalized replies that enhance customer trust and satisfaction',
                    locations: [
                      { id: '1', label: '1001 - Mountain view, CA' },
                      { id: '2', label: '1002 - Seattle, WA' },
                      { id: '3', label: '1004 - Chicago, IL' },
                      { id: '4', label: '1006 - Las Vegas, NV' },
                    ],
                    locationsMoreCount: 100,
                  }}
                />
              )}

              {selectedNode.type === 'trigger' && (
                <TriggerPanelContent
                  data={{
                    triggerName: 'When a new review is received or updated',
                    description: 'Agent triggers on new or updated reviews across all sources and locations',
                    conditions: [
                      { id: '1', field: '', operator: '', value: '' },
                      { id: '2', field: '', operator: '', value: '' },
                      { id: '3', field: '', operator: '', value: '' },
                    ],
                  }}
                  onAddCondition={() => console.log('Add condition')}
                  onAdvancedFilters={() => console.log('Advanced filters')}
                />
              )}

              {selectedNode.type === 'task' && (
                <TaskPanelContent
                  data={{
                    taskName: 'Triage review',
                    description:
                      'The system checks the review to decide whether a response is required based on whether it is a genuine customer review or spam content that is irrelevant to the business or in any way violates the content policy of the source.',
                    llmModel: 'fast',
                    contextItems: [
                      { id: '1', label: 'Review.comment', icon: 'data_object' },
                      { id: '2', label: 'Review.source', icon: 'data_object' },
                      { id: '3', label: 'https://www.yelp.com/guidelines', icon: 'link' },
                    ],
                    contextMoreCount: 8,
                    inputFields: [
                      { id: '1', label: 'Review.comment', icon: 'data_object' },
                      { id: '2', label: 'Review.source', icon: 'data_object' },
                      { id: '3', label: 'Review.rating', icon: 'data_object' },
                    ],
                    systemPrompt:
                      'You are the First-Line triaging agent. Analyze the incoming review if it is a genuine customer review...',
                    promptStrength: 'strong',
                  }}
                  onContextAdd={() => console.log('Add context')}
                  onInputFieldAdd={() => console.log('Add input field')}
                />
              )}
            </RightPanel>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
