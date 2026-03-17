import { ReactNode } from "react";

export default function EditorCanvasLayout({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-0 h-screen w-screen overflow-hidden">
      {children}
    </div>
  );
}

