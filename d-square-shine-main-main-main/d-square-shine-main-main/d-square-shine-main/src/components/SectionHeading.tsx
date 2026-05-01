import ScrollReveal from "./ScrollReveal";

interface Props {
  subtitle: string;
  title: string;
  description?: string;
  light?: boolean;
}

const SectionHeading = ({ subtitle, title, description, light }: Props) => (
  <ScrollReveal className="text-center mb-12">
    <span className={`text-sm font-bold tracking-widest uppercase ${light ? "text-secondary" : "text-secondary"}`}>{subtitle}</span>
    <h2 className={`font-display text-3xl md:text-4xl font-extrabold mt-2 ${light ? "text-primary-foreground" : "text-foreground"}`}>{title}</h2>
    {description && <p className={`mt-3 max-w-2xl mx-auto ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{description}</p>}
  </ScrollReveal>
);

export default SectionHeading;
