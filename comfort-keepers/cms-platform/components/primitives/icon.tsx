import {
  Accessibility,
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Baby,
  BadgeCheck,
  BedDouble,
  BookOpen,
  Bookmark,
  Brain,
  Briefcase,
  Calculator,
  Calendar,
  Car,
  Check,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  DollarSign,
  CircleHelp,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Coffee,
  Compass,
  Cpu,
  Download,
  Droplet,
  Ear,
  ExternalLink,
  Eye,
  Facebook,
  FileText,
  Gift,
  Globe,
  GraduationCap,
  HandHeart,
  Handshake,
  Heart,
  HeartHandshake,
  Home,
  House,
  Image as ImageIcon,
  Info,
  Instagram,
  Layers,
  LayoutGrid,
  Leaf,
  LifeBuoy,
  Lightbulb,
  Link as LinkIcon,
  Linkedin,
  List,
  Mail,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Moon,
  Navigation,
  NotebookPen,
  Palette,
  Phone,
  PhoneCall,
  Pill,
  PlayCircle,
  Plus,
  Quote,
  Search,
  Send,
  Shield,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
  Sun,
  Syringe,
  Target,
  ThumbsUp,
  Twitter,
  User,
  UserCheck,
  Users,
  Utensils,
  Wallet,
  Wrench,
  Youtube,
  Zap,
  type LucideIcon,
} from "lucide-react";
import clsx from "clsx";

type IconSize = "sm" | "md" | "lg";
type IconColor = "text" | "primary" | "muted" | "inverse";

const sizeClass: Record<IconSize, string> = {
  sm: "size-4",
  md: "size-5",
  lg: "size-6",
};

const colorClass: Record<IconColor, string> = {
  text: "text-text",
  primary: "text-primary",
  muted: "text-text-muted",
  inverse: "text-primary-fg",
};

/**
 * Curated icon registry.
 *
 * Do NOT import lucide's `icons` barrel here. This component is also used by
 * client components (brand home pages), so the whole barrel used to be pulled
 * into the browser bundle: ~1.5 MB of JavaScript parsed on every page load for
 * the handful of icons a page actually renders.
 *
 * Adding an icon: import it by name above and add it to the map. CMS icon
 * fields are kebab-case and normalized to PascalCase in
 * lib/wp/content-loader.ts, so "heart-handshake" → "HeartHandshake".
 */
const ICONS: Record<string, LucideIcon> = {
  Accessibility,
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Baby,
  BadgeCheck,
  BedDouble,
  BookOpen,
  Bookmark,
  Brain,
  Briefcase,
  Calculator,
  Calendar,
  Car,
  Check,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  DollarSign,
  CircleHelp,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Coffee,
  Compass,
  Cpu,
  Download,
  Droplet,
  Ear,
  ExternalLink,
  Eye,
  Facebook,
  FileText,
  Gift,
  Globe,
  GraduationCap,
  HandHeart,
  Handshake,
  Heart,
  HeartHandshake,
  Home,
  House,
  Image: ImageIcon,
  Info,
  Instagram,
  Layers,
  LayoutGrid,
  Leaf,
  LifeBuoy,
  Lightbulb,
  Link: LinkIcon,
  Linkedin,
  List,
  Mail,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Moon,
  Navigation,
  NotebookPen,
  Palette,
  Phone,
  PhoneCall,
  Pill,
  PlayCircle,
  Plus,
  Quote,
  Search,
  Send,
  Shield,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
  Sun,
  Syringe,
  Target,
  ThumbsUp,
  Twitter,
  User,
  UserCheck,
  Users,
  Utensils,
  Wallet,
  Wrench,
  Youtube,
  Zap,
};

/** Old CMS icon names still in use → current lucide name. */
const ALIASES: Record<string, string> = {
  HomeHeart: "HandHeart",
};

const lowerCaseLookup: Record<string, string> = Object.keys(ICONS).reduce(
  (acc, name) => ({ ...acc, [name.toLowerCase()]: name }),
  {}
);

function resolve(name: string): LucideIcon | null {
  const aliased = ALIASES[name] || name;
  if (ICONS[aliased]) return ICONS[aliased];
  const match = lowerCaseLookup[aliased.toLowerCase()];
  return match ? ICONS[match] : null;
}

/**
 * Renders a lucide icon. `name` must already be normalized to lucide's PascalCase
 * (e.g. "ChevronRight"). Normalization from CMS-friendly formats (kebab-case)
 * happens at the data-loader boundary in lib/wp/content-loader.ts.
 */
export function Icon({
  name,
  size = "md",
  color = "text",
  className,
}: {
  name: string;
  size?: IconSize;
  color?: IconColor;
  className?: string;
}) {
  const LucideIcon = resolve(name);

  if (!LucideIcon) return null;
  return <LucideIcon className={clsx(sizeClass[size], colorClass[color], className)} />;
}
