import * as React from "react";
import {ArrowCounterClockwise, Eraser, Lightbulb, NotePencil} from "src/components/Icons";
import Button from "../Button";
import clsx from "clsx";
import {CellCoordinates} from "src/lib/engine/types";
import {useTranslation} from "src/i18n";

const ControlLabel: React.FC<{label: string}> = ({label}) => (
  <span className="text-xs leading-none font-normal md:text-sm md:font-semibold phone-landscape:text-[10px] phone-landscape:font-medium">
    {label}
  </span>
);

const controlButtonClassName =
  "flex min-h-14 flex-col items-center justify-center gap-1.5 px-1 py-2 phone-portrait:border-transparent phone-portrait:bg-transparent phone-portrait:text-ink-muted phone-portrait:shadow-none phone-portrait:hover:bg-surface-subtle/60 phone-portrait:hover:text-ink md:min-h-16 md:gap-1 md:px-4 md:pb-2 md:pt-2 phone-landscape:min-h-9 phone-landscape:gap-0.5 phone-landscape:px-1.5 phone-landscape:py-1";

export const UndoButton: React.FC<{
  canUndo: boolean;
  undo: () => void;
}> = ({canUndo, undo}) => {
  const {t} = useTranslation();
  return (
    <Button disabled={!canUndo} onClick={undo} size="none" className={controlButtonClassName}>
      <ArrowCounterClockwise
        className="h-7 w-7 md:h-5 md:w-5 phone-landscape:h-4 phone-landscape:w-4"
        aria-hidden="true"
      />
      <ControlLabel label={t("undo_btn")} />
    </Button>
  );
};

export const CellActionButton: React.FC<{
  label: "erase_btn" | "hint_btn";
  cell?: CellCoordinates;
  onClick: (cell: CellCoordinates) => void;
}> = ({label, cell, onClick}) => {
  const {t} = useTranslation();
  return (
    <Button disabled={!cell} onClick={() => cell && onClick(cell)} size="none" className={controlButtonClassName}>
      {label === "erase_btn" ? (
        <Eraser className="h-7 w-7 md:h-5 md:w-5 phone-landscape:h-4 phone-landscape:w-4" aria-hidden="true" />
      ) : (
        <Lightbulb className="h-7 w-7 md:h-5 md:w-5 phone-landscape:h-4 phone-landscape:w-4" aria-hidden="true" />
      )}
      <ControlLabel label={t(label)} />
    </Button>
  );
};

const NotesButton: React.FC<{
  notesMode: boolean;
  activateNotesMode: () => void;
  deactivateNotesMode: () => void;
}> = ({notesMode, activateNotesMode, deactivateNotesMode}) => {
  const {t} = useTranslation();
  return (
    <Button
      aria-pressed={notesMode}
      variant={notesMode ? "note" : "default"}
      size="none"
      onClick={() => (notesMode ? deactivateNotesMode() : activateNotesMode())}
      className={clsx(
        "relative",
        controlButtonClassName,
        notesMode && "phone-portrait:text-note phone-portrait:hover:text-note",
      )}
    >
      <span className="relative inline-flex md:static phone-landscape:static">
        <NotePencil className="h-7 w-7 md:h-5 md:w-5 phone-landscape:h-4 phone-landscape:w-4" aria-hidden="true" />
        <span
          className={clsx(
            "absolute -top-1 -right-4.5 rounded-full px-1.5 py-0.5 text-[10px] leading-none font-semibold tracking-wide md:top-1.5 md:right-1.5 md:rounded md:text-[10px] phone-landscape:top-0.5 phone-landscape:right-1 phone-landscape:rounded phone-landscape:px-1 phone-landscape:py-0.5 phone-landscape:text-[8px]",
            notesMode
              ? "bg-accent text-accent-text md:bg-accent-text/20 phone-landscape:bg-accent-text/20"
              : "bg-ink-muted/75 text-white md:bg-surface-subtle md:text-ink-muted phone-landscape:bg-surface-subtle phone-landscape:text-ink-muted",
          )}
        >
          {notesMode ? "ON" : "OFF"}
        </span>
      </span>
      <ControlLabel label={t("note_btn")} />
    </Button>
  );
};

const SudokuMenuControls: React.FC<{
  notesMode: boolean;
  activeCellCoordinates?: CellCoordinates;
  clearCell: (cellCoordinates: CellCoordinates) => void;
  activateNotesMode: () => void;
  deactivateNotesMode: () => void;
  getHint: (cellCoordinates: CellCoordinates) => void;
  canUndo: boolean;
  undo: () => void;
}> = ({
  notesMode,
  activeCellCoordinates,
  clearCell,
  activateNotesMode,
  deactivateNotesMode,
  getHint,
  canUndo,
  undo,
}) => {
  return (
    <div className="order-1 grid w-full grid-cols-4 gap-1 md:order-2 md:grid-cols-2 md:gap-2 phone-landscape:order-3 phone-landscape:grid-cols-4 phone-landscape:gap-1.5">
      <UndoButton canUndo={canUndo} undo={undo} />
      <CellActionButton label="erase_btn" cell={activeCellCoordinates} onClick={clearCell} />
      <NotesButton
        notesMode={notesMode}
        activateNotesMode={activateNotesMode}
        deactivateNotesMode={deactivateNotesMode}
      />
      <CellActionButton label="hint_btn" cell={activeCellCoordinates} onClick={getHint} />
    </div>
  );
};

export default SudokuMenuControls;
