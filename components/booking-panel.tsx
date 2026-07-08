"use client";

import { CalendarDays, Check, ChevronDown, Clock3, MapPinned, Search, Sparkles } from "lucide-react";
import { useEffect, useId, useRef, useState, useDeferredValue, type ComponentType, type RefObject } from "react";

type CityOption = {
  key: string;
  label: string;
  country: string;
};

type SelectOption = {
  label: string;
  hint: string;
};

const tripTypeOptions: SelectOption[] = [
  { label: "City to city", hint: "Fast intercity planning." },
  { label: "In the city", hint: "Shorter local movements." },
  { label: "Hotel search", hint: "Stay-first trip planning." },
  { label: "Tour guide", hint: "Curated trip support." },
];

const styleOptions: SelectOption[] = [
  { label: "Fastest route", hint: "Reach sooner" },
  { label: "Cheapest route", hint: "Budget-first" },
  { label: "Most scenic route", hint: "Beautiful roads" },
  { label: "Hotel-friendly route", hint: "Stay-aware planning" },
];

function useDismiss(ref: RefObject<HTMLElement>, onDismiss: () => void) {
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (target && ref.current && !ref.current.contains(target)) {
        onDismiss();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [onDismiss, ref]);
}

function CityAutocomplete({
  label,
  placeholder,
  value,
  onChange,
  onSelect,
}: {
  label: string;
  placeholder: string;
  value: CityOption | null;
  onChange: (next: CityOption | null) => void;
  onSelect: (next: CityOption) => void;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();
  const [query, setQuery] = useState(value?.label ?? "");
  const deferredQuery = useDeferredValue(query);
  const [cityOptions, setCityOptions] = useState<CityOption[] | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => {
      setLoading(true);

      void fetch(`/api/cities?query=${encodeURIComponent(deferredQuery)}`, {
        signal: controller.signal,
      })
        .then((response) => response.json())
        .then((data: { cities?: CityOption[] }) => {
          setCityOptions(Array.isArray(data.cities) ? data.cities : []);
        })
        .catch(() => {
          setCityOptions([]);
        })
        .finally(() => {
          setLoading(false);
        });
    }, 160);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [deferredQuery, open]);

  useDismiss(wrapperRef, () => {
    setOpen(false);
    if (!value) {
      setQuery("");
    }
  });

  useEffect(() => {
    setQuery(value?.label ?? "");
  }, [value?.label]);

  const commitExactMatch = () => {
    const exact = cityOptions?.find((item) => item.label.toLowerCase() === query.trim().toLowerCase());
    if (exact) {
      onSelect(exact);
      setQuery(exact.label);
      return;
    }

    if (!value) {
      setQuery("");
    } else {
      setQuery(value.label);
    }
  };

  return (
    <div ref={wrapperRef} className="relative">
      <label className="block space-y-2">
        <span className="block text-sm font-semibold text-[var(--text)]">{label}</span>
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
          <input
            ref={inputRef}
            aria-autocomplete="list"
            aria-controls={listboxId}
            aria-expanded={open}
            autoComplete="off"
            className="booking-input pl-11 pr-12"
            placeholder={placeholder}
            role="combobox"
            value={query}
            onBlur={() => {
              window.setTimeout(() => {
                commitExactMatch();
                setOpen(false);
              }, 110);
            }}
            onChange={(event) => {
              setQuery(event.target.value);
              onChange(null);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                const first = cityOptions?.[0];
                if (first) {
                  onSelect(first);
                  setQuery(first.label);
                  setOpen(false);
                }
              }
              if (event.key === "Escape") {
                setOpen(false);
              }
            }}
            type="text"
          />
          <button
            aria-label={`Open suggestions for ${label}`}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-[var(--muted)] transition hover:bg-black/5 hover:text-[var(--text)]"
            type="button"
            onClick={() => {
              setOpen((current) => !current);
              inputRef.current?.focus();
            }}
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </label>

      {open ? (
        <div id={listboxId} className="booking-suggestions" role="listbox">
          <div className="booking-suggestions-head">
            <span>Choose a city</span>
            <span>{loading ? "Loading..." : cityOptions?.length ? `${cityOptions.length.toLocaleString()} results` : "0 results"}</span>
          </div>
          <div className="max-h-72 overflow-y-auto py-1">
            {loading ? (
              <div className="px-5 py-6 text-sm text-[var(--muted)]">Searching cities...</div>
            ) : cityOptions?.length ? (
              cityOptions.map((item) => {
                const active = value?.key === item.key;
                return (
                  <button
                    key={item.key}
                    className={`booking-option ${active ? "booking-option-active" : ""}`}
                    type="button"
                    onClick={() => {
                      onSelect(item);
                      setQuery(item.label);
                      setOpen(false);
                    }}
                  >
                    <div className="booking-option-left">
                      <span className="booking-pin">
                        <MapPinned className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-base font-semibold text-[var(--text)]">{item.label}</span>
                          {active ? <Check className="h-4 w-4 text-[var(--accent)]" /> : null}
                        </div>
                      </div>
                    </div>
                    <div className="shrink-0 text-sm font-medium text-[var(--muted)]">
                      {item.country}
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="px-5 py-6 text-sm text-[var(--muted)]">No matching city found.</div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function DropdownSelect({
  label,
  icon: Icon,
  value,
  options,
  onChange,
}: {
  label: string;
  icon: ComponentType<{ className?: string }>;
  value: SelectOption;
  options: SelectOption[];
  onChange: (next: SelectOption) => void;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useDismiss(wrapperRef, () => setOpen(false));

  return (
    <div ref={wrapperRef} className="relative">
      <label className="block space-y-2">
        <span className="block text-sm font-semibold text-[var(--text)]">{label}</span>
        <button
          aria-haspopup="listbox"
          aria-expanded={open}
          className="booking-select-button"
          type="button"
          onClick={() => setOpen((current) => !current)}
        >
          <span className="flex min-w-0 items-center gap-3">
            <span className="booking-select-icon">
              <Icon className="h-4 w-4" />
            </span>
            <span className="truncate">{value.label}</span>
          </span>
          <ChevronDown className={`h-4 w-4 shrink-0 transition ${open ? "rotate-180" : ""}`} />
        </button>
      </label>

      {open ? (
        <div className="booking-suggestions">
          <div className="px-4 py-3 text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
            Pick one option
          </div>
          <div className="space-y-1 px-2 pb-2">
            {options.map((option) => {
              const active = option.label === value.label;
              return (
                <button
                  key={option.label}
                  className={`booking-option ${active ? "booking-option-active" : ""}`}
                  type="button"
                  onClick={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate font-medium text-[var(--text)]">{option.label}</span>
                      {active ? <Check className="h-4 w-4 text-[var(--accent)]" /> : null}
                    </div>
                    <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{option.hint}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default function BookingPanel() {
  const [from, setFrom] = useState<CityOption | null>(null);
  const [to, setTo] = useState<CityOption | null>(null);
  const [tripType, setTripType] = useState(tripTypeOptions[0]);
  const [style, setStyle] = useState(styleOptions[0]);
  const [travelDate, setTravelDate] = useState("");
  const [submitted, setSubmitted] = useState<null | {
    from: CityOption;
    to: CityOption;
    travelDate: string;
    tripType: string;
    style: string;
  }>(null);
  const [message, setMessage] = useState("");

  const canSubmit = Boolean(from && to && from.label !== to.label);

  return (
    <div className="theme-booking-shell rounded-[1.9rem] bg-[var(--surface-soft)] p-5 shadow-[0_22px_70px_rgba(26,43,74,0.08)] sm:p-6">
      <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <div className="section-label">Reservation</div>
            <h3 className="font-display text-4xl text-[var(--text)]">Book your journey</h3>
            <p className="mt-2 max-w-xl text-sm leading-7 text-[var(--muted)]">
              Search fields now use a global city dataset. Type to filter, then choose from the list to lock the
              value.
            </p>
          </div>
        <div className="hidden rounded-full border border-[var(--line)] bg-white/70 px-4 py-2 text-xs font-medium text-[var(--muted)] sm:flex">
          <Sparkles className="mr-2 h-4 w-4 text-[var(--accent)]" />
          Selection-only city inputs
        </div>
      </div>

      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!canSubmit) {
            setMessage("Please pick both cities from the suggestions.");
            setSubmitted(null);
            return;
          }
          setMessage(`Ready to search: ${from?.label} → ${to?.label}`);
          setSubmitted({
            from: from as CityOption,
            to: to as CityOption,
            travelDate,
            tripType: tripType.label,
            style: style.label,
          });
        }}
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <CityAutocomplete
            label="From"
            placeholder="Type a city, e.g. Lahore, Pakistan"
            value={from}
            onChange={setFrom}
            onSelect={setFrom}
          />
          <CityAutocomplete
            label="To"
            placeholder="Type a city, e.g. Islamabad, Pakistan"
            value={to}
            onChange={setTo}
            onSelect={setTo}
          />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <DropdownSelect label="Trip type" icon={MapPinned} value={tripType} options={tripTypeOptions} onChange={setTripType} />
          <DropdownSelect label="Travel style" icon={Clock3} value={style} options={styleOptions} onChange={setStyle} />
        </div>

        <div className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
          <label className="block space-y-2">
            <span className="block text-sm font-semibold text-[var(--text)]">Travel date</span>
            <div className="relative">
              <CalendarDays className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
              <input
                className="booking-input pl-11"
                type="date"
                value={travelDate}
                onChange={(event) => setTravelDate(event.target.value)}
              />
            </div>
          </label>
          <div className="booking-results-shell">
            <div className="booking-results-label">Search preview</div>
            {submitted ? (
              <div className="booking-results-grid">
                <div>
                  <div className="booking-results-kicker">From</div>
                  <div className="booking-results-value">{submitted.from.label}</div>
                  <div className="booking-results-sub">{submitted.from.country}</div>
                </div>
                <div>
                  <div className="booking-results-kicker">To</div>
                  <div className="booking-results-value">{submitted.to.label}</div>
                  <div className="booking-results-sub">{submitted.to.country}</div>
                </div>
              </div>
            ) : (
              <div className="booking-results-empty">
                Choose a route and press search to preview the journey.
              </div>
            )}
          </div>
        </div>

        <button
          className="mt-2 rounded-full bg-[var(--accent)] px-5 py-4 font-semibold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!canSubmit}
          type="submit"
        >
          Search journey
        </button>

        {message ? <p className="text-sm leading-6 text-[var(--muted)]">{message}</p> : null}
      </form>
    </div>
  );
}
