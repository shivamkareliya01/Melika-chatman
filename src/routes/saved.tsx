import { ClientOnly, createFileRoute, Link } from "@tanstack/react-router";
import { ListingCard } from "@/components/listings/ListingCard";
import { PageIntro } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";
import { getListings } from "@/data/listings";
import { useSavedHomes } from "@/hooks/use-saved-homes";
import { site } from "@/lib/site";

export const Route = createFileRoute("/saved")({
  head: () => ({
    meta: [{ title: `Saved homes | ${site.agentName}` }, { name: "robots", content: "noindex" }],
  }),
  component: SavedPage,
});

function SavedList() {
  const { saved } = useSavedHomes();
  const homes = getListings().filter((listing) => saved.includes(listing.id));
  if (homes.length === 0) {
    return (
      <div className="rounded-[20px] bg-ivory px-6 py-20 text-center">
        <h2 className="text-2xl">No saved homes yet.</h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          Tap the heart on any home to keep it here.
        </p>
        <Button asChild className="mt-8">
          <Link to="/homes">Browse homes</Link>
        </Button>
      </div>
    );
  }
  return (
    <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {homes.map((listing) => (
        <li key={listing.id}>
          <ListingCard listing={listing} className="bg-ivory/60" />
        </li>
      ))}
    </ul>
  );
}

function SavedPage() {
  return (
    <>
      <PageIntro
        eyebrow="Saved"
        title="Your saved homes."
        intro="Kept in this browser only. No account needed."
      />
      <div className="container-site section-y">
        <ClientOnly fallback={<div className="min-h-64" />}>
          <SavedList />
        </ClientOnly>
      </div>
    </>
  );
}
