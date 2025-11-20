interface LoadingProps {
  text: string;
}

export function Loading({ text }: LoadingProps) {
  return (
    <div className="flex">
      {text.split("").map((letter, index) => (
        <div
          key={index}
          className="font-semibold animate-pulse"
          style={{
            animationDelay: `${index * 0.15}s`,
            animationDuration: "2s",
          }}
        >
          {letter}
        </div>
      ))}
    </div>
  );
}