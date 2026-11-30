import { createFileRoute } from "@tanstack/react-router";
import { siteConfig } from "#/config";

// Fiche contact (vCard 3.0) du bouton « Enregistrer mon contact » de /carte.
// Servie par le serveur plutôt que générée en JS : iOS et Android l'ouvrent
// directement dans l'app Contacts. Photo en lien (pas en base64) pour rester
// léger ; les téléphones qui ne la chargent pas l'ignorent.

/** Échappe les caractères réservés d'une valeur vCard */
const esc = (value: string) => value.replace(/([\\;,])/g, "\\$1");

export function vcard() {
	const { name, alias, email, url, phone, local } = siteConfig;
	const [firstName, ...rest] = name.split(" ");
	const lastName = rest.join(" ");
	const lines = [
		"BEGIN:VCARD",
		"VERSION:3.0",
		`N:${esc(lastName)};${esc(firstName)};;;`,
		`FN:${esc(name)}`,
		`ORG:${esc(alias)}`,
		"TITLE:Développeur web freelance (React / Node.js)",
		`TEL;TYPE=CELL,VOICE:${phone.e164}`,
		`EMAIL;TYPE=INTERNET,WORK:${email}`,
		`URL:${url}`,
		`ADR;TYPE=WORK:;;;${esc(local.city)};${esc(local.region)};${local.postalCode};France`,
		`PHOTO;VALUE=URI:${url}/lcdw-avatar.png`,
		`NOTE:${esc(`Sites internet pour restaurants, salons et TPE/PME à ${local.city} et dans l'${local.department}. Applications React / Node.js.`)}`,
		"END:VCARD",
	];
	return `${lines.join("\r\n")}\r\n`;
}

export const Route = createFileRoute("/gaetan-boyron.vcf")({
	server: {
		handlers: {
			GET: () =>
				new Response(vcard(), {
					headers: {
						"Content-Type": "text/vcard; charset=utf-8",
						"Content-Disposition": 'attachment; filename="gaetan-boyron.vcf"',
						"Cache-Control": "public, max-age=3600",
						"X-Robots-Tag": "noindex",
					},
				}),
		},
	},
});
