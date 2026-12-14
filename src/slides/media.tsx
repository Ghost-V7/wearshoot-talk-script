import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/** Real WearShoot work: the seller's phone photo, and the model photo WearShoot made from it. */
export const SHOTS = [
  { key: "floral-saree", input: "/inputs/floral-saree.jpg", result: "/work/floral-saree/side.webp", label: "Pink floral saree", on: "on a bed" },
  { key: "navy-coord", input: "/inputs/navy-coord.jpg", result: "/work/navy-coord/side.webp", label: "Ombre palazzo co-ord", on: "on a hanger" },
  { key: "yellow-sharara", input: "/inputs/yellow-sharara.jpg", result: "/work/yellow-sharara/side.webp", label: "Mustard sharara set", on: "on a hanger" },
  { key: "blue-saree", input: "/inputs/blue-saree.jpg", result: "/work/blue-saree/side.webp", label: "Sky-blue saree", on: "on a bed" },
] as const;

/**
 * One phone photo wipes into the model photo, then the next product.
 * `start` picks the first product; `cycle` turns the loop off for a still pair.
 */
export function BeforeAfter({ start = 0, cycle = true, className = "" }: { start?: number; cycle?: boolean; className?: string }) {
  const [i, setI] = useState(start);
  const [after, setAfter] = useState(false);

  useEffect(() => {
    const t = setTimeout(
      () => {
        if (!after) setAfter(true);
        else if (cycle) {
          setAfter(false);
          setI((n) => (n + 1) % SHOTS.length);
        }
      },
      after ? 2600 : 1500
    );
    return () => clearTimeout(t);
  }, [after, cycle]);

  const s = SHOTS[i];
  return (
    <div className={`relative overflow-hidden rounded-md bg-[#101217] ${className}`}>
      <AnimatePresence initial={false}>
        <motion.img
          key={s.key + "-in"}
          src={s.input}
          alt={`${s.label} photographed ${s.on}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      <motion.div
        key={s.key + "-out"}
        className="absolute inset-0"
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: after ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
        transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
      >
        <img src={s.result} alt={`${s.label} on a model, made by WearShoot`} className="h-full w-full object-cover object-top" />
      </motion.div>
      <motion.div
        className="absolute top-0 bottom-0 w-[0.25rem] bg-white shadow-[0_0_1.5rem_0.4rem_rgba(255,255,255,0.7)]"
        initial={{ left: "0%", opacity: 0 }}
        animate={{ left: after ? "100%" : "0%", opacity: after ? [0, 1, 1, 0] : 0 }}
        transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
      />
      <div className="absolute bottom-3 left-3 rounded-full bg-black/65 px-4 py-1.5 text-[1rem] font-semibold text-white backdrop-blur">
        {after ? "Model photo by WearShoot" : `Seller's photo, ${s.on}`}
      </div>
    </div>
  );
}
