import { useState } from "react";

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
          <div
            className="window"
            style={{ left: 160, top: 90, width: 420, height: 280 }}
          >
            <div className="titlebar">
              <div className="titlebar-icon" />
              <span className="titlebar-text">{openIcon.title}</span>
              <div className="titlebar-buttons">
                <button type="button" className="tb-btn tb-btn--min" aria-label="Minimize" />
                <button type="button" className="tb-btn tb-btn--max" aria-label="Maximize" />
                <button
                  type="button"
                  className="tb-btn tb-btn--close"
                  aria-label="Close"
                  onClick={() => setOpenId(null)}
                />
              </div>
            </div>

            <div className="window-body">
              <h1>{openIcon.heading}</h1>
              <p>{openIcon.text}</p>
            </div>
          </div>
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