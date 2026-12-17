"use client";

import { useEffect, useState } from "react";

// In some browser previews an isolated frame gets a smaller viewport than
// its CSS box. A local sandbox lets us check this without reading YouTube.
export default function useVideoFrame() {
  const [fits, setFits] = useState(null);

  useEffect(() => {
    const frame = document.createElement("iframe");
    frame.sandbox = "allow-scripts";
    frame.tabIndex = -1;
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = "position:fixed;inset:0;width:160px;height:90px;border:0;visibility:hidden";
    frame.srcdoc = `<script>
      addEventListener("message", () => parent.postMessage([innerWidth, innerHeight], "*"));
    </script>`;

    // The first layout can still report the parent document's pixel scale.
    let timer;
    function check() {
      clearTimeout(timer);
      timer = setTimeout(() => frame.contentWindow?.postMessage("measure", "*"), 200);
    }
    frame.onload = check;

    function measure(event) {
      if (event.source !== frame.contentWindow || event.origin !== "null") return;
      const [width, height] = event.data;
      setFits(Math.abs(width - frame.clientWidth) <= 1 && Math.abs(height - frame.clientHeight) <= 1);
    }

    window.addEventListener("message", measure);
    window.addEventListener("resize", check);
    document.body.append(frame);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", check);
      window.removeEventListener("message", measure);
      frame.remove();
    };
  }, []);

  return fits;
}
