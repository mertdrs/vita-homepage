import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { siteContent } from "@/content/site";

export function AmbientSound({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  const context = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!enabled) { context.current?.close(); context.current = null; return; }
    const audio = new AudioContext();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = "sine"; oscillator.frequency.value = 43;
    gain.gain.value = 0.018;
    oscillator.connect(gain).connect(audio.destination); oscillator.start();
    context.current = audio;
    return () => { oscillator.stop(); audio.close(); context.current = null; };
  }, [enabled]);

  return <Button variant="signal" size="sm" aria-pressed={enabled} onClick={onToggle}><span className={enabled ? "sound-wave is-on" : "sound-wave"} aria-hidden="true" />{enabled ? siteContent.navigation.soundOn : siteContent.navigation.soundOff}</Button>;
}