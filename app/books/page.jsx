import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { BookCard } from "@/components/sections/WorksTeachings";
import { books } from "@/lib/data";

export const metadata = {
  title: "Books & Publications",
  description:
    "Featured books, treatises, and spiritual writings preserving the teachings of Hazrat Syed Mohammed Yahiya Pasha RH.",
};

export default function BooksPage() {
  return (
    <>
      <PageHero
        eyebrow="Works & Teachings"
        title="The Written Heritage"
        subtitle="Books, treatises, and spiritual writings that preserve a lifetime of guidance."
      />
      <section className="bg-ivory py-16 sm:py-24 texture-paper">
        <div className="container-shrine">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {books.map((book, i) => (
              <Reveal key={book.title} delay={(i % 4) * 0.08}>
                <BookCard book={book} />
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-14 max-w-2xl text-center font-serif text-lg italic text-emerald-800/70">
            Further publications and translations are being prepared and will be
            added to the library, inshaAllah.
          </p>
        </div>
      </section>
    </>
  );
}
