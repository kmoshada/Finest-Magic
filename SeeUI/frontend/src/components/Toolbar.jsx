import { TARGETS } from '../lib/constants';
import { Glyph } from './Glyph';

export function Toolbar({
  target,
  onGenerate,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  isGenerating,
  componentCount,
  onClear,
  onOpenTemplates,
  onOpenProjects,
  isPreview,
  onTogglePreview,
  name,
  readOnly,
}) {
  const targetMeta = TARGETS.find((item) => item.id === target) ?? TARGETS[0];
  return (
    <header className="toolbar">
      <h1 className="brand">
        <img src="/mark.svg" width="31" height="31" alt="" />
        Finest-Magic
      </h1>
      <button
        className="document-name"
        type="button"
        onClick={onOpenProjects}
        title="Open projects"
        disabled={!onOpenProjects}
      >
        <span>{name}</span>
        {onOpenProjects && <Glyph name="down" size={14} />}
      </button>
      {readOnly ? (
        <span className="type-badge">View only</span>
      ) : (
        <>
          {!isPreview && (
            <div className="history-group">
              <button
                className="icon-btn"
                type="button"
                onClick={onUndo}
                disabled={!canUndo}
                title="Undo (Ctrl+Z)"
                aria-label="Undo"
              >
                <Glyph name="undo" size={18} />
              </button>
              <button
                className="icon-btn"
                type="button"
                onClick={onRedo}
                disabled={!canRedo}
                title="Redo (Ctrl+Shift+Z)"
                aria-label="Redo"
              >
                <Glyph name="redo" size={18} />
              </button>
              {componentCount > 0 && (
                <button
                  className="icon-btn"
                  type="button"
                  onClick={onClear}
                  title="Clear canvas"
                  aria-label="Clear"
                >
                  <Glyph name="trash" />
                </button>
              )}
            </div>
          )}
          <div className="toolbar-actions">
            {!isPreview && (
              <>
                <button
                  type="button"
                  className="btn plain"
                  onClick={onOpenProjects}
                  aria-label="Projects"
                  title="Projects"
                >
                  <Glyph name="folder" size={18} />
                  <span>Projects</span>
                </button>
                <button
                  type="button"
                  className="btn plain"
                  onClick={onOpenTemplates}
                  aria-label="Templates"
                  title="Templates"
                >
                  <Glyph name="templates" size={17} />
                  <span>Templates</span>
                </button>
              </>
            )}
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onTogglePreview}
              aria-pressed={isPreview}
              aria-label={isPreview ? 'Exit preview' : 'Preview'}
              title={isPreview ? 'Exit preview' : 'Preview'}
            >
              <Glyph name={isPreview ? 'close' : 'play'} />
              <span>{isPreview ? 'Exit preview' : 'Preview'}</span>
            </button>
            {!isPreview && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={onGenerate}
                aria-label={'Generate ' + targetMeta.label}
                disabled={isGenerating}
              >
                <Glyph name="code" size={18} />
                {isGenerating ? 'Generating…' : 'Generate code'}
              </button>
            )}
          </div>
        </>
      )}
    </header>
  );
}
