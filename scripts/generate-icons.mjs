/**
 * Generates src/components/icons/generated.js from Lucide (lucide-static, ISC licence;
 * ADR 0004). Each icon becomes a plain React component with its drawing inlined, so no
 * SVG loader runs at build time and the dev server cannot mix icon modules up.
 *
 * The build spec asks for thin line icons, "Lucide-style, 1.75 stroke", so every icon is
 * drawn with a 1.75 stroke, round caps and joins, on Lucide's 24px grid.
 *
 * To add an icon: add it to ICONS below (export name → Lucide name, alphabetical), run
 * `pnpm icons` and commit the regenerated file. Browse names at https://lucide.dev/icons.
 * Export names describe what the icon is for in this shop, so swapping the drawing
 * never means renaming imports.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const nodes = JSON.parse(readFileSync(join(root, 'node_modules/lucide-static/icon-nodes.json'), 'utf8'));
const version = JSON.parse(readFileSync(join(root, 'node_modules/lucide-static/package.json'), 'utf8')).version;
const target = join(root, 'src/components/icons/generated.js');

/** Export name → Lucide name. A `{ name, filled: true }` entry also fills the shape. */
const ICONS = {
  AccountBalanceIcon: 'building',
  ActivityIcon: 'activity',
  AddCircleIcon: 'circle-plus',
  AddIcon: 'plus',
  ArrowBackIcon: 'arrow-left',
  ArrowForwardIcon: 'arrow-right',
  ArrowUpwardIcon: 'arrow-up',
  AttachFileIcon: 'paperclip',
  AwardIcon: 'award',
  BadgePercentIcon: 'badge-percent',
  BanIcon: 'ban',
  BellIcon: 'bell',
  BoltIcon: 'zap',
  BookOpenIcon: 'book-open',
  BookmarkIcon: 'bookmark',
  BoxIcon: 'box',
  CableIcon: 'cable',
  CalendarIcon: 'calendar',
  CallIcon: 'phone',
  CancelIcon: 'circle-x',
  ChartColumnIcon: 'chart-column',
  CheckAllIcon: 'check-check',
  CheckCircleIcon: 'circle-check',
  CheckIcon: 'check',
  CheckSquareIcon: 'square-check',
  ChevronLeftIcon: 'chevron-left',
  ChevronRightIcon: 'chevron-right',
  ChevronUpIcon: 'chevron-up',
  ClockIcon: 'clock',
  CloseIcon: 'x',
  CompassIcon: 'compass',
  ContentCopyIcon: 'copy',
  ContentPasteIcon: 'clipboard-list',
  CookieIcon: 'cookie',
  CreditCardIcon: 'credit-card',
  DarkModeIcon: 'moon',
  DeleteIcon: 'trash',
  DetectorSmokeIcon: 'alarm-smoke',
  DownloadIcon: 'download',
  EditIcon: 'pencil',
  ErrorIcon: 'circle-exclamation-point',
  ExternalLinkIcon: 'external-link',
  EyeIcon: 'eye',
  EyeOffIcon: 'eye-off',
  FavoriteFilledIcon: { name: 'heart', filled: true },
  FavoriteIcon: 'heart',
  FileCheckIcon: 'file-check',
  FileDownIcon: 'file-down',
  FileSpreadsheetIcon: 'file-spreadsheet',
  FileTextIcon: 'file-text',
  FilterAltOffIcon: 'funnel-x',
  FilterIcon: 'funnel',
  FolderIcon: 'folder',
  GlobeIcon: 'globe',
  GridViewIcon: 'layout-grid',
  GroupIcon: 'users',
  HashIcon: 'hash',
  HeadphonesIcon: 'headphones',
  HelpIcon: 'circle-question-mark',
  HexagonIcon: 'hexagon',
  HighlightIcon: 'spotlight',
  HomeIcon: 'house',
  ImageIcon: 'image',
  InboxIcon: 'inbox',
  InfoIcon: 'info',
  KeyIcon: 'key-round',
  KeyboardArrowDownIcon: 'chevron-down',
  LayersIcon: 'layers',
  LifeBuoyIcon: 'life-buoy',
  LightbulbIcon: 'lightbulb',
  LightModeIcon: 'sun',
  ListOrderedIcon: 'list-ordered',
  LockIcon: 'lock',
  LogOutIcon: 'log-out',
  MailIcon: 'mail',
  MapPinIcon: 'map-pin',
  MenuIcon: 'menu',
  MessageSquareIcon: 'message-square',
  ModeFanIcon: 'fan',
  MonitorIcon: 'monitor',
  MoreHorizIcon: 'ellipsis',
  NestCamOutdoorIcon: 'cctv',
  NewspaperIcon: 'newspaper',
  NorthEastIcon: 'arrow-up-right',
  PackageIcon: 'package',
  PauseIcon: 'pause',
  PercentIcon: 'percent',
  PersonIcon: 'user',
  PlayArrowIcon: 'play',
  PrintIcon: 'printer',
  ProgressActivityIcon: 'loader-circle',
  ReceiptIcon: 'receipt',
  RefreshIcon: 'refresh-cw',
  RemoveIcon: 'minus',
  RepeatIcon: 'repeat',
  RotateCcwIcon: 'rotate-ccw',
  SaveIcon: 'save',
  ScaleIcon: 'scale',
  SearchIcon: 'search',
  SearchOffIcon: 'search-x',
  SellIcon: 'tag',
  SendIcon: 'send',
  SettingsIcon: 'settings',
  ShieldIcon: 'shield-check',
  ShieldOffIcon: 'shield-off',
  ShoppingCartIcon: 'shopping-cart',
  ShuffleIcon: 'shuffle',
  SlidersIcon: 'sliders-horizontal',
  SmartphoneIcon: 'smartphone',
  SparklesIcon: 'sparkles',
  StarIcon: 'star',
  StorefrontIcon: 'store',
  SwapIcon: 'arrow-left-right',
  TrendingUpIcon: 'trending-up',
  TruckIcon: 'truck',
  TurnSharpRightIcon: 'corner-down-right',
  UndoIcon: 'undo-2',
  UploadIcon: 'upload',
  UserCheckIcon: 'user-check',
  UserPlusIcon: 'user-plus',
  VerifiedIcon: 'badge-check',
  ViewColumnIcon: 'columns-2',
  ViewListIcon: 'list',
  WalletIcon: 'wallet',
  WarehouseIcon: 'warehouse',
  WarningIcon: 'triangle-exclamation-point',
  WbIncandescentIcon: 'lamp',
  WorkIcon: 'briefcase',
  ZoomInIcon: 'zoom-in',
};

const TAGS = new Set(['path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse']);
const toCamel = (key) => key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

const entries = Object.entries(ICONS).map(([exportName, spec]) => {
  const { name, filled = false } = typeof spec === 'string' ? { name: spec } : spec;
  const node = nodes[name];
  if (!node) throw new Error(`${exportName}: no Lucide icon called "${name}"`);
  const children = node.map(([tag, attrs]) => {
    if (!TAGS.has(tag)) throw new Error(`${name}: unsupported element <${tag}>`);
    const props = Object.fromEntries(
      Object.entries(attrs)
        .filter(([key]) => key !== 'key')
        .map(([key, value]) => [toCamel(key), value]),
    );
    return [tag, props];
  });
  return { exportName, name, filled, children };
});

const body = entries
  .map(
    ({ exportName, name, filled, children }) =>
      `/** Lucide \`${name}\`${filled ? ', filled' : ''} */\nexport const ${exportName} = createIcon('${exportName}', ${JSON.stringify(children)}${filled ? ', true' : ''});`,
  )
  .join('\n\n');

writeFileSync(
  target,
  `// Generated by scripts/generate-icons.mjs from lucide-static ${version} (ISC licence).
// Do not edit by hand: change the list in the script and run \`pnpm icons\`.

const TAGS = { path: 'path', circle: 'circle', rect: 'rect', line: 'line', polyline: 'polyline', polygon: 'polygon', ellipse: 'ellipse' };

function createIcon(name, children, filled = false) {
  function Icon({ className, strokeWidth = 1.75, ...props }) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="1em"
        height="1em"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        className={className}
        {...props}
      >
        {children.map(([tag, attrs], index) => {
          const Tag = TAGS[tag];
          return <Tag key={index} {...attrs} />;
        })}
      </svg>
    );
  }
  Icon.displayName = name;
  return Icon;
}

${body}
`,
);

console.log(`Wrote ${entries.length} icons to ${target}`);
