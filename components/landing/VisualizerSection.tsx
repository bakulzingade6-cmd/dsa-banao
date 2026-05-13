"use client";

import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, ChevronDown } from "lucide-react";

// --- Types & Constants ---
type Algorithm = "QuickSort" | "MergeSort" | "BubbleSort" | "InsertionSort" | "SelectionSort";

const ALGORITHMS: { name: Algorithm; complexity: string }[] = [
  { name: "QuickSort", complexity: "O(n log n)" },
  { name: "MergeSort", complexity: "O(n log n)" },
  { name: "BubbleSort", complexity: "O(n²)" },
  { name: "InsertionSort", complexity: "O(n²)" },
  { name: "SelectionSort", complexity: "O(n²)" },
];

const ARRAY_SIZE = 6;
const MIN_VAL = 20;
const MAX_VAL = 100;

// Helper to generate initial data outside of the component to avoid useEffect
const generateRandomArray = () => 
  Array.from({ length: ARRAY_SIZE }, () => Math.floor(Math.random() * (MAX_VAL - MIN_VAL + 1)) + MIN_VAL);

// --- Sorting Engine (Calculates visual steps) ---
function getSortingSteps(initialArray: number[], algo: Algorithm) {
  const steps: { arr: number[]; active: number[] }[] = [];
  const arr = [...initialArray];

  const pushStep = (currentArr: number[], activeIndices: number[]) => {
    steps.push({ arr: [...currentArr], active: [...activeIndices] });
  };

  if (algo === "BubbleSort") {
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        pushStep(arr, [j, j + 1]);
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          pushStep(arr, [j, j + 1]);
        }
      }
    }
  } else if (algo === "SelectionSort") {
    for (let i = 0; i < arr.length; i++) {
      let minIdx = i;
      for (let j = i + 1; j < arr.length; j++) {
        pushStep(arr, [minIdx, j]);
        if (arr[j] < arr[minIdx]) minIdx = j;
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        pushStep(arr, [i, minIdx]);
      }
    }
  } else if (algo === "InsertionSort") {
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i]; // Fixed: changed let to const
      let j = i - 1;
      pushStep(arr, [i]);
      while (j >= 0 && arr[j] > key) {
        pushStep(arr, [j, j + 1]);
        arr[j + 1] = arr[j];
        j = j - 1;
      }
      arr[j + 1] = key;
      pushStep(arr, [j + 1]);
    }
  } else if (algo === "QuickSort") {
    const quickSort = (arr: number[], low: number, high: number) => {
      if (low < high) {
        const pivot = arr[high]; // Fixed: changed let to const
        let i = low - 1;
        for (let j = low; j < high; j++) {
          pushStep(arr, [j, high]);
          if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
            pushStep(arr, [i, j]);
          }
        }
        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        pushStep(arr, [i + 1, high]);
        const pi = i + 1; // Fixed: changed let to const
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
      }
    };
    quickSort(arr, 0, arr.length - 1);
  } else if (algo === "MergeSort") {
    const mergeSort = (arr: number[], l: number, r: number) => {
      if (l >= r) return;
      const m = l + Math.floor((r - l) / 2);
      mergeSort(arr, l, m);
      mergeSort(arr, m + 1, r);
      
      // Merge
      const n1 = m - l + 1; // Fixed: changed let to const
      const n2 = r - m;     // Fixed: changed let to const
      const L = new Array(n1), R = new Array(n2); // Fixed: changed let to const
      
      for (let i = 0; i < n1; i++) L[i] = arr[l + i];
      for (let j = 0; j < n2; j++) R[j] = arr[m + 1 + j];
      let i = 0, j = 0, k = l;
      while (i < n1 && j < n2) {
        pushStep(arr, [k]);
        if (L[i] <= R[j]) { arr[k] = L[i]; i++; } 
        else { arr[k] = R[j]; j++; }
        k++;
      }
      while (i < n1) { pushStep(arr, [k]); arr[k] = L[i]; i++; k++; }
      while (j < n2) { pushStep(arr, [k]); arr[k] = R[j]; j++; k++; }
    };
    mergeSort(arr, 0, arr.length - 1);
  }

  pushStep(arr, []); // Final clean state
  return steps;
}

// --- Component ---
export default function VisualizerSection() {
  // Fixed: Initialize the state immediately, eliminating the need for an empty useEffect
  const [array, setArray] = useState<number[]>(generateRandomArray);
  const [activeIndices, setActiveIndices] = useState<number[]>([]);
  const [selectedAlgo, setSelectedAlgo] = useState<Algorithm>("QuickSort");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  // Playback State
  const [isPlaying, setIsPlaying] = useState(false);
  const [steps, setSteps] = useState<{ arr: number[]; active: number[] }[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  // Generate a random array
  const resetArray = () => {
    setArray(generateRandomArray());
    setActiveIndices([]);
    setSteps([]);
    setCurrentStepIndex(0);
    setIsPlaying(false);
  };

  // Handle Playback Interval
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && steps.length > 0) {
      interval = setInterval(() => {
        if (currentStepIndex < steps.length) {
          setArray(steps[currentStepIndex].arr);
          setActiveIndices(steps[currentStepIndex].active);
          setCurrentStepIndex((prev) => prev + 1);
        } else {
          setIsPlaying(false);
          setActiveIndices([]);
        }
      }, 400); // Speed of animation (400ms per step)
    }
    return () => clearInterval(interval);
  }, [isPlaying, steps, currentStepIndex]);

  // Play/Pause Handler
  const togglePlay = () => {
    if (!isPlaying && currentStepIndex === 0 && steps.length === 0) {
      // First time playing, calculate steps
      const newSteps = getSortingSteps(array, selectedAlgo);
      setSteps(newSteps);
    } else if (currentStepIndex >= steps.length) {
      // Re-run if already finished
      resetArray();
      setTimeout(() => {
        setIsPlaying(true);
      }, 100);
      return;
    }
    setIsPlaying(!isPlaying);
  };

  const handleAlgoSelect = (algo: Algorithm) => {
    setSelectedAlgo(algo);
    setIsDropdownOpen(false);
    resetArray(); // Reset visually when changing algorithm
  };

  const currentComplexity = ALGORITHMS.find(a => a.name === selectedAlgo)?.complexity;

  return (
    <section className="w-full bg-[#F8F9FA] py-24 px-6 lg:px-12 text-center">
      <div className="max-w-[1000px] mx-auto">
        
        {/* Headings */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 tracking-tight mb-6">
          See algorithms in action.
        </h2>
        <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl mx-auto mb-16 leading-relaxed">
          Interactive visualizations help you understand faster and deeper. Watch data structures evolve as you manipulate them.
        </p>

        {/* Visualizer Card */}
        <div className="bg-white rounded-[40px] shadow-2xl shadow-slate-200/50 flex flex-col overflow-hidden relative">
          
          {/* Top Green Border */}
          <div className="h-4 bg-[#55C602] w-full"></div>

          {/* Canvas Area */}
          <div className="h-[250px] md:h-[350px] w-full flex items-end justify-center gap-2 md:gap-4 p-8 md:p-12 relative">
            {array.map((value, idx) => {
              const isActive = activeIndices.includes(idx);
              return (
                <div
                  key={idx}
                  style={{ height: `${value}%` }}
                  className={`w-12 md:w-16 rounded-full transition-all duration-300 ${
                    isActive 
                      ? "bg-[#9DCEFF] border-2 border-[#3B82F6] border-dashed scale-105 shadow-lg shadow-blue-500/20" 
                      : "bg-[#6EED48]"
                  }`}
                ></div>
              );
            })}
          </div>

          {/* Bottom Control Bar */}
          <div className="bg-[#F4F5F7] p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4 relative">
            
            {/* Play & Reset Controls */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-center md:justify-start">
              <button 
                onClick={togglePlay}
                className="w-12 h-12 rounded-full bg-[#2D2D2D] hover:bg-black text-white flex items-center justify-center transition-all shadow-md active:scale-95"
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white ml-1" />}
              </button>
              <button 
                onClick={resetArray}
                className="w-12 h-12 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center transition-all active:scale-95"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>

            {/* Algorithm Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 font-bold text-[#55C602] hover:text-[#45a002] transition-colors"
              >
                Algorithm: {selectedAlgo}
                <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 min-w-[200px] z-20">
                  {ALGORITHMS.map((algo) => (
                    <button
                      key={algo.name}
                      onClick={() => handleAlgoSelect(algo.name)}
                      className={`w-full text-left px-6 py-3 text-sm font-bold transition-colors ${
                        selectedAlgo === algo.name ? "bg-green-50 text-[#55C602]" : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {algo.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Complexity Indicator */}
            <div className="w-full md:w-auto text-center md:text-right font-bold text-slate-800 text-sm">
              Complexity: <span className="font-black">{currentComplexity}</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}