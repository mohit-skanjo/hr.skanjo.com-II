import { ReactNode } from "react";

export default function StoryLayout({ children }: { children: ReactNode }) {
  return (
    <div className="story-layout">
      {children}
    </div>
  );
}
