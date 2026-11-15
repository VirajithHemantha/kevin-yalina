import { invitation as inv } from "@/lib/config";
import { Orn } from "./Ornaments";
import { TIMELINE_ICONS } from "./TimelineIcons";

export default function WeddingTimeline() {
  return (
    <section className="section wt-sec" id="timeline">
      <h3 className="wt-title script reveal">
        <span>Wedding</span>
        <span>Timeline</span>
      </h3>

      <div className="wt-stage">
        <div className="wt-drape reveal" aria-hidden="true">
          <Orn name="timeDrape" sizes="(max-width: 600px) 96vw, 420px" />
        </div>

        <ol className="wt-list">
          {inv.timeline.map((t) => {
            const Icon = TIMELINE_ICONS[t.icon];
            return (
              <li key={t.time + t.title} className="wt-item reveal">
                <span className="wt-icon">
                  <Icon />
                </span>
                <span className="wt-text">
                  <time>{t.time}</time>
                  <span>{t.title}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
