/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ResumeProvider } from './context/ResumeContext';
import { Navbar } from './components/Navbar';
import { Editor } from './components/editor/Editor';
import { Preview } from './components/Preview';

export default function App() {
  return (
    <ResumeProvider>
      <div className="flex flex-col min-h-screen bg-slate-50">
        <Navbar />
        
        <main className="flex flex-1 overflow-hidden h-[calc(100vh-64px)]">
          {/* Left Side: Editor */}
          <aside className="w-[450px] border-r border-slate-200 bg-white flex flex-col no-print z-30">
            <Editor />
          </aside>

          {/* Right Side: Preview */}
          <section className="flex-1 flex flex-col relative overflow-hidden">
            <Preview />
          </section>
        </main>

        {/* Global Print Overlay (Optional for better print handling) */}
        <div className="hidden print:block print:static">
          {/* This is handled by media queries in CSS mostly, but ensuring clean slate */}
        </div>
      </div>
    </ResumeProvider>
  );
}
