function Layer({
  color,
  label,
  dim,
}: {
  color: string;
  label: string;
  dim: string;
}) {
  return (
    <div className="flex items-stretch gap-3">
      <div
        className="h-10 w-16 shrink-0 border border-ink/30"
        style={{ background: color }}
      />
      <div className="flex min-w-0 flex-col justify-center">
        <p className="font-mono text-xs tracking-wide text-subtle">{dim}</p>
        <p className="text-sm text-ink">{label}</p>
      </div>
    </div>
  );
}

export function AssemblyStacks() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <article className="rounded-lg border border-border bg-paper p-5 shadow-sheet">
        <p className="font-mono text-xs tracking-[0.16em] text-subtle">WALL TYPE A · AT AND ABOVE WINDOW</p>
        <h3 className="mt-1 font-display text-xl text-ink">Rainscreen siding</h3>
        <div className="mt-5 flex flex-col gap-2">
          <Layer color="var(--color-mat-gyp)" dim={'5/8 in'} label="Interior gypsum (typ.)" />
          <Layer color="var(--color-mat-stud)" dim={'3-5/8 in +'} label="Stud cavity + cavity insulation" />
          <Layer color="var(--color-mat-dens)" dim={'5/8 in'} label="DensGlass sheathing" />
          <Layer color="var(--color-mat-awb)" dim="10 mil DFT" label="SuperiorShield (Rollershield) on DensGlass" />
          <Layer color="var(--color-mat-iso)" dim={'3 in'} label="Polyiso continuous insulation" />
          <Layer color="var(--color-mat-girt)" dim={'1.50 in'} label="Knight Wall 150 CI-GIRT / HCI-GIRT" />
          <Layer color="var(--color-mat-siding)" dim="varies" label="7.25 lap or 48x120 panel + battens" />
        </div>
        <p className="mt-4 text-sm text-muted">
          Vertical CI-GIRTs for lap siding. Horizontal HCI-GIRTs (or CI + PanelRail) for vertical panels. 5/4 × 4 fiber cement at heads and jambs — no sill board.
        </p>
      </article>

      <article className="rounded-lg border border-border bg-paper p-5 shadow-sheet">
        <p className="font-mono text-xs tracking-[0.16em] text-subtle">WALL TYPE B · BELOW WINDOW</p>
        <h3 className="mt-1 font-display text-xl text-ink">Brick veneer wainscot</h3>
        <div className="mt-5 flex flex-col gap-2">
          <Layer color="var(--color-mat-gyp)" dim={'5/8 in'} label="Interior gypsum (typ.)" />
          <Layer color="var(--color-mat-stud)" dim={'3-5/8 in +'} label="Stud cavity + cavity insulation" />
          <Layer color="var(--color-mat-dens)" dim={'5/8 in'} label="DensGlass sheathing" />
          <Layer color="var(--color-mat-awb)" dim="10 mil DFT" label="SuperiorShield (Rollershield) on DensGlass" />
          <Layer color="var(--color-mat-iso)" dim={'3 in'} label="Polyiso continuous insulation" />
          <Layer color="#efe6d6" dim={'1 in'} label="Drainage cavity (min 1/2 in, specify 1 in)" />
          <Layer color="var(--color-mat-brick)" dim={'3-5/8 in'} label="Brick veneer, rowlock at top" />
        </div>
        <p className="mt-4 text-sm text-muted">
          H and B X-Seal 3 in anchors, prongs on studs, tape at each AWB hit. Aluminum flashing at the rowlock terminates the dissimilar cladding.
        </p>
      </article>
    </div>
  );
}
