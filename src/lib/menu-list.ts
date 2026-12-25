import {
  Tag,
  Users,
  Bookmark,
  SquarePen,
  LayoutGrid,
  LucideIcon,
  DollarSign,
  PenLine,
  Handshake,
  CalendarDays,
  Keyboard,
  NotebookPen,
  Mic,
  Home
} from "lucide-react";

type Submenu = {
  href: string;
  label: string;
  active?: boolean;
  important?: boolean;
};

type Menu = {
  href: string;
  label: string;
  active?: boolean;
  icon: LucideIcon;
  submenus?: Submenu[];
  important?: boolean;
};

type Group = {
  groupLabel: string;
  menus: Menu[];
};

export function getMenuList(pathname: string): Group[] {
  return [
    {
      groupLabel: "",
      menus: [
        {
          href: "/accomodations",
          label: "Accommodations",
          icon: Home
        },
      ]
    },
    {
      groupLabel: "Contents",
      menus: [
        {
          href: "/practice",
          label: "IELTS Mock Tests",
          icon: Bookmark,
          important: true,
        },
        {
          href: "/mock-scores",
          label: "Mock Tests Review",
          icon: Tag,
          important: true,
        },
        {
          href: "/practice-sets",
          label: "Sectional Practice",
          icon: PenLine,
          important: true,
        },
        {
          href: "/ielts-speaking-partner",
          label: "IELTS Speaking Trainer",
          icon: Mic,
          important: true,
        },
        {
          href: "/coaching-batches",
          label: "Coaching Batches",
          icon: CalendarDays
        },
      ]
    },
    {
      groupLabel: "Tools",
      menus: [
        {
          href: "",
          label: "IELTS Tools",
          icon: Keyboard,
          submenus: [
            {
              href: "/ielts-typing-practice",
              label: "IELTS Typing Tool",
              important: true,
            },
            {
              href: "/vocab-battle",
              label: "Vocab Battle",
              important: true,
            },
            {
              href: "/vocab-ladder",
              label: "Vocabulary Practice",
              important: true,
            }
          ]
        }
      ]
    },
    {
      groupLabel: "Settings",
      menus: [
        {
          href: "/become-partner",
          label: "Become Partner",
          icon: Handshake
        },
        {
          href: "/contact",
          label: "Contact",
          icon: Users
        },
        {
          href: "/log-changes",
          label: "What’s New",
          icon: NotebookPen
        },
        {
          href: "",
          label: "Policies",
          icon: SquarePen,
          submenus: [
            {
              href: "/policies/privacy",
              label: "Privacy Policy"
            },
            {
              href: "/policies/return",
              label: "Return Policy"
            },
            {
              href: "/policies/refund",
              label: "Refund Policy"
            },
            {
              href: "/terms-conditions",
              label: "Terms & Conditions"
            }
          ]
        },
      ]
    }
  ];
}
