import { createFileRoute } from "@tanstack/react-router";
import avatarDataUrl from "#/assets/avatar-vcard.jpg?inline";
import { siteConfig } from "#/config";

// Fiche contact (vCard 3.0) du bouton « Enregistrer mon contact » de /carte.
// Servie par le serveur plutôt que générée en JS : iOS et Android l'ouvrent
// directement dans l'app Contacts. Photo intégrée en base64 (JPEG 256 px) :
// l'app Contacts de l'iPhone ne télécharge pas une photo donnée par lien.

const AVATAR_BASE64 = avatarDataUrl.replace(/^data:image\/jpeg;base64,/, "");

/** Échappe les caractères réservés d'une valeur vCard */
const esc = (value: string) => value.replace(/([\\;,])/g, "\\$1");

/** Plie les lignes longues (photo, note) : CRLF + espace, cf. RFC 2425 */
const fold = (line: string) => {
	const chunks: string[] = [];
	for (let i = 0; i < line.length; i += 74) chunks.push(line.slice(i, i + 74));
	return chunks.join("\r\n ");
};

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
		`PHOTO;ENCODING=b;TYPE=JPEG:${AVATAR_BASE64}`,
		`NOTE:${esc(`Sites internet pour restaurants, salons et TPE/PME à ${local.city} et dans l'${local.department}. Applications React / Node.js.`)}`,
		"END:VCARD",
	];
	return `${lines.map(fold).join("\r\n")}\r\n`;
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
