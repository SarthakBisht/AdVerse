import { useState } from 'react';
import { useWorld } from '../state/store';

const STORAGE_KEY = 'adverse:rentedAd';

export function RentModal() {
  const open = useWorld((s) => s.rentOpen);
  const setRentOpen = useWorld((s) => s.setRentOpen);
  const setRentedAd = useWorld((s) => s.setRentedAd);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const onFile = (file: File | undefined) => {
    setError(null);
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setError('Image must be under 4 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const publish = () => {
    if (!preview) return;
    setRentedAd(preview);
    try {
      localStorage.setItem(STORAGE_KEY, preview);
    } catch {
      /* quota — non-fatal for the MVP */
    }
    setRentOpen(false);
    setPreview(null);
  };

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="w-[420px] rounded-2xl border border-white/10 bg-[#120826] p-6 shadow-2xl">
        <div className="mb-1 text-xl font-black tracking-wide text-neon-pink">Rent a billboard</div>
        <p className="mb-4 text-xs text-white/60">
          Upload an image and it goes live on the west billboard. Stored locally in your browser
          (MVP) — no upload leaves your machine.
        </p>

        <label className="block cursor-pointer rounded-xl border-2 border-dashed border-white/20 p-6 text-center text-sm text-white/70 transition hover:border-neon-cyan">
          {preview ? (
            <img src={preview} alt="preview" className="mx-auto max-h-40 rounded-lg" />
          ) : (
            <>Click to choose an image (16:9 looks best)</>
          )}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => onFile(e.target.files?.[0])}
          />
        </label>

        {error && <div className="mt-2 text-xs text-red-400">{error}</div>}

        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={() => {
              setRentOpen(false);
              setPreview(null);
            }}
            className="rounded-lg px-4 py-2 text-sm text-white/70 transition hover:bg-white/10"
          >
            Cancel
          </button>
          <button
            onClick={publish}
            disabled={!preview}
            className="rounded-lg bg-neon-cyan px-4 py-2 text-sm font-bold text-black transition enabled:hover:brightness-110 disabled:opacity-40"
          >
            Go live →
          </button>
        </div>
      </div>
    </div>
  );
}

export { STORAGE_KEY as RENT_STORAGE_KEY };
