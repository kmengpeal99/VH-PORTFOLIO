import { useEffect, useRef, useState } from "react";
import { Phone, ChevronDown, PhoneCall } from "lucide-react";
import { phoneOptions } from "../data/portfolioData";

function PhoneMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="phone-menu" ref={rootRef}>
      <button
        type="button"
        className="phone-trigger"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <Phone size={14} /> Agency call
        <ChevronDown size={13} className={open ? "phone-chevron open" : "phone-chevron"} />
      </button>

      {open && (
        <div className="phone-popover">
          <div className="phone-popover-header">
            <Phone size={12} /> Call via
          </div>
          {phoneOptions.map((p) => (
            <a
              key={p.carrier}
              href={`tel:+855${p.number.replace(/\s+/g, "").replace(/^0/, "")}`}
              className="phone-option"
            >
              <span className="phone-badge" style={{ background: p.color }}>
                {p.initial}
              </span>
              <span className="phone-option-text">
                <strong>{p.carrier}</strong>
                <small>{p.number}</small>
              </span>
              <PhoneCall size={15} />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default PhoneMenu;
