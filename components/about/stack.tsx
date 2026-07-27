"use client";

import {
  Bug,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  FlaskConical,
  Github,
  Globe,
  ListChecks,
  RefreshCcw,
  RotateCcw,
  Smartphone,
  Trello,
  Workflow,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Chip = {
  label: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const CHIPS: Chip[] = [
  {
    label: "Manual Testing",
    bg: "#2563EB",
    fg: "#ffffff",
    icon: <ClipboardCheck className="h-4 w-4" />,
  },
  {
    label: "Test Case Design",
    bg: "#7C3AED",
    fg: "#ffffff",
    icon: <ListChecks className="h-4 w-4" />,
  },
  {
    label: "Bug Reporting",
    bg: "#DC2626",
    fg: "#ffffff",
    icon: <Bug className="h-4 w-4" />,
  },
  {
    label: "Functional Testing",
    bg: "#0891B2",
    fg: "#ffffff",
    icon: <CheckCircle2 className="h-4 w-4" />,
  },
  {
    label: "Regression Testing",
    bg: "#EA580C",
    fg: "#ffffff",
    icon: <RefreshCcw className="h-4 w-4" />,
  },
  {
    label: "Smoke Testing",
    bg: "#16A34A",
    fg: "#ffffff",
    icon: <FlaskConical className="h-4 w-4" />,
  },
  {
    label: "Sanity Testing",
    bg: "#CA8A04",
    fg: "#ffffff",
    icon: <CheckCircle2 className="h-4 w-4" />,
  },
  {
    label: "API Testing",
    bg: "#FF6C37",
    fg: "#ffffff",
    icon: <Workflow className="h-4 w-4" />,
  },
  {
    label: "Web Testing",
    bg: "#4285F4",
    fg: "#ffffff",
    icon: <Globe className="h-4 w-4" />,
  },
  {
    label: "Mobile Testing",
    bg: "#3DDC84",
    fg: "#0a0a0a",
    icon: <Smartphone className="h-4 w-4" />,
  },
  {
    label: "Jira",
    bg: "#1868DB",
    fg: "#ffffff",
    icon: <Bug className="h-4 w-4" />,
  },
  {
    label: "Trello",
    bg: "#0C66E4",
    fg: "#ffffff",
    icon: <Trello className="h-4 w-4" />,
  },
  {
    label: "Microsoft Excel",
    bg: "#217346",
    fg: "#ffffff",
    icon: <FileSpreadsheet className="h-4 w-4" />,
  },
  {
    label: "Google Sheets",
    bg: "#34A853",
    fg: "#ffffff",
    icon: <FileSpreadsheet className="h-4 w-4" />,
  },
  {
    label: "SDLC",
    bg: "#475569",
    fg: "#ffffff",
    icon: <Workflow className="h-4 w-4" />,
  },
  {
    label: "STLC",
    bg: "#64748B",
    fg: "#ffffff",
    icon: <Workflow className="h-4 w-4" />,
  },
];

const CHIP_RADIUS = 14;
const ICON_RADIUS = 10;
const WALL_PAD = 16;

type ChipState = {
  chip: Chip;
  body: Matter.Body;
  width: number;
  height: number;
};

export function Stack(): ReactNode {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);
  const chipRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const measure = measureRef.current;

    if (!container || !measure) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void (async () => {
      const Matter = await import("matter-js");

      if (cancelled) return;

      const {
        Engine,
        Runner,
        World,
        Bodies,
        Body,
        Mouse,
        MouseConstraint,
        Events,
      } = Matter;

      const measureChildren = Array.from(
        measure.children
      ) as HTMLElement[];

      const dims = measureChildren.map((el) => {
        const rect = el.getBoundingClientRect();

        return {
          w: Math.max(90, rect.width),
          h: Math.max(32, rect.height),
        };
      });

      let width = container.clientWidth;
      let height = container.clientHeight;

      const engine = Engine.create();

      engine.gravity.y = 1;

      const world = engine.world;

      const wallThickness = 400;

      // Bottom floor
      const floor = Bodies.rectangle(
        width / 2,
        height - WALL_PAD + wallThickness / 2,
        width * 3,
        wallThickness,
        {
          isStatic: true,
        }
      );

      // Left wall
      const leftWall = Bodies.rectangle(
        WALL_PAD - wallThickness / 2,
        height / 2,
        wallThickness,
        height * 4,
        {
          isStatic: true,
        }
      );

      // Right wall
      const rightWall = Bodies.rectangle(
        width - WALL_PAD + wallThickness / 2,
        height / 2,
        wallThickness,
        height * 4,
        {
          isStatic: true,
        }
      );

      World.add(world, [floor, leftWall, rightWall]);

      const states: ChipState[] = CHIPS.map((chip, i) => {
        const dim = dims[i] ?? {
          w: 120,
          h: 36,
        };

        const { w, h } = dim;

        const halfW = w / 2;

        const minX = WALL_PAD + halfW + 4;
        const maxX = width - WALL_PAD - halfW - 4;

        const x =
          minX +
          Math.random() * Math.max(1, maxX - minX);

        const y =
          -80 -
          i * 60 -
          Math.random() * 120;

        const body = Bodies.rectangle(
          x,
          y,
          w,
          h,
          {
            chamfer: {
              radius: CHIP_RADIUS,
            },
            restitution: 0.35,
            friction: 0.5,
            frictionAir: 0.025,
            density: 0.0018,
            angle:
              (Math.random() - 0.5) * 0.4,
          }
        );

        World.add(world, body);

        return {
          chip,
          body,
          width: w,
          height: h,
        };
      });

      // Mouse interaction
      const mouse = Mouse.create(container);

      const wheelTarget =
        mouse.element as HTMLElement & {
          mousewheel?: EventListener;
        };

      if (wheelTarget.mousewheel) {
        wheelTarget.removeEventListener(
          "wheel",
          wheelTarget.mousewheel
        );

        wheelTarget.removeEventListener(
          "DOMMouseScroll",
          wheelTarget.mousewheel
        );
      }

      const mouseConstraint =
        MouseConstraint.create(engine, {
          mouse,
          constraint: {
            stiffness: 0.2,
            damping: 0.2,
            render: {
              visible: false,
            },
          },
        });

      World.add(
        world,
        mouseConstraint
      );

      Events.on(
        mouseConstraint,
        "startdrag",
        () => {
          container.style.cursor =
            "grabbing";
        }
      );

      Events.on(
        mouseConstraint,
        "enddrag",
        () => {
          container.style.cursor =
            "grab";
        }
      );

      // Physics runner
      const runner = Runner.create();

      Runner.run(
        runner,
        engine
      );

      // Animation loop
      let raf = 0;

      const tick = (): void => {
        for (
          let i = 0;
          i < states.length;
          i++
        ) {
          const state = states[i];
          const element =
            chipRefs.current[i];

          if (!state || !element) continue;

          const {
            x,
            y,
          } = state.body.position;

          element.style.transform = `
            translate3d(
              ${x - state.width / 2}px,
              ${y - state.height / 2}px,
              0
            )
            rotate(${state.body.angle}rad)
          `;
        }

        raf =
          requestAnimationFrame(
            tick
          );
      };

      raf =
        requestAnimationFrame(
          tick
        );

      // Responsive walls
      const onResize = (): void => {
        const newWidth =
          container.clientWidth;

        const newHeight =
          container.clientHeight;

        if (
          newWidth === width &&
          newHeight === height
        ) {
          return;
        }

        Body.setPosition(
          floor,
          {
            x: newWidth / 2,
            y:
              newHeight -
              WALL_PAD +
              wallThickness / 2,
          }
        );

        Body.setPosition(
          leftWall,
          {
            x:
              WALL_PAD -
              wallThickness / 2,
            y: newHeight / 2,
          }
        );

        Body.setPosition(
          rightWall,
          {
            x:
              newWidth -
              WALL_PAD +
              wallThickness / 2,
            y: newHeight / 2,
          }
        );

        width = newWidth;
        height = newHeight;
      };

      const resizeObserver =
        new ResizeObserver(
          onResize
        );

      resizeObserver.observe(
        container
      );

      cleanup = () => {
        cancelAnimationFrame(
          raf
        );

        resizeObserver.disconnect();

        Runner.stop(
          runner
        );

        World.clear(
          world,
          false
        );

        Engine.clear(
          engine
        );
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [resetKey]);

  return (
    <div className="flex flex-col gap-3">
      {/* Heading */}
      <div className="flex items-center gap-3">
        <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
          QA Stack
        </h3>
      </div>

      {/* Physics container */}
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative h-40 overflow-hidden rounded-4xl border sm:h-64">
        {/* Reset */}
        <button
          type="button"
          onClick={() =>
            setResetKey(
              (key) => key + 1
            )
          }
          aria-label="Reset QA stack"
          className="focus-ring border-foreground/8 bg-background text-foreground/70 hover:text-foreground absolute top-3 right-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors"
        >
          <RotateCcw
            className="h-4 w-4"
            strokeWidth={2.25}
            aria-hidden="true"
          />
        </button>

        {/* Hidden measurement layer */}
        <div
          ref={measureRef}
          aria-hidden="true"
          className="pointer-events-none invisible absolute top-0 left-0 flex flex-wrap gap-2"
        >
          {CHIPS.map(
            (chip) => (
              <ChipPill
                key={`measure-${chip.label}`}
                chip={chip}
              />
            )
          )}
        </div>

        {/* Physics layer */}
        <div
          ref={containerRef}
          className="absolute inset-0 cursor-grab select-none"
          style={{
            touchAction: "none",
          }}
        >
          {CHIPS.map(
            (chip, index) => (
              <div
                key={`${resetKey}-${chip.label}`}
                ref={(element) => {
                  chipRefs.current[
                    index
                  ] = element;
                }}
                data-stack-chip
                className="pointer-events-none absolute top-0 left-0 will-change-transform"
                style={{
                  transform:
                    "translate3d(-9999px, -9999px, 0)",
                }}
              >
                <ChipPill
                  chip={chip}
                />
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

function ChipPill({
  chip,
}: {
  chip: Chip;
}): ReactNode {
  return (
    <div
      className="dark:ring-1 dark:ring-white/15 inline-flex items-center gap-2 p-1 pr-3 text-[14px] font-medium tracking-tight sm:text-[15px]"
      style={{
        backgroundColor:
          chip.bg,
        color: chip.fg,
        borderRadius:
          `${CHIP_RADIUS}px`,
      }}
    >
      <span
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center bg-white/95 text-slate-700"
        style={{
          borderRadius:
            `${ICON_RADIUS}px`,
        }}
        aria-hidden="true"
      >
        {chip.icon}
      </span>

      <span className="whitespace-nowrap">
        {chip.label}
      </span>
    </div>
  );
}