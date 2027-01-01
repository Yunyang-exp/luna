import { useState } from "react";
import Clock from "./Clock.tsx";
import StartMenu from "./StartMenu.tsx";
import Window from "./Window.tsx";

// Shown in the About Me window and at the top of the Start menu.
const USER_NAME = "Your Name";

const ICONS = [
  {
    id: "about",
    title: "About Me",
    variant: "user",
    heading: USER_NAME,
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
  // Which of the open windows are hidden down in the taskbar.
  const [minimizedIds, setMinimizedIds] = useState<string[]>([]);
  // The window in front: the last open one that is not minimized.
  const activeId = openIds.findLast((id) => !minimizedIds.includes(id));

  // Opens a window, or brings it back and to the front if it is already open.
  function showWindow(id: string) {
    setOpenIds((ids) => [...ids.filter((openId) => openId !== id), id]);
    setMinimizedIds((ids) => ids.filter((minimizedId) => minimizedId !== id));
  }

  function minimizeWindow(id: string) {
    setMinimizedIds((ids) => [...ids, id]);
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
              isMinimized={minimizedIds.includes(icon.id)}
              onRaise={() => showWindow(icon.id)}
              onMinimize={() => minimizeWindow(icon.id)}
              onClose={() => closeWindow(icon.id)}
            >
              <h1>{icon.heading}</h1>
              <p>{icon.text}</p>
            </Window>
          );
        })}
      </div>

      <div className="taskbar">
        <button type="button" className="start" popoverTarget="start-menu">
          <span className="start-flag" />
          start
        </button>
        <StartMenu
          id="start-menu"
          userName={USER_NAME}
          items={ICONS}
          onOpen={showWindow}
        />
        <div className="taskbar-items">
          {ICONS.filter((icon) => openIds.includes(icon.id)).map((icon) => (
            <TaskbarButton
              key={icon.id}
              title={icon.title}
              variant={icon.variant}
              isActive={icon.id === activeId}
              onClick={() =>
                icon.id === activeId ? minimizeWindow(icon.id) : showWindow(icon.id)
              }
            />
          ))}
        </div>
        <div className="tray"><Clock /></div>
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
    <button type="button" className="icon" onClick={onOpen}>
      <span className={`icon-img icon-img--${variant}`} />
      <span className="icon-label">{title}</span>
    </button>
  );
}

interface TaskbarButtonProps {
  title: string;
  variant: string;
  isActive: boolean;
  onClick: () => void;
}

function TaskbarButton({ title, variant, isActive, onClick }: TaskbarButtonProps) {
  return (
    <button type="button" className="task" aria-pressed={isActive} onClick={onClick}>
      <span className={`task-icon icon-img--${variant}`} />
      <span className="task-text">{title}</span>
    </button>
  );
}
