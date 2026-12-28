import { useState } from "react";
import Window from "./Window.tsx";

const ICONS = [
  {
    id: "about",
    title: "About Me",
    variant: "user",
    heading: "Your Name",
    text: "Two or three sentences about who you are.",
  },
  {
    id: "projects",
    title: "My Projects",
    variant: "folder",
    heading: "My Projects",
    text: "A short list of things you have built.",
  },
  {
    id: "readme",
    title: "readme.txt",
    variant: "notepad",
    heading: "readme.txt",
    text: "A note to whoever is visiting your desktop.",
  },
];

export default function App() {
  const [openId, setOpenId] = useState<string | null>(null);
  const openIcon = ICONS.find((icon) => icon.id === openId);

  return (
    <div className="root">
      <div className="desktop">
        <div className="icons">
          {ICONS.map((icon) => (
            <DesktopIcon
              key={icon.id}
              title={icon.title}
              variant={icon.variant}
              onOpen={() => setOpenId(icon.id)}
            />
          ))}
        </div>

        {openIcon && (
          <Window title={openIcon.title} onClose={() => setOpenId(null)}>
            <h1>{openIcon.heading}</h1>
            <p>{openIcon.text}</p>
          </Window>
        )}
      </div>

      <div className="taskbar">
        <button type="button" className="start">
          <span className="start-flag" />
          start
        </button>
        <div className="taskbar-items"></div>
        <div className="tray"><span>11:45</span></div>
      </div>
    </div>
  );
}

interface DesktopIconProps {
  title: string;
  variant: string;
  onOpen: () => void;
}

function DesktopIcon({ title, variant, onOpen }: DesktopIconProps) {
  return (
    <div className="icon" onDoubleClick={onOpen}>
      <div className={`icon-img icon-img--${variant}`} />
      <span className="icon-label">{title}</span>
    </div>
  );
}