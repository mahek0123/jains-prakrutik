const words = [
  ["✦", "Bilona", "churned"], ["❋", "Wooden ghani", "pressed"], ["◇", "Small", "batches"], ["◌", "No onion,", "no garlic"],
  ["✧", "Farm to", "doorstep"], ["⊹", "Free", "shipping"],
];

export function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden border-y bg-secondary py-5">
      <div className="flex w-max animate-marquee gap-14">
        {row.map(([icon, a, b], i) => (
          <span key={i} className="flex items-center gap-3 whitespace-nowrap text-sm uppercase tracking-[0.2em]">
            <span className="text-turmeric">{icon}</span>
            {a} <b className="font-display text-lg italic normal-case tracking-normal text-primary">{b}</b>
          </span>
        ))}
      </div>
    </div>
  );
}
