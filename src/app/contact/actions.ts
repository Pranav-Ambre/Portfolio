"use server";

import { Resend } from "resend";
import { z } from "zod";
import { siteConfig } from "@/data/site";
import {
  contactSchema,
  type ContactState,
  type ContactValues,
} from "@/lib/contactSchema";

const SUCCESS: ContactState = {
  status: "success",
  message: "Thank you. Your message has been sent.",
};

const read = (formData: FormData, key: string) =>
  String(formData.get(key) ?? "");

export async function sendMessage(
  _: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Hidden field that people never see. Bots tend to fill it in.
  if (read(formData, "website")) return SUCCESS;

  const values: ContactValues = {
    name: read(formData, "name"),
    email: read(formData, "email"),
    subject: read(formData, "subject"),
    message: read(formData, "message"),
  };

  const result = contactSchema.safeParse(values);
  if (!result.success) {
    return {
      status: "error",
      message: "Please correct the highlighted fields.",
      errors: z.flattenError(result.error).fieldErrors,
      values,
    };
  }

  const failure: ContactState = {
    status: "error",
    message: `Your message could not be sent. Please email ${siteConfig.email} instead.`,
    values,
  };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set.");
    return failure;
  }

  const { name, email, subject, message } = result.data;

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: siteConfig.email,
      replyTo: email,
      subject: `Portfolio: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    if (error) {
      console.error("Contact form:", error.message);
      return failure;
    }
  } catch (error) {
    console.error("Contact form:", error);
    return failure;
  }

  return SUCCESS;
}
