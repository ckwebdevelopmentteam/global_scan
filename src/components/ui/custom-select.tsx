"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

export type SelectOption = {
  value: string;
  label: string;
  description?: string;
};

export type SelectGroup = {
  label?: string;
  options: SelectOption[];
};

type CustomSelectProps = {
  id?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  groups: SelectGroup[];
  required?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  placement?: "bottom" | "top";
  className?: string;
  "aria-label"?: string;
};

export function CustomSelect({
  id,
  name,
  value,
  defaultValue = "",
  onChange,
  placeholder = "Select an option",
  groups,
  required = false,
  searchable = false,
  searchPlaceholder = "Search...",
  placement = "bottom",
  className,
  "aria-label": ariaLabel,
}: CustomSelectProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = isControlled ? value : internalValue;

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  const selectedOption = useMemo(() => {
    for (const group of groups) {
      const found = group.options.find((opt) => opt.value === currentValue);
      if (found) return found;
    }
    return undefined;
  }, [groups, currentValue]);

  const filteredGroups = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return groups;
    return groups
      .map((group) => ({
        ...group,
        options: group.options.filter(
          (opt) =>
            opt.label.toLowerCase().includes(trimmed) ||
            opt.description?.toLowerCase().includes(trimmed) ||
            group.label?.toLowerCase().includes(trimmed),
        ),
      }))
      .filter((group) => group.options.length > 0);
  }, [groups, query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown, true);
    if (searchable) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [open, searchable]);

  const handleSelect = (nextValue: string) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    onChange?.(nextValue);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      {name || required ? (
        <input
          type="text"
          name={name}
          value={currentValue}
          onChange={() => {}}
          required={required}
          tabIndex={-1}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0 w-full opacity-0"
        />
      ) : null}

      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "flex h-[49px] w-full items-center justify-between gap-3 rounded-[12px] border bg-white px-[13px] text-left text-[14px] transition-[border-color,box-shadow] duration-200 focus-visible:outline-none sm:text-[14px]",
          open
            ? "border-[var(--brand-brown)] shadow-[0_0_0_3px_rgba(103,77,31,0.08)]"
            : "border-[#e2d9c9] hover:border-[#b9a47e]",
        )}
      >
        <span
          className={cn(
            "min-w-0 flex-1 truncate",
            selectedOption || currentValue
              ? "!text-[var(--ink)] font-medium"
              : "!text-[#a29a8e]",
          )}
        >
          {selectedOption?.label || currentValue || placeholder}
        </span>
        <ChevronDown
          size={17}
          aria-hidden="true"
          className={cn(
            "shrink-0 !text-[#8e7854] transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={listboxId}
            role="listbox"
            initial={{ opacity: 0, y: placement === "top" ? 6 : -6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: placement === "top" ? 4 : -4, scale: 0.99 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className={cn(
              "absolute left-0 right-0 z-50 overflow-hidden rounded-2xl border border-[#e2d9c9] bg-[#fffdf8] shadow-[0_18px_48px_rgba(36,27,22,0.16)]",
              placement === "top" ? "bottom-[calc(100%+6px)]" : "top-[calc(100%+6px)]",
            )}
          >
            {searchable && (
              <div className="border-b border-[#efe7d9] bg-[#faf6ee] px-3 py-2">
                <div className="relative flex items-center">
                  <Search
                    size={14}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-2.5 text-[#927b55]"
                  />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={searchPlaceholder}
                    className="!h-9 w-full !rounded-lg !border !border-[#e4dbc9] !bg-white !pl-8 !pr-3 !text-[13px] !text-[var(--ink)] placeholder:!text-[#a29a8e] focus-visible:!border-[var(--brand-brown)] focus-visible:!outline-none"
                  />
                </div>
              </div>
            )}

            <div className="max-h-[260px] overflow-y-auto p-1.5 [scrollbar-width:thin]">
              {filteredGroups.length === 0 ? (
                <p className="px-3 py-6 text-center text-[13px] text-[#94836a]">
                  No matching options found.
                </p>
              ) : (
                filteredGroups.map((group, groupIndex) => (
                  <div
                    key={group.label ?? `group-${groupIndex}`}
                    className={cn(
                      groupIndex > 0 && "mt-1.5 border-t border-[#efe7d9] pt-1.5",
                    )}
                  >
                    {group.label && (
                      <div className="px-3 pb-1 pt-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#927b55]">
                        {group.label}
                      </div>
                    )}
                    <div className="space-y-0.5">
                      {group.options.map((opt) => {
                        const isSelected = opt.value === currentValue;
                        return (
                          <button
                            key={opt.value || "__empty__"}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => handleSelect(opt.value)}
                            className={cn(
                              "flex w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left text-[13.5px] transition-colors",
                              isSelected
                                ? "bg-[#eee4d1] font-semibold !text-[#674d1f]"
                                : "!text-[#292d28] hover:bg-[#f5efe3] hover:!text-[#674d1f]",
                            )}
                          >
                            <span className="min-w-0 flex-1">
                              <span className="block truncate">{opt.label}</span>
                              {opt.description && (
                                <span
                                  className={cn(
                                    "block truncate text-[11.5px] font-normal",
                                    isSelected ? "!text-[#7d6743]" : "!text-[#8b7756]",
                                  )}
                                >
                                  {opt.description}
                                </span>
                              )}
                            </span>
                            {isSelected && (
                              <Check
                                size={15}
                                strokeWidth={2.2}
                                aria-hidden="true"
                                className="shrink-0 text-[#674d1f]"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

