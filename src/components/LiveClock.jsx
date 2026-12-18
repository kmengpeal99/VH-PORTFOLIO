import { useEffect, useState } from "react";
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

// Read the Phnom Penh Y/M/D as plain numbers so the Khmer lunar-calendar
// conversion (momentkh) uses the correct calendar day regardless of the
// visitor's own timezone.
const partsFormatter = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: TIME_ZONE,
});

function getKhmerLines(now) {
  const [{ value: year }, , { value: month }, , { value: day }] =
    partsFormatter.formatToParts(now);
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
    <div className="live-clock">
      <div className="live-clock-en">
        <span className="live-dot"></span>
        <span>Phnom Penh (UTC+7)</span>
        <span className="live-sep">•</span>
        <span>{enDateFormatter.format(now)}</span>
        <span className="live-sep">•</span>
        <span className="live-time">{enTimeFormatter.format(now)}</span>
      </div>
      <div className="live-clock-km">
        <span className="live-clock-lunar">{lunar}</span>
        <span className="live-sep">•</span>
        <span className="live-clock-gregkm">{gregorianKhmer}</span>
      </div>
    </div>
  );
}

export default LiveClock;