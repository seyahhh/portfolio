import { Section } from "@/components/ui/Section";
import { CredentialsSheet } from "@/components/credentials/CredentialsSheet";

export function Credentials() {
  return (
    <Section
      id="credentials"
      index="05"
      kicker="certifications & badges"
      title="Badge"
      accent="collection"
      intro="Verified on Credly. Every badge comes with a cat; pick a field to see which ones stay awake."
    >
      <CredentialsSheet />
    </Section>
  );
}
