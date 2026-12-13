"use client";

import Link from "next/link";
import { startTransition, useActionState, useState } from "react";
import { registerForChristmasParty } from "./actions";

const fieldClass = "mt-2 block w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 font-normal text-slate-900 focus-visible:outline-2 focus-visible:outline-sky-600";

export default function ChristmasRegistrationForm() {
  const [allergies, setAllergies] = useState("");
  const [state, submit, pending] = useActionState(registerForChristmasParty, {
    success: false,
    message: "",
  });

  return (
    <div className="mt-7">
      {state.success ? (
        <div role="status" className="rounded-2xl bg-sky-50 p-5 text-[#071b55]">
          <p className="font-semibold">{state.message}</p>
          <h3 className="mt-4 text-xl font-bold">
            <span aria-hidden="true">💙 </span>Tešíme sa na spoločné Vianoce!
          </h3>
          <p className="mt-2 leading-7">
            Ďakujeme, že ste súčasťou FEDDY.
            <br />
            Tešíme sa na všetkých našich malých plavcov! <span aria-hidden="true">🏊‍♀️🎄</span>
          </p>
        </div>
      ) : (
        <form
          action={submit}
          onSubmit={(event) => {
            event.preventDefault();
            if (pending) return;
            const formData = new FormData(event.currentTarget);
            startTransition(() => submit(formData));
          }}
        >
          <fieldset disabled={pending} className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-semibold">Meno a priezvisko dieťaťa *
                <input name="childName" required maxLength={120} className={fieldClass} />
              </label>
              <label className="text-sm font-semibold">Vek dieťaťa *
                <input name="age" inputMode="numeric" pattern="[0-9]{1,2}" required maxLength={2} className={fieldClass} />
              </label>
              <label className="text-sm font-semibold">Skupina / deň plávania *
                <input name="group" required maxLength={120} className={fieldClass} />
              </label>
              <label className="text-sm font-semibold">Telefónne číslo na rodiča *
                <input name="phone" type="tel" autoComplete="tel" required maxLength={30} className={fieldClass} />
              </label>
            </div>

            <fieldset className="space-y-3 rounded-2xl bg-sky-50 px-4 pb-4">
              <legend className="px-1 text-sm font-semibold">Má dieťa nejaké alergie alebo potravinové obmedzenia?</legend>
              <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
                <label className="flex items-center gap-2">
                  <input type="radio" name="allergies" value="no" required onChange={(event) => setAllergies(event.target.value)} />
                  Nie
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="allergies" value="yes" required onChange={(event) => setAllergies(event.target.value)} />
                  Áno
                </label>
              </div>
              {allergies === "yes" && (
                <label className="block text-sm font-semibold">Prosím, uveďte aké
                  <input name="allergyDetails" required maxLength={500} className={fieldClass} />
                </label>
              )}
            </fieldset>

            <label className="block text-sm font-semibold">
              Je niečo ďalšie, čo by sme mali o dieťati vedieť? <span className="font-normal">(voliteľné)</span>
              <textarea name="notes" rows={3} maxLength={500} className={fieldClass} />
            </label>

            <div className="space-y-2 text-sm">
              <label className="flex items-start gap-3">
                <input className="mt-1 shrink-0" type="checkbox" name="consent" value="yes" required />
                Súhlasím so spracovaním osobných údajov na účely organizácie podujatia.
              </label>
              <Link href="/ochrana-osobnych-udajov" className="ml-6 font-semibold text-sky-800 underline">
                Ochrana osobných údajov
              </Link>
            </div>

            <button type="submit" className="rounded-full bg-[#071b55] px-6 py-3 font-bold text-white transition hover:bg-sky-900 disabled:opacity-70">
              {pending ? "Odosielam prihlášku…" : "Prihlásiť dieťa"}
            </button>
          </fieldset>
          {state.message && <p role="alert" className="mt-4 font-medium text-red-700">{state.message}</p>}
        </form>
      )}
    </div>
  );
}
