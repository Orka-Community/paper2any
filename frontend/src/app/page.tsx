"use client";

import { useState, useRef } from "react";
import {
  FileText,
  Image as ImageIcon,
  Upload,
  Loader2,
  Copy,
  Check,
  FileJson,
  Presentation,
  AlignLeft,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4003";

interface ProcessResult {
  id: string;
  format: string;
  output: string;
  metadata: {
    textLength: number;
    imageCount: number;
    processingTime: number;
  };
}

const FORMATS = [
  { id: "markdown", name: "Markdown", icon: FileText, color: "blue" },
  { id: "json", name: "JSON", icon: FileJson, color: "green" },
  { id: "summary", name: "Summary", icon: AlignLeft, color: "purple" },
  { id: "slides", name: "Slides", icon: Presentation, color: "orange" },
];

export default function Home() {
  const [text, setText] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [outputFormat, setOutputFormat] = useState("markdown");
  const [result, setResult] = useState<ProcessResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        setImages((prev) => [...prev, base64]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleProcess = async () => {
    if (!text && images.length === 0) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch(`${API_URL}/api/process`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, images, outputFormat }),
      });
      const data = await res.json();
      setResult(data);
      setCurrentSlide(0); // Reset slide index when new result
    } catch (error) {
      console.error("Process error:", error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result?.output) {
      navigator.clipboard.writeText(result.output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Parse slides from JSON output
  const parseSlides = (output: string): { type: string; title: string; content: string[] }[] => {
    try {
      // Try to extract JSON array from the output
      const jsonMatch = output.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return [];
    } catch {
      return [];
    }
  };

  const slides = result?.format === "slides" ? parseSlides(result.output) : [];

  const getSlideBackground = (type: string) => {
    switch (type) {
      case "title": return "from-rose-500 to-orange-500";
      case "section": return "from-purple-500 to-indigo-500";
      case "conclusion": return "from-emerald-500 to-teal-500";
      default: return "from-slate-700 to-slate-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-orange-50 dark:from-slate-950 dark:to-rose-950">
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">Paper2Any</h1>
              <p className="text-xs text-slate-500">Powered by OrkaJS Multimodal</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                Input Document
              </h2>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your document text here..."
                className="w-full h-40 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white resize-none focus:outline-none focus:ring-2 focus:ring-rose-500"
              />

              <div className="mt-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Images ({images.length})
                  </span>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                    Add Images
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>

                {images.length > 0 && (
                  <div className="grid grid-cols-3 gap-2">
                    {images.map((img, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={img}
                          alt={`Upload ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                Output Format
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {FORMATS.map((format) => {
                  const Icon = format.icon;
                  return (
                    <button
                      key={format.id}
                      onClick={() => setOutputFormat(format.id)}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${outputFormat === format.id
                          ? "border-rose-500 bg-rose-50 dark:bg-rose-900/20"
                          : "border-slate-200 dark:border-slate-700 hover:border-slate-300"
                        }`}
                    >
                      <Icon className={`w-5 h-5 ${outputFormat === format.id ? "text-rose-500" : "text-slate-400"
                        }`} />
                      <span className={`font-medium ${outputFormat === format.id
                          ? "text-rose-700 dark:text-rose-300"
                          : "text-slate-700 dark:text-slate-300"
                        }`}>
                        {format.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={handleProcess}
                disabled={loading || (!text && images.length === 0)}
                className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-rose-500 to-orange-500 text-white font-medium rounded-xl hover:opacity-90 disabled:opacity-50 transition-opacity"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <ImageIcon className="w-5 h-5" />
                )}
                {loading ? "Processing..." : "Process Document"}
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {result && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    Output ({result.format})
                  </h3>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>

                {/* Slides Visual Renderer */}
                {result.format === "slides" && slides.length > 0 ? (
                  <div className="space-y-4">
                    {/* Slide Display */}
                    <div className={`relative aspect-video rounded-xl bg-gradient-to-br ${getSlideBackground(slides[currentSlide]?.type)} p-8 flex flex-col justify-center shadow-lg`}>
                      <div className="absolute top-3 right-3 text-white/60 text-sm">
                        {currentSlide + 1} / {slides.length}
                      </div>
                      <h2 className={`font-bold text-white mb-6 ${slides[currentSlide]?.type === "title" ? "text-3xl text-center" : "text-2xl"}`}>
                        {slides[currentSlide]?.title}
                      </h2>
                      <ul className={`space-y-3 ${slides[currentSlide]?.type === "title" ? "text-center" : ""}`}>
                        {slides[currentSlide]?.content.map((item, idx) => (
                          <li key={idx} className={`text-white/90 text-lg ${slides[currentSlide]?.type === "title" ? "" : "flex items-start gap-3"}`}>
                            {slides[currentSlide]?.type !== "title" && (
                              <span className="text-white/60 mt-1">•</span>
                            )}
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-center gap-4">
                      <button
                        onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
                        disabled={currentSlide === 0}
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-30 transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <div className="flex gap-1.5">
                        {slides.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentSlide(idx)}
                            className={`w-2.5 h-2.5 rounded-full transition-colors ${idx === currentSlide
                                ? "bg-rose-500"
                                : "bg-slate-300 dark:bg-slate-600 hover:bg-slate-400"
                              }`}
                          />
                        ))}
                      </div>
                      <button
                        onClick={() => setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))}
                        disabled={currentSlide === slides.length - 1}
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-30 transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Default text output for other formats */
                  <div className="bg-slate-900 rounded-xl p-4 max-h-[500px] overflow-y-auto">
                    <pre className="text-sm text-slate-300 font-mono whitespace-pre-wrap">
                      {result.output}
                    </pre>
                  </div>
                )}

                <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
                  <span>Text: {result.metadata.textLength} chars</span>
                  <span>Images: {result.metadata.imageCount}</span>
                  <span>Time: {result.metadata.processingTime}ms</span>
                </div>
              </div>
            )}

            {!result && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center">
                <ImageIcon className="w-16 h-16 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
                <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">
                  No output yet
                </h3>
                <p className="text-sm text-slate-500">
                  Add text or images and click "Process Document" to see results
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
