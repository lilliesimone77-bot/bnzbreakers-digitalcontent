import { useState, useRef, useEffect, useCallback } from "react";

const CANVAS_W = 5000;
const CANVAS_H = 3500;

function TextNode({ item, onDragStart, onResizeStart, onDelete, onUpdate, isActive }) {
  const taRef = useRef();

  useEffect(() => {
    if (taRef.current && item.content === "") taRef.current.focus();
  }, []);

  return (
    <div
      className={`bd-node bd-text-node ${isActive ? "bd-active" : ""}`}
      style={{ left: item.x, top: item.y, width: item.width }}
    >
      <div className="bd-node-handle" onMouseDown={(e) => { e.stopPropagation(); onDragStart(e, item.id); }} />
      <textarea
        ref={taRef}
        className="bd-text-area"
        value={item.content}
        placeholder="type here…"
        style={{ fontSize: item.fontSize, width: "100%" }}
        onChange={(e) => onUpdate(item.id, "content", e.target.value)}
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      />
      <div className="bd-resize-handle" onMouseDown={(e) => { e.stopPropagation(); onResizeStart(e, item.id, "text"); }} />
      <button className="bd-node-delete" onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}>✕</button>
    </div>
  );
}

function ImageNode({ item, onDragStart, onResizeStart, onDelete, isActive }) {
  return (
    <div
      className={`bd-node bd-media-node ${isActive ? "bd-active" : ""}`}
      style={{ left: item.x, top: item.y, width: item.width }}
      onMouseDown={(e) => onDragStart(e, item.id)}
    >
      <img src={item.src} alt="" className="bd-media-img" draggable={false} style={{ width: "100%" }} />
      <div className="bd-resize-handle" onMouseDown={(e) => { e.stopPropagation(); onResizeStart(e, item.id, "image"); }} />
      <button className="bd-node-delete" onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}>✕</button>
    </div>
  );
}

function VideoNode({ item, onDragStart, onResizeStart, onDelete, isActive }) {
  return (
    <div
      className={`bd-node bd-media-node ${isActive ? "bd-active" : ""}`}
      style={{ left: item.x, top: item.y, width: item.width }}
      onMouseDown={(e) => onDragStart(e, item.id)}
    >
      <video src={item.src} className="bd-media-video" controls style={{ width: "100%" }} onClick={(e) => e.stopPropagation()} />
      <div className="bd-resize-handle" onMouseDown={(e) => { e.stopPropagation(); onResizeStart(e, item.id, "media"); }} />
      <button className="bd-node-delete" onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}>✕</button>
    </div>
  );
}

export default function BacklogView() {
  const [items, setItems] = useState(() => {
    try { const s = localStorage.getItem("breakers-backlog"); if (s) return JSON.parse(s); } catch {}
    return [];
  });
  useEffect(() => { localStorage.setItem("breakers-backlog", JSON.stringify(items)); }, [items]);
  const [zoom, setZoom] = useState(0.6);
  const [drag, setDrag] = useState(null);
  const outerRef = useRef();
  const innerRef = useRef();

  // Convert client coords → canvas coords
  const toCanvas = (clientX, clientY) => {
    const outer = outerRef.current;
    const rect = outer.getBoundingClientRect();
    return {
      x: (clientX - rect.left + outer.scrollLeft) / zoom,
      y: (clientY - rect.top + outer.scrollTop) / zoom,
    };
  };

  // Ctrl/Cmd + scroll = zoom, plain scroll = pan (handled by overflow:auto)
  useEffect(() => {
    const el = outerRef.current;
    const onWheel = (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.08 : 0.93;
        setZoom((z) => Math.min(Math.max(z * factor, 0.15), 3));
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const handleCanvasClick = (e) => {
    if (e.target !== innerRef.current) return;
    const { x, y } = toCanvas(e.clientX, e.clientY);
    setItems((prev) => [...prev, { id: Date.now(), type: "text", x, y, content: "", fontSize: 22, width: 220 }]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const { x, y } = toCanvas(e.clientX, e.clientY);
    Array.from(e.dataTransfer.files).forEach((file) => {
      const src = URL.createObjectURL(file);
      const type = file.type.startsWith("video/") ? "video" : "image";
      setItems((prev) => [...prev, { id: Date.now() + Math.random(), type, x, y, src, width: 280 }]);
    });
  };

  const startDrag = useCallback((e, id) => {
    e.preventDefault();
    const item = items.find((i) => i.id === id);
    setDrag({ mode: "move", id, startX: e.clientX, startY: e.clientY, origX: item.x, origY: item.y });
  }, [items]);

  const startResize = useCallback((e, id, nodeType) => {
    e.preventDefault();
    const item = items.find((i) => i.id === id);
    setDrag({ mode: "resize", id, nodeType, startX: e.clientX, startY: e.clientY, origW: item.width, origFontSize: item.fontSize || 22 });
  }, [items]);

  const onMouseMove = useCallback((e) => {
    if (!drag) return;
    if (drag.mode === "move") {
      const dx = (e.clientX - drag.startX) / zoom;
      const dy = (e.clientY - drag.startY) / zoom;
      setItems((prev) => prev.map((i) => i.id === drag.id ? { ...i, x: drag.origX + dx, y: drag.origY + dy } : i));
    } else if (drag.mode === "resize") {
      const dx = (e.clientX - drag.startX) / zoom;
      const dy = (e.clientY - drag.startY) / zoom;
      setItems((prev) => prev.map((i) => {
        if (i.id !== drag.id) return i;
        if (drag.nodeType === "text") {
          return {
            ...i,
            width: Math.max(80, drag.origW + dx),
            fontSize: Math.max(10, Math.round(drag.origFontSize + dy * 0.4)),
          };
        }
        return { ...i, width: Math.max(80, drag.origW + dx) };
      }));
    }
  }, [drag, zoom]);

  const onMouseUp = useCallback(() => setDrag(null), []);
  const deleteItem = useCallback((id) => setItems((prev) => prev.filter((i) => i.id !== id)), []);
  const updateItem = useCallback((id, key, val) => setItems((prev) => prev.map((i) => i.id === id ? { ...i, [key]: val } : i)), []);

  return (
    <div ref={outerRef} className="bd-outer" onMouseMove={onMouseMove} onMouseUp={onMouseUp} onMouseLeave={onMouseUp}>
      {/* Sizing wrapper makes scrollbars account for zoom */}
      <div style={{ width: CANVAS_W * zoom, height: CANVAS_H * zoom, position: "relative", flexShrink: 0 }}>
        <div
          ref={innerRef}
          className={`bd-inner ${drag ? "bd-dragging-active" : ""}`}
          style={{ width: CANVAS_W, height: CANVAS_H, transform: `scale(${zoom})`, transformOrigin: "0 0" }}
          onClick={handleCanvasClick}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          {/* Watermark */}
          <svg className="bd-canvas-watermark" viewBox="0 0 300 148" xmlns="http://www.w3.org/2000/svg">
            <path d="M 44,74 C 38,12 122,-4 150,3 C 182,-2 268,16 264,74 C 270,136 182,152 150,148 C 112,154 36,132 44,74"
              fill="none" stroke="#000" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 48,70 C 44,14 120,2 152,7 C 184,2 264,20 262,76 C 266,134 180,150 150,146 C 116,152 40,130 48,70"
              fill="none" stroke="#000" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
            <text x="152" y="76" textAnchor="middle" dominantBaseline="middle"
              fontFamily="Caveat, cursive" fontSize="42" fontWeight="700" fontStyle="italic" fill="#000" letterSpacing="-0.5">
              Brain Dump
            </text>
          </svg>

          {items.map((item) => {
            const isActive = drag?.id === item.id;
            if (item.type === "text") return <TextNode key={item.id} item={item} onDragStart={startDrag} onResizeStart={startResize} onDelete={deleteItem} onUpdate={updateItem} isActive={isActive} />;
            if (item.type === "image") return <ImageNode key={item.id} item={item} onDragStart={startDrag} onResizeStart={startResize} onDelete={deleteItem} isActive={isActive} />;
            if (item.type === "video") return <VideoNode key={item.id} item={item} onDragStart={startDrag} onResizeStart={startResize} onDelete={deleteItem} isActive={isActive} />;
            return null;
          })}
        </div>
      </div>

      {/* Zoom indicator */}
      <div className="bd-zoom-indicator">{Math.round(zoom * 100)}%</div>
    </div>
  );
}
