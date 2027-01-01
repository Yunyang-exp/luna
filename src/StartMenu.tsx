interface StartMenuProps {
  id: string; // the Start button's popoverTarget, so the button can find the menu
  userName: string;
  items: { id: string; title: string; variant: string }[];
  onOpen: (id: string) => void;
}

// A popover is a browser feature: the browser hides the menu until the Start
// button is clicked, and closes it on Escape or a click anywhere else.
export default function StartMenu({ id, userName, items, onOpen }: StartMenuProps) {
  return (
    <div id={id} className="start-menu" popover="auto">
      <div className="start-menu-user">
        <span className="start-menu-icon icon-img--user" />
        {userName}
      </div>
      <div className="start-menu-items">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="start-menu-item"
            popoverTarget={id}
            popoverTargetAction="hide"
            onClick={() => onOpen(item.id)}
          >
            <span className={`start-menu-icon icon-img--${item.variant}`} />
            {item.title}
          </button>
        ))}
      </div>
    </div>
  );
}
