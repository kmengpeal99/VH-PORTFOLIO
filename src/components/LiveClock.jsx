import { useEffect, useState } from "react";
import { Clock3, MapPin } from "lucide-react";
import momentkh from "@thyrith/momentkh";

const TIME_ZONE = "Asia/Phnom_Penh";

const enDateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: TIME_ZONE,
});

const enTimeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
  timeZone: TIME_ZONE,
});

const partsFormatter = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: TIME_ZONE,
});

function getKhmerLines(now) {
  const parts = partsFormatter.formatToParts(now);
  const year = parts.find((p) => p.type === "year").value;
  const month = parts.find((p) => p.type === "month").value;
  const day = parts.find((p) => p.type === "day").value;
  const khmerDate = momentkh.fromGregorian(Number(year), Number(month), Number(day));
  return {
    lunar: momentkh.format(khmerDate),
    gregorianKhmer: momentkh.format(khmerDate, "ត្រូវនឹងថ្ងៃទីds ខែM ឆ្នាំc"),
  };
}

function LiveClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const { lunar, gregorianKhmer } = getKhmerLines(now);

  return (
    <div className="live-clock-card">
      <div className="live-clock-glow"></div>

      <div className="live-clock-top">
        <span className="live-clock-badge">
          <MapPin size={13} />
          Phnom Penh &middot; UTC+7
        </span>
      </div>

      <div className="live-clock-time-row">
        <Clock3 size={22} className="live-clock-icon" />
        <span className="live-clock-time">{enTimeFormatter.format(now)}</span>
      </div>

      <div className="live-clock-date-en">{enDateFormatter.format(now)}</div>

      <div className="live-clock-divider"></div>

      <div className="live-clock-km">
        <div className="live-clock-lunar">{lunar}</div>
        <div className="live-clock-gregkm">{gregorianKhmer}</div>
      </div>
    </div>
  );
}

export default LiveClock;
