import * as React from "react";
import {findCell, SUDOKU_NUMBERS} from "src/lib/engine/utility";
import {CellCoordinates, Cell} from "src/lib/engine/types";
import Button from "src/components/Button";
import clsx from "clsx";
import SudokuGame from "src/lib/game/SudokuGame";

export interface SudokuMenuNumbersProps {
  notesMode: boolean;
  activeCell?: CellCoordinates;
  showOccurrences: boolean;
  sudoku: Cell[];
  showHints: boolean;
  setNumber: (cellCoordinates: CellCoordinates, number: number) => void;
  setNotes: (cellCoordinates: CellCoordinates, notes: number[]) => void;
}

const SudokuMenuNumbers: React.FC<SudokuMenuNumbersProps> = ({
  notesMode,
  activeCell,
  showOccurrences,
  sudoku,
  showHints,
  setNumber,
  setNotes,
}) => {
  const cell = findCell(sudoku, activeCell);
  const notes = cell ? SudokuGame.visibleNotes(cell, sudoku, showHints) : [];
  const editingNotes = notesMode && cell?.number === 0;

  const occurrenceCounts = React.useMemo(() => {
    const counts = new Array<number>(10).fill(0);
    for (const c of sudoku) {
      if (c.number >= 1 && c.number <= 9) {
        counts[c.number]++;
      }
    }
    return counts;
  }, [sudoku]);

  return (
    <div className="order-2 grid w-full grid-cols-9 justify-center gap-0.5 overflow-hidden sm:gap-1.5 md:order-1 md:grid-cols-3 md:gap-2 phone-landscape:order-2 phone-landscape:grid-cols-3 phone-landscape:gap-1.5">
      {SUDOKU_NUMBERS.map((n) => {
        const occurrences = occurrenceCounts[n];

        const setNumberOrNote = () => {
          if (!cell) {
            return;
          }
          if (notesMode) {
            setNotes(cell, SudokuGame.toggleNote(cell, notes, n));
          } else {
            setNumber(cell, n);
          }
        };

        const isManualNote = editingNotes && cell.notes.includes(n);
        const isAutoNote = editingNotes && cell.notes.length === 0 && notes.includes(n);
        const isExcess = showOccurrences && occurrences > 9;
        const isComplete = occurrences === 9;

        const variant = isManualNote
          ? "note"
          : isExcess
            ? "danger"
            : isAutoNote
              ? "note-subtle"
              : isComplete
                ? "muted"
                : "default";

        return (
          <Button
            aria-label={`Set ${n}`}
            variant={variant}
            size="none"
            className={clsx(
              "relative py-2.5 text-[2.25rem] leading-none font-normal md:px-4 md:py-2 md:text-base md:font-bold phone-landscape:px-3 phone-landscape:py-3 phone-landscape:text-[1.75rem] phone-landscape:leading-none phone-landscape:font-medium phone-portrait:border-transparent phone-portrait:bg-transparent phone-portrait:shadow-none phone-portrait:hover:bg-surface-subtle/50",
              !isManualNote &&
                !isAutoNote &&
                !isExcess &&
                !isComplete &&
                "phone-landscape:text-digit-user phone-portrait:text-digit-user",
              isComplete && "phone-portrait:text-ink-muted phone-portrait:opacity-25",
              isManualNote && "phone-portrait:bg-note/15 phone-portrait:text-note",
              isAutoNote && "phone-portrait:bg-note-subtle/60 phone-portrait:text-note-subtle-text",
              isExcess && "phone-portrait:bg-danger-surface phone-portrait:text-danger-text",
            )}
            data-testid={`sudoku-number-${n}`}
            onClick={setNumberOrNote}
            key={n}
          >
            {showOccurrences && (
              <div
                className="absolute right-0 bottom-0 flex h-3 w-3 items-center justify-center rounded-xl bg-accent text-xxs text-accent-text opacity-85 sm:right-1 sm:bottom-1 sm:h-4 sm:w-4 sm:text-xs"
                data-testid={`sudoku-number-occurrences-${n}`}
              >
                {occurrences}
              </div>
            )}
            {n}
          </Button>
        );
      })}
    </div>
  );
};

export default SudokuMenuNumbers;
