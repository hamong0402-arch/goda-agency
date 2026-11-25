
"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import type { SubMenuItem } from "@/lib/site-config"

type NavDropdownProps = {
  label: string
  items: SubMenuItem[]
}

export function NavDropdown({
  label,
  items,
}: NavDropdownProps) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
      }
    }

    document.addEventListener("mousedown", handleOutsideClick)
    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  return (
    <li ref={menuRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((previous) => !previous)}
        className="inline-flex items-center gap-1 whitespace-nowrap text-[15px] font-semibold text-ink transition-colors hover:text-brand"
      >
        {label}

        <ChevronDown
          aria-hidden="true"
          className={`size-4 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-1/2 top-full z-[100] w-60 -translate-x-1/2 pt-3">
          <ul className="border border-border bg-white py-2 shadow-lg">
            {items.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <Link
                    href={item.href}
                     scroll={true}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-[#F3F4F6] hover:text-brand"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-disabled="true"
                    className="block cursor-default px-4 py-3 text-[15px] text-gray-400"
                  >
                    {item.label} (준비 중)
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  )
}
