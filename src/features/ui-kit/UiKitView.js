'use client';

import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { useId, useState } from 'react';

import {
  AddIcon,
  ArrowForwardIcon,
  CheckIcon,
  ContentCopyIcon,
  DeleteIcon,
  DownloadIcon,
  EditIcon,
  FavoriteFilledIcon,
  FavoriteIcon,
  MenuMorphIcon,
  PauseIcon,
  PlayArrowIcon,
  ShuffleIcon,
  SortArrowIcon,
} from '@/components/icons';
import { VatToggle } from '@/components/layout/VatToggle';
import { Badge } from '@/components/ui/Badge';
import { buttonClass, iconButtonClass } from '@/components/ui/button';
import { Dialog, DialogHeader } from '@/components/ui/Dialog';
import { Disclosure } from '@/components/ui/Disclosure';
import { ExpandableCard } from '@/components/ui/ExpandableCard';
import { ExpandingButton } from '@/components/ui/ExpandingButton';
import { IconSwap } from '@/components/ui/IconSwap';
import { KpiGrid } from '@/components/ui/KpiCards';
import { Magnetic } from '@/components/ui/Magnetic';
import { NumberCounter } from '@/components/ui/NumberCounter';
import { QtyStepper } from '@/components/ui/QtyStepper';
import { Select } from '@/components/ui/Select';
import { SlidePanels } from '@/components/ui/SlidePanels';
import { Spinner } from '@/components/ui/Spinner';
import { Tabs } from '@/components/ui/Tabs';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { cn } from '@/lib/cn';
import { formatMoney } from '@/lib/format';
import { useBriefly } from '@/lib/hooks/useBriefly';
import { listItemVariants, spring } from '@/lib/motion';
import { useShop } from '@/lib/shop/ShopProvider';

/**
 * Every interaction pattern in one place, matching the admin's UI kit
 * (BBEW-Admin-Frontend /ui-kit), so both apps can be judged side by side. Not linked
 * from the shop and kept out of search; no API calls.
 */
export function UiKitView() {
  return (
    <main id="main" className="mx-auto max-w-page px-page py-10 sm:py-14">
      <h1 className="text-h1-catalogue">UI kit</h1>
      <p className="mt-3 max-w-prose text-body text-muted">
        Every interaction pattern in one place, the same as the admin’s UI kit. Try them with a mouse, by touch and with
        the keyboard, in light and dark.
      </p>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <ButtonsDemo />
        <MagneticDemo />
        <TabsDemo />
        <SelectDemo />
        <CounterDemo />
        <IconMorphDemo />
        <ExpandingCardDemo />
        <SortingDemo />
        <UndoDemo />
        <OverlayDemo />
        <ShopControlsDemo />
        <KpiDemo />
      </div>
    </main>
  );
}

function Demo({ title, note, wide = false, children }) {
  return (
    <section className={cn('rounded-2xl border border-border bg-surface p-4 shadow-card sm:p-6', wide && 'lg:col-span-2')}>
      <h2 className="font-sans text-h4">{title}</h2>
      {note ? <p className="mt-1 mb-5 text-body font-text text-muted">{note}</p> : null}
      {children}
    </section>
  );
}

function ButtonsDemo() {
  const [busy, setBusy] = useState(false);
  return (
    <Demo title="Button press" note="Scales to 0.96 while pressed and springs back on release (pointer, Space or Enter).">
      <div className="flex flex-wrap gap-3">
        <button type="button" className={buttonClass({ variant: 'dark' })}>
          <AddIcon />
          Dark
        </button>
        <button type="button" className={buttonClass({ variant: 'yellow' })}>
          Yellow
        </button>
        <button type="button" className={buttonClass({ variant: 'outline' })}>
          Outline
        </button>
        <button type="button" className={buttonClass({ variant: 'quiet' })}>
          Quiet
        </button>
        <button
          type="button"
          aria-busy={busy || undefined}
          disabled={busy}
          onClick={() => {
            setBusy(true);
            window.setTimeout(() => setBusy(false), 1600);
          }}
          className={buttonClass({ variant: 'dark' })}
        >
          {busy ? <Spinner /> : <DownloadIcon />}
          {busy ? 'Saving' : 'Save'}
        </button>
        <button type="button" disabled className={buttonClass({ variant: 'outline' })}>
          Disabled
        </button>
      </div>
      <h3 className="mt-6 mb-2 text-body font-strong text-muted">Expanding on hover (labels show on focus too)</h3>
      <div className="flex flex-wrap gap-2">
        <ExpandingButton icon={EditIcon} label="Edit" />
        <ExpandingButton icon={DownloadIcon} label="Save job list" />
        <ExpandingButton icon={DeleteIcon} label="Remove" tone="danger" />
        <ExpandingButton icon={AddIcon} label="Add to basket" tone="primary" showLabelOnTouch />
      </div>
    </Demo>
  );
}

function MagneticDemo() {
  return (
    <Demo title="Magnetic buttons" note="Mouse and trackpad only. Off on touch screens and with reduced motion.">
      <div className="flex min-h-24 flex-wrap items-center justify-center gap-8">
        <Magnetic>
          <button type="button" className={buttonClass({ variant: 'dark' })}>
            Shop the range
            <ArrowForwardIcon />
          </button>
        </Magnetic>
        <Magnetic strength={0.5}>
          <button type="button" className={buttonClass({ variant: 'outline' })}>
            Strong pull
          </button>
        </Magnetic>
      </div>
    </Demo>
  );
}

const DEMO_TABS = [
  { value: 'overview', label: 'Overview' },
  { value: 'specs', label: 'Specifications', count: 6 },
  { value: 'tips', label: 'Counter tips' },
];

function TabsDemo() {
  const [pill, setPill] = useState('overview');
  const [ink, setInk] = useState('overview');
  const [line, setLine] = useState('overview');
  const id = useId();
  const index = DEMO_TABS.findIndex((t) => t.value === line);
  return (
    <Demo title="Tab indicator slider and directional slide" note="The marker glides; content enters from the side you are moving towards.">
      <div className="flex flex-col gap-4">
        <Tabs tabs={DEMO_TABS} value={pill} onChange={setPill} ariaLabel="Pill tabs demo" />
        <Tabs tabs={DEMO_TABS} value={ink} onChange={setInk} variant="ink" role="group" ariaLabel="Ink toggle demo" />
        <Tabs tabs={DEMO_TABS} value={line} onChange={setLine} variant="underline" ariaLabel="Underline tabs demo" idBase={id} />
        <SlidePanels index={index} panelKey={line} id={`${id}-panel`} labelledBy={`${id}-tab-${line}`}>
          <div className="rounded-xl bg-panel p-4 text-body">
            Panel {index + 1}: {DEMO_TABS[index].label}
          </div>
        </SlidePanels>
      </div>
    </Demo>
  );
}

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price, low to high' },
  { value: 'price-desc', label: 'Price, high to low' },
  { value: 'name', label: 'Name, A to Z' },
];

const LENGTH_OPTIONS = [
  { value: '', label: 'Choose a length', disabled: true },
  { value: '5', label: '5 m' },
  { value: '10', label: '10 m' },
  { value: '25', label: '25 m' },
  { value: '50', label: '50 m' },
  { value: '100', label: '100 m drum' },
];

function SelectDemo() {
  const [sort, setSort] = useState('featured');
  const [length, setLength] = useState('');
  const id = useId();
  return (
    <Demo
      title="Dropdown lists"
      note="A floating list from 1024px (it flips above when there's more room) and a bottom sheet on phones. Arrows, Home, End, Enter, Escape and typing a letter all work."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p id={`${id}-sort`} className="mb-2 text-body font-strong text-muted">
            Toolbar
          </p>
          <Select aria-labelledby={`${id}-sort`} title="Sort by" variant="toolbar" value={sort} onChange={(e) => setSort(e.target.value)} options={SORT_OPTIONS} />
        </div>
        <div>
          <p id={`${id}-length`} className="mb-2 text-body font-strong text-muted">
            Field, with a placeholder
          </p>
          <Select aria-labelledby={`${id}-length`} title="Cut length" value={length} onChange={(e) => setLength(e.target.value)} options={LENGTH_OPTIONS} />
        </div>
        <div>
          <p id={`${id}-off`} className="mb-2 text-body font-strong text-muted">
            Disabled
          </p>
          <Select aria-labelledby={`${id}-off`} disabled value="featured" options={SORT_OPTIONS} />
        </div>
      </div>
    </Demo>
  );
}

const MONEY = ['48210.50', '1299.99', '86420.00', '312.40'];

function CounterDemo() {
  const [step, setStep] = useState(0);
  const orders = [1284, 3920, 455, 2071][step % 4];
  return (
    <Demo title="Number counter" note="Counts from the previous value. Screen readers get the final value only.">
      <div className="mb-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-panel p-3">
          <p className="text-caption font-strong text-muted">Items</p>
          <NumberCounter value={orders} className="text-h3" />
        </div>
        <div className="rounded-xl bg-panel p-3">
          <p className="text-caption font-strong text-muted">Total Incl. VAT</p>
          <NumberCounter value={MONEY[step % 4]} format={formatMoney} className="text-h3" />
        </div>
      </div>
      <button type="button" onClick={() => setStep((s) => s + 1)} className={buttonClass({ variant: 'outline', size: 'sm' })}>
        <ShuffleIcon />
        New numbers
      </button>
    </Demo>
  );
}

function IconMorphDemo() {
  const [menu, setMenu] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState(false);
  const [copied, flashCopied] = useBriefly();
  const [direction, setDirection] = useState('asc');
  const cell = iconButtonClass({ variant: 'surface', className: '[&_svg]:size-6' });

  return (
    <Demo title="Icon morphing" note="Path morph (menu), cross-morph (play, like, copy), rotation (sort) and the sun and moon.">
      <div className="flex flex-wrap gap-3">
        <button type="button" className={cell} aria-label="Menu icon" aria-pressed={menu} onClick={() => setMenu((v) => !v)}>
          <MenuMorphIcon open={menu} />
        </button>
        <button type="button" className={cell} aria-label="Play" aria-pressed={playing} onClick={() => setPlaying((v) => !v)}>
          <IconSwap icon={playing ? PauseIcon : PlayArrowIcon} iconKey={playing ? 'pause' : 'play'} className="size-6" />
        </button>
        <button type="button" className={cell} aria-label="Like" aria-pressed={liked} onClick={() => setLiked((v) => !v)}>
          <motion.span animate={{ scale: liked ? [1, 1.3, 1] : 1 }} transition={{ duration: 0.3 }} className="inline-grid">
            {liked ? <FavoriteFilledIcon className="size-6 text-danger" /> : <FavoriteIcon className="size-6" />}
          </motion.span>
        </button>
        <ThemeToggle className="border border-border bg-surface shadow-card" />
        <button type="button" className={cell} aria-label="Copy" onClick={flashCopied}>
          <IconSwap icon={copied ? CheckIcon : ContentCopyIcon} iconKey={copied ? 'done' : 'copy'} className={cn('size-6', copied && 'text-success')} />
        </button>
        <button
          type="button"
          className={cell}
          aria-label={direction === 'asc' ? 'Sorted ascending' : 'Sorted descending'}
          onClick={() => setDirection((d) => (d === 'asc' ? 'desc' : 'asc'))}
        >
          <SortArrowIcon direction={direction} />
        </button>
      </div>
    </Demo>
  );
}

function ExpandingCardDemo() {
  return (
    <Demo title="Expanding cards" note="The card grows in place; cards below glide out of the way.">
      <div className="flex flex-col gap-2">
        {['Job list: Kitchen rewire', 'Job list: 12 Elm Road'].map((title) => (
          <ExpandableCard
            key={title}
            summary={
              <span className="flex items-center justify-between gap-2">
                <span className="text-body font-strong">{title}</span>
                <Badge tone="primary">Saved</Badge>
              </span>
            }
          >
            <p className="text-body text-muted">Lines, quantities and the counter’s notes appear here.</p>
          </ExpandableCard>
        ))}
      </div>
    </Demo>
  );
}

const SORT_ITEMS = [
  { id: 'a', name: 'Cable drum', price: '112.00' },
  { id: 'b', name: 'MCB 32A', price: '4.20' },
  { id: 'c', name: 'Downlight', price: '9.50' },
  { id: 'd', name: 'Consumer unit', price: '86.00' },
  { id: 'e', name: 'Lever connector', price: '14.10' },
];
const SHUFFLES = [
  ['d', 'a', 'e', 'c', 'b'],
  ['c', 'e', 'b', 'a', 'd'],
  ['b', 'd', 'a', 'e', 'c'],
];

function SortingDemo() {
  const [key, setKey] = useState('name');
  const [order, setOrder] = useState(() => sortIds('name'));
  const [round, setRound] = useState(0);
  const byId = Object.fromEntries(SORT_ITEMS.map((i) => [i.id, i]));

  function sortIds(by) {
    // Ordering compares prices only; it never changes them.
    return [...SORT_ITEMS]
      .sort((a, b) => (by === 'name' ? a.name.localeCompare(b.name, 'en-GB') : Number(a.price) - Number(b.price)))
      .map((i) => i.id);
  }

  return (
    <Demo title="Animated sorting" note="Items keep their identity, so re-ordering glides instead of jumping.">
      <div className="mb-3 flex flex-wrap gap-2">
        {[
          ['name', 'By name'],
          ['price', 'By price'],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={key === value}
            onClick={() => {
              setKey(value);
              setOrder(sortIds(value));
            }}
            className={buttonClass({ variant: key === value ? 'selected' : 'outline', size: 'sm' })}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setKey('');
            setOrder(SHUFFLES[round % SHUFFLES.length]);
            setRound((r) => r + 1);
          }}
          className={buttonClass({ variant: 'quiet', size: 'sm' })}
        >
          <ShuffleIcon />
          Shuffle
        </button>
      </div>
      <LayoutGroup>
        <ul className="flex flex-col gap-1.5">
          {order.map((itemId) => (
            <motion.li
              key={itemId}
              layout
              transition={spring.layout}
              className="flex items-center justify-between rounded-xl border border-border bg-surface px-3 py-2.5 text-body"
            >
              <span className="font-strong">{byId[itemId].name}</span>
              <span className="text-muted">{formatMoney(byId[itemId].price)}</span>
            </motion.li>
          ))}
        </ul>
      </LayoutGroup>
    </Demo>
  );
}

const UNDO_ITEMS = ['3-core flex cable, 5 m', 'LED floodlight, 20 W', 'Smoke alarm', 'Brass locknut, 20 mm'];

function UndoDemo() {
  const { flash } = useShop();
  const [items, setItems] = useState(UNDO_ITEMS);

  function remove(item) {
    const index = items.indexOf(item);
    setItems((list) => list.filter((i) => i !== item));
    flash(`Removed ${item}`, {
      tone: 'info',
      undo: () =>
        setItems((list) => {
          if (list.includes(item)) return list;
          const next = [...list];
          next.splice(Math.min(index, next.length), 0, item);
          return next;
        }),
    });
  }

  return (
    <Demo title="Animated undo for delete" note="The row collapses away; hover the toast to pause its countdown.">
      <ul className="flex flex-col">
        <AnimatePresence initial={false}>
          {items.map((item) => (
            <motion.li
              key={item}
              layout
              variants={listItemVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={spring.layout}
              className="overflow-hidden"
            >
              <div className="mb-1.5 flex items-center justify-between rounded-xl border border-border bg-surface py-1.5 pr-1.5 pl-3 text-body">
                {item}
                <ExpandingButton icon={DeleteIcon} label="Remove" aria-label={`Remove ${item}`} tone="danger" size="sm" onClick={() => remove(item)} />
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {items.length === 0 ? (
        <button type="button" onClick={() => setItems(UNDO_ITEMS)} className={buttonClass({ variant: 'outline', size: 'sm' })}>
          Reset list
        </button>
      ) : null}
    </Demo>
  );
}

function OverlayDemo() {
  const { flash } = useShop();
  const [open, setOpen] = useState(null);
  const id = useId();
  const close = () => setOpen(null);
  return (
    <Demo title="Sheets, drawers and toasts" note="Bottom sheet on phones (drag the header down to close); centred dialog or side drawer on larger screens.">
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => setOpen('center')} className={buttonClass({ variant: 'outline', size: 'sm' })}>
          Open dialog
        </button>
        <button type="button" onClick={() => setOpen('drawer')} className={buttonClass({ variant: 'outline', size: 'sm' })}>
          Open drawer
        </button>
        <button type="button" onClick={() => flash('Saved. Changes are live.')} className={buttonClass({ variant: 'outline', size: 'sm' })}>
          Success toast
        </button>
        <button
          type="button"
          onClick={() => flash('Something went wrong. Try again.', { tone: 'danger' })}
          className={buttonClass({ variant: 'outline', size: 'sm' })}
        >
          Error toast
        </button>
      </div>
      <Dialog open={open !== null} onClose={close} labelledBy={`${id}-title`} variant={open === 'drawer' ? 'drawer' : 'center'}>
        <DialogHeader id={`${id}-title`} title={open === 'drawer' ? 'Example drawer' : 'Example dialog'} onClose={close} />
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <p className="text-body text-muted">Focus stays in here; Escape or the backdrop closes it.</p>
        </div>
        <div className="flex flex-col-reverse gap-2 border-t border-border px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
          <button type="button" onClick={close} className={buttonClass({ variant: 'outline', size: 'sm' })}>
            Cancel
          </button>
          <button type="button" onClick={close} className={buttonClass({ variant: 'dark', size: 'sm' })}>
            Confirm
          </button>
        </div>
      </Dialog>
    </Demo>
  );
}

function ShopControlsDemo() {
  const [qty, setQty] = useState(2);
  return (
    <Demo title="Shop controls" note="The VAT switch’s marker slides; the accordion opens and closes smoothly.">
      <div className="flex flex-wrap items-center gap-4">
        <VatToggle />
        <QtyStepper value={qty} onChange={setQty} label="Quantity demo" />
      </div>
      <div className="mt-4 divide-y divide-border border-y border-border">
        <Disclosure title="What should I bring?">A part number, a photo or even a rough sketch is a good start.</Disclosure>
        <Disclosure title="Can I bring a list?">Yes, on paper or on your phone.</Disclosure>
      </div>
    </Demo>
  );
}

const KPI_CARDS = [
  { id: 'accent', label: 'Accent', tone: 'accent', value: (d) => d.items, caption: () => 'Lead figure, yellow tint' },
  { id: 'filter', label: 'Toggle filter', value: (d) => d.lines, caption: () => 'Press to select' },
  { id: 'missing', label: 'No data yet', value: () => null },
  {
    id: 'ink',
    label: 'Ink card',
    tone: 'ink',
    value: (d) => d.total,
    format: formatMoney,
    badge: () => ({ text: 'Incl. VAT', tone: 'primary' }),
    caption: () => 'Money arrives as a decimal string',
  },
  { id: 'extra-1', label: 'Hidden at first', value: (d) => d.lines, caption: () => 'Behind the toggle' },
  { id: 'extra-2', label: 'Text value', value: () => 'Best seller', caption: () => 'Strings show as they are' },
];

function KpiDemo() {
  const [selected, setSelected] = useState(false);
  const cards = KPI_CARDS.map((card) => (card.id === 'filter' ? { ...card, selected, onSelect: () => setSelected((v) => !v) } : card));
  return (
    <Demo wide title="Figure cards" note="Cards fade up in turn and count up. Clickable cards lift on hover; “—” means there is no figure yet.">
      <KpiGrid label="Figure cards demo" cards={cards} initialCount={4} data={{ items: 12480, lines: 428, total: '286420.00' }} />
    </Demo>
  );
}
