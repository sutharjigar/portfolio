import { Fragment } from "react";

const METRIC = /(\d[\d,.]*(?:\s?(?:ms|GB|K\+)|\+|%)?)/g;

/** Renders text with numbers/metrics emphasised so bullets are scannable. */
export default function Metrics({ text }: { text: string }) {
  return (
    <>
      {text.split(METRIC).map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-medium text-foreground">{part}</strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
