import { isSet, site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Phone and email become links once the real details replace the placeholders. */
export function ContactList({ className }: { className?: string }) {
  const { phone, email, office } = site.contact;
  return (
    <ul className={cn("space-y-3", className)}>
      <li>
        {isSet(phone) ? (
          <a
            className="underline-offset-4 hover:underline"
            href={`tel:${phone.replace(/[^+\d]/g, "")}`}
          >
            {phone}
          </a>
        ) : (
          phone
        )}
      </li>
      <li>
        {isSet(email) ? (
          <a className="underline-offset-4 hover:underline" href={`mailto:${email}`}>
            {email}
          </a>
        ) : (
          email
        )}
      </li>
      <li>{office}</li>
    </ul>
  );
}
