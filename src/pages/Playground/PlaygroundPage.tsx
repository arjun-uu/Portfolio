import { useState } from 'react';
import { FiTerminal } from 'react-icons/fi';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Card } from '../../components/common/Card';
import { useDragScroll } from '../../hooks/useDragScroll';
import { JwtDecoderTool } from './components/JwtDecoderTool';
import { RegexTesterTool } from './components/RegexTesterTool';
import { PasswordGeneratorTool } from './components/PasswordGeneratorTool';
import { JsonFormatterTool } from './components/JsonFormatterTool';
import { cn } from '../../utils/cn';

type ToolTab = 'jwt' | 'regex' | 'password' | 'json';

const TOOL_TABS: Array<{ id: ToolTab; label: string }> = [
  { id: 'jwt', label: 'jwt_decoder.json' },
  { id: 'regex', label: 'regex_tester.sh' },
  { id: 'password', label: 'password_gen.bin' },
  { id: 'json', label: 'json_formatter.json' },
];

export function PlaygroundPage() {
  const [activeTab, setActiveTab] = useState<ToolTab>('jwt');
  const { scrollRef, dragScrollProps } = useDragScroll<HTMLDivElement>();

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto animate-fade-in-up">
      <SectionHeading
        title="play --tools"
        subtitle="An interactive playground containing essential mini-utilities for encoding, pattern testing, formatting, and cryptography."
        icon={FiTerminal}
        badge="Dev utilities"
      />

      {/* Code Editor Style Tab Selector */}
      <div
        ref={scrollRef}
        {...dragScrollProps}
        role="tablist"
        aria-label="Developer playground tools"
        className="flex overflow-x-auto overflow-y-hidden scrollbar-none cursor-grab active:cursor-grabbing border-b border-brand-border-dark font-mono text-xs select-none pb-0"
      >
        {TOOL_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'px-4 py-2.5 border-t-2 border-x transition-colors relative top-[1px] rounded-t-md flex items-center gap-1.5 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent-primary/60',
                isActive
                  ? 'bg-brand-bg-panel border-x-brand-border-dark border-t-brand-accent-primary text-brand-accent-primary font-semibold'
                  : 'bg-brand-bg-panel/40 border-x-transparent border-t-transparent text-slate-400 hover:text-white'
              )}
            >
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Panel Content Area */}
      <Card
        hoverGlow={false}
        role="tabpanel"
        className="p-3.5 sm:p-6 min-h-[400px] sm:min-h-[450px] flex flex-col justify-between"
      >
        {activeTab === 'jwt' && <JwtDecoderTool />}
        {activeTab === 'regex' && <RegexTesterTool />}
        {activeTab === 'password' && <PasswordGeneratorTool />}
        {activeTab === 'json' && <JsonFormatterTool />}
      </Card>
    </div>
  );
}

export default PlaygroundPage;
