import React, { useEffect, useMemo, useRef, useState } from "react";

const dist = (a, b) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return Math.sqrt(dx * dx + dy * dy);
};

const getAttr = (distance, maxDist, minVal, maxVal) => {
  const val = maxVal - Math.abs((maxVal * distance) / maxDist);
  return Math.max(minVal, val + minVal);
};

function TextPressure({
  text,
  fontFamily = "Compressa VF",
  fontUrl = "",
  width = true,
  weight = true,
  italic = true,
  alpha = false,
  flex = false,
  stroke = false,
  scale = false,
  textColor = "#171411",
  strokeColor = "#6f7d75",
  className = "",
  minFontSize = 42,
  maxFontSize = null,
}) {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const spansRef = useRef([]);
  const cursorRef = useRef({ x: 0, y: 0 });
  const mouseRef = useRef({ x: 0, y: 0 });
  const timeoutRef = useRef(null);
  const lastMeasuredWidthRef = useRef(0);

  const [fontSize, setFontSize] = useState(minFontSize);
  const [scaleY, setScaleY] = useState(1);
  const [lineHeight, setLineHeight] = useState(1);
  const [fitScale, setFitScale] = useState(1);

  const chars = text.split("");

  useEffect(() => {
    const handlePointerMove = (event) => {
      cursorRef.current.x = event.clientX;
      cursorRef.current.y = event.clientY;
    };

    const handleTouchMove = (event) => {
      const touch = event.touches[0];
      if (!touch) return;
      cursorRef.current.x = touch.clientX;
      cursorRef.current.y = touch.clientY;
    };

    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    if (containerRef.current) {
      const { left, top, width: boxWidth, height: boxHeight } =
        containerRef.current.getBoundingClientRect();
      const centerX = left + boxWidth / 2;
      const centerY = top + boxHeight / 2;
      mouseRef.current.x = centerX;
      mouseRef.current.y = centerY;
      cursorRef.current.x = centerX;
      cursorRef.current.y = centerY;
    }

    return () => {
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  useEffect(() => {
    const setSize = () => {
      if (!containerRef.current || !titleRef.current) return;

      const {
        width: containerWidth,
        height: containerHeight,
      } = containerRef.current.getBoundingClientRect();
      const roundedWidth = Math.round(containerWidth);

      if (roundedWidth === lastMeasuredWidthRef.current) {
        return;
      }
      lastMeasuredWidthRef.current = roundedWidth;

      let nextFontSize = containerWidth / Math.max(chars.length / 2.1, 1);
      nextFontSize = Math.max(nextFontSize, minFontSize);
      if (typeof maxFontSize === "number") {
        nextFontSize = Math.min(nextFontSize, maxFontSize);
      }

      setFontSize(nextFontSize);
      setScaleY(1);
      setLineHeight(0.94);
      setFitScale(1);

      requestAnimationFrame(() => {
        if (!titleRef.current) return;
        const renderedTitleRect = titleRef.current.getBoundingClientRect();
        const nextFitScale = Math.min(1, (containerWidth / renderedTitleRect.width) * 0.98);

        if (nextFitScale < 1) {
          setFitScale(nextFitScale);
          setLineHeight(1);
        }

        if (!scale) return;
        const scaledTitleRect = titleRef.current.getBoundingClientRect();
        if (!scaledTitleRect.height) return;
        const ratio = containerHeight / scaledTitleRect.height;
        setScaleY(ratio);
        setLineHeight(ratio);
      });
    };

    const handleResize = () => {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(setSize, 100);
    };

    setSize();
    window.addEventListener("resize", handleResize);
    const resizeObserver =
      typeof ResizeObserver !== "undefined" && containerRef.current
        ? new ResizeObserver(handleResize)
        : null;
    if (resizeObserver && containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      resizeObserver?.disconnect();
      window.clearTimeout(timeoutRef.current);
    };
  }, [chars.length, maxFontSize, minFontSize, scale]);

  useEffect(() => {
    let frameId;

    const animate = () => {
      mouseRef.current.x += (cursorRef.current.x - mouseRef.current.x) / 15;
      mouseRef.current.y += (cursorRef.current.y - mouseRef.current.y) / 15;

      if (titleRef.current) {
        const titleRect = titleRef.current.getBoundingClientRect();
        const containerWidth =
          containerRef.current?.getBoundingClientRect().width ?? titleRect.width;
        const maxDist = Math.max(titleRect.width / 2, 1);
        const wdthMax =
          containerWidth <= 360 ? 100 : containerWidth <= 480 ? 108 : containerWidth <= 640 ? 122 : 150;
        const widthEnabled = width && containerWidth > 640;

        spansRef.current.forEach((span) => {
          if (!span) return;

          const rect = span.getBoundingClientRect();
          const charCenter = {
            x: rect.x + rect.width / 2,
            y: rect.y + rect.height / 2,
          };

          const distance = dist(mouseRef.current, charCenter);
          const wdth = widthEnabled
            ? Math.floor(getAttr(distance, maxDist, 20, wdthMax))
            : 100;
          const wght = weight ? Math.floor(getAttr(distance, maxDist, 100, 900)) : 400;
          const italValue = italic
            ? getAttr(distance, maxDist, 0, 1).toFixed(2)
            : 0;
          const alphaValue = alpha
            ? getAttr(distance, maxDist, 0, 1).toFixed(2)
            : 1;
          const fontVariationSettings = `'wght' ${wght}, 'wdth' ${wdth}, 'ital' ${italValue}`;

          if (span.style.fontVariationSettings !== fontVariationSettings) {
            span.style.fontVariationSettings = fontVariationSettings;
          }

          if (alpha && span.style.opacity !== alphaValue) {
            span.style.opacity = alphaValue;
          }
        });
      }

      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [alpha, italic, weight, width]);

  const styleElement = useMemo(
    () => (
      <style>{`
        ${
          fontUrl
            ? `@font-face {
          font-family: '${fontFamily}';
          src: url('${fontUrl}');
          font-style: normal;
        }`
            : ""
        }

        .text-pressure-flex {
          display: flex;
          justify-content: flex-start;
          gap: 0;
        }

        .text-pressure-stroke span {
          position: relative;
          color: ${textColor};
        }

        .text-pressure-stroke span::after {
          content: attr(data-char);
          position: absolute;
          inset: 0;
          color: transparent;
          z-index: -1;
          -webkit-text-stroke-width: 2px;
          -webkit-text-stroke-color: ${strokeColor};
        }

        .text-pressure-title {
          color: ${textColor};
        }
      `}</style>
    ),
    [fontFamily, fontUrl, strokeColor, textColor],
  );

  const dynamicClassName = [
    className,
    flex ? "text-pressure-flex" : "",
    stroke ? "text-pressure-stroke" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={containerRef}
      className="text-pressure-wrap"
      style={{ position: "relative", width: "100%", height: "100%" }}
    >
      {styleElement}
      <h1
        ref={titleRef}
        className={`text-pressure-title ${dynamicClassName}`}
        style={{
          fontFamily,
          fontSize,
          lineHeight,
          transform: `scale(${fitScale}, ${scaleY * fitScale})`,
          transformOrigin: "left top",
          margin: 0,
          textAlign: "left",
          whiteSpace: "nowrap",
          fontWeight: 100,
          width: "100%",
          userSelect: "none",
          textTransform: "uppercase",
        }}
      >
        {chars.map((char, index) => (
          <span
            key={`${char}-${index}`}
            ref={(element) => {
              spansRef.current[index] = element;
            }}
            data-char={char}
            style={{
              display: "inline-block",
              color: stroke ? undefined : textColor,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </h1>
    </div>
  );
}

export default TextPressure;
