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
  // Ids of the open windows, from back to front. The last one is on top.
  const [openIds, setOpenIds] = useState<string[]>([]);

  // Opens a window, or brings it to the front if it is already open.
  function showWindow(id: string) {
    setOpenIds((ids) => [...ids.filter((openId) => openId !== id), id]);
  }

  function closeWindow(id: string) {
    setOpenIds((ids) => ids.filter((openId) => openId !== id));
  }

  return (
    <div className="root">
      <div className="desktop">
        <div className="icons">
          {ICONS.map((icon) => (
            <DesktopIcon
              key={icon.id}
              title={icon.title}
              variant={icon.variant}
              onOpen={() => showWindow(icon.id)}
            />
          ))}
        </div>

        {/* Loop over ICONS, not openIds: zIndex decides which window is on top.
            Drawing in openIds order would move a window's element when it is
            raised, and a fast drag would then drop the window. */}
        {ICONS.map((icon, index) => {
          const layer = openIds.indexOf(icon.id);
          if (layer === -1) return null;

          return (
            <Window
              key={icon.id}
              title={icon.title}
              initialPosition={{ x: 160 + index * 30, y: 90 + index * 30 }}
              zIndex={layer}
              onRaise={() => showWindow(icon.id)}
              onClose={() => closeWindow(icon.id)}
            >
              <h1>{icon.heading}</h1>
              <p>{icon.text}</p>
            </Window>
          );
        })}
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