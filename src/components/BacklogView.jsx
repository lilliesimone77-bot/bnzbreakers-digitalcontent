import { useState, useRef, useEffect, useCallback } from "react";

function TextNode({ item, onDragStart, onDelete, onUpdate, isDragging }) {
  const taRef = useRef();

  useEffect(() => {
    if (taRef.current && item.content === "") {
      taRef.current.focus();
    }
  }, []);

  const autoResize = () => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = ta.scrollHeight + "px";
    ta.style.width = "auto";
    ta.style.width = Math.max(ta.scrollWidth, 120) + "px";
  };

  return (
    <div
      className={`bd-node bd-text-node ${isDragging ? "bd-dragging" : ""}`}
      style={{ left: item.x, top: item.y }}
    >
      <div className="bd-node-handle" onMouseDown={(e) => { e.stopPropagation(); onDragStart(e, item.id); }} />
      <textarea
        ref={taRef}
        className="bd-text-area"
        value={item.content}
        placeholder="type here…"
        onChange={(e) => { onUpdate(item.id, "content", e.target.value); autoResize(); }}
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
        rows={1}
      />
      <button className="bd-node-delete" onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}>✕</button>
    </div>
  );
}

function ImageNode({ item, onDragStart, onDelete, isDragging }) {
  return (
    <div
      className={`bd-node bd-media-node ${isDragging ? "bd-dragging" : ""}`}
      style={{ left: item.x, top: item.y }}
      onMouseDown={(e) => onDragStart(e, item.id)}
    >
      <img src={item.src} alt="" className="bd-media-img" draggable={false} />
      <button className="bd-node-delete" onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}>✕</button>
    </div>
  );
}

function VideoNode({ item, onDragStart, onDelete, isDragging }) {
  return (
    <div
      className={`bd-node bd-media-node ${isDragging ? "bd-dragging" : ""}`}
      style={{ left: item.x, top: item.y }}
      onMouseDown={(e) => onDragStart(e, item.id)}
    >
      <video src={item.src} className="bd-media-video" controls onClick={(e) => e.stopPropagation()} />
      <button className="bd-node-delete" onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}>✕</button>
    </div>
  );
}

export default function BacklogView() {
  const [items, setItems] = useState([]);
  const [drag, setDrag] = useState(null);
  const canvasRef = useRef();

  const handleCanvasClick = useCallback((e) => {
    if (e.target !== canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left + canvasRef.current.scrollLeft;
    const y = e.clientY - rect.top + canvasRef.current.scrollTop;
    setItems((prev) => [...prev, { id: Date.now(), type: "text", x, y, content: "" }]);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left + canvasRef.current.scrollLeft;
    const y = e.clientY - rect.top + canvasRef.current.scrollTop;
    Array.from(e.dataTransfer.files).forEach((file) => {
      const src = URL.createObjectURL(file);
      const type = file.type.startsWith("video/") ? "video" : "image";
      setItems((prev) => [...prev, { id: Date.now() + Math.random(), type, x, y, src }]);
    });
  }, []);

  const startDrag = useCallback((e, id) => {
    e.preventDefault();
    const item = items.find((i) => i.id === id);
    setDrag({ id, startX: e.clientX, startY: e.clientY, origX: item.x, origY: item.y });
  }, [items]);

  const onMouseMove = useCallback((e) => {
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    setItems((prev) => prev.map((i) => i.id === drag.id ? { ...i, x: drag.origX + dx, y: drag.origY + dy } : i));
  }, [drag]);

  const onMouseUp = useCallback(() => setDrag(null), []);

  const deleteItem = useCallback((id) => setItems((prev) => prev.filter((i) => i.id !== id)), []);
  const updateItem = useCallback((id, key, val) => setItems((prev) => prev.map((i) => i.id === id ? { ...i, [key]: val } : i)), []);

  return (
    <div
      ref={canvasRef}
      className={`bd-canvas ${drag ? "bd-canvas-dragging" : ""}`}
      onClick={handleCanvasClick}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <svg className="bd-canvas-watermark" viewBox="0 0 300 148" xmlns="http://www.w3.org/2000/svg">
        {/* outer rough circle stroke */}
        <path
          d="M 44,74 C 38,12 122,-4 150,3 C 182,-2 268,16 264,74 C 270,136 182,152 150,148 C 112,154 36,132 44,74"
          fill="none" stroke="#000" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"
        />
        {/* inner wobbly second stroke for hand-drawn feel */}
        <path
          d="M 48,70 C 44,14 120,2 152,7 C 184,2 264,20 262,76 C 266,134 180,150 150,146 C 116,152 40,130 48,70"
          fill="none" stroke="#000" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.45"
        />
        <text
          x="152" y="76"
          textAnchor="middle" dominantBaseline="middle"
          fontFamily="Caveat, cursive" fontSize="42" fontWeight="700"
          fontStyle="italic" fill="#000" letterSpacing="-0.5"
        >Brain Dump</text>
      </svg>

      {items.map((item) => {
        const dragging = drag?.id === item.id;
        if (item.type === "text") return (
          <TextNode key={item.id} item={item} onDragStart={startDrag} onDelete={deleteItem} onUpdate={updateItem} isDragging={dragging} />
        );
        if (item.type === "image") return (
          <ImageNode key={item.id} item={item} onDragStart={startDrag} onDelete={deleteItem} isDragging={dragging} />
        );
        if (item.type === "video") return (
          <VideoNode key={item.id} item={item} onDragStart={startDrag} onDelete={deleteItem} isDragging={dragging} />
        );
        return null;
      })}
    </div>
  );
}
