import { ui } from "../../data/site.js";

export default function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <span className="loader-orbit" aria-hidden="true">
        <span />
      </span>
      <span className="loader-copy">
        <strong>{ui.loading}</strong>
        <span>{ui.loadingHint}</span>
      </span>
    </div>
  );
}
