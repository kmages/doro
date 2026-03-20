import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { referralSchema } from "@shared/schema";
import mailchimp from "@mailchimp/mailchimp_marketing";
import { z } from "zod";
import crypto from "crypto";

function getMailchimpConfig() {
  const apiKey = process.env.MAILCHIMP_API_KEY ?? "";
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID ?? "";
  const server_prefix = apiKey.split("-").pop() ?? "us1";
  return { apiKey, audienceId, server_prefix };
}

const contactSchema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  name: z.string().optional(),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  message: z.string().optional(),
  mailing: z.boolean().optional(),
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid contact data", details: parsed.error.flatten() });
    }

    const { firstName, lastName, name, email, phone, message, mailing } = parsed.data;
    const fname = firstName || (name ? name.split(" ")[0] : "");
    const lname = lastName || (name ? name.split(" ").slice(1).join(" ") : "");

    const { apiKey, audienceId, server_prefix } = getMailchimpConfig();
    if (apiKey && audienceId) {
      mailchimp.setConfig({ apiKey, server: server_prefix });
      try {
        const emailHash = crypto.createHash("md5").update(email.toLowerCase()).digest("hex");
        const status = mailing === false ? "unsubscribed" : "subscribed";

        await (mailchimp.lists as any).setListMember(audienceId, emailHash, {
          email_address: email,
          status_if_new: status,
          merge_fields: {
            ...(fname ? { FNAME: fname } : {}),
            ...(lname ? { LNAME: lname } : {}),
            ...(phone ? { PHONE: phone } : {}),
          },
        });

        try {
          await (mailchimp.lists as any).updateListMemberTags(audienceId, emailHash, {
            tags: [
              { name: "doro", status: "active" },
              { name: "homepage-webform", status: "active" },
            ],
          });
        } catch (tagErr) {
          console.warn("Could not add Mailchimp tags:", tagErr);
        }

        if (message) {
          try {
            await (mailchimp.lists as any).createListMemberNote(audienceId, emailHash, {
              note: `Message: ${message}${phone ? `\nPhone: ${phone}` : ""}`,
            });
          } catch (noteErr) {
            console.warn("Could not add Mailchimp note:", noteErr);
          }
        }
      } catch (err: any) {
        console.error("Mailchimp error:", err?.response?.text || err?.message || err);
      }
    } else {
      console.warn("Mailchimp not configured — apiKey present:", !!apiKey, "audienceId present:", !!audienceId);
    }

    const webhookUrl = process.env.SLACK_REFERRAL_WEBHOOK_URL;
    console.log("[contact/slack] webhookUrl present:", !!webhookUrl);
    if (webhookUrl) {
      const displayName = [fname, lname].filter(Boolean).join(" ") || "Unknown";
      const text = [
        "*New Contact Us Submission*",
        `*Name:* ${displayName}`,
        `*Email:* ${email}`,
        phone ? `*Phone:* ${phone}` : null,
        message ? `*Message:* ${message}` : null,
        `*Mailing list:* ${mailing === false ? "No" : "Yes"}`,
      ].filter(Boolean).join("\n");

      try {
        const slackRes = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        });
        console.log("[contact/slack] response status:", slackRes.status);
      } catch (err) {
        console.warn("[contact/slack] error:", err);
      }
    }

    return res.json({ ok: true });
  });

  app.post("/api/referrals", async (req, res) => {
    const parsed = referralSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid referral data", details: parsed.error.flatten() });
    }
    const referral = await storage.createReferral(parsed.data);

    const webhookUrl = process.env.SLACK_REFERRAL_WEBHOOK_URL;
    if (webhookUrl) {
      const { providerName, providerEmail, providerPhone, practice, specialty, patientName, patientDob, diagnosis, notes } = referral;
      const text = [
        "*New Patient Referral Received*",
        `*Provider:* ${providerName} — ${providerEmail}${providerPhone ? ` — ${providerPhone}` : ""}`,
        `*Practice:* ${practice}${specialty ? ` (${specialty})` : ""}`,
        `*Patient:* ${patientName}${patientDob ? ` (DOB: ${patientDob})` : ""}`,
        `*Diagnosis / Reason:* ${diagnosis}`,
        notes ? `*Notes:* ${notes}` : null,
      ].filter(Boolean).join("\n");

      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      }).catch(err => console.warn("Slack webhook error:", err));
    }

    return res.status(201).json(referral);
  });

  app.get("/api/referrals", async (_req, res) => {
    const referrals = await storage.getReferrals();
    return res.json(referrals);
  });

  return httpServer;
}
