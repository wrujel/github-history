import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Loader from "../Loader";
import styles from "../../styles/Dropdown.module.css";

interface DropdownProps {
  id: string;
  label: string;
  loading?: boolean;
  data: string[];
  option: string;
  /** Shown in the closed field when there is nothing to choose from */
  emptyText: string;
  searchPlaceholder: string;
  /** Also called when the current option is picked again */
  onChange: (value: string) => void;
}

const Dropdown: React.FC<DropdownProps> = ({
  id,
  label,
  loading = false,
  data,
  option,
  emptyText,
  searchPlaceholder,
  onChange,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  // The row that Enter picks; arrow keys and the mouse both move it
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const disabled = loading || data.length === 0;

  const filtered = query
    ? data.filter((item) => item.toLowerCase().includes(query.toLowerCase()))
    : data;

  const openPanel = () => {
    setQuery("");
    setActiveIndex(Math.max(data.indexOf(option), 0));
    setOpen(true);
  };

  // Hand the focus back, or it is lost with the search field
  const closePanel = () => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  };

  const choose = (item: string) => {
    closePanel();
    onChange(item);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (disabled || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
      e.preventDefault();
      openPanel();
      return;
    }

    const last = filtered.length - 1;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i >= last ? 0 : i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i <= 0 ? Math.max(last, 0) : i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[activeIndex]) choose(filtered[activeIndex]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      closePanel();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  // Never stay open while a fetch disables the field.
  useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  // Type to filter right away, except on touch screens, where the keyboard
  // would cover the list.
  useEffect(() => {
    if (open && window.matchMedia("(pointer: fine)").matches) {
      searchRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  // Keep the active row in view by scrolling the list only, never the page.
  useEffect(() => {
    const list = listRef.current;
    const row = list?.children[activeIndex] as HTMLElement | undefined;
    if (!open || !list || !row) return;
    const bottom = row.offsetTop + row.offsetHeight;
    if (row.offsetTop < list.scrollTop) {
      list.scrollTop = row.offsetTop;
    } else if (bottom > list.scrollTop + list.clientHeight) {
      list.scrollTop = bottom - list.clientHeight;
    }
  }, [open, activeIndex, query]);

  return (
    <div className={styles.field}>
      <span className={`block uppercase ${styles.label}`} id={`${id}-label`}>
        {label}
      </span>
      <div className={styles.dropdown} ref={rootRef} onKeyDown={onKeyDown}>
        <button
          type="button"
          id={id}
          ref={triggerRef}
          className={styles.trigger}
          onClick={() => (open ? closePanel() : openPanel())}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby={`${id}-label ${id}`}
          aria-busy={loading}
          title={option || undefined}
          disabled={disabled}
        >
          <span
            className={`${styles.triggerValue} ${
              option ? "" : styles.triggerEmpty
            }`}
          >
            {option || (loading ? "Loading…" : emptyText)}
          </span>
          {loading ? (
            <Loader size="sm" type="select" />
          ) : (
            <svg
              className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`}
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          )}
        </button>

        <AnimatePresence>
          {open && !disabled && (
            <motion.div
              className={styles.panel}
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
            >
              <div className={styles.searchRow}>
                <input
                  ref={searchRef}
                  className={styles.search}
                  type="text"
                  role="combobox"
                  aria-label={searchPlaceholder}
                  aria-expanded={true}
                  aria-autocomplete="list"
                  aria-controls={`${id}-list`}
                  aria-activedescendant={
                    filtered[activeIndex]
                      ? `${id}-option-${activeIndex}`
                      : undefined
                  }
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder={searchPlaceholder}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                />
              </div>
              <ul
                id={`${id}-list`}
                ref={listRef}
                className={styles.list}
                role="listbox"
                aria-labelledby={`${id}-label`}
              >
                {filtered.length > 0 ? (
                  filtered.map((item, index) => (
                    <motion.li
                      key={item}
                      id={`${id}-option-${index}`}
                      role="option"
                      aria-selected={item === option}
                      title={item}
                      className={`${styles.item} ${
                        item === option ? styles.itemSelected : ""
                      } ${index === activeIndex ? styles.itemActive : ""}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: 0.04 + Math.min(index * 0.03, 0.35),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      // Not onMouseEnter: that also fires when the arrow keys
                      // scroll the list under a resting mouse
                      onMouseMove={() => setActiveIndex(index)}
                      onClick={() => choose(item)}
                    >
                      <span className={styles.itemDot} />
                      <span className={styles.itemText}>{item}</span>
                    </motion.li>
                  ))
                ) : (
                  <li className={styles.noMatch}>no matches</li>
                )}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Dropdown;
