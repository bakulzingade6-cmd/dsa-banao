"use client";

import { ChevronDown, Sparkles, Copy, Zap, AlignLeft, Code, Circle, History, Lightbulb, Plus } from "lucide-react";

export default function CodeGeneratorPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-[28px] border border-slate-100 shadow-sm">
        
        <div className="flex items-center gap-6 w-full sm:w-auto">
          {/* Language Selector */}
          <button className="flex items-center justify-between gap-8 bg-slate-100 hover:bg-slate-200 px-6 py-3 rounded-2xl font-bold text-slate-800 transition-colors w-full sm:w-auto">
            Python <ChevronDown className="w-5 h-5 text-slate-500" />
          </button>
          
          {/* AI Status */}
          <div className="hidden md:flex items-center gap-2 text-[#2E6B01] font-bold text-sm">
            <Sparkles className="w-5 h-5" /> AI Optimization Active
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-3 rounded-2xl font-bold transition-colors">
            <Copy className="w-5 h-5" /> Copy
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#2E6B01] hover:bg-[#245201] text-white px-8 py-3 rounded-2xl font-bold transition-colors shadow-lg shadow-[#2E6B01]/20">
            <Zap className="w-5 h-5 fill-white" /> Generate
          </button>
        </div>

      </div>

      {/* Main Editor Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[500px]">
        
        {/* Left Pane: Prompt Input */}
        <div className="bg-slate-100 rounded-[32px] p-6 flex flex-col border border-slate-200/50">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 text-slate-700 font-bold">
              <AlignLeft className="w-5 h-5" /> Prompt / Pseudocode
            </div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Input</span>
          </div>
          
          <textarea 
            className="flex-1 w-full bg-transparent resize-none outline-none text-slate-600 font-medium text-lg placeholder:text-slate-400 leading-relaxed"
            placeholder="Describe your algorithm in natural language or pseudocode...&#10;&#10;e.g., 'Create a function to find the shortest path in a weighted graph using Dijkstra's algorithm. Use an adjacency list for representation.'"
          ></textarea>
        </div>

        {/* Right Pane: Production Code */}
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-2 text-slate-800 font-bold">
              <Code className="w-5 h-5" /> Production Ready Code
            </div>
            <div className="flex items-center gap-1.5">
              <Circle className="w-3.5 h-3.5 fill-red-500 text-red-500" />
              <Circle className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
              <Circle className="w-3.5 h-3.5 fill-[#55C602] text-[#55C602]" />
            </div>
          </div>
          
          {/* Code Area */}
          <div className="flex-1 p-6 overflow-auto bg-white font-mono text-sm leading-relaxed flex">
            {/* Line Numbers */}
            <div className="flex flex-col text-slate-300 select-none pr-4 text-right border-r border-slate-100 mr-4">
              <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
              <span>6</span><span>7</span><span>8</span><span>9</span><span>10</span>
              <span>11</span><span>12</span><span>13</span><span>14</span><span>15</span>
            </div>
            {/* Syntax Highlighted Code (Mocked for visual match) */}
            <div className="text-slate-800 whitespace-pre">
<span className="text-orange-600 font-bold">import</span> heapq<br/><br/>
<span className="text-blue-600 font-bold">def</span> <span className="text-green-700 font-bold">dijkstra</span>(graph, start):<br/>
    <span className="text-slate-400 italic"># Initialize distances with infinity</span><br/>
    distances = &#123;node: <span className="text-blue-600 font-bold">float</span>(<span className="text-green-600">{"'inf'"}</span>) <span className="text-orange-600 font-bold">for</span> node<br/>
<span className="text-orange-600 font-bold">in</span> graph&#125;<br/>
    distances[start] = <span className="text-red-600">0</span><br/>
    priority_queue = [(<span className="text-red-600">0</span>, start)]<br/><br/>
    <span className="text-orange-600 font-bold">while</span> priority_queue:<br/>
        current_distance, current_node =<br/>
heapq.heappop(priority_queue)<br/><br/>
        <span className="text-orange-600 font-bold">if</span> current_distance &gt;<br/>
distances[current_node]:<br/>
            <span className="text-orange-600 font-bold">continue</span><br/><br/>
        <span className="text-orange-600 font-bold">for</span> neighbor, weight <span className="text-orange-600 font-bold">in</span><br/>
graph[current_node].items():<br/>
            distance = current_distance +<br/>
weight
            </div>
          </div>

          {/* Footer Metadata */}
          <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-slate-600"><Circle className="w-2.5 h-2.5 fill-[#2E6B01] text-[#2E6B01]" /> Complexity: O(E log V)</span>
              <span className="flex items-center gap-1.5 text-slate-600"><Circle className="w-2.5 h-2.5 fill-blue-500 text-blue-500" /> Type: Greedy</span>
            </div>
            <button className="text-[#2E6B01] hover:text-[#55C602] transition-colors">
              Download .py
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        
        {/* Recent Scripts */}
        <div className="bg-[#9DCEFF] rounded-[32px] p-6 shadow-sm border border-blue-200 flex flex-col relative overflow-hidden">
          <History className="w-6 h-6 text-[#005A82] mb-3 relative z-10" />
          <h3 className="font-black text-xl text-[#005A82] mb-1 relative z-10">Recent Scripts</h3>
          <p className="text-[#005A82]/80 text-sm font-medium mb-6 relative z-10">Quick access to your last 5 generations.</p>
          
          <div className="space-y-2 mt-auto relative z-10">
            <div className="flex items-center justify-between bg-white/40 px-4 py-2.5 rounded-xl text-sm">
              <span className="font-bold text-[#005A82]">binary_search.cpp</span>
              <span className="text-[#005A82]/70 font-medium text-xs">2h ago</span>
            </div>
            <div className="flex items-center justify-between bg-white/40 px-4 py-2.5 rounded-xl text-sm">
              <span className="font-bold text-[#005A82]">merge_sort.py</span>
              <span className="text-[#005A82]/70 font-medium text-xs">Yesterday</span>
            </div>
          </div>
        </div>

        {/* Optimization Tip */}
        <div className="bg-[#F59E0B] rounded-[32px] p-6 shadow-sm border border-orange-400 flex flex-col text-orange-950 relative overflow-hidden">
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-orange-400/30 rounded-full blur-2xl"></div>
          <Lightbulb className="w-6 h-6 text-orange-900 mb-3 relative z-10" />
          <h3 className="font-black text-xl mb-1 relative z-10">Optimization Tip</h3>
          <p className="text-orange-950/80 text-sm font-medium mb-6 relative z-10">Using heaps in Python can speed up priority queues significantly.</p>
          
          <button className="mt-auto w-max bg-orange-950 hover:bg-orange-900 text-orange-100 px-6 py-2.5 rounded-full font-bold text-sm transition-colors relative z-10">
            LEARN MORE
          </button>
        </div>

        {/* Save as Template */}
        <button className="bg-slate-100/50 hover:bg-slate-100 rounded-[32px] p-6 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-500 hover:text-slate-800 transition-colors group min-h-[200px]">
          <div className="w-12 h-12 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Plus className="w-6 h-6 text-[#2E6B01]" />
          </div>
          <h3 className="font-bold text-lg">Save as Template</h3>
        </button>

      </div>

    </div>
  );
}