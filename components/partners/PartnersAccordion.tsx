"use client"

import { useId, useState } from "react"
import Image from "next/image"
import { PartnerDialog } from "./PartnerDialog"
import { cn } from "@/lib/utils"

import type { Partners, PartnersDirectoryContent } from "@/lib/partners/types"

type PartnersAccordionProps = {
  partners: Partners
  content: PartnersDirectoryContent
}

export function PartnersAccordion({
  partners,
  content,
}: PartnersAccordionProps) {
  const [active, setActive] = useState(
    () =>
      partners.find((partner) => partner.role === "lead")?.id ?? partners[0]?.id
  )

  const [dialogPartner, setDialogPartner] = useState<string | null>(null)

  const accordionId = useId()

  return (
    <div
      className="overflow-x-auto pb-3"
      data-a11y-partners-accordion
    >
      <div className="flex h-[540px] w-max min-w-full gap-2 lg:w-full lg:min-w-[1280px]">
        {partners.map((partner) => {
          const open = partner.id === active
          const detailsId = `${accordionId}-${partner.id}`

          return (
            <article
              key={partner.id}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse" && !dialogPartner) {
                  setActive(partner.id)
                }
              }}
              className={cn(
                "relative flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-neutral-900",
                "transition-[width,flex-grow,min-width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                "motion-reduce:transition-none lg:w-auto",
                open
                  ? "w-[min(76vw,380px)] flex-none lg:min-w-[380px] lg:flex-[6_1_0%]"
                  : "w-20 flex-none cursor-pointer lg:min-w-[88px] lg:flex-[1_1_0%]"
              )}
            >
              {/* Background photograph */}
              <div
                aria-hidden="true"
                data-a11y-decorative-media
                className="pointer-events-none absolute inset-0"
              >
                <Image
                  src={partner.backgroundImage}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 600px, 380px"
                  className={cn(
                    "object-cover object-center",
                    "transition-transform duration-1100",
                    "ease-[cubic-bezier(0.22,1,0.36,1)]",

                    "motion-reduce:scale-100",
                    "motion-reduce:transition-none",

                    "[[data-a11y-reduce-motion]_&]:scale-100",
                    "[[data-a11y-reduce-motion]_&]:transition-none",

                    open ? "scale-[1.08]" : "scale-100"
                  )}
                  data-a11y-grayscale-image
                />
              </div>

              {/* Dark gradient */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0",
                  open
                    ? "bg-linear-to-t from-black/95 via-black/65 to-transparent"
                    : "bg-linear-to-t from-black/30 to-transparent"
                )}
              />

              {/* Expertise areas */}
              <div
                id={detailsId}
                inert={!open}
                aria-hidden={!open}
                className={cn(
                  "absolute inset-x-0 bottom-28 z-10 p-5 sm:p-6",
                  open ? "visible" : "invisible"
                )}
              >
                <h3
                  className={cn(
                    "mb-4 font-heading text-lg font-semibold text-white",
                    open &&
                      "motion-safe:animate-[partner-reveal_300ms_ease-out_700ms_both]"
                  )}
                >
                  {content.expertiseLabel}
                </h3>

                <ul className="flex flex-wrap gap-2">
                  {partner.expertiseAreas.map((expertise, index) => (
                    <li
                      key={expertise}
                      style={{
                        animationDelay: `${780 + index * 60}ms`,
                      }}
                      className={cn(
                        "rounded-full border border-white/40 bg-black/50 px-3 py-1.5 text-sm text-white backdrop-blur-md",
                        open &&
                          "motion-safe:animate-[partner-reveal_300ms_ease-out_both]"
                      )}
                    >
                      {expertise}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Partner footer */}
              <div
                className={cn(
                  "group/footer absolute z-20 flex",
                  open
                    ? "inset-x-2 bottom-2 items-center rounded-xl bg-white p-3 pr-16"
                    : "inset-0 items-end p-2"
                )}
              >
                {/* Partner selector and logo */}
                <button
                  type="button"
                  aria-label={partner.name}
                  aria-expanded={open}
                  aria-controls={detailsId}
                  onFocus={() => {
                    if (!dialogPartner) {
                      setActive(partner.id)
                    }
                  }}
                  onClick={() => {
                    if (!dialogPartner) {
                      setActive(partner.id)
                    }
                  }}
                  className={cn(
                    "flex min-w-0 flex-col items-center justify-end",
                    "focus-visible:ring-2 focus-visible:ring-primary",
                    open ? "w-full max-w-[150px]" : "h-full w-full"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-16 w-full items-center justify-center rounded-xl bg-white p-2",
                      open &&
                        "motion-safe:animate-[partner-reveal_300ms_ease-out_350ms_both]"
                    )}
                  >
                    <span className="relative block h-full w-full">
                      <Image
                        src={partner.logo}
                        alt=""
                        fill
                        sizes={open ? "150px" : "80px"}
                        className={cn("object-contain", open && "object-left")}
                        data-a11y-grayscale-image
                      />
                    </span>
                  </span>
                </button>

                {/* Partner information dialog */}
                <div
                  inert={!open}
                  className={cn(
                    "absolute top-1/2 right-3 -translate-y-1/2",
                    open
                      ? "visible motion-safe:animate-[partner-reveal_300ms_ease-out_both]"
                      : "invisible",
                    "group-focus-within/footer:animate-none"
                  )}
                  style={{
                    animationDelay: `${780 + partner.expertiseAreas.length * 60}ms`,
                  }}
                >
                  {open && (
                    <PartnerDialog
                      partner={partner}
                      content={content}
                      open={dialogPartner === partner.id}
                      onOpenChange={(isOpen) =>
                        setDialogPartner(isOpen ? partner.id : null)
                      }
                    />
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
