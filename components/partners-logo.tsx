import { LogoCloud } from "@/components/ui/logo-cloud-2";

export function PartnersLogoCloud() {
 return (
    <div className="w-full place-content-center px-4 mt-16">
      <section className="relative mx-auto grid max-w-3xl">
        <h2 className="mb-6 text-center font-medium text-lg text-muted-foreground tracking-tight md:text-2xl">
          Founding team{" "}
          <span className="font-semibold text-primary">from</span>.
        </h2>

        <LogoCloud />
      </section>
    </div>
  );
}
