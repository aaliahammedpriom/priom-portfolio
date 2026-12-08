export default function SectionHeader({
  command,
  title,
  index,
}: {
  command: string;
  title: string;
  index: string;
}) {
  return (
    <div className="mb-10">
      <p className="font-mono text-xs text-text-muted">
        <span className="text-cyan-dim">[{index}]</span> priom@portfolio ~ %{" "}
        <span className="text-cyan">{command}</span>
      </p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
        {title}
      </h2>
      <div className="mt-4 h-px w-full bg-gradient-to-r from-cyan/40 via-border to-transparent" />
    </div>
  );
}
