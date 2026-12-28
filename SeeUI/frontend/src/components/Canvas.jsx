import { useEffect, useRef, useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import {
  CANVAS_PRESETS,
  DEFAULT_CANVAS_HEIGHT,
  DEFAULT_CANVAS_WIDTH,
  MAX_ZOOM,
  MIN_ZOOM,
  SNAP_GRID,
} from '../lib/constants';
import { Glyph } from './Glyph';
import { PreviewWidget } from './PreviewWidget';
import { layoutAt } from '../lib/layout';
import { clamp, formatDisplayNumber } from '../lib/utils';
import { CanvasItem } from './CanvasItem';

function clampZoom(value) {
  if (!Number.isFinite(value)) return 1;
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(value * 100) / 100));
}

function intersects(a, b) {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

export function Canvas({
  components,
  selectedId = null,
  selectedIds = null,
  onSelect,
  onSelectMany,
  onResize,
  canvasWidth = DEFAULT_CANVAS_WIDTH,
  canvasHeight = DEFAULT_CANVAS_HEIGHT,
  onTemplates,
  onShowLibrary,
  onShowInspector,
  preview = false,
  snapToGrid = true,
  zoom = 1,
  onZoomChange,
}) {
  const { setNodeRef, isOver } = useDroppable({ id: 'canvas' });
  const workspaceRef = useRef(null);
  const marqueeCleanupRef = useRef(null);
  const isEmpty = components.length === 0;
  const activeSelection = selectedIds ?? (selectedId ? [selectedId] : []);
  const primaryId = activeSelection[activeSelection.length - 1] ?? null;
  const [marquee, setMarquee] = useState(null);
  const [preset, setPreset] = useState('');
  const device = CANVAS_PRESETS.find((p) => p.id === preset);
  const width = preview && device ? device.width : canvasWidth;
  const layout = preview ? layoutAt(components, canvasWidth, width) : [];
  const height = preview
    ? Math.max(device?.height || canvasHeight, ...layout.map((c) => c.y + c.height))
    : canvasHeight;
  const [fit, setFit] = useState(true);
  const safeZoom = clampZoom(zoom);

  useEffect(() => {
    setPreset(preview ? 'desktop' : '');
    setFit(true);
  }, [preview]);

  useEffect(() => () => marqueeCleanupRef.current?.(), []);

  useEffect(() => {
    const node = workspaceRef.current;
    if (!fit || !node || typeof ResizeObserver === 'undefined') return;
    const resize = () => {
      if (!node.clientWidth || !node.clientHeight) return;
      const scale = Math.min(
        (node.clientWidth - 64) / width,
        (node.clientHeight - 128) / height,
        1
      );
      onZoomChange(clampZoom(Math.floor(scale * 100) / 100));
    };
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    resize();
    return () => observer.disconnect();
  }, [width, height, fit, preview, onZoomChange]);

  const changeZoom = (next) => {
    setFit(false);
    onZoomChange?.(clampZoom(next));
  };

  const handleZoomBy = (step) => {
    changeZoom(safeZoom + step);
  };

  useEffect(() => {
    const node = workspaceRef.current;
    if (!node) return undefined;
    const handleKeys = (event) => {
      if (!(event.ctrlKey || event.metaKey) || !['=', '+', '-', '0'].includes(event.key)) return;
      if (
        document.querySelector('[role="dialog"]') ||
        event.target.matches?.('input, textarea, select')
      )
        return;
      event.preventDefault();
      setFit(false);
      onZoomChange?.(
        event.key === '0' ? 1 : clampZoom(safeZoom + (event.key === '-' ? -0.1 : 0.1))
      );
    };
    const handleWheel = (event) => {
      if (!(event.ctrlKey || event.metaKey)) return;
      event.preventDefault();
      setFit(false);
      onZoomChange?.(clampZoom(safeZoom + (event.deltaY < 0 ? 0.1 : -0.1)));
    };
    node.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeys);
    return () => {
      node.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeys);
    };
  }, [onZoomChange, safeZoom]);

  const handleStagePointerDown = (event) => {
    if (event.target !== event.currentTarget || preview || event.button !== 0) return;
    event.preventDefault();
    const stage = event.currentTarget;
    const rect = stage.getBoundingClientRect();
    const scaleX = rect.width / Math.max(canvasWidth, 1) || safeZoom;
    const scaleY = rect.height / Math.max(canvasHeight, 1) || safeZoom;
    const additive = event.shiftKey || event.metaKey;
    if (!additive) onSelect?.(null, event);

    const state = {
      startX: (event.clientX - rect.left) / scaleX,
      startY: (event.clientY - rect.top) / scaleY,
      currentX: 0,
      currentY: 0,
      additive,
      moved: false,
    };
    state.startX = clamp(state.startX, 0, canvasWidth);
    state.startY = clamp(state.startY, 0, canvasHeight);
    state.currentX = state.startX;
    state.currentY = state.startY;

    const handleMove = (moveEvent) => {
      const currentX = clamp((moveEvent.clientX - rect.left) / scaleX, 0, canvasWidth);
      const currentY = clamp((moveEvent.clientY - rect.top) / scaleY, 0, canvasHeight);
      if (Math.abs(currentX - state.startX) > 2 || Math.abs(currentY - state.startY) > 2) {
        state.moved = true;
      }
      state.currentX = currentX;
      state.currentY = currentY;
      setMarquee({
        left: Math.min(state.startX, currentX),
        top: Math.min(state.startY, currentY),
        width: Math.abs(currentX - state.startX),
        height: Math.abs(currentY - state.startY),
      });
    };

    const cleanup = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleCancel);
      marqueeCleanupRef.current = null;
    };

    const handleUp = () => {
      cleanup();
      setMarquee(null);
      if (!state.moved) return;
      const box = {
        x: Math.min(state.startX, state.currentX),
        y: Math.min(state.startY, state.currentY),
        width: Math.abs(state.currentX - state.startX),
        height: Math.abs(state.currentY - state.startY),
      };
      const ids = components
        .filter((component) => !component.props?.__hidden && intersects(box, component))
        .map((component) => component.id);
      onSelectMany?.(ids, state.additive);
    };

    const handleCancel = () => {
      cleanup();
      setMarquee(null);
    };

    marqueeCleanupRef.current = cleanup;
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleCancel);
  };

  return (
    <main className="workspace">
      {!preview && (
        <>
          <button
            className="mobile-panel library"
            aria-label="Open widgets"
            onClick={onShowLibrary}
          >
            <Glyph name="widgets" />
          </button>
          <button
            className="mobile-panel inspector"
            aria-label="Open properties"
            onClick={onShowInspector}
          >
            <Glyph name="settings" />
          </button>
        </>
      )}
      <div className="scroll-area" ref={workspaceRef}>
        <div className="canvas-frame">
          <div className="canvas-frame-bar">
            <span>
              <Glyph name={width < 600 ? 'phone' : 'frame'} size={14} />
              {CANVAS_PRESETS.find((p) => p.width === width && p.height === height)?.label ||
                'Custom'}
            </span>
            <span>
              {formatDisplayNumber(width)} × {formatDisplayNumber(height)}
            </span>
          </div>
          <div
            className="canvas-zoom-shell"
            style={{
              width: Math.max(1, Math.round(width * safeZoom)),
              height: Math.max(1, Math.round(height * safeZoom)),
            }}
          >
            <div
              ref={setNodeRef}
              className={`canvas-stage${isOver && !preview ? ' is-drop-target' : ''}${isEmpty ? ' is-empty' : ''}${snapToGrid && !preview ? ' is-grid' : ''}${preview ? ' is-preview' : ''}`}
              style={{
                width,
                height,
                transform: `scale(${safeZoom})`,
              }}
              onPointerDown={handleStagePointerDown}
            >
              {preview
                ? layout.map((item) => (
                    <div
                      key={item.id}
                      className="canvas-preview-item"
                      style={{ left: item.x, top: item.y, width: item.width, height: item.height }}
                    >
                      <PreviewWidget item={item} />
                    </div>
                  ))
                : components
                    .filter((component) => !component.props?.__hidden)
                    .map((component) => (
                      <CanvasItem
                        key={component.id}
                        component={component}
                        selected={activeSelection.includes(component.id)}
                        primary={component.id === primaryId}
                        locked={Boolean(component.props?.__locked)}
                        onSelect={onSelect}
                        onResize={onResize}
                        canvasWidth={canvasWidth}
                        canvasHeight={canvasHeight}
                        gridSize={snapToGrid ? SNAP_GRID : 1}
                        zoom={safeZoom}
                      />
                    ))}
              {marquee && (
                <div
                  className="canvas-marquee"
                  style={{
                    left: marquee.left,
                    top: marquee.top,
                    width: marquee.width,
                    height: marquee.height,
                  }}
                />
              )}
            </div>
            {isEmpty && !preview && (
              <div className="canvas-empty">
                <svg
                  width="112"
                  height="86"
                  viewBox="0 0 112 86"
                  aria-hidden="true"
                  fill="none"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                >
                  <g stroke="#92b5f7" transform="rotate(-12 47 40)">
                    <rect
                      x="18"
                      y="14"
                      width="60"
                      height="48"
                      rx="6"
                      fill="#eff5ff"
                      strokeDasharray="4 4"
                    />
                    <path d="M29 27h16m-16 7h32" strokeLinecap="round" />
                  </g>
                  <g stroke="#2563eb">
                    <rect x="33" y="25" width="54" height="40" rx="3" fill="white" />
                    <path d="m40 57 10-12 7 7 10-14 13 19Z" fill="#c9ddff" />
                    <circle cx="49" cy="36" r="3.5" fill="#c9ddff" />
                    <path d="M30 22h6v6h-6zm54 0h6v6h-6zM30 62h6v6h-6z" fill="white" />
                  </g>
                  <path
                    d="m73 50 26 11-10 4 6 10-6 3-6-10-7 8Z"
                    fill="#1760e8"
                    stroke="white"
                    strokeWidth="3"
                  />
                </svg>
                <strong>Empty canvas</strong>
                <p>Drag a widget here to get started</p>
                <button className="btn btn-ghost" type="button" onClick={onTemplates}>
                  <Glyph name="templates" /> Browse templates
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="workspace-tools">
        {preview && (
          <select
            className="input"
            aria-label="Preview size"
            value={preset}
            onChange={(event) => {
              setPreset(event.target.value);
              setFit(true);
            }}
          >
            <option value="">Design size</option>
            {CANVAS_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        )}
        <div className="zoom-controls" role="group" aria-label="Canvas zoom">
          <button
            type="button"
            className="zoom-btn"
            aria-label="Zoom out"
            title="Zoom out (Ctrl+-)"
            onClick={() => handleZoomBy(-0.1)}
            disabled={safeZoom <= MIN_ZOOM}
          >
            −
          </button>
          <button
            type="button"
            className="zoom-value"
            title="Reset zoom to 100% (Ctrl+0)"
            aria-label="Reset zoom"
            onClick={() => changeZoom(1)}
          >
            {Math.round(safeZoom * 100)}%
          </button>
          <button
            type="button"
            className="zoom-btn"
            aria-label="Zoom in"
            title="Zoom in (Ctrl+=)"
            onClick={() => handleZoomBy(0.1)}
            disabled={safeZoom >= MAX_ZOOM}
          >
            +
          </button>
          <button
            type="button"
            className="zoom-btn zoom-fit"
            aria-label="Fit to screen"
            title="Fit canvas to screen"
            onClick={() => setFit(true)}
          >
            <Glyph name="frame" />
          </button>
        </div>
      </div>
    </main>
  );
}
