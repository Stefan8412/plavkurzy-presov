"use server";

import { Resend } from "resend";

export type ChristmasRegistrationState = {
  success: boolean;
  message: string;
};

function readText(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function registerForChristmasParty(
  _previousState: ChristmasRegistrationState,
  formData: FormData,
): Promise<ChristmasRegistrationState> {
  const childName = readText(formData, "childName");
  const age = readText(formData, "age");
  const group = readText(formData, "group");
  const phone = readText(formData, "phone");
  const allergies = readText(formData, "allergies");
  const allergyDetails = readText(formData, "allergyDetails");
  const notes = readText(formData, "notes");

  if (!childName || childName.length > 120 || !group || group.length > 120) {
    return { success: false, message: "Skontrolujte meno dieťaťa a skupinu alebo deň plávania." };
  }

  if (!/^\d{1,2}$/.test(age) || !/^[+\d\s().-]{6,30}$/.test(phone) || phone.replace(/\D/g, "").length < 6) {
    return { success: false, message: "Skontrolujte vek dieťaťa a telefónne číslo rodiča." };
  }

  if ((allergies !== "no" && allergies !== "yes") || (allergies === "yes" && !allergyDetails)) {
    return { success: false, message: "Označte, či má dieťa alergie, a pri odpovedi Áno ich uveďte." };
  }

  if (allergyDetails.length > 500 || notes.length > 500) {
    return { success: false, message: "Údaje o alergiách aj poznámka môžu mať najviac 500 znakov." };
  }

  if (formData.get("consent") !== "yes") {
    return { success: false, message: "Potvrďte súhlas so spracovaním osobných údajov." };
  }

  const failure = {
    success: false,
    message: "Prihlášku sa nepodarilo odoslať. Skúste to, prosím, znova.",
  };

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "FEDDY web <web@plavaniepresov.sk>",
      to: ["plavaniepo@gmail.com"],
      subject: "Prihláška na Vianočný večierok FEDDY 2026",
      text: [
        `Meno a priezvisko dieťaťa: ${childName}`,
        `Vek: ${age}`,
        `Skupina / deň plávania: ${group}`,
        `Telefón na rodiča: ${phone}`,
        `Alergie alebo potravinové obmedzenia: ${allergies === "yes" ? allergyDetails : "Nie"}`,
        `Poznámka: ${notes || "Neuvedená"}`,
        "Súhlas so spracovaním údajov na účely organizácie podujatia: Áno",
      ].join("\n"),
    });

    if (error) {
      console.error("Christmas registration email failed", error.name);
      return failure;
    }

    return { success: true, message: "Ďakujeme, prihlášku sme prijali. Tešíme sa na vás!" };
  } catch {
    console.error("Christmas registration email failed");
    return failure;
  }
}
